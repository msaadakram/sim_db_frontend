import { NextRequest, NextResponse } from 'next/server';

/**
 * Gone (410) handling for removed URL groups (SEO cleanup, Phase 2).
 *
 * - /search and /api/website-search: the former other-person lookup feature
 *   (redirected visitors' numbers to name/CNIC/address results). Removed
 *   completely per content policy; these URLs intentionally return 410.
 * - /pk/check/* and /pk/carriers/*: 115 templated doorway pages. Removed.
 * - /features: thin marketing duplicate of the homepage. Removed.
 * - Five blog posts whose intent was other-person lookup (owner name by
 *   number, WhatsApp/Facebook ownership, location tracking). Removed.
 *
 * 301 merges live in next.config.ts redirects() (see redirects.csv).
 * Exact paths handled by config redirects (/pk, /pk/carriers/compare,
 * /apps, merged blog posts) are let through here as a safety net in case
 * proxy ordering changes.
 */

const GONE_EXACT = new Set([
  '/search',
  '/features',
  '/blog/check-sim-owner-name-details-online-pakistan-easy-method-2026',
  '/blog/check-sim-owner-details-pakistan-online-free-2026',
  '/blog/google-map-location-check-of-pakistan-number-2026-guide',
  '/blog/facebook-ownership-check-of-pakistan-number-2026-guide',
  '/blog/sim-whatsapp-detail-in-pakistan-complete-guide-2026',
]);

const PASS_THROUGH_EXACT = new Set(['/pk', '/pk/carriers/compare']);

function gone(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/api/')) {
    return NextResponse.json(
      { error: 'Gone', message: 'This endpoint has been removed.' },
      { status: 410 }
    );
  }
  return new NextResponse(
    '410 Gone\n\nThis page has been removed. See https://www.simownerdetail.app/\n',
    { status: 410, headers: { 'content-type': 'text/plain; charset=utf-8' } }
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PASS_THROUGH_EXACT.has(pathname)) {
    return NextResponse.next();
  }
  if (
    GONE_EXACT.has(pathname) ||
    pathname.startsWith('/api/website-search') ||
    pathname.startsWith('/pk/check/') ||
    pathname.startsWith('/pk/carriers/')
  ) {
    return gone(request);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/search',
    '/api/website-search/:path*',
    '/features',
    '/pk/:path*',
    '/blog/check-sim-owner-name-details-online-pakistan-easy-method-2026',
    '/blog/check-sim-owner-details-pakistan-online-free-2026',
    '/blog/google-map-location-check-of-pakistan-number-2026-guide',
    '/blog/facebook-ownership-check-of-pakistan-number-2026-guide',
    '/blog/sim-whatsapp-detail-in-pakistan-complete-guide-2026',
  ],
};
