import { createClient } from "@/lib/supabase/server";
import { formatLKR } from "@/lib/utils/format";

async function getStats() {
  const supabase = createClient();

  const [{ count: productCount }, { count: orderCount }, { count: customerCount }, { data: orders }] =
    await Promise.all([
      supabase.from("products").select("id", { count: "exact", head: true }),
      supabase.from("orders").select("id", { count: "exact", head: true }),
      supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "CUSTOMER"),
      supabase.from("orders").select("grand_total, status").order("created_at", { ascending: false }).limit(200),
    ]);

  const revenue = (orders ?? [])
    .filter((o) => o.status !== "CANCELLED" && o.status !== "REFUNDED")
    .reduce((sum, o) => sum + Number(o.grand_total), 0);
  const pending = (orders ?? []).filter((o) => o.status === "PENDING" || o.status === "PAYMENT_PENDING").length;

  return {
    productCount: productCount ?? 0,
    orderCount: orderCount ?? 0,
    customerCount: customerCount ?? 0,
    revenue,
    pending,
  };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const cards = [
    { label: "Revenue", value: formatLKR(stats.revenue) },
    { label: "Orders", value: stats.orderCount },
    { label: "Products", value: stats.productCount },
    { label: "Customers", value: stats.customerCount },
    { label: "Pending Orders", value: stats.pending },
  ];

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">Live data from your Supabase project.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-xs text-muted-foreground">{c.label}</p>
            <p className="mt-2 text-xl font-bold">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-6 text-sm text-muted-foreground">
        Charts (revenue trend, top products, payment method breakdown) plug into this same data
        layer — see <code>lib/data/</code> — and are the next slice of admin work to build out.
      </div>
    </div>
  );
}
