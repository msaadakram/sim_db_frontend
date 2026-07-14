import { Suspense, lazy } from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { GlobalSearchCard } from '@/components/GlobalSearchCard';
import { ScrollToTop } from '@/components/ScrollToTop';
import { AppPage as AppPageContent } from '@/components/AppPage';
import { getSiteUrl, getCanonicalUrl } from '@/lib/site-url';
import { getPageKeywordSet } from '@/lib/seo-keywords';
import { SEO_SITE_NAME } from '@/lib/next-seo';

const SITE_URL = getSiteUrl();
const CANONICAL_URL = getCanonicalUrl();
const APPS_DESCRIPTION =
  'Download the SIM Owner Details app to check mobile number owner details, live tracker SIM data, sim card details by number, sim ownership check, and phone number details with name — free for Pakistan users.';

const APPS_FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does the SIM owner details app work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Enter any mobile number and the app instantly returns SIM owner details, sim card information, mobile number details with owner name, and registered SIM card status for all Pakistan networks.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does the app show live tracker SIM data?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The app features live tracker SIM data, real-time sim tracking number updates, and instant sim details by number — giving you the most current mobile number information available.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I check owner details by mobile number for free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Owner details by mobile number, phone number owner details, and mobile owner details are all available free of charge through our app and web platform.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which networks does the sim ownership check support?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Our sim ownership check covers all major Pakistan networks: Jazz, Zong, Telenor, and Ufone. It supports sim card details, sim details check, mobile number data, and sim name check for all operators.',
      },
    },
  ],
} as const;

export const metadata: Metadata = {
  title: 'SIM Owner Details App – Mobile Number Lookup & Live Tracker SIM Data Pakistan',
  description: APPS_DESCRIPTION,
  keywords: getPageKeywordSet('apps', 16),
  alternates: {
    canonical: `${CANONICAL_URL}/apps`,
  },
  openGraph: {
    title: 'SIM Owner Details App – Check Mobile Number Information & Sim Card Details',
    description: APPS_DESCRIPTION,
    url: `${CANONICAL_URL}/apps`,
    siteName: SEO_SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SIM Owner Details App – Live Tracker & Mobile Number Owner Details',
    description:
      'Get SIM owner details, mobile number owner details, live tracker SIM data, sim ownership check, and phone number details with name. Free app for Pakistan.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const Footer = lazy(() => import('@/components/Footer').then((m) => ({ default: m.Footer })));

function SectionLoader() {
  return (
    <div className="w-full min-h-[400px] flex items-center justify-center">
      <div className="w-10 h-10 border-3 border-accent/30 border-t-accent rounded-full animate-spin"></div>
    </div>
  );
}

export default function AppsPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <script
        id="faq-jsonld-apps"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APPS_FAQ_JSON_LD) }}
      />
      <Header />
      <main className="w-full">
        <div className="pt-16 sm:pt-20">
          <GlobalSearchCard className="pt-5 sm:pt-6 pb-5 sm:pb-7" />
          <AppPageContent />
          <Suspense fallback={<SectionLoader />}>
            <Footer />
          </Suspense>
        </div>
      </main>
      <ScrollToTop />
    </div>
  );
}
