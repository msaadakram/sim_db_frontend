import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Consistent URL policy: no trailing slashes (except root), lowercase paths.
  trailingSlash: false,
  poweredByHeader: false,
  // All site imagery is self-hosted (public/); no remote image patterns needed.
  images: {
    remotePatterns: [],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
      {
        source: '/blog/:path*.webp',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/operators/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  async redirects() {
    // Canonical merges from the SEO cleanup (see redirects.csv). Single-hop
    // permanent redirects only — no chains, no loops.
    return [
      {
        // Preferred domain: sim.simownerdetail.app. Apex -> sim subdomain.
        // Host-scoped, so preview and localhost deployments are unaffected.
        source: '/:path*',
        has: [{ type: 'host', value: 'simownerdetail.app' }],
        destination: 'https://sim.simownerdetail.app/:path*',
        permanent: true,
      },
      {
        // www -> sim subdomain (single canonical host).
        source: '/:path*',
        has: [{ type: 'host', value: 'www.simownerdetail.app' }],
        destination: 'https://sim.simownerdetail.app/:path*',
        permanent: true,
      },
      {
        // Phase 3B: the dedicated, indexable app page is /app/. The legacy
        // /apps page duplicated it with outdated play-store links, so it
        // permanently redirects instead of serving a conflicting copy.
        source: '/apps',
        destination: '/app',
        permanent: true,
      },
      {
        // Old Pakistan doorway hub -> flagship official CNIC SIM check guide.
        source: '/pk',
        destination: '/blog/check-sims-registered-on-your-cnic',
        permanent: true,
      },
      {
        // Carrier-comparison doorway -> single network-prefix guide.
        source: '/pk/carriers/compare',
        destination: '/sim-prefixes',
        permanent: true,
      },
      {
        // Overlapping lawful CNIC-check posts merged into the flagship guide.
        source: '/blog/check-cnic-details-online-pakistan-latest-method-2026',
        destination: '/blog/check-sims-registered-on-your-cnic',
        permanent: true,
      },
      {
        source: '/blog/pakistan-cnic-and-number-detail-check-by-sms-method-2026-guide',
        destination: '/blog/check-sims-registered-on-your-cnic',
        permanent: true,
      },
      {
        source: '/blog/how-to-check-sim-details-pakistan-2026-guide',
        destination: '/blog/check-sims-registered-on-your-cnic',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
