import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AppDisclaimer, PlayStoreBadgeLink } from '@/components/AppPromoBlock';
import { GuideFinder } from '@/components/GuideFinder';
import { APP_NOT_FOUND_TEXT, APP_PROMO_TEXT, getPlayStoreUrl } from '@/lib/app-promo';
import { getAllBlogPosts } from '@/lib/blog';

const CATEGORY_LINKS = [
  { label: 'Check your CNIC SIMs (PTA 668)', href: '/blog/check-sims-registered-on-your-cnic' },
  { label: 'Block a lost SIM', href: '/blog/block-lost-sim-pakistan' },
  { label: 'Report spam & fraud calls', href: '/blog/report-spam-and-fraud-calls-pakistan' },
  { label: 'SIM safety hub', href: '/sim-safety' },
  { label: 'Network prefix guide', href: '/sim-prefixes' },
  { label: 'All guides', href: '/blog' },
] as const;

export const metadata: Metadata = {
  title: 'Page Not Found | SIM OWNER DETAIL',
  description: APP_NOT_FOUND_TEXT.en,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const latestGuides = getAllBlogPosts().slice(0, 5);
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main className="w-full pt-16 sm:pt-20">
        <section className="bg-white">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
            <p className="text-sm font-semibold tracking-widest text-primary">404</p>
            <h1
              className="mt-3 text-3xl leading-tight text-primary sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Page not found
            </h1>
            <p className="mt-4 leading-relaxed text-muted-foreground">{APP_NOT_FOUND_TEXT.en}</p>
            <p lang="ur" dir="rtl" className="urdu-text mt-2 leading-relaxed text-muted-foreground">
              {APP_NOT_FOUND_TEXT.ur}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Go to the homepage</span>
                <span lang="ur" dir="rtl" className="urdu-text">
                  ہوم پیج پر جائیں
                </span>
              </Link>
              <a
                href={getPlayStoreUrl('404')}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{APP_PROMO_TEXT.en.button}</span>
                <span lang="ur" dir="rtl" className="urdu-text">
                  {APP_PROMO_TEXT.ur.button}
                </span>
              </a>
            </div>

            <GuideFinder
              items={latestGuides.map((post) => ({
                slug: post.slug,
                title: post.title,
                category: post.category,
              }))}
            />

            <nav aria-label="Popular sections" className="mt-10 text-left">
              <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Popular sections
              </h2>
              <ul className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {CATEGORY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block rounded-full border border-border px-4 py-2 text-sm font-medium text-primary transition hover:border-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {latestGuides.length > 0 ? (
              <nav aria-label="Latest guides" className="mt-8 text-left">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Latest guides
                </h2>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {latestGuides.map((post) => (
                    <li key={post.slug}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-sm text-primary underline-offset-4 hover:underline"
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <div className="mt-8 flex justify-center">
              <PlayStoreBadgeLink placement="404" />
            </div>

            <AppDisclaimer className="mx-auto mt-8 max-w-xl text-left" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
