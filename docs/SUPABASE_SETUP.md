# Supabase Setup — PRIME LAP

This project's Supabase backend already exists and is fully migrated:

- **Project:** `primelap`
- **Region:** `ap-southeast-1` (Singapore)
- **Project ref:** `esxhexvvnirtauccztdc`
- **URL:** `https://esxhexvvnirtauccztdc.supabase.co`
- **Plan:** Free tier ($0/month)

It was created directly in your Supabase organization
(`sajithpramodya@gmail.com's Org`) and already has:

- The full schema (26 tables) applied as migrations
- Row Level Security enabled and policies applied on every table
- Demo data seeded: 3 brands, 3 categories, 12 products (with inventory and
  inspection reports), 15 demo orders

If you're continuing on a **different** Supabase project, or setting this up
from scratch, follow the steps below.

## 1. Create a project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) → New Project.
2. Choose a region close to your customers (e.g. `ap-southeast-1` for Sri Lanka).
3. Wait for provisioning (~2 minutes).

## 2. Get your API credentials

Project Settings → API:

- **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- **anon / publishable key** → `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (server-only, never
  commit this or prefix it with `NEXT_PUBLIC_`)

## 3. Run the migrations

The schema lives as three migrations already applied to this project:

- `001_core_schema` — all 26 tables, enums, indexes
- `002_rls_policies` — RLS + `is_staff()`/`is_super_admin()` helpers +
  auto-profile-on-signup trigger
- `003_lockdown_trigger_fn` — revokes public RPC access to the signup trigger

If setting up a fresh project, apply these with the Supabase CLI:

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

(Migration SQL is reproduced in this repo's `supabase/migrations/` folder
for reference — see NOTE below.)

> **Note:** because this project was built via the Supabase MCP tool inside
> this session rather than a local CLI workflow, the migration files in
> `supabase/migrations/` are provided for documentation/portability, but the
> live project's actual migration history is tracked in Supabase directly.
> Run `supabase db pull` after linking to sync a local migrations folder
> exactly to the live schema.

## 4. Seed demo data

Product/order/brand/category seed data is already applied via SQL directly
(see migration history in the dashboard). To (re)create the 10 fictional
demo **customer accounts** (which need Supabase Auth's admin API, not plain
SQL), run:

```bash
npm run seed
```

This requires a real `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` — get it
from Project Settings → API.

## 5. Configure Auth

Authentication → URL Configuration:

- **Site URL:** your production URL (e.g. `https://primelap.vercel.app`)
- **Redirect URLs:** add your production URL and `http://localhost:3000`

Authentication → Providers → Email is enabled by default. Google/Apple
OAuth and MFA are architected for (see `app/login`, `app/signup`) but not
enabled — turn them on here when you're ready and no app code changes are
needed beyond adding the provider buttons.

## 6. Configure Storage (for product images)

Storage → Create a new bucket, e.g. `product-images`, set to **public**
read access with a policy restricting writes to staff. Product image
upload UI (`admin/products/[id]`) currently accepts direct URLs — wiring
it to Storage upload is the next slice of admin work.

## 7. Create your first SUPER_ADMIN

Admin accounts are never created through a public form. To create the
first one:

1. Sign up a normal account at `/signup`, or create one directly in
   Authentication → Users → Add User.
2. In the SQL Editor, run:

```sql
update profiles set role = 'SUPER_ADMIN' where id = '<the user''s auth.users id>';
```

3. Sign in at `/admin/login` with that account.

## 8. Regenerate TypeScript types after schema changes

```bash
supabase gen types typescript --project-id esxhexvvnirtauccztdc > types/database.ts
```

(Or use the Supabase MCP tool's `generate_typescript_types` if working in
an environment with it available.)
