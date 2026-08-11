/**
 * Creates 10 fictional demo customer accounts via the Supabase Admin Auth
 * API. This can't be done in a plain SQL migration because Supabase Auth
 * manages password hashing and user identity internally.
 *
 * Run locally (never in a deployed environment) with your REAL service
 * role key set in .env.local:
 *
 *   npm run seed
 *
 * All accounts use the password "PrimeLap2026!" — for demo/dev only.
 * Never run this against a production project with real customer data.
 */
import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey || serviceRoleKey.startsWith("placeholder")) {
  console.error(
    "Set NEXT_PUBLIC_SUPABASE_URL and a REAL SUPABASE_SERVICE_ROLE_KEY in .env.local before seeding."
  );
  process.exit(1);
}

const supabase = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const DEMO_CUSTOMERS = [
  "Nimal Perera",
  "Kasun Silva",
  "Amaya Fernando",
  "Ruwan Jayasuriya",
  "Dilani Wickramasinghe",
  "Tharindu Rathnayake",
  "Sanduni Gunasekara",
  "Chamara Bandara",
  "Nadeesha Kumari",
  "Isuru De Silva",
];

async function main() {
  for (const [i, name] of DEMO_CUSTOMERS.entries()) {
    const email = `demo.customer${i + 1}@primelap.test`;
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password: "PrimeLap2026!",
      email_confirm: true,
      user_metadata: { full_name: name },
    });
    if (error) {
      console.error(`✗ ${email}: ${error.message}`);
      continue;
    }
    console.log(`✓ Created ${email} (${data.user?.id})`);
  }
  console.log("\nDone. Demo customers use password: PrimeLap2026!");
}

main();
