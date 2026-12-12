import { Suspense, lazy } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { ScrollToTop } from '@/components/ScrollToTop';
import { AppPromoBlock } from '@/components/AppPromoBlock';
import { generateMeta, generateBreadcrumbSchema } from '@/lib/generate-meta';
import { getSiteUrl } from '@/lib/site-url';
import {
  APP_DESCRIPTION,
  APP_DEVELOPER,
  APP_DISCLAIMER,
  APP_NAME,
  APP_PRIVACY_POLICY_URL,
  getAppJsonLd,
} from '@/lib/app-promo';

const SITE_URL = getSiteUrl();
const APP_PAGE_URL = `${SITE_URL}/app`;

export const metadata: Metadata = generateMeta({
  title: 'SIM OWNER DETAIL - PAK SIM Android App | Download on Google Play',
  description:
    'Download SIM OWNER DETAIL - PAK SIM, a simple utility app for convenient access to SIM-related information and services in Pakistan. How to install, privacy policy, disclaimer and FAQ.',
  path: '/app',
  surface: 'apps',
  type: 'website',
});

const Footer = lazy(() => import('@/components/Footer').then((m) => ({ default: m.Footer })));

function SectionLoader() {
  return (
    <div className="flex min-h-[400px] w-full items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-3 border-accent/30 border-t-accent"></div>
    </div>
  );
}

/** Visible FAQs — keep in sync with the FAQPage JSON-LD below (same wording). */
const FAQS = [
  {
    question: 'What is SIM OWNER DETAIL - PAK SIM?',
    answer:
      'SIM OWNER DETAIL - PAK SIM is a simple utility app for convenient access to SIM-related information and services in Pakistan. It is developed by infinity casual.',
  },
  {
    question: 'How do I install the app?',
    answer:
      'Tap “Download from Google Play” on this page to open the app on Google Play, tap Install, and then open the app from your Android home screen or app drawer.',
  },
  {
    question: 'Can the app show any person’s CNIC, address, name or live location from a phone number?',
    answer:
      'No. The app makes no such claim. Information and services in the app depend on the underlying sources, permissions and the applicable laws of Pakistan, so use the app responsibly and only for lawful purposes.',
  },
  {
    question: 'Is the app affiliated with PTA, the government or a mobile operator?',
    answer:
      'No. This is an independent app and is not affiliated with PTA, the government or any mobile operator. The app contains ads.',
  },
  {
    question: 'Where can I read the app’s privacy policy?',
    answer:
      'The app’s privacy policy is available at sim-owner-details-policy.pages.dev. You can also read this website’s Privacy Policy page for information about this website.',
  },
  {
    question: 'Does this page replace the guides on this website?',
    answer:
      'No. The guides and information on this website stand on their own. The app is an additional, convenient way to access SIM-related information and services in Pakistan.',
  },
] as const;

const appJsonLd = getAppJsonLd(SITE_URL);
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};
const breadcrumbJsonLd = generateBreadcrumbSchema([
  { name: 'Home', url: SITE_URL },
  { name: 'Android App', url: APP_PAGE_URL },
]);

export default function AppPageRoute() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <script
        id="app-mobileapplication-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <script
        id="app-faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        id="app-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />
      <main className="w-full">
        <div className="pt-16 sm:pt-20">

          <div className="bg-white">
            <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>{' '}
                <span aria-hidden="true">/</span>{' '}
                <span aria-current="page" className="text-primary">
                  Android App
                </span>
              </nav>

              <h1
                className="text-3xl leading-tight text-primary sm:text-4xl md:text-5xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {APP_NAME} Android App
              </h1>
              <p lang="ur" dir="rtl" className="urdu-text mt-2 text-xl text-primary sm:text-2xl">
                ہماری اینڈرائیڈ ایپ ڈاؤن لوڈ کریں
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Developer: {APP_DEVELOPER} · Android · Google Play
              </p>

              <section aria-labelledby="app-what-heading" className="mt-10">
                <h2
                  id="app-what-heading"
                  className="text-2xl text-primary sm:text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  What the app does
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{APP_DESCRIPTION}</p>
                <p lang="ur" dir="rtl" className="urdu-text mt-1 leading-relaxed text-muted-foreground">
                  پاکستان میں سم سے متعلق معلومات اور سہولیات تک آسان رسائی کے لیے ایک سادہ یوٹیلیٹی ایپ۔
                </p>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  SIM-related information and services for Pakistan in one simple app. If a
                  particular piece of information is not available on this website, the app may
                  offer related SIM information and services — availability depends on the
                  underlying sources, permissions and applicable laws (see the disclaimer below).
                </p>
              </section>

              <AppPromoBlock placement="app-page" className="mt-10" showAppPageLink={false} />

              <section aria-labelledby="app-install-heading" className="mt-12">
                <h2
                  id="app-install-heading"
                  className="text-2xl text-primary sm:text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  How to install the app
                </h2>
                <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-muted-foreground">
                  <li>
                    Tap <strong className="text-primary">Download from Google Play</strong> above
                    (or the Google Play badge). This opens the app’s page on Google Play in your
                    browser or the Play Store app.
                  </li>
                  <li>Tap <strong className="text-primary">Install</strong> on Google Play.</li>
                  <li>
                    Wait for the download to finish, then open{' '}
                    <strong className="text-primary">{APP_NAME}</strong> from your home screen or
                    app drawer.
                  </li>
                  <li>
                    Grant only the permissions the app asks for and that you are comfortable with.
                    The app contains ads.
                  </li>
                </ol>
                <p lang="ur" dir="rtl" className="urdu-text mt-3 leading-relaxed text-muted-foreground">
                  تنصیب کے لیے اوپر موجود گوگل پلے کا بٹن دبائیں، پلے اسٹور پر Install پر ٹیپ کریں اور پھر ایپ کھولیں۔
                </p>
              </section>

              <section aria-labelledby="app-privacy-heading" className="mt-12">
                <h2
                  id="app-privacy-heading"
                  className="text-2xl text-primary sm:text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Privacy policy
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  The privacy policy for the Android app is available at{' '}
                  <a
                    href={APP_PRIVACY_POLICY_URL}
                    target="_blank"
                    rel="noopener"
                    className="text-accent underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    sim-owner-details-policy.pages.dev
                  </a>
                  . For this website, see our{' '}
                  <Link
                    href="/privacy"
                    className="text-accent underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Privacy Policy
                  </Link>{' '}
                  page.
                </p>
              </section>

              <section aria-labelledby="app-disclaimer-heading" className="mt-12">
                <h2
                  id="app-disclaimer-heading"
                  className="text-2xl text-primary sm:text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Disclaimer
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{APP_DISCLAIMER.en}</p>
                <p lang="ur" dir="rtl" className="urdu-text mt-2 leading-relaxed text-muted-foreground">
                  {APP_DISCLAIMER.ur}
                </p>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  See also our website{' '}
                  <Link
                    href="/disclaimer"
                    className="text-accent underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Disclaimer
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/blog"
                    className="text-accent underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    SIM verification guides
                  </Link>
                  .
                </p>
              </section>

              <section aria-labelledby="app-faq-heading" className="mt-12">
                <h2
                  id="app-faq-heading"
                  className="text-2xl text-primary sm:text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Frequently asked questions
                </h2>
                <div className="mt-5 space-y-3">
                  {FAQS.map((faq) => (
                    <div
                      key={faq.question}
                      className="overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm"
                    >
                      <details className="group">
                        <summary className="cursor-pointer list-none p-5 text-base font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-lg">
                          {faq.question}
                        </summary>
                        <p className="px-5 pb-5 leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </p>
                      </details>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <Suspense fallback={<SectionLoader />}>
            <Footer />
          </Suspense>
        </div>
      </main>
      <ScrollToTop />
    </div>
  );
}
