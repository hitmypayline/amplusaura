# Amplus Aura / Aura Global TV — Workflow Guide

## 1. Domain Routing Architecture

One Next.js app serves both domains from `app/page.tsx` and `app/layout.tsx` using the incoming `host` header:

| Domain | Rendered Page | Component | Metadata & Icon |
| :--- | :--- | :--- | :--- |
| `www.auraglobaltv.com` | Draft Day Tickets & Sponsorships | `components/tickets/tickets-landing.tsx` | `Aura Global TV \| Entertainment for US by US` + `public/aura-icon.png` |
| `www.amplusaura.com` | Original Creator Vault | `components/home/home-view.tsx` | `Amplus Aura \| Welcome to the Upgrade` + `public/amplus-icon.png` |
| `/home` (any domain) | Original Creator Vault | `app/home/page.tsx` | Matches host header |

### Vercel Domain Settings
- `www.auraglobaltv.com` → **Production** (no redirect)
- `auraglobaltv.com` → **308 Redirect** to `www.auraglobaltv.com`
- `www.amplusaura.com` → **Production** (no redirect)
- `amplusaura.com` → **308 Redirect** to `www.amplusaura.com`

---

## 2. Adding Affiliate Links (e.g., 40 New Links Order)

### Step 1: Create Tracking Codes in Universe
1. Open **Universe Dashboard → My Events → Unfinished Business Draft Day Celebrity Basketball Game → Manage**.
2. Go to **Promote → Affiliate Tracking**.
3. Use **+ Add code** (or **Import from CSV** for bulk lists like 40 names).
4. Keep codes lowercase, no spaces (e.g., `blocco`, `coachjeffries`, `konfuzionhoops`).

### Step 2: Add Slugs to `next.config.ts`
Add every new code to the `AFFILIATE_CODES` array in `next.config.ts`:

```ts
const AFFILIATE_CODES = [
  "blocco",
  "khadijah",
  "dlo",
  "legends",
  "wizskins",
  "blacksamm",
  "coachjeffries",
  "konfuzionhoops",
  "breyonce",
]
```

Each entry automatically creates a redirect: `/${code}` → `/?ref=${code}`.

`app/page.tsx` passes `refCode` into `TicketsLanding`, which forwards `ref=${refCode}` into both the inline Universe widget (`data-state`) and the in-page `embed2.js` checkout link.

### Step 3: Tracking Sales
- Inside **Universe**: **Dashboard → Sources** or **Reports → Orders Report** (filter by **Referral code**).
- Note: Always test at least 1 order through a branded link (e.g., `https://www.auraglobaltv.com/blocco`) to confirm Universe records the `ref` parameter inside the embed.

---

## 3. Stripe & Apple Pay Workflow (`amplusaura.com`)

- Checkout component: `components/home/subscription-modal.tsx` (`Elements` + `ExpressCheckoutElement`).
- API endpoints:
  - `app/api/checkout/create-intent/route.ts` — creates PaymentIntent with `automatic_payment_methods: { enabled: true }`.
  - `app/api/checkout/confirm/route.ts` — records purchase (skips test-card confirm when already `succeeded` / `processing`).
  - `app/api/webhooks/stripe/route.ts` — handles `payment_intent.succeeded`.
- Required environment variables (in `.env`, `.env.local`, and **Vercel → Settings → Environment Variables**):
  - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
  - `STRIPE_SECRET_KEY`
  - `STRIPE_WEBHOOK_SECRET`
  - `DATABASE_URL`
  - `JWT_SECRET`
  - `NEXT_PUBLIC_APP_URL`
- Stripe Dashboard checks:
  - **Settings → Payments → Payment methods → Default (Your platform account):** Apple Pay & Google Pay enabled.
  - **Settings → Payments → Payment method domains:** `amplusaura.com`, `www.amplusaura.com`, `auraglobaltv.com`, `www.auraglobaltv.com`, `www.universe.com` enabled.

---

## 4. Real Page View Counter (`amplusaura.com`)

- Endpoint: `app/api/views/route.ts` (`GET` / `POST`).
- Table: `page_views` (defined in `lib/db/schema.ts`, auto-created if missing).
- Baseline: starts at `987,000` (`BASE_VIEWS = 987000`) and increments by `+1` on each visit.

---

## 5. Verification & Deployment

Run before pushing any change:

```powershell
npx tsc --noEmit
npx eslint <changed-files>
```

Deploy by committing and pushing to `origin/main` — Vercel builds and deploys automatically.
Always redeploy on Vercel after changing any `NEXT_PUBLIC_*` environment variable.
