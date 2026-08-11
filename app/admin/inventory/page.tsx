import { createClient } from "@/lib/supabase/server";

export default async function AdminInventoryPage() {
  const supabase = createClient();
  const { data: inventory } = await supabase
    .from("inventory")
    .select("quantity_available, quantity_reserved, low_stock_threshold, product:products(name, sku)")
    .order("quantity_available", { ascending: true })
    .limit(100);

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold">Inventory</h1>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs uppercase text-muted-foreground">
            <tr><th className="px-4 py-3">Product</th><th className="px-4 py-3">SKU</th><th className="px-4 py-3">Available</th><th className="px-4 py-3">Reserved</th><th className="px-4 py-3">Status</th></tr>
          </thead>
          <tbody>
            {(inventory ?? []).map((row: any, i: number) => (
              <tr key={i} className="border-b border-border last:border-0 hover:bg-muted">
                <td className="px-4 py-3 font-medium">{row.product?.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{row.product?.sku}</td>
                <td className="px-4 py-3">{row.quantity_available}</td>
                <td className="px-4 py-3">{row.quantity_reserved}</td>
                <td className="px-4 py-3">
                  {row.quantity_available === 0 ? (
                    <span className="rounded-full bg-danger/10 px-2 py-0.5 text-xs text-danger">Out of stock</span>
                  ) : row.quantity_available <= row.low_stock_threshold ? (
                    <span className="rounded-full bg-warning/10 px-2 py-0.5 text-xs text-warning">Low stock</span>
                  ) : (
                    <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs text-success">In stock</span>
                  )}
                </td>
              </tr>
            ))}
            {(!inventory || inventory.length === 0) && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">No inventory records yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
