import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, BookOpenCheck, Mail, Smartphone } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { generateMeta } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'About SIM Owner Detail — Independent Pakistan SIM Guides',
  description:
    'SIM OWNER DETAIL is an independent guide site for managing your own SIMs in Pakistan using official PTA and operator channels. How we research, what we never do, and how to reach us.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
          ]}
        />
        <article className="mx-auto w-full max-w-4xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl leading-tight text-primary sm:text-4xl lg:text-[2.75rem]" style={{ fontFamily: "'Playfair Display', serif" }}>
            About SIM OWNER DETAIL
          </h1>
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
            <p>
              SIM OWNER DETAIL is an independent informational website that helps people in Pakistan manage their own
              mobile SIMs safely: checking which numbers are issued on your own CNIC through PTA&rsquo;s official 668
              service, blocking a lost SIM, completing biometric verification, transferring ownership properly, and
              reporting spam or fraud through the correct authorities. Our coverage spans Jazz, Zong, Ufone, Telenor
              and SCOM.
            </p>
            <p>
              We are a small editorial operation run from Pakistan. Guides are written and maintained by{' '}
              <strong>Saad Akram</strong> with research help from the editorial team. We publish in English (with
              occasional Roman Urdu/Urdu terms where that matches how people actually search) and we date-stamp every
              guide with a &ldquo;Last updated&rdquo; line so you can judge currency.
            </p>
          </div>

          <section className="mt-10">
            <h2 className="mb-4 flex items-center gap-2 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              <BookOpenCheck className="h-6 w-6 text-accent" aria-hidden="true" /> How we research guides
            </h2>
            <div className="space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
              <p>
                Facts that can affect your account — short codes, helpline numbers, complaint channels — are verified
                against official sources before publication: the Pakistan Telecommunication Authority (PTA), including
                its SIM Information System at cnic.sims.pk and the 668 service, and the operators&rsquo; own websites
                (Jazz, Zong, Ufone, Telenor and SCO/SCOM). Each guide links its official sources at the bottom. When an
                operator changes a helpline or PTA updates a procedure, we update the affected guides and refresh their
                dates.
              </p>
              <p>
                We do not copy operator marketing as &ldquo;facts&rdquo;, and we flag uncertainty honestly: where a
                procedure varies by operator or branch (fees, bundle treatment on transfer), the guide says so and
                tells you to confirm at the counter.
              </p>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 flex items-center gap-2 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              <ShieldCheck className="h-6 w-6 text-accent" aria-hidden="true" /> What we deliberately never do
            </h2>
            <div className="space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
              <p>
                We do not offer — and no lawful website can offer — lookups of another person&rsquo;s name, CNIC,
                address or live location from a phone number. Those records belong to operators under PTA&rsquo;s
                registration framework. Sites that simulate such &ldquo;searches&rdquo; with fake progress bars are
                harvesting visitors or showing fabricated data; we removed any feature of that kind from this site and
                we explain the official alternatives instead. Likewise, we never ask for your CNIC photograph, OTP or
                SIM PIN, and we never sell SIMs or handle account changes — those happen only at operator franchises
                with biometric verification.
              </p>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 flex items-center gap-2 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              <Smartphone className="h-6 w-6 text-accent" aria-hidden="true" /> Independence &amp; the companion app
            </h2>
            <div className="space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
              <p>
                SIM OWNER DETAIL is not affiliated with PTA, the Government of Pakistan, or any mobile operator. All
                operator names, logos and trademarks belong to their owners; we mention them only to identify the
                correct official channels. Our companion Android app (see the{' '}
                <Link href="/app" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">app page</Link>)
                is independently published and contains advertising; its privacy policy is linked on the app page and
                in our{' '}
                <Link href="/privacy" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Privacy Policy</Link>.
              </p>
              <p className="flex flex-wrap items-center gap-2">
                Found an error, or a procedure changed? Email us at{' '}
                <a href="mailto:support@simownerdetail.app" className="inline-flex items-center gap-1.5 font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" /> support@simownerdetail.app
                </a>{' '}
                — corrections with official-source links are fixed first. See our{' '}
                <Link href="/contact" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Contact page</Link> for what we can and cannot help with.
              </p>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
