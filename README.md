# PRIME LAP

**"From our hands to yours — excellence guaranteed"**

A full-stack e-commerce platform for a premium refurbished/inspected laptop
business, built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and
Supabase (PostgreSQL, Auth, Storage, Row Level Security).

---

## 1. Project Overview

PRIME LAP sells professionally inspected HP, Dell, and Lenovo laptops
across Business, Student, and Premium lines. The platform's core brand
differentiator is the **PRIME LAP Inspection Report** — a per-product,
admin-configurable, 12-point hardware check shown transparently to every
customer, alongside a plain-language condition grading system (PRIME A+ /
A / B / C).

## 2. Architecture

- **Frontend:** Next.js 14 App Router, React 18, TypeScript, Tailwind CSS
- **Backend:** Next.js Server Components, Server Actions, Route Handlers
- **Database:** Supabase PostgreSQL (26 tables, fully normalized, indexed)
- **Auth:** Supabase Auth (email/password now; Google/Apple/MFA architected)
- **Storage:** Supabase Storage (bucket setup documented, upload UI pending)
- **Security:** Row Level Security on every table, server-side role checks
  in middleware, server-side price recalculation at checkout, audit logging
- **Hosting:** Vercel (no Docker/VPS/permanent server required)

See `docs/` for full setup and deployment instructions.

## 3. Project Structure

```
app/                  Next.js App Router — pages, layouts, API routes
  admin/              Staff-only dashboard (protected by middleware + RLS)
  api/                 checkout, cart, order tracking, payment webhooks, auth
  (storefront routes)  shop, product, collections, cart, checkout, account…
components/
  ui/                 Button, Badge — small reusable primitives
  layout/             Header, Footer, Logo, ThemeProvider/Toggle
  products/           ProductCard
  cart/               AddToCartForm, CartLineItem
  admin/              ProductFormFields
lib/
  supabase/           browser / server / admin (service-role) clients
  payments/           PaymentProvider interface, registry, 4 providers
  data/                server-side data access (products, etc.)
  actions/            server actions (cart, admin-orders, admin-products)
  validation/         Zod schemas (checkout, product)
  utils/              formatting, order numbers, cn()
types/database.ts     Generated from the LIVE Supabase schema
supabase/
  migrations/         Reference copies of applied migrations
  seed/seed.ts         Creates demo customer auth accounts
docs/                 Setup, deployment, and payments documentation
middleware.ts         Session refresh + server-side /admin/* protection
```

## 4. Local Development

```bash
npm install
cp .env.example .env.local
# Fill in SUPABASE_SERVICE_ROLE_KEY from your Supabase dashboard
npm run dev
```

Visit `http://localhost:3000`.

## 5. Supabase Setup

This project already has a live Supabase project provisioned
(`primelap`, `ap-southeast-1`) with the full schema, RLS policies, and demo
product/order data applied. See **`docs/SUPABASE_SETUP.md`** for full
details, including how to create your first `SUPER_ADMIN` account and how
to re-run this setup against a different project.

## 6. Seed Data

Products, brands, categories, inventory, inspection reports, and demo
orders are already seeded directly in the database (12 products, 15
orders). To additionally create 10 fictional demo **customer accounts**
(requires Supabase Auth's admin API):

```bash
npm run seed
```

## 7. Build & Production

```bash
npm run lint    # verified clean
npm run build   # verified: all 38 routes compile successfully
npm run start
```

## 8. Vercel Deployment

See **`docs/VERCEL_DEPLOYMENT.md`**.

## 9. Environment Variables

See **`.env.example`** for the full list, pre-filled with this project's
real Supabase URL/publishable key. Service role key and all payment
secrets must be added separately and are never committed.

## 10. Admin Setup

No public admin registration page exists (by design). To create your first
admin:

1. Sign up normally at `/signup`.
2. In Supabase SQL Editor: `update profiles set role = 'SUPER_ADMIN' where id = '<user-id>';`
3. Sign in at `/admin/login`.

Full RBAC roles: `SUPER_ADMIN`, `ADMIN`, `MANAGER`, `INVENTORY_MANAGER`,
`SALES_MANAGER`, `CUSTOMER_SUPPORT`, `MARKETING_MANAGER`, `VIEWER`. The
`role` enum and `is_staff()`/`is_super_admin()` helper functions are the
single source of truth — enforced in RLS policies AND in `middleware.ts`,
not just hidden UI.

## 11. Payment Setup

See **`docs/PAYMENTS.md`**. Cash on Delivery is fully working. Card, KOKO,
and Mintpay/YMint Pay are built as real architectural scaffolds that
explicitly report `NOT CONFIGURED` rather than faking success, per the
project's explicit requirement not to invent payment API endpoints.

## 12. Security

- RLS enabled and policies applied on all 26 tables (verified against
  Supabase's security advisor)
- `/admin/*` protected server-side in `middleware.ts` by real database role
  — not hidden buttons
- Checkout recalculates all prices server-side from the database
  (`app/api/checkout/route.ts`) — the browser is never trusted for amounts
- Coupon codes are validated and their discount recomputed entirely
  server-side (active/date range/min order/usage limits all re-checked
  against the database, never trusting a discount figure from the client)
- Order tracking (`/track-order`) requires order number **and** matching
  email/phone via a dedicated server route — never exposed through open RLS
  that would let order numbers be enumerated
- Service-role Supabase client is `server-only` — a build-time guard, not
  just a convention — and is never imported into client code
- Card numbers/CVV/PINs are never collected or stored anywhere in this
  codebase
- Security headers + CSP configured in `next.config.js`
- Every admin order/product mutation writes to `audit_logs`

## 13. Known Limitations

- **Card, KOKO, Mintpay are not connected to real gateways** — see
  `docs/PAYMENTS.md`. This is intentional, not an oversight.
- **Product image upload UI** accepts direct URLs; wiring the admin form to
  Supabase Storage's upload API is the next slice of work.
- **Runtime rendering against the live Supabase database was not verified
  from within the build sandbox** — its network egress only allows
  npm/GitHub, not `supabase.co`. `npm run lint` and `npm run build` (type
  checking, static generation of all 38 routes) both passed cleanly, and
  the code paths were written and reviewed against the real, live schema,
  but full click-through QA (guest/customer/admin flows) should be your
  first step after deploying to Vercel or running `npm run dev` with real
  network access.
- **Full admin RBAC granularity** (the exact permission matrix per role
  beyond "staff vs not staff") is defined at the database enum level but
  not yet enforced with per-permission checks in every admin route — the
  current admin area is staff-or-not, with the role hierarchy in place to
  extend into per-permission checks next.
- Reports/charts on the admin dashboard show live counts and revenue but
  not yet the fuller trend charts (revenue over time, top products) called
  for in the original spec.
- Notification architecture (email/SMS/WhatsApp on order events) is
  referenced but not implemented — no provider was specified.
- Product review **submission** UI isn't built yet — the `reviews` table,
  RLS, and admin moderation list exist, but customers can't yet submit a
  review from the product page.

## 14. Production Checklist

- [x] No secrets committed to Git (`.gitignore` covers `.env.local`)
- [x] No service-role key in the browser bundle (`server-only` enforced)
- [x] No hardcoded admin password
- [x] RLS enabled on every table
- [x] `/admin/*` protected server-side (middleware + RLS, not just UI)
- [x] Input validation (Zod) on checkout and product forms
- [ ] Payment webhooks verified — architecture is ready; real signature
      verification needs real gateway credentials (not yet available)
- [x] Order totals recalculated server-side
- [x] Order access protected (owner-or-staff via RLS; guest tracking via a
      dedicated matched-lookup route)
- [x] Audit logs on order status changes and product create/update
- [x] Security headers + CSP configured
- [x] Custom error/404 pages implemented
- [ ] Full click-through QA across guest/customer/staff roles — pending
      real network access (see Known Limitations)

This is not claimed to be "100% secure" — see Known Limitations above for
an honest account of what remains.
