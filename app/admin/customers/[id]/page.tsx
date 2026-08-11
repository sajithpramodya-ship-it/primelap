import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatLKR, orderStatusLabel } from "@/lib/utils/format";

export default async function AdminCustomerDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data: customer } = await supabase.from("profiles").select("*").eq("id", params.id).maybeSingle();
  if (!customer) notFound();

  const { data: orders } = await supabase
    .from("orders")
    .select("order_number, status, grand_total, created_at")
    .eq("user_id", params.id)
    .order("created_at", { ascending: false });

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold">{customer.full_name ?? "Customer"}</h1>
      <p className="text-sm text-muted-foreground">{customer.phone}</p>

      <h2 className="mt-8 mb-4 font-semibold">Orders</h2>
      <div className="space-y-2">
        {(orders ?? []).map((o) => (
          <div key={o.order_number} className="flex justify-between rounded-xl border border-border bg-surface p-4 text-sm">
            <span>{o.order_number}</span>
            <span>{formatLKR(o.grand_total)}</span>
            <span className="text-muted-foreground">{orderStatusLabel(o.status)}</span>
          </div>
        ))}
        {(!orders || orders.length === 0) && <p className="text-sm text-muted-foreground">No orders yet.</p>}
      </div>
    </div>
  );
}
