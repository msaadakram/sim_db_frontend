# Changelog — SEO Cleanup (branch `seo-cleanup`, Dec 2026)

Backup before changes: git tag `pre-seo-cleanup-backup` (5f98d90) + bundle
`../backup/sim_db_frontend-pre-seo-cleanup.bundle`. No database dump was possible
from this environment (no MongoDB credentials present); see Final Report.

## Removed — 410 Gone (implemented in `src/proxy.ts`, listed in `redirects.csv`)

- `/search` (+ query variants) and `/api/website-search` — the other-person
  lookup feature: page, results UI, short-link gate (Cuty/Exe/GPLinks/ShrinkEarn),
  visitor-tracking DB writes (`website_search_tracking`, `website_search_gate_events`
  references), PopAds/Monetag injection and fake “searching” animations. Code deleted
  (`SearchResultsPage`, `SearchPageClient`, `GlobalSearchCard`, `StickySearchBar`).
- All 115 programmatic doorway pages: `/pk/check/<23 cities>` and
  `/pk/check/<city>/<4 carriers>` (files `src/app/pk/**`, `programmatic-seo.ts`,
  `pakistan-cities.ts` deleted).
- `/pk/carriers/{jazz,zong,telenor,ufone}` — were linked-but-404 doorway targets.
- `/features` — thin homepage duplicate.
- 5 lookup-intent blog posts: `check-sim-owner-name-details-online-pakistan-easy-method-2026`,
  `check-sim-owner-details-pakistan-online-free-2026`,
  `google-map-location-check-of-pakistan-number-2026-guide`,
  `facebook-ownership-check-of-pakistan-number-2026-guide`,
  `sim-whatsapp-detail-in-pakistan-complete-guide-2026` (incl. their images).
- Fake testimonials section, fake app-download (`/apps` page component), invented
  social handles/phone in footer & schema, placeholder Google verification token.

## Merged — 301 permanent (`next.config.ts`, single hop, see `redirects.csv`)

- `/apps` → `/app` (concurrent Phase-3B app-promo work, integrated & preserved).
- `/pk` → `/blog/check-sims-registered-on-your-cnic`.
- `/pk/carriers/compare` → `/sim-prefixes`.
- `/blog/check-cnic-details-online-pakistan-latest-method-2026` → flagship guide.
- `/blog/pakistan-cnic-and-number-detail-check-by-sms-method-2026-guide` → flagship guide.
- `/blog/how-to-check-sim-details-pakistan-2026-guide` → flagship guide.
- Apex and www hosts → `https://sim.simownerdetail.app` (host-scoped permanent redirects).

## New pages

- Guides (8): check-sims-registered-on-your-cnic, block-lost-sim-pakistan,
  report-spam-and-fraud-calls-pakistan, biometric-sim-verification-pakistan,
  sim-ownership-transfer-pakistan, sim-fraud-and-scam-protection-pakistan,
  pta-complaint-guide-pakistan, check-your-own-mobile-number-pakistan
  (`src/data/guides.ts`, server-rendered templates, FAQs + FAQ schema, official sources).
- Hubs: `/carrier/scom`, `/sim-prefixes`, `/sim-safety`.
- Trust/legal: `/about`, `/terms`; rewritten `/contact`, `/privacy`, `/disclaimer`.
- Custom `not-found.tsx` upgraded: internal guide search (site guides only),
  popular-section links, latest guides, app promo (Phase 3B). Real 404 status.
- `content-plan.md` (8 published + 17 pipeline topics).

## Rewritten / improved

- Homepage: lookup hero → official 668 steps + operator hubs (incl. SCOM),
  safety band, visible FAQs; no fake search/testimonials. Meta in range.
- Carrier hubs (Jazz/Zong/Ufone/Telenor rewritten + SCOM new): verified helplines
  (Jazz 111/777 & 051-111-300-300; Zong 310 & UAN; Ufone 333 & 033-11-333-100;
  Telenor 345 & 042 UAN + 2026 PTML merger note; SCOM 355 & 111-726-726),
  block/biometric/transfer/complaint procedures, visible FAQs + schema.
- Header rebuilt (simple nav + operator row; app button from Phase 3B preserved;
  lookup search bar removed). Footer rebuilt (hubs, top guides, company, legal,
  sitemap, non-affiliation disclaimer, dynamic year; Phase 3B app block preserved).
- Breadcrumbs with BreadcrumbList schema on all inner pages; Related-guides block
  on every guide/hub; contextual in-body links (first natural mention, no repeats).
- Blog engine: template-padding generator deleted; content is hand-written data;
  detail pages SSG (was client-only ~20 words in HTML), `generateStaticParams` added.
- `/app` (Phase 3B, preserved): title/meta trimmed to ranges.

## Technical fixes

- `src/app/sitemap.ts` + `robots.ts` (Next metadata routes) replace next-sitemap
  postbuild: 23 canonical 200 URLs only, correct lastmod; robots allows content,
  disallows `/api/` only, references sitemap. Removed stale `next-sitemap.config.js`.
- Canonical/host centralised (`site-url.ts`: preferred www host); metadata builder
  rewritten (no keyword-stuffing lists, no placeholder verification, no invented
  socials, OG/Twitter on every page); generated real `public/og-default.png` (1200×630)
  — previously every OG image 404’d.
- Structured data: Organization + WebSite (layout), BlogPosting + FAQPage (guides,
  FAQs visible on page), BreadcrumbList, MobileApplication (/app, Phase 3B). All parse.
- Dead code pruned: entire unused `components/ui` (48 files), figma/Optimized/Lazy/
  Loading/legacy section components, `seo-keywords`/`next-seo` libs, 5 legacy strategy
  docs + 2 keyword CSVs, unused public images. Runtime deps 62 → 7.
- `next.config`: trailingSlash=false, security headers, immutable caching for blog/
  operator images. ESLint now passes (CommonJS maintenance scripts ignored;
  33 unused-var warnings eliminated with dead code).
- Env cleanup: `.env.example`/README no longer reference SEARCH_API_BASE_URL or
  SHORTLINK_* (feature removed; see Final Report for Vercel env actions).
- A11y fixes from Lighthouse: `text-accent`→`text-primary` on small text,
  aria-label/visible-text mismatches removed (A11y 97 → 100 on re-test).

## Verification (Phase 6)

- Re-crawl: `audit-after.csv` — 23 indexable pages all 200, unique titles/metas
  (50–60 / 140–160), one H1 each, canonicals present, ≥5 internal inlinks every
  page, zero orphans, zero thin (<300w; guides 1,215–1,952w), zero duplicates,
  every sitemap URL 200. Removed URLs return 410 (probes in audit), merges 301
  single-hop (tested from `redirects.csv`). Internal/external link flags: only
  sandbox-unreachable official URLs remain flagged (see Final Report).
- Lighthouse mobile (local prod build): home Perf 90 / SEO 100 / A11y 100;
  Jazz hub 99/100/97 (first run); flagship guide 97/100/100. CLS ≤0.014.
- `scripts/verify-app-promo.py` (Phase 3B): all checks pass.
- `tsc --noEmit`, `eslint`, `next build`: all pass.
