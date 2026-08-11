import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function AdminCustomersPage() {
  const supabase = createClient();
  const { data: customers } = await supabase
    .from("profiles")
    .select("id, full_name, phone, created_at")
    .eq("role", "CUSTOMER")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold">Customers</h1>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs uppercase text-muted-foreground">
            <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Phone</th><th className="px-4 py-3">Joined</th></tr>
          </thead>
          <tbody>
            {(customers ?? []).map((c) => (
              <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted">
                <td className="px-4 py-3"><Link href={`/admin/customers/${c.id}`} className="font-medium hover:underline">{c.full_name ?? "—"}</Link></td>
                <td className="px-4 py-3 text-muted-foreground">{c.phone ?? "—"}</td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(c.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
            {(!customers || customers.length === 0) && (
              <tr><td colSpan={3} className="px-4 py-10 text-center text-muted-foreground">No customers yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
