import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, PhoneOff, Siren, ArrowRight, BadgeCheck } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { ScrollToTop } from '@/components/ScrollToTop';
import { BlogSection, type BlogSectionPost } from '@/components/BlogSection';
import { NewsletterSubscribeSection } from '@/components/NewsletterSubscribeSection';
import { AppDownloadSection } from '@/components/AppDownloadSection';
import { SiteSearch } from '@/components/SiteSearch';
import { OPERATORS } from '@/data/operators';
import { generateFaqSchema } from '@/lib/generate-meta';

const OPERATOR_LOGOS: Record<string, string> = {
  jazz: '/operators/jazz.png',
  zong: '/operators/zong.png',
  ufone: '/operators/ufone.png',
  telenor: '/operators/telenor.png',
};

const HOME_FAQS = [
  {
    question: 'Can a website show me the owner name or address behind any phone number?',
    answer:
      'No. That information is held by mobile operators for the registered CNIC holder and is not public. Websites promising name-and-address lookups by number either fabricate results or harvest your own details. The lawful checks are the other way round: PTA\u2019s 668 service lists the SIMs issued on your own CNIC, to you.',
  },
  {
    question: 'How do I check which SIMs are issued on my CNIC?',
    answer:
      'SMS your 13-digit CNIC number (without dashes) to 668 from any mobile, or enter it at PTA\u2019s official portal cnic.sims.pk. Our step-by-step guide explains how to read the reply and block numbers you do not recognise.',
  },
  {
    question: 'I lost my phone. What should I do first?',
    answer:
      'Block the SIM immediately — Jazz 111, Zong 310, Ufone 333, Telenor 345, SCOM 355 from their own networks, or the long helpline numbers on each operator hub from any other phone. Then secure your bank and wallet apps, and visit a franchise with your original CNIC for a replacement SIM with the same number.',
  },
  {
    question: 'A number starts with 03xx. Which network is it on?',
    answer:
      'The prefix shows the network that originally issued the number: 030x/032x Jazz, 031x Zong, 033x Ufone, 034x Telenor, 0355 SCOM. After number porting, a number can move networks while keeping its prefix, so the prefix alone does not prove today\u2019s network. See our prefix guide.',
  },
] as const;

const START_CARDS = [
  {
    icon: BadgeCheck,
    title: 'Check SIMs on your CNIC',
    text: 'Use PTA\u2019s official 668 SMS service or cnic.sims.pk portal to list every SIM issued on your CNIC — and catch numbers you never bought.',
    href: '/blog/check-sims-registered-on-your-cnic',
    cta: 'Open the 668 guide',
  },
  {
    icon: PhoneOff,
    title: 'Block a lost SIM fast',
    text: 'One helpline call stops the number being misused. Then secure your bank and wallet apps and collect a replacement SIM with the same number.',
    href: '/blog/block-lost-sim-pakistan',
    cta: 'Block my lost SIM',
  },
  {
    icon: Siren,
    title: 'Report spam & fraud',
    text: 'Forward spam SMS to 9000, opt out of telemarketing on 3627, and escalate fraud or harassment to PTA CMS or NCCIA on 1799.',
    href: '/blog/report-spam-and-fraud-calls-pakistan',
    cta: 'Report a scam number',
  },
] as const;

interface HomeContentProps {
  blogPosts: BlogSectionPost[];
}

export function HomeContent({ blogPosts }: HomeContentProps) {
  const faqSchema = generateFaqSchema([...HOME_FAQS]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />
      <main className="w-full">
        <HeroSection />

        {/* Number & CNIC search engine (DL/CNC integration) */}
        <section id="search" aria-label="Number and CNIC search" className="bg-white pb-4 pt-12 sm:pt-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl text-primary sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Search by number or CNIC
            </h2>
            <p className="mx-auto mb-8 mt-3 max-w-2xl text-center text-foreground/75">
              Enter a mobile number or CNIC to search the database here. If the data is not available on the
              website, download the app and get it there.
            </p>
            <SiteSearch variant="compact" />
          </div>
        </section>

        {/* Start here */}
        <section aria-label="Start here" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl text-primary sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Start here: three things every SIM owner should know
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-center text-foreground/75">
              Your number unlocks banking, wallets and password resets, so managing the SIMs registered to your CNIC
              is basic digital hygiene — and PTA and the operators provide official tools for all of it.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {START_CARDS.map((card) => (
                <article key={card.href} className="rounded-2xl border border-border/70 bg-white p-6 shadow-sm transition hover:shadow-md">
                  <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden="true">
                    <card.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">{card.title}</h3>
                  <p className="mb-5 leading-relaxed text-muted-foreground">{card.text}</p>
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {card.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Operators */}
        <section id="operators" aria-label="Operator guides" className="bg-muted/40 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl text-primary sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Pick your network
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-center text-foreground/75">
              Each hub lists the operator&rsquo;s official helplines, how to block a lost SIM, where biometric
              verification happens, and how to escalate a complaint to PTA — for Jazz, Zong, Ufone, Telenor and SCOM.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {OPERATORS.map((operator) => (
                <article key={operator.slug} className="flex flex-col rounded-2xl border border-border/70 bg-white p-5 shadow-sm transition hover:shadow-md">
                  <span className="mb-3 flex h-14 items-center" aria-hidden="true">
                    {OPERATOR_LOGOS[operator.slug] ? (
                      <Image src={OPERATOR_LOGOS[operator.slug]} alt={`${operator.name} logo`} width={96} height={40} className="max-h-10 w-auto object-contain" />
                    ) : (
                      <span className="flex h-10 w-20 items-center justify-center rounded-lg bg-primary text-sm font-bold tracking-wide text-white">SCOM</span>
                    )}
                  </span>
                  <h3 className="mb-1.5 text-lg font-semibold text-foreground">{operator.name} SIM guide</h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                    Helpline {operator.helplineOwn}. {operator.regionNote}
                  </p>
                  <Link
                    href={`/carrier/${operator.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {operator.name} helplines &amp; help <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <BlogSection initialPosts={blogPosts} />

        {/* Safety band */}
        <section aria-label="SIM safety" className="bg-gradient-to-br from-primary to-[#5A9EA1] py-14 text-white sm:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/80">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" /> SIM safety
              </p>
              <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                Protect the number your accounts depend on
              </h2>
              <p className="mt-3 text-white/85">
                Never read OTPs to callers, never hand over CNIC photocopies, and re-check the SIMs on your CNIC every
                few months. Our safety hub collects the fraud patterns Pakistanis actually meet — fake prize SMS,
                impersonation calls and loan-app harassment — with the exact reporting channels for each.
              </p>
              <Link
                href="/sim-safety"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary shadow-md transition hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Open the SIM safety hub <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="space-y-3 rounded-2xl bg-white/10 p-6 text-white/90 backdrop-blur-sm">
              {[
                'SMS your CNIC to 668 to audit your own record — free, official, two minutes.',
                'Forward spam SMS to 9000; send REG to 3627 to stop telemarketing calls.',
                'Lost phone? Block the SIM first (helplines on each operator hub), then secure your apps.',
                'Fraud or harassment? NCCIA helpline 1799 — preserve screenshots and numbers first.',
              ].map((item) => (
                <li key={item} className="flex gap-2.5 leading-relaxed">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <NewsletterSubscribeSection
          title="New SIM safety guides, first"
          description="Occasional emails when we publish a new guide on checking your own CNIC SIMs, blocking a lost SIM, biometric verification or reporting fraud in Pakistan. No spam, unsubscribe anytime."
        />

        {/* Homepage FAQ (visible content, schema above) */}
        <section aria-label="Frequently asked questions" className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-6 text-center text-3xl text-primary sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Frequently asked questions
            </h2>
            <dl className="space-y-6">
              {HOME_FAQS.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-border/70 bg-white p-6 shadow-sm">
                  <dt className="mb-2 font-semibold text-foreground">{faq.question}</dt>
                  <dd className="leading-relaxed text-foreground/85">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <AppDownloadSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
