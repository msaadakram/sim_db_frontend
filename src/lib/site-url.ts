const DEFAULT_LOCAL_SITE_URL = 'http://localhost:3000';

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
 * Preferred production domain (SEO cleanup, Phase 5): www.
 * The apex host 301-redirects to www (see next.config.ts redirects), and
 * every canonical/OG/sitemap URL is generated on this host.
 */
export const PREFERRED_HOST = 'www.simownerdetail.app';

function toPreferredHost(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'simownerdetail.app') {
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
    return vercelProductionUrl;
  }

  const vercelPreviewUrl = normalizeUrl(process.env.VERCEL_URL ?? '');
  if (vercelPreviewUrl) {
    return vercelPreviewUrl;
  }

  return DEFAULT_LOCAL_SITE_URL;
}

/** Absolute canonical URL for a site path (e.g. '/sim-safety'). */
export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${cleanPath === '/' ? '' : cleanPath}`;
}
