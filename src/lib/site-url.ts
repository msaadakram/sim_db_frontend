/** Production canonical host (final domain): the sim subdomain. */
export const PRODUCTION_HOST = 'sim.simownerdetail.app';

function normalizeUrl(value: string): string {
  const trimmed = value.trim();

  if (!trimmed) {
    return '';
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  return withProtocol.replace(/\/+$/, '');
}

/**
 * Preferred production domain (final): sim.simownerdetail.app.
 * Both the apex (simownerdetail.app) and www host 301-redirect to the sim
 * subdomain (see next.config.ts redirects), and every canonical/OG/sitemap
 * URL is generated on this host.
 */
export const PREFERRED_HOST = PRODUCTION_HOST;

function toPreferredHost(url: string): string {
  try {
    const parsed = new URL(url);
    if (
      parsed.hostname === 'simownerdetail.app' ||
      parsed.hostname === 'www.simownerdetail.app'
    ) {
      parsed.hostname = PREFERRED_HOST;
    }
    return parsed.toString().replace(/\/+$/, '');
  } catch {
    return url;
  }
}

export function getSiteUrl(): string {
  const explicitSiteUrl = normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL ?? '');
  if (explicitSiteUrl) {
    return toPreferredHost(explicitSiteUrl);
  }

  const vercelProductionUrl = normalizeUrl(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? ''
  );
  if (vercelProductionUrl) {
    return toPreferredHost(vercelProductionUrl);
  }

  const vercelPreviewUrl = normalizeUrl(process.env.VERCEL_URL ?? '');
  if (vercelPreviewUrl) {
    return vercelPreviewUrl;
  }

  // No env configured: use the production sim subdomain so canonicals and
  // sitemap.xml are correct by default. Local development can set
  // NEXT_PUBLIC_SITE_URL=http://localhost:3000 explicitly.
  return `https://${PRODUCTION_HOST}`;
}

/** Absolute canonical URL for a site path (e.g. '/sim-safety'). */
export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${cleanPath === '/' ? '' : cleanPath}`;
}
