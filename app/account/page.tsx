import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatLKR, orderStatusLabel } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";

export default async function AccountPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  const { data: orders } = await supabase
    .from("orders")
    .select("order_number, status, grand_total, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Account</h1>
          <p className="mt-1 text-sm text-muted-foreground">{profile?.full_name ?? user.email}</p>
        </div>
        <form action="/api/auth/signout" method="post">
          <Button variant="outline" type="submit">
            Sign Out
          </Button>
        </form>
      </div>

      <h2 className="mt-10 mb-4 font-semibold">Order History</h2>
      {!orders || orders.length === 0 ? (
        <p className="text-sm text-muted-foreground">No orders yet.</p>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <Link
              key={o.order_number}
              href={`/order/confirmation?order=${o.order_number}`}
              className="flex items-center justify-between rounded-xl border border-border bg-surface p-4 text-sm hover:bg-muted"
            >
              <div>
                <p className="font-medium">{o.order_number}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(o.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatLKR(o.grand_total)}</p>
                <p className="text-xs text-primary">{orderStatusLabel(o.status)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
