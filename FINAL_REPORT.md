# Final Report — SEO Cleanup (branch `seo-cleanup`)

## What was wrong (Phase 1 audit: 144 URLs)

- A visitor **other-person lookup feature** (`/search` + `/api/website-search` + external
  backend + short-link gate + ad scripts + fake progress/results UI) displayed name/CNIC/
  address records — legally/ethically impermissible and a deceptive-pattern penalty risk.
- **115 templated doorway pages** (`/pk/check/<city>[/<carrier>]`) with lookup promises in
  38 titles/metas; 42 near-duplicate pages; carrier hubs and `/pk` were orphans; footer
  linked to a 404 (`/pk/check`) on every page (broken-footer report) and to lookup services.
- All 8 blog posts rendered **~20 words in HTML** (client-only), wrapped in auto-generated
  filler padding to 1,500 words; several posts promised owner-name/location/WhatsApp lookups.
- Every OG image 404’d; sitemap was generated from a duplicated hardcoded city list;
  three competing SEO/metadata systems; canonical hosts inconsistent (www vs apex vs localhost).
- 48-file unused UI library + 55 unused dependencies; invented socials/phone in schema and
  footer; placeholder Google verification token. ESLint failed; no tests/CI.
- Concurrent Phase-3B app-promo work (another session: `/app`, `AppPromoBlock`, Urdu copy)
  was found mid-flight and, per your instruction, **preserved and integrated** — its verifier passes.

## What changed (Phases 2–5, commits on `seo-cleanup`)

- Lookup feature, doorway pages, `/features`, 5 lookup blog posts, fake testimonials/ads:
  **deleted code + 410 Gone** (`src/proxy.ts`). 6 merges as **single-hop 301s**
  (`redirects.csv` + `next.config.ts`), incl. `/apps`→`/app` and apex→www.
- Rebuilt structure: Home → operator hubs (Jazz/Zong/Ufone/Telenor/**SCOM**) + Prefixes +
  Safety hubs → 8 rewritten lawful guides (official PTA 668/cnic.sims.pk, operator helplines
  verified Dec 2026, 9000/3627, PTA CMS, NCCIA 1799) + About/Terms/Contact/Privacy/Disclaimer.
- Header/footer rebuilt (same footer everywhere, working links, non-affiliation disclaimer,
  dynamic year); breadcrumbs + schema on inner pages; related-guides and contextual links;
  custom 404 with internal guide search. Server-rendered content (blog SSR fixed).
- Technical: app-router `sitemap.ts` (23 canonical 200s) + `robots.ts`; slim metadata builder;
  real OG image; Organization/WebSite/BlogPosting/FAQ/Breadcrumb/MobileApplication JSON-LD;
  security/cache headers; dead code/deps pruned (62→7 runtime deps); ESLint green.

## Phase 6 verification (all mandatory checks)

- Re-crawl (`audit-after.csv`): 23 indexable pages — all 200, unique title/meta in range,
  one H1, canonical present, ≥5 inlinks each, **zero 404s in internal links, zero blank/
  thin pages, zero orphans, zero duplicates, zero redirect chains** (every `redirects.csv`
  row curl-tested: 301×1-hop or 410). Removed probes return 410; unknown URLs a real 404.
- Lighthouse (mobile, local prod): home **90/100/100**, Jazz hub **99/100/97**,
  flagship guide **97/100/100** (Performance/SEO/Accessibility; re-test after a11y fixes).
  CLS ≤0.014, TBT ≤180ms. Nothing below 85.
- JSON-LD parses on home/guide/hub/prefixes/safety/app; sitemap is valid XML;
  `verify-app-promo.py` all-pass; `tsc`, `eslint`, `next build` pass.
- Residual audit flags (8 “broken external” page-instances) are **sandbox artefacts**, verified
  manually: pta.gov.pk/complaint.pta.gov.pk/ufone.com time out from this environment and
  jazz/zong/nccia return 403 to bot UAs. The URLs are the operators’/PTA’s official domains
  (confirmed via their search listings); Play Store and cnic.sims.pk returned 200.

## Needs your manual action

1. **Merge/deploy** `seo-cleanup` to production (Vercel). Ensure env
   `NEXT_PUBLIC_SITE_URL=https://sim.simownerdetail.app`, `MONGODB_URI`, `MONGODB_DB_NAME`
   are set; **delete now-unused env vars** (`SEARCH_API_BASE_URL`, all `SHORTLINK_*`,
   `NEXT_PUBLIC_*ADSTERRA/POPADS/MONETAG*`) and rotate any short-link provider API keys.
2. **Database (no credentials existed here — no dump was taken):** optionally drop the
   `website_search_tracking` and `website_search_gate_events` collections in MongoDB.
   `views`/`visitors`/`newsletter_subscribers` are still used.
3. **Google Search Console:** submit the new `sitemap.xml`; URL-Inspection → Request indexing
   for `/`, the flagship CNIC guide and the 5 operator hubs; use the **Removals tool** for
   still-indexed `/search*` and `/pk/check/*` URLs if they linger, then monitor Coverage /
   “Page with redirect”, 404 and 410 reports for 2–4 weeks (expect doorway traffic to fall away).
4. **Click-test official externals** from a Pakistan network/browser (PTA 668 page, CMS,
   operator contact pages) and run one production Lighthouse pass on the live URL
   (local home LCP 3.0–3.3s under simulated throttling should improve on Vercel CDN).
5. Internal-linking/content cadence per `content-plan.md` (17 topics queued; verify each
   against official sources before writing). Keep re-running
   `python3 scripts/seo-audit.py --base <prod> --out audit-after.csv` after major publishes.
