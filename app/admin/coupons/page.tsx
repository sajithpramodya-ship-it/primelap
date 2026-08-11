import { createClient } from "@/lib/supabase/server";

export default async function AdminCouponsPage() {
  const supabase = createClient();
  const { data: coupons } = await supabase.from("coupons").select("*").order("created_at", { ascending: false });

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold">Coupons</h1>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs uppercase text-muted-foreground">
            <tr><th className="px-4 py-3">Code</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Value</th><th className="px-4 py-3">Used</th><th className="px-4 py-3">Status</th></tr>
          </thead>
          <tbody>
            {(coupons ?? []).map((c) => (
              <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted">
                <td className="px-4 py-3 font-medium">{c.code}</td>
                <td className="px-4 py-3 text-muted-foreground">{c.type}</td>
                <td className="px-4 py-3">{c.value}</td>
                <td className="px-4 py-3">{c.usage_count}{c.usage_limit ? ` / ${c.usage_limit}` : ""}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs ${c.is_active ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                    {c.is_active ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))}
            {(!coupons || coupons.length === 0) && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">No coupons yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
