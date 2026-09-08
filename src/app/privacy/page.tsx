import { Suspense, lazy } from 'react';
import { Header } from '@/components/Header';
import { GlobalSearchCard } from '@/components/GlobalSearchCard';
import { ScrollToTop } from '@/components/ScrollToTop';
import { PrivacyPage as PrivacyPageContent } from '@/components/PrivacyPage';
import { generateMeta, generateStructuredData, generateBreadcrumbSchema } from '@/lib/generate-meta';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.simownerdetail.app';
const PRIVACY_URL = `${SITE_URL}/privacy`;

const PRIVACY_DESCRIPTION =
  'About SIM Owner Detail app: check SIM owner details online, phone number details, mobile number details with name, SIM number check, sim details by number, and live tracker sim data with privacy-safe, secure workflows in Pakistan.';

export const metadata = generateMeta({
  title: 'Privacy Policy - About SIM Owner Detail App | SIM Check & Phone Number Details',
  description: PRIVACY_DESCRIPTION,
  path: '/privacy',
  surface: 'apps',
  type: 'website',
});

const Footer = lazy(() => import('@/components/Footer').then((m) => ({ default: m.Footer })));

function SectionLoader() {
  return (
    <div className="w-full min-h-[400px] flex items-center justify-center">
      <div className="w-10 h-10 border-3 border-accent/30 border-t-accent rounded-full animate-spin"></div>
    </div>
  );
}

export default function PrivacyRoutePage() {
  const privacyPageSchema = generateStructuredData('webpage', {
    title: 'Privacy Policy - About SIM Owner Detail App',
    description: PRIVACY_DESCRIPTION,
    path: '/privacy',
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Privacy Policy - About the App', url: PRIVACY_URL },
  ]);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <script
        id="privacy-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyPageSchema) }}
      />
      <script
        id="breadcrumb-jsonld-privacy"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />
      <main className="w-full">
        <div className="pt-16 sm:pt-20">
          <GlobalSearchCard className="pt-5 sm:pt-6 pb-5 sm:pb-7" />
          <PrivacyPageContent />
          <Suspense fallback={<SectionLoader />}>
            <Footer />
          </Suspense>
        </div>
      </main>
      <ScrollToTop />
    </div>
  );
}
