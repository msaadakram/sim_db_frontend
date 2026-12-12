import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendarDays, Clock3, UserRound } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { RelatedGuides } from '@/components/RelatedGuides';
import { ViewCounter } from '@/components/ViewCounter';
import { AppPromoBlock } from '@/components/AppPromoBlock';
import { getAllGuideSlugs, getBlogPostBySlug, getRelatedBlogPosts, estimateReadTime } from '@/lib/blog';
import { generateArticleSchema, generateFaqSchema, generateMeta } from '@/lib/generate-meta';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getBlogPostBySlug(slug);
  if (!guide) return { title: 'Guide Not Found | SIM Owner Detail' };
  return generateMeta({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/blog/${guide.slug}`,
    type: 'article',
    publishedTime: guide.datePublished,
    modifiedTime: guide.dateUpdated,
    author: guide.author,
    section: guide.category,
    tags: guide.tags,
    images: [guide.image],
  });
}

/**
 * Contextual internal links (Phase 3): linkify the first natural mention of
 * a related guide per page. No repeated links to the same target, never a
 * self-link, descriptive anchor text from the sentence itself.
 */
const CONTEXTUAL_LINKS: Array<{ phrase: string; href: string }> = [
  { phrase: 'network prefix guide', href: '/sim-prefixes' },
  { phrase: 'PTA complaint guide', href: '/blog/pta-complaint-guide-pakistan' },
  { phrase: 'block-a-lost-SIM guide', href: '/blog/block-lost-sim-pakistan' },
  { phrase: 'ownership-transfer guide', href: '/blog/sim-ownership-transfer-pakistan' },
  { phrase: 'biometric verification guide', href: '/blog/biometric-sim-verification-pakistan' },
  { phrase: 'CNIC guide', href: '/blog/check-sims-registered-on-your-cnic' },
];

function renderParagraph(text: string, currentPath: string, used: Set<string>) {
  type Segment = { kind: 'text'; value: string } | { kind: 'link'; value: string; href: string };
  const segments: Segment[] = [];
  let rest = text;

  // Repeatedly link the earliest unused eligible phrase.
  for (;;) {
    let best: { index: number; phrase: string; href: string } | null = null;
    for (const link of CONTEXTUAL_LINKS) {
      if (used.has(link.href) || link.href === currentPath) continue;
      const index = rest.toLowerCase().indexOf(link.phrase.toLowerCase());
      if (index === -1) continue;
      if (!best || index < best.index) best = { index, phrase: link.phrase, href: link.href };
    }
    if (!best) break;
    if (best.index > 0) segments.push({ kind: 'text', value: rest.slice(0, best.index) });
    segments.push({
      kind: 'link',
      value: rest.slice(best.index, best.index + best.phrase.length),
      href: best.href,
    });
    used.add(best.href);
    rest = rest.slice(best.index + best.phrase.length);
  }
  if (rest) segments.push({ kind: 'text', value: rest });

  return segments.map((seg, i) =>
    seg.kind === 'link' ? (
      <Link
        key={i}
        href={seg.href}
        className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {seg.value}
      </Link>
    ) : (
      <span key={i}>{seg.value}</span>
    )
  );
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getBlogPostBySlug(slug);
  if (!guide) notFound();

  const related = getRelatedBlogPosts(guide.slug, 4);
  const usedLinks = new Set<string>();
  const currentPath = `/blog/${guide.slug}`;
  const articleSchema = generateArticleSchema({
    title: guide.title,
    excerpt: guide.excerpt,
    image: guide.image,
    publishedDate: guide.datePublished,
    modifiedDate: guide.dateUpdated,
    author: guide.author,
    slug: guide.slug,
    category: guide.category,
  });
  const faqSchema = generateFaqSchema(guide.faqs);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Guides', href: '/blog' },
            { name: guide.title.length > 42 ? `${guide.title.slice(0, 42)}…` : guide.title, href: currentPath },
          ]}
        />

        <article className="mx-auto w-full max-w-4xl px-4 pt-6 sm:px-6 lg:px-8">
          <p className="mb-2 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {guide.category}
          </p>
          <h1 className="text-3xl leading-tight text-primary sm:text-4xl lg:text-[2.75rem]" style={{ fontFamily: "'Playfair Display', serif" }}>
            {guide.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border/70 pb-5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <UserRound className="h-4 w-4" aria-hidden="true" /> {guide.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" aria-hidden="true" /> Last updated{' '}
              {new Date(`${guide.dateUpdated}T00:00:00Z`).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                timeZone: 'UTC',
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" aria-hidden="true" /> {estimateReadTime(guide)}
            </span>
            <ViewCounter slug={guide.slug} />
          </div>

          <figure className="mt-6">
            <Image
              src={guide.image}
              alt={guide.imageAlt}
              width={1200}
              height={675}
              priority
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
          </figure>

          <div className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
            {guide.intro.map((paragraph, i) => (
              <p key={i}>{renderParagraph(paragraph, currentPath, usedLinks)}</p>
            ))}
          </div>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="mb-4 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                {section.heading}
              </h2>
              <div className="space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i}>{renderParagraph(paragraph, currentPath, usedLinks)}</p>
                ))}
              </div>
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-[1.05rem] leading-relaxed text-foreground/90">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{renderParagraph(bullet, currentPath, usedLinks)}</li>
                  ))}
                </ul>
              ) : null}
              {section.table ? (
                <figure className="mt-5 overflow-x-auto rounded-2xl border border-border/70">
                  {section.table.caption ? (
                    <figcaption className="border-b border-border/70 bg-muted/40 px-4 py-2.5 text-sm font-semibold text-foreground">
                      {section.table.caption}
                    </figcaption>
                  ) : null}
                  <table className="w-full min-w-[560px] text-left text-sm sm:text-base">
                    <thead>
                      <tr className="bg-primary/5">
                        {section.table.headers.map((header) => (
                          <th key={header} scope="col" className="px-4 py-3 font-semibold text-primary">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row.join('|')} className="border-t border-border/60">
                          {row.map((cell, i) => (
                            <td key={i} className="px-4 py-3 leading-relaxed text-foreground/90">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </figure>
              ) : null}
            </section>
          ))}

          <section aria-label="Frequently asked questions" className="mt-12 rounded-2xl bg-muted/40 p-6 sm:p-8">
            <h2 className="mb-5 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Frequently asked questions
            </h2>
            <dl className="space-y-6">
              {guide.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="mb-1.5 font-semibold text-foreground">{faq.question}</dt>
                  <dd className="leading-relaxed text-foreground/85">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-label="Official sources" className="mt-10 border-t border-border/70 pt-6">
            <h2 className="mb-3 text-lg font-semibold text-foreground">Official sources</h2>
            <ul className="space-y-2 text-sm sm:text-base">
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              Procedures can change. Confirm on the operator&rsquo;s or PTA&rsquo;s official website before acting, and
              see our <Link href="/disclaimer" className="text-primary underline underline-offset-4 hover:text-accent">disclaimer</Link>.
            </p>
          </section>

          <div className="mt-10">
            <AppPromoBlock placement="guide" variant="compact" showAppPageLink />
          </div>
        </article>

        <div className="pt-12">
          <RelatedGuides
            guides={related.map((post) => ({
              slug: post.slug,
              title: post.title,
              excerpt: post.excerpt,
              category: post.category,
            }))}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
