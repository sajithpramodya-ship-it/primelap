import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

// DANGER: this client uses the SERVICE ROLE key and bypasses Row Level Security.
// It must NEVER be imported into a Client Component or exposed to the browser.
// Only use it for trusted server-side operations that legitimately need to
// bypass RLS: payment webhook handlers, order total recalculation, admin
// bootstrap scripts, and scheduled jobs.
//
// The `server-only` import above will throw a build error if this file is
// ever accidentally pulled into client-side code.
export function createAdminClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY is not set. Add it to your server environment (never NEXT_PUBLIC_*)."
    );
  }

  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    serviceRoleKey,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
