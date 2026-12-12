#!/usr/bin/env python3
"""Full-site SEO audit crawler (Phase 1 / Phase 6).

Crawls the sitemap + follows internal links from the homepage, records
status/title/meta/H1/word-count/canonical/indexable/link-graph data and
flags problems. Writes audit.csv with one row per URL.

Usage:
  python3 scripts/seo-audit.py --base http://localhost:3100 --out audit.csv
"""
import argparse
import csv
import re
import sys
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse, parse_qs

ASSET_EXT = re.compile(r"\.(css|js|png|jpe?g|webp|svg|ico|woff2?|txt|xml|json|map)(\?|$)", re.I)

LOOKUP_PATHS = ("/search", "/api/website-search")
MERGE_MAP = {
    "/apps": "/app",
    "/pk": "/blog/check-sims-registered-on-your-cnic",
    "/pk/carriers/compare": "/sim-prefixes",
    "/blog/check-cnic-details-online-pakistan-latest-method-2026": "/blog/check-sims-registered-on-your-cnic",
    "/blog/pakistan-cnic-and-number-detail-check-by-sms-method-2026-guide": "/blog/check-sims-registered-on-your-cnic",
    "/blog/how-to-check-sim-details-pakistan-2026-guide": "/blog/check-sims-registered-on-your-cnic",
}
REMOVE_EXACT = {
    "/features",
    "/blog/check-sim-owner-name-details-online-pakistan-easy-method-2026",
    "/blog/check-sim-owner-details-pakistan-online-free-2026",
    "/blog/google-map-location-check-of-pakistan-number-2026-guide",
    "/blog/facebook-ownership-check-of-pakistan-number-2026-guide",
    "/blog/sim-whatsapp-detail-in-pakistan-complete-guide-2026",
}

BUILTIN_SEEDS = [
    "/",
    "/search?query=03001234567&type=mobile",
    "/api/website-search?q=03001234567&type=mobile",
    "/pk/check/karachi",
    "/pk/check/karachi/jazz",
    "/no-such-page-audit-probe",
]


def decide(path):
    p = path.split("?")[0].rstrip("/") or "/"
    if p.startswith(LOOKUP_PATHS):
        return "REMOVE"
    if p.startswith("/pk/check/"):
        return "REMOVE"
    if p in MERGE_MAP:
        return "MERGE"
    if p in REMOVE_EXACT:
        return "REMOVE"
    return None  # KEEP/IMPROVE decided from problems


def page_type(path):
    p = path.split("?")[0]
    if p == "/":
        return "home"
    if p == "/blog":
        return "blog-list"
    if p.startswith("/blog/"):
        return "blog-post"
    if p.startswith("/carrier/"):
        return "carrier-hub"
    if p == "/pk/carriers/compare":
        return "pk-compare"
    if p.startswith("/pk/check/") and p.count("/") == 4:
        return "pk-city-carrier"
    if p.startswith("/pk/check/"):
        return "pk-city"
    if p == "/pk":
        return "pk-hub"
    if p.startswith("/api/"):
        return "api"
    if p.startswith("/search"):
        return "search-lookup"
    if p in ("/privacy", "/disclaimer", "/contact", "/about", "/terms"):
        return "legal-info"
    return "utility-guide"


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.meta_desc = ""
        self.robots = ""
        self.canonical = ""
        self.h1s = []
        self.links = []
        self.images = []  # (src, hasAlt, hasDims)
        self.in_main_depth = 0
        self.skip_depth = 0
        self.chrome_depth = 0
        self._capture = None  # 'title' | 'h1'
        self.main_text = []
        self.body_text = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "main":
            self.in_main_depth += 1
        if tag in ("script", "style"):
            self.skip_depth += 1
        if tag in ("header", "footer", "nav"):
            self.chrome_depth += 1
        if tag == "title":
            self._capture = "title"
        elif tag == "h1":
            self._capture = "h1"
            self.h1s.append("")
        elif tag == "meta":
            name = (a.get("name") or "").lower()
            if name == "description":
                self.meta_desc = a.get("content", "")
            elif name == "robots":
                self.robots = a.get("content", "")
        elif tag == "link" and (a.get("rel") or "").lower() == "canonical":
            self.canonical = a.get("href", "")
        elif tag == "a" and a.get("href"):
            self.links.append(a["href"])
        elif tag == "img":
            self.images.append((a.get("src", ""), bool(a.get("alt")), bool(a.get("width") and a.get("height"))))

    def handle_endtag(self, tag):
        if tag == "main" and self.in_main_depth:
            self.in_main_depth -= 1
        if tag in ("script", "style") and self.skip_depth:
            self.skip_depth -= 1
        if tag in ("header", "footer", "nav") and self.chrome_depth:
            self.chrome_depth -= 1
        if tag in ("title", "h1"):
            self._capture = None

    def handle_data(self, data):
        if self._capture == "title":
            self.title += data
        elif self._capture == "h1" and self.h1s:
            self.h1s[-1] += data
        if self.skip_depth:
            return
        text = data.strip()
        if not text:
            return
        if self.in_main_depth:
            self.main_text.append(text)
        elif not self.chrome_depth:
            self.body_text.append(text)


class RedirectRecorder(urllib.request.HTTPRedirectHandler):
    def __init__(self):
        self.chain = []

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        self.chain.append(newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch(base, path, timeout=20):
    url = base.rstrip("/") + path
    recorder = RedirectRecorder()
    opener = urllib.request.build_opener(recorder)
    req = urllib.request.Request(url, headers={"User-Agent": "seo-audit/1.0"})
    try:
        with opener.open(req, timeout=timeout) as resp:
            body = resp.read().decode("utf-8", "replace")
            return resp.status, body, len(recorder.chain), resp.geturl()
    except urllib.error.HTTPError as e:
        try:
            body = e.read().decode("utf-8", "replace")
        except Exception:
            body = ""
        return e.code, body, len(recorder.chain), url
    except Exception as e:
        return 0, f"FETCH_ERROR {e}", len(recorder.chain), url


def fetch_sitemap_locs(base):
    locs = []
    _, body, _, _ = fetch(base, "/sitemap.xml", timeout=15)
    found = re.findall(r"<loc>(.*?)</loc>", body)
    queue = [u for u in found if u.endswith(".xml")]
    direct = [u for u in found if not u.endswith(".xml")]
    locs.extend(direct)
    for sm in queue:
        path = urlparse(sm).path
        _, b2, _, _ = fetch(base, path, timeout=15)
        locs.extend(re.findall(r"<loc>(.*?)</loc>", b2))
    return locs


def shingles(text, n=8):
    words = re.findall(r"[a-z0-9]+", text.lower())
    if len(words) < n:
        return {tuple(words)} if words else set()
    return {tuple(words[i:i + n]) for i in range(len(words) - n + 1)}


def check_external(url):
    req = urllib.request.Request(url, headers={"User-Agent": "seo-audit/1.0"}, method="HEAD")
    try:
        with urllib.request.urlopen(req, timeout=6) as r:
            return url, r.status
    except urllib.error.HTTPError as e:
        if e.code in (405, 501):
            req2 = urllib.request.Request(url, headers={"User-Agent": "seo-audit/1.0"})
            try:
                with urllib.request.urlopen(req2, timeout=6) as r:
                    return url, r.status
            except urllib.error.HTTPError as e2:
                return url, e2.code
            except Exception:
                return url, 0
        return url, e.code
    except Exception:
        return url, 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://localhost:3100")
    ap.add_argument("--out", default="audit.csv")
    ap.add_argument("--max-pages", type=int, default=500)
    args = ap.parse_args()
    base = args.base.rstrip("/")
    base_host = urlparse(base).hostname

    sitemap_locs = fetch_sitemap_locs(base)
    sitemap_paths = set()
    for loc in sitemap_locs:
        p = urlparse(loc).path
        sitemap_paths.add(p.rstrip("/") or "/")

    # BFS crawl
    visited = {}  # key -> record dict
    queue = []
    seen_keys = set()

    def key_for(path_with_qs):
        return path_with_qs

    def enqueue(path_with_qs):
        k = key_for(path_with_qs)
        if k not in seen_keys and len(seen_keys) < args.max_pages:
            seen_keys.add(k)
            queue.append(path_with_qs)

    for s in BUILTIN_SEEDS:
        enqueue(s)
    for p in sorted(sitemap_paths):
        enqueue(p)

    while queue:
        path = queue.pop(0)
        status, body, nredir, final_url = fetch(base, path)
        final_path = urlparse(final_url).path if status != 0 else path.split("?")[0]
        rec = {
            "url": path, "status": status, "redirects": nredir,
            "final_path": final_path, "body": body,
            "title": "", "meta": "", "h1": "", "h1_count": 0,
            "canonical": "", "robots": "", "words": 0,
            "links_out": set(), "ext_links": set(), "problems": [],
            "text": "", "img_total": 0, "img_noalt": 0, "img_nodims": 0,
        }
        if status == 200 and "<html" in body[:2000].lower():
            parser = PageParser()
            try:
                parser.feed(body)
            except Exception:
                pass
            text_src = parser.main_text or parser.body_text
            text = " ".join(text_src)
            rec.update({
                "title": " ".join(parser.title.split()),
                "meta": " ".join(parser.meta_desc.split()),
                "h1": " ".join(parser.h1s[0].split()) if parser.h1s else "",
                "h1_count": len(parser.h1s),
                "canonical": parser.canonical,
                "robots": parser.robots,
                "words": len(text.split()),
                "text": text,
                "img_total": len(parser.images),
                "img_noalt": sum(1 for _, alt, _ in parser.images if not alt),
                "img_nodims": sum(1 for _, _, dims in parser.images if not dims),
            })
            for href in parser.links:
                abs_url = urljoin(base + "/", href)
                parsed = urlparse(abs_url)
                if parsed.scheme not in ("http", "https"):
                    continue
                if parsed.hostname in (base_host, "localhost", "127.0.0.1") and parsed.hostname != "www.simownerdetail.app":
                    pth = parsed.path.rstrip("/") or "/"
                    if ASSET_EXT.search(pth) or pth.startswith("/_next/"):
                        continue
                    rec["links_out"].add(pth)
                    enqueue(pth)
                elif parsed.hostname == "www.simownerdetail.app":
                    pth = parsed.path.rstrip("/") or "/"
                    rec["links_out"].add(pth)
                    enqueue(pth)
                else:
                    rec["ext_links"].add(abs_url)
        visited[path] = rec

    # link graph in/out
    inlinks = {k: set() for k in visited}
    norm_map = {}
    for k in visited:
        norm_map[k.split("?")[0].rstrip("/") or "/"] = k
    for src_key, rec in visited.items():
        for tgt in rec["links_out"]:
            tk = norm_map.get(tgt)
            if tk and tk != src_key:
                inlinks[tk].add(src_key)

    # external link check (unique)
    all_ext = set()
    for rec in visited.values():
        all_ext |= rec["ext_links"]
    ext_status = {}
    if all_ext:
        with ThreadPoolExecutor(max_workers=8) as ex:
            for url, st in ex.map(check_external, sorted(all_ext)):
                ext_status[url] = st

    # duplicates
    title_counts = {}
    meta_counts = {}
    for rec in visited.values():
        if rec["title"]:
            title_counts[rec["title"]] = title_counts.get(rec["title"], 0) + 1
        if rec["meta"]:
            meta_counts[rec["meta"]] = meta_counts.get(rec["meta"], 0) + 1
    shingle_map = {k: shingles(r["text"]) for k, r in visited.items() if r["words"] >= 50}
    near_dup = set()
    keys = list(shingle_map)
    for i in range(len(keys)):
        for j in range(i + 1, len(keys)):
            a, b = shingle_map[keys[i]], shingle_map[keys[j]]
            if not a or not b:
                continue
            inter = len(a & b)
            union = len(a | b)
            if union and inter / union >= 0.5:
                near_dup.add(keys[i])
                near_dup.add(keys[j])

    LOOKUP_HINTS = ("owner details by number", "by number online", "live tracker",
                    "location check", "whatsapp detail", "facebook ownership",
                    "sim owner details online", "phone number details with name")

    rows = []
    for key in sorted(visited, key=lambda k: (k.split("?")[0], k)):
        rec = visited[key]
        path = key.split("?")[0].rstrip("/") or "/"
        problems = []
        st = rec["status"]
        if st == 0:
            problems.append("fetch-error")
        elif st == 404:
            problems.append("404")
        elif st == 410:
            problems.append("gone-410")
        elif st >= 500:
            problems.append("5xx")
        elif st != 200:
            problems.append(f"status-{st}")
        if rec["redirects"] > 1:
            problems.append(f"redirect-chain({rec['redirects']})")
        if st == 200 and "<html" in rec["body"][:2000].lower():
            if rec["words"] == 0:
                problems.append("blank-page")
            elif rec["words"] < 300:
                problems.append(f"thin-content({rec['words']}w)")
            if not rec["title"]:
                problems.append("missing-title")
            if not rec["meta"]:
                problems.append("missing-meta-description")
            if rec["h1_count"] == 0:
                problems.append("missing-h1")
            elif rec["h1_count"] > 1:
                problems.append(f"multiple-h1({rec['h1_count']})")
            if not rec["canonical"]:
                problems.append("missing-canonical")
            low = (rec["title"] + " " + rec["meta"]).lower()
            if any(h in low for h in LOOKUP_HINTS):
                problems.append("lookup-promise-in-meta (other-person lookup claim)")
            h1low = rec["h1"].lower()
            if st == 200 and ("not found" in h1low or "post not found" in low):
                problems.append("soft-404")
            if rec["img_total"] and rec["img_noalt"]:
                problems.append(f"images-missing-alt({rec['img_noalt']}/{rec['img_total']})")
            if rec["img_total"] and rec["img_nodims"]:
                problems.append(f"images-missing-dimensions({rec['img_nodims']}/{rec['img_total']})")
        robotslow = rec["robots"].lower()
        indexable = "yes"
        if st != 200:
            indexable = "no"
        if "noindex" in robotslow:
            indexable = "no"
            problems.append("noindex")
        in_sitemap = path in sitemap_paths
        if in_sitemap and st != 200:
            problems.append("in-sitemap-but-non-200")
        if in_sitemap and "noindex" in robotslow:
            problems.append("in-sitemap-but-noindex")
        n_in = len(inlinks.get(key, set()))
        n_out = len(rec["links_out"])
        if key != "/" and n_in == 0 and st == 200:
            problems.append("orphan (0 internal inlinks)")
        elif key != "/" and n_in < 3 and st == 200:
            problems.append(f"weak-internal-linking({n_in} inlinks)")
        dup = ""
        flags = []
        if rec["title"] and title_counts.get(rec["title"], 0) > 1:
            flags.append("duplicate-title")
        if rec["meta"] and meta_counts.get(rec["meta"], 0) > 1:
            flags.append("duplicate-meta")
        if key in near_dup:
            flags.append("near-duplicate-text")
        dup = ";".join(flags)
        if flags:
            problems.append("duplicate-content:" + ",".join(flags))
        broken_ext = [u for u in rec["ext_links"] if ext_status.get(u, 0) in (0, 404, 410)]
        if broken_ext:
            problems.append(f"broken-or-unreachable-external-links({len(broken_ext)})")
        localhost_links = [u for u in rec["ext_links"] if "localhost" in u or "127.0.0.1" in u]
        if localhost_links:
            problems.append("localhost-link")
        decision = decide(key)
        if decision is None:
            decision = "IMPROVE" if problems else "KEEP"
        rows.append({
            "URL": base + key,
            "HTTP status": st,
            "page type": page_type(key),
            "title": rec["title"],
            "meta description": rec["meta"],
            "H1": rec["h1"],
            "word count": rec["words"],
            "canonical": rec["canonical"],
            "indexable": indexable,
            "internal links in": n_in,
            "internal links out": n_out,
            "duplicate-content flag": dup,
            "problem notes": "; ".join(problems),
            "decision": decision,
        })

    fields = ["URL", "HTTP status", "page type", "title", "meta description", "H1",
              "word count", "canonical", "indexable (yes/no)", "internal links in",
              "internal links out", "duplicate-content flag", "problem notes", "decision"]
    # rename indexable key to exact requested header
    out_rows = []
    for r in rows:
        r2 = dict(r)
        r2["indexable (yes/no)"] = r2.pop("indexable")
        out_rows.append(r2)
    with open(args.out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(out_rows)

    # summary
    from collections import Counter
    dec = Counter(r["decision"] for r in out_rows)
    prob = Counter()
    for r in out_rows:
        for p in r["problem notes"].split("; "):
            if p:
                prob[p.split("(")[0]] += 1
    print(f"Audited {len(out_rows)} URLs -> {args.out}")
    print("Sitemap locs:", len(sitemap_paths), "| unique external links checked:", len(ext_status))
    print("Decisions:", dict(dec))
    print("Top problems:")
    for k, v in prob.most_common(25):
        print(f"  {v:4d}  {k}")


if __name__ == "__main__":
    main()
