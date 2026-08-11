import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkoutSchema } from "@/lib/validation/checkout";
import { generateOrderNumber } from "@/lib/utils/order-number";
import { getPaymentProvider } from "@/lib/payments/registry";
import type { PaymentProviderId } from "@/lib/payments/PaymentProvider";
import type { Enums } from "@/types/database";

const PAYMENT_METHOD_MAP: Record<PaymentProviderId, Enums<"payment_method">> = {
  card: "CARD",
  cod: "COD",
  koko: "KOKO",
  mintpay: "MINTPAY",
};

const CART_COOKIE = "primelap_cart_id";
const FLAT_SHIPPING_FEE = 500; // LKR — placeholder flat rate; configurable shipping is a future-ready extension point.

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const input = parsed.data;

    const supabase = createClient();
    const cookieStore = cookies();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Resolve the cart the SAME way getCartWithItems does, so we only ever
    // touch the requester's own cart.
    let cartId: string | null = null;
    if (user) {
      const { data } = await supabase.from("carts").select("id").eq("user_id", user.id).maybeSingle();
      cartId = data?.id ?? null;
    } else {
      cartId = cookieStore.get(CART_COOKIE)?.value ?? null;
    }
    if (!cartId) {
      return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const admin = createAdminClient();

    // SERVER-SIDE PRICE RECALCULATION — never trust amounts from the browser.
    const { data: cartItems, error: cartError } = await admin
      .from("cart_items")
      .select("id, quantity, product:products(id, name, sku, price, status)")
      .eq("cart_id", cartId);

    if (cartError) throw cartError;
    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const unavailable = cartItems.filter((i: any) => i.product?.status !== "PUBLISHED");
    if (unavailable.length > 0) {
      return NextResponse.json(
        { error: "Some items in your cart are no longer available." },
        { status: 409 }
      );
    }

    // Recompute totals purely from DB-sourced prices.
    const subtotal = cartItems.reduce(
      (sum: number, item: any) => sum + item.product.price * item.quantity,
      0
    );
    const shippingTotal = FLAT_SHIPPING_FEE;

    // SERVER-SIDE COUPON VALIDATION — never trust a discount amount from
    // the browser; the discount is always recomputed here from the coupon
    // row itself.
    let discountTotal = 0;
    let appliedCouponCode: string | null = null;
    if (input.couponCode) {
      const { data: coupon } = await admin
        .from("coupons")
        .select("*")
        .eq("code", input.couponCode.trim().toUpperCase())
        .eq("is_active", true)
        .maybeSingle();

      if (!coupon) {
        return NextResponse.json({ error: "Invalid or expired coupon code." }, { status: 400 });
      }
      const now = new Date();
      if (coupon.starts_at && new Date(coupon.starts_at) > now) {
        return NextResponse.json({ error: "This coupon is not active yet." }, { status: 400 });
      }
      if (coupon.ends_at && new Date(coupon.ends_at) < now) {
        return NextResponse.json({ error: "This coupon has expired." }, { status: 400 });
      }
      if (coupon.usage_limit && coupon.usage_count >= coupon.usage_limit) {
        return NextResponse.json({ error: "This coupon has reached its usage limit." }, { status: 400 });
      }
      if (coupon.min_order_value && subtotal < coupon.min_order_value) {
        return NextResponse.json(
          { error: `This coupon requires a minimum order of ${coupon.min_order_value}.` },
          { status: 400 }
        );
      }

      discountTotal =
        coupon.type === "PERCENTAGE" ? subtotal * (Number(coupon.value) / 100) : Number(coupon.value);
      if (coupon.max_discount) discountTotal = Math.min(discountTotal, Number(coupon.max_discount));
      discountTotal = Math.min(discountTotal, subtotal); // never discount below zero
      appliedCouponCode = coupon.code;

      await admin.from("coupons").update({ usage_count: coupon.usage_count + 1 }).eq("id", coupon.id);
    }

    const grandTotal = subtotal - discountTotal + shippingTotal;

    const orderNumber = await generateOrderNumber();

    const { data: order, error: orderError } = await admin
      .from("orders")
      .insert({
        order_number: orderNumber,
        user_id: user?.id ?? null,
        status: "PENDING",
        customer_name: input.fullName,
        customer_email: input.email,
        customer_phone: input.phone,
        shipping_address: {
          line1: input.line1,
          line2: input.line2 ?? null,
          city: input.city,
          province: input.province,
          postal_code: input.postalCode ?? null,
        },
        subtotal,
        shipping_total: shippingTotal,
        discount_total: discountTotal,
        coupon_code: appliedCouponCode,
        grand_total: grandTotal,
        notes: input.notes ?? null,
      })
      .select("id, order_number")
      .single();
    if (orderError) throw orderError;

    const orderItemsPayload = cartItems.map((item: any) => ({
      order_id: order.id,
      product_id: item.product.id,
      product_name: item.product.name,
      product_sku: item.product.sku,
      unit_price: item.product.price,
      quantity: item.quantity,
      line_total: item.product.price * item.quantity,
    }));
    const { error: itemsError } = await admin.from("order_items").insert(orderItemsPayload);
    if (itemsError) throw itemsError;

    // Decrement inventory server-side.
    for (const item of cartItems as any[]) {
      const { data: inv } = await admin
        .from("inventory")
        .select("quantity_available")
        .eq("product_id", item.product.id)
        .maybeSingle();
      if (inv) {
        await admin
          .from("inventory")
          .update({ quantity_available: Math.max(0, inv.quantity_available - item.quantity) })
          .eq("product_id", item.product.id);
      }
      await admin.from("inventory_movements").insert({
        product_id: item.product.id,
        type: "SALE",
        quantity: -item.quantity,
        note: `Order ${order.order_number}`,
      });
    }

    // Create the payment record and initiate the provider flow.
    const providerId = input.paymentMethod as PaymentProviderId;
    const provider = getPaymentProvider(providerId);

    const { data: payment, error: paymentError } = await admin
      .from("payments")
      .insert({
        order_id: order.id,
        provider: PAYMENT_METHOD_MAP[providerId],
        status: "PENDING",
        amount: grandTotal,
        currency: "LKR",
      })
      .select("id")
      .single();
    if (paymentError) throw paymentError;

    if (!provider.isConfigured && providerId !== "cod") {
      // Roll the order back into a clearly-labelled state rather than
      // pretending the payment succeeded.
      await admin.from("orders").update({ status: "PAYMENT_PENDING" }).eq("id", order.id);
      return NextResponse.json(
        {
          error: `${provider.name} is not yet configured. Please choose Cash on Delivery or Card once available.`,
        },
        { status: 422 }
      );
    }

    const result = await provider.createPayment({
      orderId: order.id,
      orderNumber: order.order_number,
      amount: grandTotal,
      currency: "LKR",
      customerEmail: input.email,
      customerPhone: input.phone,
      returnUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/order/confirmation?order=${order.order_number}`,
    });

    // Clear the cart now that the order has been created.
    await admin.from("cart_items").delete().eq("cart_id", cartId);

    return NextResponse.json({ redirectUrl: result.redirectUrl, orderNumber: order.order_number });
  } catch (err) {
    console.error("[checkout] error", err);
    return NextResponse.json(
      { error: "Something went wrong while placing your order. Please try again." },
      { status: 500 }
    );
  }
}
