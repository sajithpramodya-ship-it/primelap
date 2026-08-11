import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatLKR, orderStatusLabel } from "@/lib/utils/format";

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // RLS already scopes this to the signed-in user's own orders (or staff).
  const { data: order } = await supabase
    .from("orders")
    .select("*, items:order_items(*)")
    .eq("id", params.id)
    .maybeSingle();

  if (!order) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 md:px-6">
      <h1 className="text-2xl font-bold">{order.order_number}</h1>
      <p className="mt-1 text-sm text-primary">{orderStatusLabel(order.status)}</p>

      <div className="mt-8 space-y-2 rounded-2xl border border-border bg-surface p-6 text-sm">
        {order.items.map((item: any) => (
          <div key={item.id} className="flex justify-between">
            <span>
              {item.product_name} × {item.quantity}
            </span>
            <span>{formatLKR(item.line_total)}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-border pt-4 font-semibold">
          <span>Total</span>
          <span>{formatLKR(order.grand_total)}</span>
        </div>
      </div>
    </div>
  );
}
