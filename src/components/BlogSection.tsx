import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock3 } from 'lucide-react';
import { AppFallbackBlock } from './AppPromoBlock';

export interface BlogSectionPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  imageAlt?: string;
}

/** Latest guides on the homepage (server-rendered; no fake search). */
export function BlogSection({ initialPosts }: { initialPosts: BlogSectionPost[] }) {
  if (!initialPosts.length) {
    // Phase 3B fallback: never render a blank section when there is no data.
    return (
      <section aria-label="Latest SIM guides" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AppFallbackBlock />
        </div>
      </section>
    );
  }
  const posts = initialPosts.slice(0, 3);

  return (
    <section aria-label="Latest SIM guides" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">Learn &amp; stay safe</p>
            <h2 className="text-3xl text-primary sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Latest SIM guides
            </h2>
            <p className="mt-2 max-w-2xl text-foreground/75">
              Step-by-step help using official PTA and operator channels — written for people managing their own SIMs.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-primary px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View all guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm transition hover:shadow-md">
              <Link href={`/blog/${post.slug}`} className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" aria-label={post.title}>
                <Image src={post.image} alt={post.imageAlt ?? post.title} width={800} height={450} className="aspect-[16/9] w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</p>
                <h3 className="mb-2 leading-snug">
                  <Link href={`/blog/${post.slug}`} className="font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    {post.title}
                  </Link>
                </h3>
                <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock3 className="h-4 w-4" aria-hidden="true" /> {post.readTime}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
