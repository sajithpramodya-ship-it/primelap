import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatLKR, orderStatusLabel } from "@/lib/utils/format";
import { updateOrderStatus } from "@/lib/actions/admin-orders";

const STATUSES = [
  "PENDING",
  "PAYMENT_PENDING",
  "PAID",
  "PROCESSING",
  "PACKED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "REFUNDED",
];

export default async function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data: order } = await supabase
    .from("orders")
    .select("*, items:order_items(*), payments(*)")
    .eq("id", params.id)
    .maybeSingle();

  if (!order) notFound();

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{order.order_number}</h1>
        <form action={updateOrderStatus.bind(null, order.id)} className="flex items-center gap-2">
          <select
            name="status"
            defaultValue={order.status}
            className="h-9 rounded-lg border border-border bg-background px-3 text-sm"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {orderStatusLabel(s)}
              </option>
            ))}
          </select>
          <button className="h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground">
            Update
          </button>
        </form>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-semibold">Customer</h2>
          <p className="mt-2 text-sm">{order.customer_name}</p>
          <p className="text-sm text-muted-foreground">{order.customer_email}</p>
          <p className="text-sm text-muted-foreground">{order.customer_phone}</p>
          <h3 className="mt-4 text-sm font-medium">Shipping Address</h3>
          <p className="text-sm text-muted-foreground">
            {(order.shipping_address as any)?.line1}, {(order.shipping_address as any)?.city}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-semibold">Items</h2>
          <div className="mt-3 space-y-2 text-sm">
            {order.items.map((item: any) => (
              <div key={item.id} className="flex justify-between">
                <span>
                  {item.product_name} × {item.quantity}
                </span>
                <span>{formatLKR(item.line_total)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-border pt-4 font-semibold">
            <span>Total</span>
            <span>{formatLKR(order.grand_total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
