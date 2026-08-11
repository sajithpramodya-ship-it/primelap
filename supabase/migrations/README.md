These files document the migrations already applied to the live PRIME LAP
Supabase project (ref: esxhexvvnirtauccztdc). They were applied via the
Supabase MCP tool during development, so this project doesn't have a local
CLI-tracked migration history yet.

To sync a local migrations folder exactly to the live schema:

    supabase link --project-ref esxhexvvnirtauccztdc
    supabase db pull

Applied so far (in order):
  1. 001_core_schema        — all 26 tables, enums, indexes
  2. 002_rls_policies       — RLS policies + helper functions + signup trigger
  3. 003_lockdown_trigger_fn — revoke public RPC access to signup trigger
  4. 004_seed_demo_data     — brands, categories, 12 products, inventory, inspections
  5. 005_seed_demo_orders   — 15 fictional demo orders
