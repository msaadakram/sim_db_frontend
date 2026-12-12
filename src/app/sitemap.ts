import type { MetadataRoute } from 'next';
import { getSitemapBlogEntries } from '@/lib/blog';
import { getCanonicalUrl } from '@/lib/site-url';

/**
 * Clean sitemap (Phase 5): only indexable, 200-status, canonical URLs.
 * Removed/redirected URLs (/search, /pk/*, lookup blog posts, /features)
 * are absent by construction. Replaces the former next-sitemap postbuild.
 */

const LASTMOD = new Date('2026-12-12T00:00:00Z');

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/sim-safety', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/sim-prefixes', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/blog', changeFrequency: 'daily', priority: 0.9 },
  { path: '/carrier/jazz', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/carrier/zong', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/carrier/ufone', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/carrier/telenor', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/carrier/scom', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/app', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/about', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: getCanonicalUrl(route.path),
    lastModified: LASTMOD,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const guideEntries: MetadataRoute.Sitemap = getSitemapBlogEntries().map((entry) => ({
    url: getCanonicalUrl(`/blog/${entry.slug}`),
    lastModified: new Date(`${entry.updatedAt}T00:00:00Z`),
    changeFrequency: 'monthly',
    priority: entry.slug === 'check-sims-registered-on-your-cnic' ? 0.95 : 0.8,
  }));

  return [...staticEntries, ...guideEntries];
}
