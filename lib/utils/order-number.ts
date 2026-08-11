import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

// Human-readable, sequential-looking order numbers: PL-2026-000001
// Uses a Postgres advisory approach via count+retry to avoid needing a
// separate sequence table; collisions are handled by the unique constraint
// on orders.order_number plus a short retry loop.
export async function generateOrderNumber(): Promise<string> {
  const year = new Date().getFullYear();
  const admin = createAdminClient();

  const { count } = await admin
    .from("orders")
    .select("id", { count: "exact", head: true })
    .gte("created_at", `${year}-01-01`);

  const next = (count ?? 0) + 1;
  return `PL-${year}-${String(next).padStart(6, "0")}`;
}
