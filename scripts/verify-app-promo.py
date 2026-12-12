#!/usr/bin/env python3
"""Phase 3B Android app promotion verification (add to Phase 6 checks).

Usage:
  python3 scripts/verify-app-promo.py --base http://localhost:3100

Checks, against a running production server:
  * every Play Store placement URL (header/footer/home/guide/fallback/404/
    app-page) returns HTTP 200;
  * header (every page), footer, homepage (home), a guide post (guide),
    /app/ (app-page) and the custom 404 (404) render the expected UTM
    placement links, the official badge image, and lang="ur" dir="rtl"
    Urdu text;
  * /app/ carries MobileApplication JSON-LD with no aggregateRating, the
    app privacy-policy link, and the disclaimer;
  * the Privacy Policy page links the app's own privacy policy.

Lighthouse SEO/Accessibility > 85 remains a Phase 6 manual gate (run
Lighthouse against /, /app/, a guide post and a 404 after adding blocks);
this script covers the structural checks Lighthouse cannot see.
"""
import argparse
import html as html_lib
import json
import re
import sys
import urllib.error
import urllib.request
from urllib.parse import parse_qs, urlparse

PLAY_BASE = "https://play.google.com/store/apps/details?id=com.msaadakram.simownerdetail"
PLACEMENTS = ["header", "footer", "home", "guide", "fallback", "404", "app-page"]
APP_PRIVACY_URL = "https://sim-owner-details-policy.pages.dev/"

failures = []


def check(label, ok, detail=""):
    print(f"{'PASS' if ok else 'FAIL'}  {label}" + (f"  ({detail})" if detail else ""))
    if not ok:
        failures.append(label)


def fetch(url, head=False):
    req = urllib.request.Request(
        url,
        method="HEAD" if head else "GET",
        headers={"User-Agent": "verify-app-promo/1.0"},
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            body = b"" if head else r.read()
            return r.status, body.decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "replace") if not head else ""
    except Exception as e:  # network error
        return 0, str(e)


def placement_of(href):
    """Return utm_medium placement from a Play Store href, or None."""
    href = html_lib.unescape(href)
    if "play.google.com/store/apps/details" not in href:
        return None
    qs = parse_qs(urlparse(href).query)
    referrer = (qs.get("referrer") or [""])[0]
    inner = parse_qs(referrer)
    return (inner.get("utm_medium") or [None])[0]


def placements_in(page_html):
    found = {}
    for href in re.findall(r'href="([^"]+)"', page_html):
        p = placement_of(href)
        if p:
            found[p] = found.get(p, 0) + 1
    return found


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://localhost:3100")
    ap.add_argument("--skip-play-head", action="store_true",
                    help="skip live HEAD checks of play.google.com")
    args = ap.parse_args()
    base = args.base.rstrip("/")

    if not args.skip_play_head:
        for placement in PLACEMENTS:
            url = (f"{PLAY_BASE}&referrer=utm_source%3Dwebsite"
                   f"%26utm_medium%3D{placement}%26utm_campaign%3Dapp_promo")
            status, _ = fetch(url, head=True)
            if status == 0:  # some endpoints reject HEAD; retry with GET
                status, _ = fetch(url)
            check(f"Play Store URL 200 [{placement}]", status == 200, f"HTTP {status}")

    pages = {}
    for path in ["/", "/app", "/blog", "/privacy", "/carrier/jazz"]:
        status, body = fetch(base + path)
        pages[path] = (status, body)
        check(f"GET {path} == 200", status == 200, f"HTTP {status}")

    # Discover one guide post from the blog listing.
    slug = None
    m = re.search(r'href="(/blog/[^"]+)"', pages["/blog"][1])
    if m:
        slug = m.group(1)
    check("found a guide post link on /blog", bool(slug), slug or "")
    if slug:
        status, body = fetch(base + slug)
        pages[slug] = (status, body)
        check(f"GET {slug} == 200", status == 200, f"HTTP {status}")

    status_404, body_404 = fetch(base + "/no-such-page-app-promo-probe")
    pages["404"] = (status_404, body_404)
    check("custom 404 returns HTTP 404", status_404 == 404, f"HTTP {status_404}")

    for path, (_, body) in pages.items():
        found = placements_in(body)
        check(f"{path}: header placement link", found.get("header", 0) >= 1,
              str(found))
        check(f"{path}: footer placement link", found.get("footer", 0) >= 1)
        check(f'{path}: Urdu lang="ur" dir="rtl" present',
              'lang="ur"' in body and 'dir="rtl"' in body)
        check(f"{path}: Google Play badge image",
              "google-play-badge" in body)

    home = pages["/"][1]
    check("home: home placement link (homepage app section)",
          placements_in(home).get("home", 0) >= 1)
    check("home: link to /app page", 'href="/app"' in home)
    check("home: EN app-block title", "Download our Android app" in home)
    check("home: UR app-block title",
          "ہماری اینڈرائیڈ ایپ ڈاؤن لوڈ کریں" in home)

    if slug:
        check("guide post: guide placement link at article end",
              placements_in(pages[slug][1]).get("guide", 0) >= 1)

    app_body = pages["/app"][1]
    check("/app: app-page placement link",
          placements_in(app_body).get("app-page", 0) >= 1)
    check("/app: app privacy policy link", APP_PRIVACY_URL in app_body)
    check("/app: disclaimer (EN)",
          "not affiliated with PTA" in app_body)
    ld_blocks = re.findall(
        r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', app_body, re.S)
    mobile = None
    for block in ld_blocks:
        try:
            data = json.loads(block)
        except Exception:
            continue
        if isinstance(data, dict) and data.get("@type") == "MobileApplication":
            mobile = data
    check("/app: MobileApplication JSON-LD present", mobile is not None)
    if mobile:
        check("/app: JSON-LD name/operatingSystem/category/url only true data",
              mobile.get("name") == "SIM OWNER DETAIL - PAK SIM"
              and mobile.get("operatingSystem") == "Android"
              and mobile.get("applicationCategory") == "UtilitiesApplication"
              and mobile.get("url", "").startswith(PLAY_BASE))
        check("/app: JSON-LD has no aggregateRating/reviews/downloads",
              "aggregateRating" not in mobile and "review" not in str(mobile).lower())

    check("privacy page: links app privacy policy",
          APP_PRIVACY_URL in pages["/privacy"][1])

    check("404: EN not-found text",
          "The page you are looking for does not exist" in body_404)
    check("404: UR not-found text",
          "آپ جو صفحہ تلاش کر رہے ہیں وہ موجود نہیں ہے" in body_404)
    check("404: 404 placement link",
          placements_in(body_404).get("404", 0) >= 1)
    check("404: homepage link", 'href="/"' in body_404)

    # /apps legacy redirect (permanent) to /app
    req = urllib.request.Request(base + "/apps", method="HEAD",
                                 headers={"User-Agent": "verify-app-promo/1.0"})
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k):
            return None
    try:
        with urllib.request.build_opener(NoRedirect).open(req, timeout=15) as r:
            status, loc = r.status, r.headers.get("Location", "")
    except urllib.error.HTTPError as e:
        status, loc = e.code, e.headers.get("Location", "") if e.headers else ""
    check("/apps permanently redirects to /app",
          status in (301, 308) and loc.rstrip("/").endswith("/app"),
          f"HTTP {status} -> {loc}")

    print()
    if failures:
        print(f"{len(failures)} FAILURE(S):")
        for f in failures:
            print(f"  - {f}")
        return 1
    print("All Phase 3B app-promotion checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
