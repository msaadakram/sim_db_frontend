# Phase 3B — Android App Promotion (Urdu + English) — Implementation & Verification

App: **SIM OWNER DETAIL - PAK SIM** (developer: infinity casual)
Play Store: https://play.google.com/store/apps/details?id=com.msaadakram.simownerdetail
Approved description: "A simple utility app for convenient access to SIM-related information and services in Pakistan."
App privacy policy: https://sim-owner-details-policy.pages.dev/

## Single source of truth

All URLs and EN/UR copy live in **`src/lib/app-promo.ts`** — do not hard-code the
Play URL in components:

- `getPlayStoreUrl(placement)` → `<base>&referrer=utm_source%3Dwebsite%26utm_medium%3D{placement}%26utm_campaign%3Dapp_promo`
  with placements `header | footer | home | guide | fallback | 404 | app-page`.
- `APP_PROMO_TEXT`, `APP_FALLBACK_TEXT`, `APP_NOT_FOUND_TEXT`, `APP_DISCLAIMER` (exact supplied EN/UR wording).
- `getAppJsonLd()` — MobileApplication with only true data (name, Android,
  UtilitiesApplication, Play URL, developer, description). No ratings/reviews/downloads.

Reusable components in **`src/components/AppPromoBlock.tsx`**:
`AppPromoBlock` (default/compact), `AppFallbackBlock`, `PlayStoreBadgeLink`
(official badge, self-hosted `public/google-play-badge.png`, 646×250 source
displayed 180×70 with alt + width/height), `HeaderAppButton`, `AppDisclaimer`.
Urdu always renders with `lang="ur" dir="rtl"` and the system Nastaliq stack
(`--font-urdu-stack` in `src/styles/fonts.css`; no webfont is downloaded on
every page, so no font-display cost — if a Nastaliq webfont is ever
self-hosted, load it with `font-display: swap` only on Urdu pages).
Inline blocks only: no redirects to the Play Store, no popups/interstitials,
max one app block per page section. Links are plain `<a target="_blank" rel="noopener">`
with visible focus styles.

## Placements

| # | Where | Implementation |
|---|-------|----------------|
| 1 | Header (all pages) | `HeaderAppButton` "Get the App / ایپ ڈاؤن لوڈ کریں" (desktop full EN+UR; compact "Get App" in the mobile bar; full EN+UR button in the mobile menu) → Play, `header`. Nav also links **Android App → /app/**. |
| 2 | Footer (all pages) | "Android App / اینڈرائیڈ ایپ" link → `/app/` plus Google Play badge → Play, `footer`. Small EN/UR disclaimer line under the block. |
| 3 | Homepage | One app section below the main content (`AppDownloadSection` → `AppPromoBlock` placement `home`, with "Learn more about the Android app" → `/app/`). Rendered statically (not behind `LazySection`) so it is in server HTML. The legacy section with fake stats ("500K+", "4.8★", "live tracker", dead store buttons) was rewritten. |
| 4 | End of every guide/blog post | One compact `AppPromoBlock` placement `guide` at the end of the article (after FAQ/sources, before related guides). Carrier/guide hubs carry the same compact block. |
| 5 | Fallback (no data) | `AppFallbackBlock` (placement `fallback`) wherever a section would otherwise be blank: homepage latest-guides section when there are no posts (`BlogSection`), and the guide listing when there are no posts (`/blog`). This does not replace fixing/removing thin pages (Phase 2/4); RelatedGuides/GuideFinder empty states intentionally do **not** add a second app block on the same page section (guide block / 404 block already present). |
| 6 | Custom 404 | `src/app/not-found.tsx`: supplied EN/UR not-found text, homepage link, Play button + badge (placement `404`), disclaimer. Real HTTP 404. |
| 7 | Dedicated page | **`/app/`** (`src/app/app/page.tsx`, indexable, in sitemap): app name/developer, approved description, what it does (listing wording only), how to install, app privacy policy link, full EN/UR disclaimer, FAQ (visible text = FAQPage JSON-LD), `AppPromoBlock` placement `app-page`, MobileApplication JSON-LD. Linked from header, footer and homepage. |

Also: the website **Privacy Policy page** now links the app privacy policy
(`https://sim-owner-details-policy.pages.dev/`) in a dedicated note and in its
app section; its former generic App Store / play.google.com buttons were
replaced with a link to `/app/`. The legacy `/apps` page (duplicate with
generic store links and invented stats) is permanently redirected to `/app/`
(in `next.config.ts`); its component was removed.

Copy rules honored: no claim that the app/site can show any person's CNIC,
address, name or live location from a phone number (the /app/ FAQ states the
opposite explicitly); no "100% working", "live tracker", "any number", or
invented download/rating numbers in any Phase 3B app content.

## Phase 6 verification (added)

Automated: **`scripts/verify-app-promo.py`** (stdlib only)

```
npm run build && PORT=3100 npm run start
python3 scripts/verify-app-promo.py --base http://localhost:3100
```

Results on 2026-12-12 (production build, localhost:3100): **60 PASS, 0 FAIL**, including:

- All seven Play placement URLs return **HTTP 200** (desktop fetch).
- `/`, `/app`, `/blog`, a guide post (`/blog/check-sims-registered-on-your-cnic`),
  `/carrier/jazz`, `/privacy` and the 404 probe (real HTTP 404) each contain
  header + footer placement links, the badge image, and `lang="ur" dir="rtl"` text.
- Homepage has the `home` block + `/app/` link + EN/UR titles; guide post has
  the `guide` block; `/app` has the `app-page` block, privacy-policy link,
  disclaimer, and true-data MobileApplication JSON-LD with **no**
  aggregateRating; `/privacy` links the app policy; `/apps` → 308 → `/app`.
- Spot-checked every other route (`/about`, `/contact`, `/sim-safety`,
  `/sim-prefixes`, `/terms`, `/disclaimer`, `/carrier/scom`): header, footer
  and `/app/` link present on all; guide placement additionally on guide-type
  templates. `/app` was in `sitemap-0.xml` at verification time and is also
  listed in the App Router sitemap (`src/app/sitemap.ts`, added in the
  subsequent Phase 5 commit); `/apps` is in neither (it redirects).
- Rendered `/`, `/app/` and a guide post contain no `500K+`, `4.8`, `live tracker`,
  `100% working` or `any number` app claims. ESLint clean on all Phase 3B files.

Still to do in Phase 6 (could not run in this environment — no Chrome/browser):

- [ ] Open each Play link on a **real Android device** (Play Store app handoff) — desktop HTTP 200 is verified above.
- [ ] Visual RTL/mobile-overflow check of the blocks at 360px (code uses
      wrapping flex rows, capped badge width and a truncating header logo;
      no browser was available here to screenshot).
- [ ] **Lighthouse SEO + Accessibility > 85** on `/`, `/app/`, a guide post and
      the 404 after this change (blocks add alt text, lang/dir, focus styles,
      and a 4.8 KB badge; the Urdu system-font stack adds no webfont weight).

## Note on parallel work in this workspace

During this phase a concurrent SEO-cleanup session rewrote templates in the
same working tree (removed `/search`, `/pk` doorways, `/features`, fake-stats
sections; new Header/Footer/guide templates, 410 proxy, redirects). The Phase
3B blocks/config above were integrated into those new templates (Header,
Footer, guide, carrier hubs, 404) and re-verified end-to-end against the
merged tree. The former search-results "no records" fallback is therefore
gone with the removed lookup feature (`/search` now returns 410 by design);
fallbacks remain where sections can still be empty (homepage latest guides,
guide listing).
