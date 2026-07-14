import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { GlobalSearchCard } from '@/components/GlobalSearchCard';
import { ScrollToTop } from '@/components/ScrollToTop';
import { BlogPage as BlogPageContent } from '@/components/BlogPage';
import { Footer } from '@/components/Footer';
import { getAllBlogPosts } from '@/lib/blog';
import { getSiteUrl, getCanonicalUrl } from '@/lib/site-url';
import { getPageKeywordSet } from '@/lib/seo-keywords';
import { BreadcrumbJsonLd } from 'next-seo';
import { SEO_SITE_NAME } from '@/lib/next-seo';

export const revalidate = 60;

const SITE_URL = getSiteUrl();
const CANONICAL_URL = getCanonicalUrl();
const BLOG_DESCRIPTION =
  'Explore step-by-step guides on SIM owner details, mobile number information, live tracker SIM data, registered SIM card checks, sim ownership verification, and sim details by number in Pakistan — updated 2026.';

export const metadata: Metadata = {
  title: 'SIM Owner Details Blog – Mobile Number Information & SIM Card Guides Pakistan 2026',
  description: BLOG_DESCRIPTION,
  keywords: getPageKeywordSet('blog', 20),
  alternates: {
    canonical: `${CANONICAL_URL}/blog`,
  },
  openGraph: {
    title: 'SIM Owner Details Blog – Mobile Number Information & SIM Card Guides Pakistan',
    description: BLOG_DESCRIPTION,
    url: `${CANONICAL_URL}/blog`,
    siteName: SEO_SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SIM Owner Details Blog – Live Tracker SIM Data & Mobile Number Guides',
    description:
      'Read Pakistan\'s most complete SIM owner details guides: mobile number information, live tracker SIM data, registered SIM checks, sim ownership verification, and more.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

function SectionLoader() {
  return (
    <div className="w-full min-h-[400px] flex items-center justify-center">
      <div className="w-10 h-10 border-3 border-accent/30 border-t-accent rounded-full animate-spin"></div>
    </div>
  );
}

export default async function BlogListPage() {
  const posts = getAllBlogPosts();
  const blogUrl = `${SITE_URL}/blog`;
  const blogCollectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'SIM Owner Details Blog – Pakistan SIM & Mobile Number Guides',
    url: blogUrl,
    description: BLOG_DESCRIPTION,
    about: [
      { '@type': 'Thing', name: 'SIM Owner Details' },
      { '@type': 'Thing', name: 'Mobile Number Information' },
      { '@type': 'Thing', name: 'Live Tracker SIM Data' },
      { '@type': 'Thing', name: 'Registered SIM Card' },
      { '@type': 'Thing', name: 'SIM Ownership Check' },
    ],
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts
        .filter((post) => Boolean(post.slug))
        .slice(0, 30)
        .map((post, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}/blog/${post.slug}`,
          name: post.title,
        })),
    },
  } as const;

  return (
    <div className="min-h-screen overflow-x-hidden">
      <script
        id="collection-jsonld-blog"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionSchema) }}
      />
      <BreadcrumbJsonLd
        scriptId="breadcrumb-jsonld-blog"
        items={[
          { name: 'Home', item: SITE_URL },
          { name: 'SIM Owner Details Blog', item: blogUrl },
        ]}
      />
      <Header />
      <main className="w-full">
        <div className="pt-16 sm:pt-20">
          <GlobalSearchCard className="pt-5 sm:pt-6 pb-5 sm:pb-7" />
          <BlogPageContent posts={posts} />
          <Suspense fallback={<SectionLoader />}>
            <Footer />
          </Suspense>
        </div>
      </main>
      <ScrollToTop />
    </div>
  );
}
