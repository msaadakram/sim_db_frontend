import type { MetadataRoute } from 'next';
import { getCanonicalUrl } from '@/lib/site-url';

/**
 * robots.txt (Phase 5): allow crawling of content (CSS/JS are never blocked),
 * disallow only API endpoints. Removed lookup URLs return 410 regardless.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/search'],
      },
    ],
    sitemap: getCanonicalUrl('/sitemap.xml'),
  };
}
