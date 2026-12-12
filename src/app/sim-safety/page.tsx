import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, PhoneOff, Siren, BadgeCheck, Fingerprint, ArrowRight } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { RelatedGuides } from '@/components/RelatedGuides';
import { AppPromoBlock } from '@/components/AppPromoBlock';
import { getAllBlogPosts } from '@/lib/blog';
import { generateFaqSchema, generateMeta } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'SIM Safety Hub Pakistan — Protect Your Number & CNIC',
  description:
    'Protect your SIM and CNIC: audit SIMs on your CNIC via 668, block a lost SIM, spot prize/OTP scams, and report fraud to PTA 9000 or NCCIA 1799. Start here.',
  path: '/sim-safety',
});

const FAQS = [
  {
    question: 'What is the single most important SIM safety check?',
    answer:
      'SMS your own CNIC to 668 (or use cnic.sims.pk) to list every SIM issued on your CNIC. Unknown numbers mean someone may have registered a connection on your identity — block them through the operator and escalate to PTA if needed.',
  },
  {
    question: 'Someone called claiming to be from my bank and asked for an OTP. What now?',
    answer:
      'Do not share it — banks and PTA never ask for OTPs. Hang up, screenshot the number, and call your bank\u2019s official helpline yourself. If you already shared an OTP or sent money, freeze accounts immediately and report to NCCIA on 1799.',
  },
  {
    question: 'My phone suddenly has no signal. Is that a scam sign?',
    answer:
      'It can indicate a fraudulent SIM swap or a block. Call your operator\u2019s helpline from another phone straight away (Jazz 111, Zong 310, Ufone 333, Telenor 345, SCOM 355) and ask whether your SIM was replaced or blocked. Treat unexplained signal loss on your primary number as urgent.',
  },
] as const;

const PILLARS = [
  {
    icon: BadgeCheck,
    title: 'Audit your CNIC record',
    text: 'Two minutes with PTA 668 shows every SIM issued on your identity. Repeat it every few months and after buying or replacing any SIM.',
    href: '/blog/check-sims-registered-on-your-cnic',
    cta: 'Run the 668 check',
  },
  {
    icon: PhoneOff,
    title: 'Block a lost SIM in minutes',
    text: 'One helpline call stops your number being misused for OTPs and wallets. Keep the reference, then replace the SIM biometrically.',
    href: '/blog/block-lost-sim-pakistan',
    cta: 'Block a lost SIM',
  },
  {
    icon: Siren,
    title: 'Spot and report scams',
    text: 'Fake prizes, impersonation calls and OTP phishing share the same red flags. Forward spam to 9000 and report crimes to NCCIA 1799.',
    href: '/blog/report-spam-and-fraud-calls-pakistan',
    cta: 'Report spam & fraud',
  },
  {
    icon: Fingerprint,
    title: 'Biometrics done right',
    text: 'Buy SIMs only at authorised outlets with your original CNIC and your own fingerprints. Never buy “already active” SIMs from street sellers.',
    href: '/blog/biometric-sim-verification-pakistan',
    cta: 'How verification works',
  },
] as const;

export default function SimSafetyPage() {
  const faqSchema = generateFaqSchema([...FAQS]);
  const related = getAllBlogPosts().slice(0, 4);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'SIM Safety', href: '/sim-safety' },
          ]}
        />
        <article className="mx-auto w-full max-w-4xl px-4 pt-6 sm:px-6 lg:px-8">
          <p className="mb-2 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-primary">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" /> SIM safety hub
          </p>
          <h1 className="text-3xl leading-tight text-primary sm:text-4xl lg:text-[2.75rem]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Protect your number, your CNIC and your accounts
          </h1>
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
            <p>
              In Pakistan your mobile number is more than a phone line: it receives bank OTPs, unlocks Easypaisa and
              JazzCash wallets, and proves your identity across dozens of services. That makes the SIM a target — for
              fake prize messages, impersonation calls, loan-app harassment and fraudulent registrations on other
              people&rsquo;s CNICs. The good news is that PTA and the operators provide official tools that stop most of
              this, and they take minutes to use.
            </p>
            <p>
              This hub organises everything by the situation you are in. No account, no lookout service, no
              other-person lookup exists here — just the official self-service channels, explained step by step.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PILLARS.map((pillar) => (
              <article key={pillar.href} className="rounded-2xl border border-border/70 bg-white p-6 shadow-sm transition hover:shadow-md">
                <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden="true">
                  <pillar.icon className="h-5 w-5" />
                </span>
                <h2 className="mb-2 text-xl font-semibold text-foreground">{pillar.title}</h2>
                <p className="mb-4 leading-relaxed text-muted-foreground">{pillar.text}</p>
                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {pillar.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <section className="mt-12">
            <h2 className="mb-4 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              If something has already gone wrong
            </h2>
            <figure className="overflow-x-auto rounded-2xl border border-border/70">
              <table className="w-full min-w-[520px] text-left text-sm sm:text-base">
                <thead>
                  <tr className="bg-primary/5">
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Situation</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">First action</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Then report to</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">Phone or SIM lost/stolen</td>
                    <td className="px-4 py-3">Block via operator helpline (see lost-SIM guide)</td>
                    <td className="px-4 py-3">Police report if stolen; keep helpline reference</td>
                  </tr>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">Spam/promotional SMS</td>
                    <td className="px-4 py-3">Forward to <strong>9000</strong>; block sender</td>
                    <td className="px-4 py-3">DNCR: send REG to 3627</td>
                  </tr>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">Fraud, threats, harassment</td>
                    <td className="px-4 py-3">Stop contact; screenshot number + messages</td>
                    <td className="px-4 py-3">NCCIA <strong>1799</strong> · complaint.nccia.gov.pk</td>
                  </tr>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">Money sent to a scammer</td>
                    <td className="px-4 py-3">Call bank/Easypaisa/JazzCash immediately to flag</td>
                    <td className="px-4 py-3">NCCIA 1799 + PTA CMS with transaction IDs</td>
                  </tr>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">Unknown SIM on your CNIC</td>
                    <td className="px-4 py-3">Save your 668 reply; call issuing operator to block</td>
                    <td className="px-4 py-3">PTA CMS · complaint.pta.gov.pk</td>
                  </tr>
                </tbody>
              </table>
            </figure>
          </section>

          <section aria-label="Safety frequently asked questions" className="mt-12 rounded-2xl bg-muted/40 p-6 sm:p-8">
            <h2 className="mb-5 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Frequently asked questions
            </h2>
            <dl className="space-y-6">
              {FAQS.map((faq) => (
                <div key={faq.question}>
                  <dt className="mb-1.5 font-semibold text-foreground">{faq.question}</dt>
                  <dd className="leading-relaxed text-foreground/85">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-10">
            <AppPromoBlock placement="guide" variant="compact" showAppPageLink />
          </div>
        </article>

        <div className="pt-12">
          <RelatedGuides
            title="Essential SIM safety reading"
            guides={related.map((post) => ({ slug: post.slug, title: post.title, excerpt: post.excerpt, category: post.category }))}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
