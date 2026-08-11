# Payments — Status

| Provider | Implemented | Configured | Notes |
|---|---|---|---|
| **Cash on Delivery (COD)** | ✅ Yes | ✅ Yes | Fully working end-to-end. No external gateway needed — order is created `PENDING`, staff mark it `PAID` after courier collects cash. |
| **Card** | 🏗️ Architecture only | ❌ NOT CONFIGURED | No specific gateway (Stripe/PayHere/etc.) or credentials were provided. `CardProvider` throws `NotConfiguredError` on every method. |
| **KOKO** | 🏗️ Architecture only | ❌ NOT CONFIGURED | No official KOKO merchant API documentation or credentials were provided. No endpoints are invented. `KokoProvider` throws `NotConfiguredError`. |
| **Mintpay / YMint Pay** | 🏗️ Architecture only | ❌ NOT CONFIGURED | Same as KOKO — no official docs/credentials, no invented endpoints. `MintpayProvider` throws `NotConfiguredError`. |

## Why Card/KOKO/Mintpay aren't implemented

Per the project requirements: **do not invent payment API endpoints, and
do not pretend an unconfigured provider is working.** Building working code
against fictional endpoints would be actively dangerous — it would look
finished while silently failing or, worse, appearing to succeed without
ever charging or verifying a real payment.

## What IS built

- `lib/payments/PaymentProvider.ts` — the shared interface every provider
  implements (`createPayment`, `verifyPayment`, `getPaymentStatus`,
  `handleWebhook`, `refundPayment`, `cancelPayment`).
- `lib/payments/registry.ts` — a single place that maps a provider ID to
  its implementation. Checkout and admin code only ever talk to this
  registry, never to a specific gateway's SDK.
- `app/api/payments/webhook/[provider]/route.ts` — one route handling all
  four providers, logging every webhook attempt to `payment_webhooks`
  before doing anything else, and only calling `provider.handleWebhook()`
  if that provider `isConfigured`.
- `payment_providers` table + `/admin/settings` — shows enabled/configured
  status per provider without ever exposing secret keys to the browser.
- Checkout (`app/checkout/page.tsx`) already disables Card/KOKO/Mintpay in
  the UI and only allows selecting COD, with a clear "Not configured" label
  next to the others.

## Activating a provider later

1. Choose a real gateway (for Card) and obtain real API credentials.
2. Set the relevant env vars (`.env.example` lists exactly which ones).
3. Implement the six interface methods in that provider's file against the
   gateway's **real, documented** API — nothing else in the app needs to
   change. `provider.isConfigured` will automatically flip to `true` once
   the env vars are set, which automatically re-enables it in the checkout
   UI and admin settings page.
4. Point the gateway's webhook configuration at
   `/api/payments/webhook/<provider>`.
5. Test with the gateway's sandbox/test credentials before going live.

## Security notes already in place

- Card numbers, CVVs, and PINs are never collected or stored anywhere in
  this codebase — only hosted/tokenized checkout flows are architected for.
- All order totals are recalculated server-side from the database in
  `app/api/checkout/route.ts` — the browser-submitted cart is never trusted
  for pricing.
- Every webhook attempt is logged (`payment_webhooks`) before signature
  verification, so failed/rejected attempts are still auditable.
- `SUPABASE_SERVICE_ROLE_KEY` and all payment secrets are server-only and
  never reach the browser bundle (`lib/supabase/admin.ts` uses the
  `server-only` package to enforce this at build time).
