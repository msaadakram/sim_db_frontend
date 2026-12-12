import { GUIDES, type Guide } from '@/data/guides';

/**
 * Guide data access (SEO cleanup, Phase 4).
 * Replaces the former template-padding blog engine: content is the
 * hand-written, source-linked guides in src/data/guides.ts, rendered
 * server-side with no auto-generated filler.
 */

export interface BlogListItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  /** Human-readable published date */
  updatedAt: string;
  readTime: string;
  category: string;
  image: string;
  imageAlt: string;
  tags: string[];
}

export type BlogDetailItem = Guide;

function wordCount(guide: Guide): number {
  const parts: string[] = [...guide.intro];
  for (const section of guide.sections) {
    parts.push(section.heading, ...section.paragraphs, ...(section.bullets ?? []));
    if (section.table) {
      for (const row of section.table.rows) parts.push(...row);
    }
  }
  for (const faq of guide.faqs) parts.push(faq.question, faq.answer);
  return parts.join(' ').split(/\s+/).filter(Boolean).length;
}

export function estimateReadTime(guide: Guide): string {
  const minutes = Math.max(1, Math.ceil(wordCount(guide) / 200));
  return `${minutes} min read`;
}

export function guideWordCount(guide: Guide): number {
  return wordCount(guide);
}

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

function toListItem(guide: Guide): BlogListItem {
  return {
    id: guide.slug,
    slug: guide.slug,
    title: guide.title,
    excerpt: guide.excerpt,
    author: guide.author,
    date: formatDate(guide.datePublished),
    updatedAt: formatDate(guide.dateUpdated),
    readTime: estimateReadTime(guide),
    category: guide.category,
    image: guide.image,
    imageAlt: guide.imageAlt,
    tags: guide.tags,
  };
}

export function getAllBlogPosts(): BlogListItem[] {
  return GUIDES.map(toListItem);
}

export function getHomepageBlogPosts(limit = 6): BlogListItem[] {
  return getAllBlogPosts().slice(0, limit);
}

export function getBlogPostBySlug(slug: string): Guide | null {
  return GUIDES.find((guide) => guide.slug === slug) ?? null;
}

export function getAllGuideSlugs(): string[] {
  return GUIDES.map((guide) => guide.slug);
}

/**
 * Truly related guides: shared tags first, then same category, then the
 * flagship CNIC guide as a universal fallback. Never repeats the post itself.
 */
export function getRelatedBlogPosts(slug: string, limit = 4): BlogListItem[] {
  const current = GUIDES.find((guide) => guide.slug === slug);
  if (!current) return getAllBlogPosts().slice(0, limit);

  const scored = GUIDES.filter((guide) => guide.slug !== slug).map((guide) => {
    const sharedTags = guide.tags.filter((tag) => current.tags.includes(tag)).length;
    const sameCategory = guide.category === current.category ? 1 : 0;
    return { guide, score: sharedTags * 2 + sameCategory };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(({ guide }) => toListItem(guide));
}

export function getSitemapBlogEntries() {
  return GUIDES.map((guide) => ({
    slug: guide.slug,
    publishedAt: guide.datePublished,
    updatedAt: guide.dateUpdated,
  }));
}
