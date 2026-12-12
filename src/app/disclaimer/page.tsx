import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { generateMeta } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'Disclaimer — SIM OWNER DETAIL Is Independent, Not PTA',
  description:
    'SIM OWNER DETAIL is independent \u2014 not affiliated with PTA or any operator. Guides rely on sources; confirm procedures before acting. No lookups offered.',
  path: '/disclaimer',
});

const SECTIONS = [
  {
    heading: 'Independent website — not affiliated with PTA or operators',
    paragraphs: [
      'SIM OWNER DETAIL is an independent informational website. It is not affiliated with, endorsed by, or operated by the Pakistan Telecommunication Authority (PTA), the Government of Pakistan, NADRA, or any mobile operator — including Jazz, Zong, Ufone, Telenor and SCOM. Operator and authority names and trademarks belong to their respective owners and are used only to identify official channels.',
    ],
  },
  {
    heading: 'Guides, not services',
    paragraphs: [
      'Our pages explain how to use official self-service channels for your own SIMs (for example PTA\u2019s 668 SMS service and cnic.sims.pk portal, operator helplines, franchises and complaint systems). We do not sell SIMs, change accounts, or verify identities, and we do not offer lookups of other people\u2019s names, CNICs, addresses or live locations from a phone number.',
    ],
  },
  {
    heading: 'Accuracy',
    paragraphs: [
      'We research guides against official PTA and operator sources and date-stamp updates. Procedures, codes, fees and helplines can change; always confirm on the relevant official website before acting. If you find an error, email support@sim.simownerdetail.app with the official source and we will correct it.',
    ],
  },
  {
    heading: 'Not legal, financial or official advice',
    paragraphs: [
      'Guides summarise public procedures for information only. They are not legal advice, tax advice, or an official communication from PTA, NADRA, the FIA/NCCIA or any operator. For disputes about your identity record, criminal matters, or account closures, use the responsible authority\u2019s complaint channel and, where needed, qualified legal counsel. Where a guide describes a typical process (for example biometric verification at a franchise), individual branches and operators may apply additional checks — the counter\u2019s written requirements govern your case.',
    ],
  },
  {
    heading: 'External links and the companion app',
    paragraphs: [
      'External links go to official operator/authority sites and are provided for convenience. Our companion Android app is independently published, contains advertising, and is governed by its own privacy policy; availability of information in the app depends on its underlying sources and applicable law.',
    ],
  },
  {
    heading: 'Availability and changes',
    paragraphs: [
      'Guides are written for users in Pakistan and reflect Pakistani regulation and operator practice as of their "Last updated" dates. Content may be revised, merged or removed as official procedures change; removed guide URLs that had a clear successor are redirected permanently, and withdrawn lookups are returned as 410 Gone rather than replaced with misleading content. We aim for zero placeholder text on live pages — if you ever find a blank or broken page, email support@sim.simownerdetail.app and we will fix or remove it promptly.',
    ],
  },
] as const;

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Disclaimer', href: '/disclaimer' },
          ]}
        />
        <article className="mx-auto w-full max-w-4xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl leading-tight text-primary sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Disclaimer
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
          <p className="mt-8 leading-relaxed text-foreground/90">
            See also our <Link href="/terms" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Terms</Link>,{' '}
            <Link href="/privacy" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Privacy Policy</Link> and{' '}
            <Link href="/about" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">About page</Link>.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
