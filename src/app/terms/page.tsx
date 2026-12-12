import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { generateMeta } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'Terms of Use — SIM OWNER DETAIL (Pakistan SIM Guides)',
  description:
    'Terms for using SIM OWNER DETAIL: informational guides only, no account services, official-source reliance, external links, liability limits and changes.',
  path: '/terms',
});

const SECTIONS = [
  {
    heading: '1. About this website',
    paragraphs: [
      'SIM OWNER DETAIL (sim.simownerdetail.app) is an independent informational website about managing mobile SIMs in Pakistan. By using this site you agree to these Terms. If you do not agree, please do not use the site.',
    ],
  },
  {
    heading: '2. Informational content only — no account services',
    paragraphs: [
      'Guides on this site explain how to use official PTA and operator channels for your own SIMs. We do not sell SIMs, modify accounts, block or unblock numbers, or verify identities. Any action described in a guide (blocking a SIM, biometric verification, ownership transfer, complaints) must be completed by you through the operator or authority named in the guide.',
      'We never provide lookups of another person\u2019s name, CNIC, address or location, and we do not ask for your CNIC photograph, OTP, PIN or password. If any website asks for those things in our name, it is not us — leave it and report it.',
    ],
  },
  {
    heading: '3. Accuracy and official sources',
    paragraphs: [
      'We verify procedures, short codes and helpline numbers against official PTA and operator sources and show a "Last updated" date on guides. Procedures, fees and codes can change without notice; the operator\u2019s or PTA\u2019s current official information always prevails over anything on this site. Confirm details before acting, especially before paying any fee at an outlet.',
    ],
  },
  {
    heading: '4. External links',
    paragraphs: [
      'Guides link to official websites (pta.gov.pk, cnic.sims.pk, operator sites, complaint systems) and the site promotes our companion Android app via Google Play. We are not responsible for the content, availability or privacy practices of external websites and apps, and a link does not imply endorsement.',
    ],
  },
  {
    heading: '5. Acceptable use',
    paragraphs: [
      'You may use this site for lawful, personal information purposes. You must not misrepresent our content as official operator/PTA communication, scrape the site in a way that burdens the service, attempt to interfere with the site\u2019s operation, or use our guides to facilitate wrongdoing. Operator names and trademarks remain the property of their respective owners.',
    ],
  },
  {
    heading: '6. Liability',
    paragraphs: [
      'Content is provided "as is" without warranties of any kind. To the maximum extent permitted by law, SIM OWNER DETAIL is not liable for losses arising from reliance on guide content, actions taken on third-party websites, or operator/authority decisions. Nothing in these Terms limits liability that cannot lawfully be limited.',
    ],
  },
  {
    heading: '7. Changes and contact',
    paragraphs: [
      'We may update these Terms and will change the date below. Continued use after changes means you accept the updated Terms. Questions about these Terms: support@sim.simownerdetail.app. See also our Privacy Policy and Disclaimer.',
    ],
  },
] as const;

export default function TermsPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Terms', href: '/terms' },
          ]}
        />
        <article className="mx-auto w-full max-w-4xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl leading-tight text-primary sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Terms of Use
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">Last updated 12 December 2026</p>
          {SECTIONS.map((section) => (
            <section key={section.heading} className="mt-8">
              <h2 className="mb-3 text-xl font-semibold text-foreground sm:text-2xl">{section.heading}</h2>
              <div className="space-y-3 leading-relaxed text-foreground/90">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
}
