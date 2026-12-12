import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AppFallbackBlock } from './AppPromoBlock';

export interface RelatedGuide {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
}

/** "Related guides" block required on every guide/blog post (Phase 3/4). */
export function RelatedGuides({ guides, title = 'Related guides' }: { guides: RelatedGuide[]; title?: string }) {
  if (!guides.length) {
    // Phase 3B fallback: never leave a blank section when there is no data.
    return (
      <section aria-label={title} className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <AppFallbackBlock />
      </section>
    );
  }
  return (
    <section aria-label={title} className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
      <h2 className="mb-4 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
        {title}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.slug} className="rounded-2xl border border-border/60 bg-white p-5 shadow-sm transition hover:shadow-md">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">{guide.category}</p>
            <h3 className="mb-2 leading-snug">
              <Link
                href={`/blog/${guide.slug}`}
                className="font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {guide.title}
              </Link>
            </h3>
            <p className="mb-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{guide.excerpt}</p>
            <Link
              href={`/blog/${guide.slug}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Read guide<span className="sr-only">: {guide.title}</span> <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
