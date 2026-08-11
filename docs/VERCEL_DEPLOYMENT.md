# Vercel Deployment — PRIME LAP

## 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial PRIME LAP build"
git branch -M main
git remote add origin https://github.com/<you>/primelap.git
git push -u origin main
```

`.gitignore` already excludes `node_modules`, `.next`, and `.env.local` —
double check no secrets are committed before pushing.

## 2. Import into Vercel

1. [vercel.com/new](https://vercel.com/new) → Import your `primelap` repo.
2. Framework preset: **Next.js** (auto-detected).
3. Don't deploy yet — add environment variables first (next step).

## 3. Add environment variables

In Project Settings → Environment Variables, add (for Production, Preview,
and Development as appropriate):

| Key | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://esxhexvvnirtauccztdc.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_mIr1rmyR7lzJa9mPdH7i3Q_DD8IoLaW` |
| `SUPABASE_SERVICE_ROLE_KEY` | *(from Supabase dashboard — keep secret)* |
| `NEXT_PUBLIC_SITE_URL` | `https://<your-vercel-domain>` |
| `PAYMENT_GATEWAY_API_KEY` / `_SECRET` / `PAYMENT_WEBHOOK_SECRET` | *(leave blank until a card gateway is chosen)* |
| `KOKO_API_KEY` / `_SECRET` / `_WEBHOOK_SECRET` | *(leave blank until KOKO credentials are available)* |
| `MINTPAY_API_KEY` / `_SECRET` / `_WEBHOOK_SECRET` | *(leave blank until Mintpay credentials are available)* |

## 4. Deploy

Click Deploy. Vercel will run `npm install` and `npm run build`
automatically — this exact build has already been verified to pass both
`npm run lint` and `npm run build` with zero errors in this project.

## 5. Configure your production domain

Project Settings → Domains → add your custom domain, then update
`NEXT_PUBLIC_SITE_URL` to match and redeploy.

## 6. Configure Supabase redirect URLs

Back in Supabase → Authentication → URL Configuration, add your final
production domain to **Site URL** and **Redirect URLs** so email
confirmation/password reset links work correctly.

## 7. Configure payment webhooks

Once a real payment gateway (Card), KOKO, and/or Mintpay are configured
with real credentials, point each provider's webhook settings at:

```
https://<your-domain>/api/payments/webhook/card
https://<your-domain>/api/payments/webhook/koko
https://<your-domain>/api/payments/webhook/mintpay
```

These routes already exist, log every incoming webhook to
`payment_webhooks`, and are wired to call `provider.handleWebhook()` — see
`docs/PAYMENTS.md`.

## 8. Test production

After deploying, verify at minimum:

- [ ] Homepage loads with real product data
- [ ] `/shop` filters and pagination work
- [ ] A product page renders its inspection report
- [ ] Add to cart → checkout → COD order → confirmation page works end-to-end
- [ ] `/admin/login` rejects a non-staff account and accepts your SUPER_ADMIN account
- [ ] `/admin/dashboard` shows live counts matching your Supabase data
- [ ] Light/dark mode toggle persists across a reload
