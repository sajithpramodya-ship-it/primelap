import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Order lookup is intentionally NOT done via a public RLS policy on `orders`
// (that would let anyone enumerate order numbers). Instead this trusted
// server route requires BOTH the order number AND the matching contact
// email/phone before returning anything, and returns only the fields a
// tracking page needs — never the full order or customer profile.
export async function POST(request: Request) {
  const { orderNumber, contact } = await request.json();
  if (!orderNumber || !contact) {
    return NextResponse.json({ error: "Order number and contact are required." }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: order } = await admin
    .from("orders")
    .select("order_number, status, grand_total, created_at, customer_email, customer_phone, items:order_items(product_name, quantity, line_total)")
    .eq("order_number", String(orderNumber).trim())
    .maybeSingle();

  const matches =
    order &&
    (order.customer_email.toLowerCase() === String(contact).trim().toLowerCase() ||
      order.customer_phone === String(contact).trim());

  if (!order || !matches) {
    return NextResponse.json({ error: "No matching order found." }, { status: 404 });
  }

  const { customer_email, customer_phone, ...safeOrder } = order;
  return NextResponse.json({ order: safeOrder });
}
