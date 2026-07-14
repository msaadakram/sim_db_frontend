import { Suspense, lazy } from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { GlobalSearchCard } from '@/components/GlobalSearchCard';
import { ScrollToTop } from '@/components/ScrollToTop';
import { FeaturesPage as FeaturesPageContent } from '@/components/FeaturesPage';
import { getSiteUrl, getCanonicalUrl } from '@/lib/site-url';
import { getPageKeywordSet } from '@/lib/seo-keywords';
import { SEO_SITE_NAME } from '@/lib/next-seo';

const SITE_URL = getSiteUrl();
const CANONICAL_URL = getCanonicalUrl();
const FEATURES_DESCRIPTION =
  'Discover powerful features for checking SIM owner details, mobile number information, live tracker SIM data, sim ownership check, sim details by number, registered SIM card lookup, and real-time sim card details in Pakistan.';

const FEATURES_FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I check SIM owner details by number?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Enter any mobile number in our search tool and instantly get SIM owner details including the registered owner name, sim card information, and mobile number details with owner name and address.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I check mobile number details with owner name and address?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our platform provides mobile number details with owner name and address, phone number details with name, and sim ownership check results for Pakistan networks including Jazz, Zong, Telenor, and Ufone.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is live tracker SIM data?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Live tracker SIM data refers to real-time SIM card details and sim information including network, registration status, owner details, and sim tracking number — all accessible through our secure portal.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I verify a registered SIM card?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Use our sim ownership check tool to verify registered SIM cards. Simply enter the number and our system will return the sim card information, sim details check result, and ownership status instantly.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is it possible to check sim details online for free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our platform offers free sim details online lookup, mobile number information checks, and owner details by mobile number — no registration required for basic queries.',
      },
    },
  ],
} as const;

export const metadata: Metadata = {
  title: 'SIM Owner Details Features – Mobile Number Information & Live Tracker SIM Data',
  description: FEATURES_DESCRIPTION,
  keywords: getPageKeywordSet('features', 18),
  alternates: {
    canonical: `${CANONICAL_URL}/features`,
  },
  openGraph: {
    title: 'SIM Owner Details Features – Check Mobile Number Information & Sim Card Details',
    description: FEATURES_DESCRIPTION,
    url: `${SITE_URL}/features`,
    siteName: SEO_SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SIM Owner Details Features – Live Tracker & Mobile Number Lookup',
    description:
      'Check SIM owner details, mobile number information, live tracker SIM data, sim ownership check, and sim card details online. Works for Jazz, Zong, Telenor, Ufone Pakistan.',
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

export default function FeaturesRoutePage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <script
        id="faq-jsonld-features"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FEATURES_FAQ_JSON_LD) }}
      />
      <Header />
      <main className="w-full">
        <div className="pt-16 sm:pt-20">
          <GlobalSearchCard className="pt-5 sm:pt-6 pb-5 sm:pb-7" />
          <FeaturesPageContent />
          <Suspense fallback={<SectionLoader />}>
            <Footer />
          </Suspense>
        </div>
      </main>
      <ScrollToTop />
    </div>
  );
}
