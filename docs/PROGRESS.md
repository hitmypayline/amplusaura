# Amplus Aura / Aura Global TV — Project Progress

Last updated: `2027-01-02`

## 1. Completed Work (Start to End)

### Multi-Domain Architecture (`app/page.tsx` & `app/layout.tsx`)
- Configured server-side host-based routing in `app/page.tsx`:
  - `amplusaura.com` / `www.amplusaura.com` → renders the original `HomeView` (Creator Vault).
  - `auraglobaltv.com` / `www.auraglobaltv.com` (and localhost / preview) → renders `TicketsLanding` (Draft Day ticketing page).
- Preserved original `HomeView` at `/home` (`app/home/page.tsx`).
- Implemented dynamic `generateMetadata()` in `app/layout.tsx` so each domain gets its own title, description, Open Graph preview, and favicon:
  - `amplusaura.com`: Title `Amplus Aura | Welcome to the Upgrade`, transparent chrome logo icon (`public/amplus-icon.png`, `public/amplus-apple-icon.png`).
  - `auraglobaltv.com`: Title `Aura Global TV | Entertainment for US by US`, transparent gold globe icon (`public/aura-icon.png`, `public/aura-apple-icon.png`).
- Removed default `app/favicon.ico`.

### Draft Day Ticketing Page — `auraglobaltv.com` (`components/tickets/`)
- Created `components/tickets/tickets-data.ts` and `components/tickets/tickets-landing.tsx`.
- Built **auto-opening event poster pop-up modal**:
  - Top bar: transparent **Amplus Aura × Marcus Heir Jordan** HD logos (`unoptimized`, brightened) + `PRESENTS`.
  - Center: uncropped Draft Day flier poster (`public/draft-day-poster.jpg`).
  - Below flier: **The MonSTARRS vs The League** transparent logo, bright white **`JANUARY 23RD, 2027 • 5-9 PM | GLENDALE COMMUNITY CENTER`**, **`11901 Glendale Blvd, Bowie, MD`**.
  - Action: transparent chrome/purple **`GET TICKETS →`** PNG button (`public/logos/get-tickets.png`) + clickable **Powered by universe | a ticketmaster® company**.
  - Responsive: fits on one mobile screen with clean bottom padding and `4px` left/right spacing; balanced on desktop.
  - Direct checkout: clicking **GET TICKETS** closes the modal and triggers Universe's in-page checkout overlay directly.
- Built **main page hero** matching the client's video/screenshots:
  - Top bar with uncropped **Draft Day** logo (`public/logos/draft-day-main.png`), **Aura Global TV** link, **Amplus Aura** logo (`https://www.amplusaura.com`), **Get Tickets** button, and **Original Page** button.
  - Centered order: **Draft Day (2nd Annual Celebrity Charity Game)** logo → `HOSTED BY` → **Marcus Heir Jordan** logo → clear **XXIII** logo (`public/logos/xxiii.png`).
  - Equal-size 3-panel player grid: **Nasir Core** (tight `3:4` crop showing face + basketball), **Marcus Jordan** (clean image without AI badge), **Rob Colon**.
  - Transparent **Lance Stephenson** cutout cleanly below the grid (no text covering his body).
  - **Unfinished Business** transparent logo below Lance.
  - **The MonSTARRS vs The League** logo with gold-glow matchup names (**Nasir Core** | **Lance Stephenson**).
  - Event date/time/venue/address + **`GET TICKETS →`** button scrolling to `#tickets-section`.
- Added **The Showdown** section with exact wording and gold glow on `5-on-5 showdown`, `Nasir Core`, `Lance Stephenson`, `Rob Colon`, `Whit3 Iverson`, and `Amplus`.
- Added **The Vision Behind Draft Day** section (compact, pure transparent, no purple box/glow):
  - Larger transparent portrait (`public/players/amplus-aura-portrait.png`).
  - Smaller description text (`text-[11px]`).
  - Centered transparent **DISCOVER** (`public/logos/discover-chrome.png`) + **AMPLUS AURA — WELCOME TO THE UPGRADE** (`public/logos/amplus-aura-upgrade.png`) link with tiny chrome arrow (`↗`) pointing to `https://www.amplusaura.com`.
- Built **Tickets & Sponsorships** section:
  - 6 expandable category rows (`General admission`, `VIP courtside access`, `Meet & greet passes`, `Memorabilia`, `Vendor booths`, `Sponsorship packages`) covering all 16 ticket tiers (with **Sponsorship Bronze** showing no price).
  - Each tier's **Buy Ticket** button triggers Universe's in-page `embed2.js` checkout overlay.
  - Kept the Universe inline ticket widget (`#universe-widget`) visible below the category rows.
  - Added blue Universe/Ticketmaster attribution (`universe | a ticketmaster® company`).
- Added **Aura Global TV** footer:
  - Grouped the 3 gold globe logos (**Aura Global TV** top center, **Aura Global Music** bottom left, **Aura Global Sports** bottom right).
  - Updated text to *"Aura Global TV is a minority-owned television network covering sports, music, business and entertainment. For the community. By the community. In the community."*
  - Added **Amplus Aura Global** globe logo (`public/logos/amplus-aura-global.jpg`).
  - Added Universe/Ticketmaster policy links.
- Restored **ticket summary modal** (`selectedTier`) with `Powered by universe a ticketmaster® company`.

### Affiliate Tracking & Redirects (`next.config.ts`)
- Created 9 tracking codes in **Universe → Promote → Affiliate Tracking** (`blocco`, `khadijah`, `dlo`, `legends`, `wizskins`, `blacksamm`, `coachjeffries`, `konfuzionhoops`, `breyonce`).
- Added 9 redirect rules in `next.config.ts` forwarding `/${code}` → `/?ref=${code}` so visitors land on `auraglobaltv.com` first.
- Updated `app/page.tsx` to read `searchParams.ref` on the server and pass `refCode` into `TicketsLanding`.
- Forwarded `ref=${refCode}` into both the Universe inline widget `data-state` and the `embed2.js` checkout trigger URL.

### Original Page — `amplusaura.com` (`components/home/`)
- Replaced all `swagsxn` text across `hero-header.tsx`, `media-catalog.tsx`, `profile-avatar.tsx`, and `video-modal.tsx` with **Amplus Aura**.
- Replaced the hero heading with the transparent chrome logo (`public/logos/amplus-aura-chrome.png`) and removed the `PRO` badge.
- Removed the circular `<ProfileAvatar />` from the hero.
- Placed the smaller chrome **AMPLUS AURA** logo under the views pill and shifted the social icons + views + logo lower above `"Scroll to unlock vault"`.
- Updated all 5 social links:
  - Email: `mailto:Amplus@auraglobaltv.com`
  - Instagram: `https://www.instagram.com/amirandace_?cnvx=eXZiN2Rqa3hweGRw&utm_source=qr`
  - YouTube: `https://youtube.com/@amirandace?si=ybj4E8DLIpYBluZv`
  - TikTok: `https://www.tiktok.com/@amirandace?_r=1&_t=ZP-9CZUG4Xulhe`
  - Spotify: `https://open.spotify.com/artist/2VGP1rTUtke2n33PD7lGsV?si=v82iXimsSt-wsFX5QIosAA`
- Added **real Postgres-backed page view counter**:
  - Created `app/api/views/route.ts` (`GET`/`POST`) and `pageViews` table in `lib/db/schema.ts`.
  - Starts at **`987,000`** (`BASE_VIEWS = 987000`) and increments by `+1` on each visit.
- Improved background video autoplay (`components/home/video-background.tsx` + WebKit play-button hide CSS in `app/globals.css`).

### Stripe Live Keys & Apple Pay (`components/home/subscription-modal.tsx`)
- Integrated real **Stripe `Elements` + `ExpressCheckoutElement`** (`applePay: "always"`, `googlePay: "always"`) while keeping the existing checkout modal layout.
- Updated `app/api/checkout/confirm/route.ts` to skip re-confirming with the test card when a PaymentIntent is already `succeeded` or `processing`.
- Updated `.env` and `.env.local` with the client's live Stripe keys (`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`).
- Enabled **Apple Pay** & **Google Pay** in Stripe Dashboard (`Your platform account` default config).
- Added & enabled all 5 domains in Stripe **Payment method domains**:
  - `www.auraglobaltv.com`, `auraglobaltv.com`, `amplusaura.com`, `www.amplusaura.com`, `www.universe.com`.
- Confirmed **Apple Pay is showing live** for the client.

---

## 2. Current Status
- Both domains (`auraglobaltv.com` and `amplusaura.com`) are configured and live via Vercel.
- All code changes pass `npx tsc --noEmit` and ESLint on modified files.
- **Security reminder:** Rotate the live `sk_live_` secret key in Stripe if needed after launch since it was previously shared in chat, then update Vercel + `.env`.
- **Universe tracking note:** Test 1 order via `https://www.auraglobaltv.com/blocco` to confirm Universe records `ref=blocco` inside the embedded checkout.

---

## 3. New Order Requirements (Pending)

### Order: 40 Official Affiliate Links
- **Goal:** Create **40 new affiliate tracking codes** in Universe and add matching short redirect links on `auraglobaltv.com/<name>` (same pattern as the first 9 links).
- **Estimated quote:** `$50–$65 USD` (~`Rs. 14,000–18,000 PKR`) repeat-client price, or `$75–$100 USD` standard.
- **Needed from client:** The list of **40 names** (can be bulk-uploaded in Universe using **Import from CSV**).
- **Implementation steps once names arrive:**
  1. Import the 40 codes into **Universe → My Events → Promote → Affiliate Tracking**.
  2. Add all 40 slugs to `AFFILIATE_CODES` in `next.config.ts`.
  3. Run `npx tsc --noEmit` & `npx eslint next.config.ts`.
  4. Commit, push to GitHub, redeploy on Vercel, and send the client all 40 links.

### Other Pending Items Mentioned Earlier
- **About the Founder Page:** Waiting on founder name, photo, bio text, and preferred domain/navigation placement.
- **Original Page (`amplusaura.com`) Center Photo & Extra Edits:** Waiting on final photo and full list of corrections from client.
- **Universe White Box Decision (`#universe-widget`):** Currently kept visible pending client's final decision on whether to keep or remove it.
