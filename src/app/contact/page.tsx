import { Suspense, lazy } from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { GlobalSearchCard } from '@/components/GlobalSearchCard';
import { ScrollToTop } from '@/components/ScrollToTop';
import { getSiteUrl, getCanonicalUrl } from '@/lib/site-url';
import { SEO_SITE_NAME } from '@/lib/next-seo';
import { BreadcrumbJsonLd } from 'next-seo';

const SITE_URL = getSiteUrl();
const CANONICAL_URL = getCanonicalUrl();
const CONTACT_URL = `${CANONICAL_URL}/contact`;

const CONTACT_DESCRIPTION =
  'Contact SIM Owner Details support for help with mobile number information lookup, live tracker SIM data queries, sim card details, sim ownership checks, and sim details by number for Pakistan.';

const CONTACT_PAGE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: `Contact ${SEO_SITE_NAME}`,
  url: CONTACT_URL,
  description: CONTACT_DESCRIPTION,
  mainEntity: {
    '@type': 'Organization',
    name: SEO_SITE_NAME,
    url: SITE_URL,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@simownerdetail.app',
        telephone: '+92 300 1234567',
        areaServed: 'PK',
        availableLanguage: ['en', 'ur'],
      },
    ],
  },
} as const;

const CONTACT_FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I get help with SIM owner details lookup?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Email our support team at support@simownerdetail.app with your mobile number query, sim card details issue, or live tracker SIM data problem. We respond within one business day.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I report a wrong sim ownership check result?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. If your sim ownership check or mobile number information result looks incorrect, contact us with the number and expected details. Our team will investigate and correct the sim details by number data.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer business API access for mobile number details?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Business users and developers can request API access for bulk mobile number owner details, sim card information, and live tracker SIM data via our partnerships channel.',
      },
    },
  ],
} as const;

export const metadata: Metadata = {
  title: 'Contact SIM Owner Details – Support for Mobile Number Information & SIM Queries',
  description: CONTACT_DESCRIPTION,
  keywords: [
    'contact sim owner details',
    'sim owner details support',
    'mobile number information help',
    'sim card details support pakistan',
    'live tracker sim data query',
    'sim ownership check support',
    'sim details by number help',
  ],
  alternates: {
    canonical: CONTACT_URL,
  },
  openGraph: {
    title: 'Contact SIM Owner Details – Mobile Number Information Support Pakistan',
    description: CONTACT_DESCRIPTION,
    url: CONTACT_URL,
    siteName: SEO_SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Contact SIM Owner Details Support Team',
    description:
      'Get help with SIM owner details, mobile number information, live tracker SIM data, and sim ownership check queries for Pakistan.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const Footer = lazy(() => import('@/components/Footer').then((m) => ({ default: m.Footer })));

function SectionLoader() {
  return (
    <div className="w-full min-h-[220px] flex items-center justify-center">
      <div className="w-10 h-10 border-3 border-accent/30 border-t-accent rounded-full animate-spin"></div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <script
        id="contact-page-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_PAGE_JSON_LD) }}
      />
      <script
        id="contact-faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_FAQ_JSON_LD) }}
      />

      <BreadcrumbJsonLd
        scriptId="breadcrumb-jsonld-contact"
        items={[
          { name: 'Home', item: SITE_URL },
          { name: 'Contact', item: CONTACT_URL },
        ]}
      />

      <Header />

      <main className="w-full">
        <div className="pt-16 sm:pt-20">
          <GlobalSearchCard className="pt-5 sm:pt-6 pb-5 sm:pb-7" />

          <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-muted/30 to-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <h1
                  className="text-4xl sm:text-5xl md:text-6xl text-primary mb-5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Get in Touch
                </h1>
                <p
                  className="text-base sm:text-lg text-muted-foreground leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Need help with <strong>SIM owner details</strong>, <strong>mobile number information</strong>,
                  <strong> live tracker SIM data</strong>, or <strong>sim ownership check</strong>?
                  Reach our team below — we reply within one business day.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-10">
                <a
                  href="mailto:support@simownerdetail.app"
                  className="rounded-2xl border border-border/60 bg-white p-6 shadow-sm hover:shadow-lg transition group"
                >
                  <div className="text-3xl mb-3">📧</div>
                  <h2
                    className="text-xl text-primary mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Support Email
                  </h2>
                  <p className="text-muted-foreground text-sm mb-3">
                    For SIM card details issues, wrong sim ownership check results, or mobile number
                    information queries.
                  </p>
                  <p className="text-accent font-medium group-hover:underline">support@simownerdetail.app</p>
                </a>

                <a
                  href="mailto:partnerships@simownerdetail.app"
                  className="rounded-2xl border border-border/60 bg-white p-6 shadow-sm hover:shadow-lg transition group"
                >
                  <div className="text-3xl mb-3">🤝</div>
                  <h2
                    className="text-xl text-primary mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Partnerships & API
                  </h2>
                  <p className="text-muted-foreground text-sm mb-3">
                    API access for bulk mobile number owner details, live tracker SIM data, and
                    enterprise sim card information integration.
                  </p>
                  <p className="text-accent font-medium group-hover:underline">partnerships@simownerdetail.app</p>
                </a>

                <a
                  href="tel:+923001234567"
                  className="rounded-2xl border border-border/60 bg-white p-6 shadow-sm hover:shadow-lg transition group"
                >
                  <div className="text-3xl mb-3">📞</div>
                  <h2
                    className="text-xl text-primary mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Phone Support
                  </h2>
                  <p className="text-muted-foreground text-sm mb-3">
                    Urgent sim details by number issues, sim tracking number disputes, or
                    live tracker SIM data errors.
                  </p>
                  <p className="text-accent font-medium group-hover:underline">+92 300 1234567</p>
                </a>
              </div>

              <div className="rounded-3xl border border-border/60 bg-white p-6 sm:p-8 shadow-sm">
                <h2
                  className="text-2xl sm:text-3xl text-primary mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  ⚡ Before You Contact Us
                </h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">✔</span>
                    Include the mobile number or sim card details that caused the issue.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">✔</span>
                    Mention whether your query is about sim owner details, mobile number information, or live tracker SIM data.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent font-bold">✔</span>
                    Share the page URL where you encountered incorrect sim ownership check results.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-red-500 font-bold">✘</span>
                    Never share full CNIC images, OTPs, or sensitive personal credentials via email.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <Suspense fallback={<SectionLoader />}>
            <Footer />
          </Suspense>
        </div>
      </main>

      <ScrollToTop />
    </div>
  );
}
