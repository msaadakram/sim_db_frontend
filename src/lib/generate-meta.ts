import type { Metadata } from 'next';
import { getCanonicalUrl, getSiteUrl } from './site-url';

/**
 * Central metadata builder (SEO cleanup, Phase 5).
 * - Self-referencing canonical on the preferred www host for every page.
 * - No keyword-stuffing keyword lists, no placeholder verification tokens,
 *   no invented social handles.
 * - Titles/descriptions are final strings per page (50–60 / 140–160 chars,
 *   enforced by content and verified in Phase 6).
 */

export const SITE_NAME = 'SIM Owner Detail';
export const SITE_URL = getSiteUrl();

interface MetaOptions {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
  images?: string[];
  noindex?: boolean;
  nofollow?: boolean;
  /** @deprecated Ignored. Keyword-surface stuffing was removed in the SEO cleanup. */
  surface?: string;
  keywords?: string[];
}

export function generateMeta(options: MetaOptions): Metadata {
  const {
    title,
    description,
    path = '/',
    type = 'website',
    publishedTime,
    modifiedTime,
    author,
    section,
    tags,
    images = [],
    noindex = false,
    nofollow = false,
  } = options;

  const url = getCanonicalUrl(path);
  const ogImages = (images.length > 0 ? images : ['/og-default.png']).map((img) =>
    img.startsWith('http') ? img : `${SITE_URL}${img.startsWith('/') ? img : `/${img}`}`
  );

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: author ? [{ name: author }] : [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
      index: !noindex,
      follow: !nofollow,
      googleBot: {
        index: !noindex,
        follow: !nofollow,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: 'en_PK',
      images: ogImages.map((img) => ({
        url: img,
        width: 1200,
        height: 630,
        alt: `${title} — ${SITE_NAME}`,
      })),
      ...(type === 'article'
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: author ? [author] : [SITE_NAME],
            section,
            tags,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImages,
    },
    alternates: {
      canonical: url,
    },
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    email: 'support@sim.simownerdetail.app',
    areaServed: 'PK',
    knowsAbout: [
      'PTA SIM Information System (668)',
      'SIM registration on CNIC in Pakistan',
      'Biometric SIM verification',
      'Blocking lost SIMs',
      'Reporting spam and fraud calls to PTA',
    ],
  } as const;
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'en-PK',
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: `${SITE_URL}/icon-512.png`,
    },
  } as const;
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : getCanonicalUrl(item.url),
    })),
  };
}

export function generateArticleSchema(data: {
  title: string;
  excerpt: string;
  image?: string;
  publishedDate: string;
  modifiedDate?: string;
  author: string;
  slug: string;
  category: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: data.title,
    description: data.excerpt,
    image: data.image
      ? data.image.startsWith('http')
        ? data.image
        : `${SITE_URL}${data.image}`
      : `${SITE_URL}/og-default.png`,
    datePublished: data.publishedDate,
    dateModified: data.modifiedDate ?? data.publishedDate,
    author: {
      '@type': 'Person',
      name: data.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': getCanonicalUrl(`/blog/${data.slug}`),
    },
    articleSection: data.category,
    inLanguage: 'en-PK',
  } as const;
}

export function generateFaqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  } as const;
}

/** @deprecated Interim compatibility shim for not-yet-rewritten templates. */
export function generateStructuredData(
  type: 'website' | 'article' | 'faq' | 'service' | 'webpage',
  data: Record<string, unknown> = {}
) {
  switch (type) {
    case 'website':
      return generateWebsiteSchema();
    case 'article':
      return generateArticleSchema({
        title: String(data.title ?? SITE_NAME),
        excerpt: String(data.excerpt ?? data.description ?? ''),
        image: data.image ? String(data.image) : undefined,
        publishedDate: String(data.publishedDate ?? new Date().toISOString()),
        modifiedDate: data.modifiedDate ? String(data.modifiedDate) : undefined,
        author: String(data.author ?? SITE_NAME),
        slug: String(data.slug ?? ''),
        category: String(data.category ?? 'Guide'),
      });
    case 'faq':
      return generateFaqSchema(
        ((data.questions ?? []) as Array<{ question: string; answer: string }>) ?? []
      );
    case 'webpage':
      return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: String(data.title ?? SITE_NAME),
        description: String(data.description ?? ''),
        url: getCanonicalUrl(String(data.path ?? '/')),
        isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
      } as const;
    case 'service':
    default:
      return generateWebsiteSchema();
  }
}
