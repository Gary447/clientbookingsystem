# Alta Zenith — Test Version Guide

## 1. Get Stripe test keys (5 min)
1. Sign up free at stripe.com. Stay in **Test mode** (toggle top-right).
2. Developers → API keys → copy the `pk_test_…` and `sk_test_…` keys.

## 2. Put the site online (Vercel, free)
1. Sign in at vercel.com with GitHub.
2. Add New → Project → pick `clientbookingsystem` → branch `claude/lucid-knuth-sgep0h`.
3. Add these Environment Variables:
   - `STRIPE_SECRET_KEY` = sk_test_…
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` = pk_test_…
   - `NEXT_PUBLIC_BASE_URL` = your Vercel link (e.g. https://alta-zenith.vercel.app)
   - `NEXT_PUBLIC_TEST_MODE` = true
4. Deploy. Share the link with staff only.

## 3. Staff test checklist
Test card: **4242 4242 4242 4242**, any future date, any CVC, any postcode.
- [ ] Home page loads on phone + laptop
- [ ] Pricing: switch Monthly/Yearly, prices change
- [ ] Join each plan → Stripe checkout → success page
- [ ] Book: pick session → date → time → details → pay → success page
- [ ] Cancel at checkout → cancel page shows
- [ ] Payments appear in Stripe dashboard (Test mode)

## 4. Edit prices / plans
All prices live in `src/lib/catalog.ts`.

## Optional later: emails + Google Sheets
Fill in the SMTP_*, GOOGLE_* and STRIPE_WEBHOOK_SECRET values from `.env.example`.
