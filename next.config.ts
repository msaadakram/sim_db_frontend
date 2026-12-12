import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  // Consistent URL policy: no trailing slashes (except root), lowercase paths.
  trailingSlash: false,
  async redirects() {
    // Canonical merges from the SEO cleanup (see redirects.csv). Single-hop
    // permanent redirects only — no chains, no loops.
    return [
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
