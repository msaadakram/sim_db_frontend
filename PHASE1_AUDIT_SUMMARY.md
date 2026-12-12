# Phase 1 — Full Audit Summary (before cleanup)

Method: production build of `main` (commit 5f98d90) served locally, crawled from
`sitemap.xml` (136 locs) + homepage link-following (BFS). Raw data: `audit.csv`
(144 rows incl. probe URLs). Reproduce with
`python3 scripts/seo-audit.py --base http://localhost:3100 --out audit.csv`.

## Counts

| Metric | Count |
|---|---|
| URLs audited | 144 (137 × 200, 6 × 404, 1 × 500) |
| Sitemap locs | 136, all returned 200 |
| Page types | pk-city-carrier 92, pk-city 23, utility 8, blog-post 8, carrier-hub 4, legal 3, home 1, blog-list 1, pk-hub 1, pk-compare 1, search-lookup 1, api 1 |
| Decisions | **REMOVE 124 · MERGE 5 · IMPROVE 15** |

## Problems by type

| Problem | Pages |
|---|---|
| Broken/unreachable external links (incl. invented social handles, generic Play/App Store URLs; some destinations unreachable from the audit sandbox — recheck before acting) | 137 page-instances (25 unique URLs) |
| Weak internal linking (<3 inlinks) | 79 |
| Near-duplicate templated text (Jaccard ≥ 0.5 on word 8-grams) | 42 |
| Other-person lookup promises in title/meta ("owner details by number", "live tracker", location/WhatsApp/Facebook lookups) | 38 |
| Thin SSR content (<300 words in `<main>`) — all 8 blog posts render ~20 words (client-only `BlogPostDetail` + loader), contact 136w, search 20w | 10 |
| Orphans (0 inlinks): all 4 `/carrier/*` hubs, `/pk`, `/search?...` | 6 |
| 404s | 6 — probe URL + **real broken links**: `/pk/carriers/{jazz,zong,telenor,ufone}` and `/pk/check` (linked from `/pk` pages/breadcrumbs) |
| 5xx | 1 — `/api/website-search` returns 500 locally (no Mongo env); also confirms it depends on external backend |
| Missing H1 | 1 (`/search`) |
| noindex | 1 (`/search` — correct for a lookup result page, but the page itself must be removed) |

Good news: titles/meta descriptions are all unique, canonicals present on all
200s, sitemap contains only 200s, no soft-404s, no redirect chains, no
localhost links in anchors.

## Fate decisions (summary; per-URL in audit.csv)

- **REMOVE (410)**: `/search`, `/api/website-search`, all 115 `/pk/check/*`
  doorway pages, 5 lookup-intent blog posts, `/features`, `/apps`.
- **MERGE (301)**: `/pk` → new flagship CNIC-SIMs guide; `/pk/carriers/compare`
  → `/sim-prefixes`; 3 lawful-framed blog posts → flagship guide.
- **IMPROVE**: home, `/blog`, 4 carrier hubs (+ new SCOM hub), privacy,
  disclaimer, contact (+ new terms, safety, prefixes, block-lost-SIM,
  report-spam, biometric guides).
