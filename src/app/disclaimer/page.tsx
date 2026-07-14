import { Suspense, lazy } from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { GlobalSearchCard } from '@/components/GlobalSearchCard';
import { ScrollToTop } from '@/components/ScrollToTop';
import { DisclaimerPage as DisclaimerPageContent } from '@/components/DisclaimerPage';
import { getSiteUrl, getCanonicalUrl } from '@/lib/site-url';
import { SEO_SITE_NAME } from '@/lib/next-seo';

const SITE_URL = getSiteUrl();
const CANONICAL_URL = getCanonicalUrl();

const DISCLAIMER_DESCRIPTION =
  'Read the SIM Owner Details disclaimer and legal policy covering acceptable use of sim card details, mobile number information, live tracker SIM data, sim ownership check results, and sim details by number in Pakistan.';

export const metadata: Metadata = {
  title: 'Disclaimer – SIM Owner Details Legal & Privacy Policy for Mobile Number Information',
  description: DISCLAIMER_DESCRIPTION,
  keywords: [
    'sim owner details disclaimer',
    'sim card details legal policy',
    'mobile number information privacy',
    'live tracker sim data legal use',
    'sim ownership check policy',
    'sim details by number acceptable use',
    'registered sim card legal',
    'mobile number details privacy policy pakistan',
  ],
  alternates: {
    canonical: `${CANONICAL_URL}/disclaimer`,
  },
  openGraph: {
    title: 'Disclaimer – SIM Owner Details Legal & Privacy Policy',
    description: DISCLAIMER_DESCRIPTION,
    url: `${CANONICAL_URL}/disclaimer`,
    siteName: SEO_SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'SIM Owner Details – Disclaimer & Legal Policy',
    description:
      'Understand the legal and privacy boundaries for using SIM owner details, mobile number information, sim card details, and live tracker SIM data in Pakistan.',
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

export default function DisclaimerRoutePage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main className="w-full">
        <div className="pt-16 sm:pt-20">
          <GlobalSearchCard className="pt-5 sm:pt-6 pb-5 sm:pb-7" />
          <DisclaimerPageContent />
          <Suspense fallback={<SectionLoader />}>
            <Footer />
          </Suspense>
        </div>
      </main>
      <ScrollToTop />
    </div>
  );
}
