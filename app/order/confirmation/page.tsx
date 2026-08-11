import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatLKR, orderStatusLabel } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: { order?: string };
}) {
  const orderNumber = searchParams.order;
  const supabase = createClient();

  const order = orderNumber
    ? (
        await supabase
          .from("orders")
          .select("*, items:order_items(*)")
          .eq("order_number", orderNumber)
          .maybeSingle()
      ).data
    : null;

  if (!order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center md:px-6">
        <h1 className="text-2xl font-bold">Order not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We couldn&apos;t find that order. Check your order number and try again.
        </p>
        <Link href="/track-order" className="mt-6 inline-block">
          <Button>Track an Order</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center md:px-6">
      <CheckCircle2 className="mx-auto text-success" size={56} />
      <h1 className="mt-4 text-2xl font-bold">Order placed successfully</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Thank you — your order <span className="font-semibold text-foreground">{order.order_number}</span> has
        been received and is <span className="font-medium">{orderStatusLabel(order.status)}</span>.
      </p>

      <div className="mt-8 rounded-2xl border border-border bg-surface p-6 text-left">
        <div className="space-y-2 text-sm">
          {order.items.map((item: any) => (
            <div key={item.id} className="flex justify-between">
              <span>
                {item.product_name} × {item.quantity}
              </span>
              <span>{formatLKR(item.line_total)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-1 border-t border-border pt-4 text-sm text-muted-foreground">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatLKR(order.subtotal)}</span>
          </div>
          {order.discount_total > 0 && (
            <div className="flex justify-between text-success">
              <span>Discount {order.coupon_code ? `(${order.coupon_code})` : ""}</span>
              <span>-{formatLKR(order.discount_total)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Delivery</span>
            <span>{formatLKR(order.shipping_total)}</span>
          </div>
        </div>
        <div className="mt-3 flex justify-between border-t border-border pt-3 font-semibold">
          <span>Total</span>
          <span>{formatLKR(order.grand_total)}</span>
        </div>
      </div>

      <Link href="/shop" className="mt-8 inline-block">
        <Button variant="outline">Continue Shopping</Button>
      </Link>
    </div>
  );
}
