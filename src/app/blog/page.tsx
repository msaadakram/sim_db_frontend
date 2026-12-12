import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock3 } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { AppPromoBlock, AppFallbackBlock } from '@/components/AppPromoBlock';
import { getAllBlogPosts } from '@/lib/blog';
import { generateMeta } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'SIM Guides for Pakistan — CNIC Check, Blocking & Safety',
  description:
    'Step-by-step guides for your own SIMs in Pakistan: check SIMs on your CNIC (PTA 668), block a lost SIM, biometric verification, transfers and fraud reporting.',
  path: '/blog',
});

export const revalidate = 3600;

export default function BlogListPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Guides', href: '/blog' },
          ]}
        />
        <div className="mx-auto w-full max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl text-3xl leading-tight text-primary sm:text-4xl lg:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            SIM guides for Pakistan
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/85">
            Practical, official-method help for managing your own SIMs: checking which numbers are issued on your
            CNIC through PTA, blocking a lost SIM, biometric verification, ownership transfer, and reporting spam or
            fraud. Written for Jazz, Zong, Ufone, Telenor and SCOM customers — no other-person lookups, ever.
          </p>

          {posts.length === 0 ? (
            <div className="mt-10">
              {/* Phase 3B fallback: never render a blank listing when there is no data */}
              <AppFallbackBlock />
            </div>
          ) : null}

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm transition hover:shadow-md"
              >
                <Link href={`/blog/${post.slug}`} className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" aria-label={post.title}>
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={800}
                    height={450}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-accent">{post.category}</p>
                  <h2 className="mb-2 text-lg leading-snug">
                    <Link href={`/blog/${post.slug}`} className="font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Clock3 className="h-4 w-4" aria-hidden="true" /> {post.readTime}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      aria-label={`Read: ${post.title}`}
                    >
                      Read guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-4xl">
            <AppPromoBlock placement="guide" variant="compact" showAppPageLink />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
