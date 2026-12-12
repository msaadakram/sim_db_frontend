import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, Clock3, ShieldAlert, BookOpenCheck } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { generateMeta } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'Contact SIM OWNER DETAIL — Email & Official Channels',
  description:
    'Email support@sim.simownerdetail.app about guide corrections or topics. For account help use your operator \u2014 Jazz 111, Zong 310, Ufone 333, Telenor 345, SCOM 355.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Contact', href: '/contact' },
          ]}
        />
        <article className="mx-auto w-full max-w-4xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl leading-tight text-primary sm:text-4xl lg:text-[2.75rem]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact us
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/85">
            Questions about a guide, a correction, or a topic we should cover? Email us. For anything involving your
            actual SIM account, use your operator or PTA directly — the official channels below act immediately,
            while we cannot modify accounts.
          </p>

          <div className="mt-8 rounded-2xl border border-border/70 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
              <Mail className="h-5 w-5 text-primary" aria-hidden="true" /> Email
            </h2>
            <p className="mt-2 leading-relaxed text-foreground/85">
              <a
                href="mailto:support@sim.simownerdetail.app"
                className="break-all text-lg font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                support@sim.simownerdetail.app
              </a>
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock3 className="h-4 w-4 shrink-0" aria-hidden="true" />
              We are a small team and usually reply within 2–3 working days. Please don&rsquo;t send CNIC photos, OTPs,
              passwords or full card details — we will never ask for them.
            </p>
          </div>

          <section className="mt-10">
            <h2 className="mb-4 flex items-center gap-2 text-2xl text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
              <ShieldAlert className="h-6 w-6 text-primary" aria-hidden="true" /> For account help, go official first
            </h2>
            <figure className="overflow-x-auto rounded-2xl border border-border/70">
              <table className="w-full min-w-[520px] text-left text-sm sm:text-base">
                <thead>
                  <tr className="bg-primary/5">
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Need</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Official channel</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">Block a lost SIM / account issues</td>
                    <td className="px-4 py-3">Jazz 111 · Zong 310 · Ufone 333 · Telenor 345 · SCOM 355 (see each operator hub)</td>
                  </tr>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">SIMs issued on your CNIC</td>
                    <td className="px-4 py-3">SMS your CNIC to <strong>668</strong> or <a href="https://cnic.sims.pk/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-accent">cnic.sims.pk</a></td>
                  </tr>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">Unresolved operator complaint</td>
                    <td className="px-4 py-3"><a href="https://complaint.pta.gov.pk/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-accent">PTA CMS</a> · 0800-55055 (9am–9pm)</td>
                  </tr>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">Spam SMS / telemarketing</td>
                    <td className="px-4 py-3">Forward to <strong>9000</strong> · send REG to <strong>3627</strong></td>
                  </tr>
                  <tr className="border-t border-border/60">
                    <td className="px-4 py-3">Fraud, harassment, impersonation</td>
                    <td className="px-4 py-3">NCCIA <strong>1799</strong> · complaint.nccia.gov.pk</td>
                  </tr>
                </tbody>
              </table>
            </figure>
            <p className="mt-3 leading-relaxed text-foreground/85">
              We cannot look up other people&rsquo;s names, CNICs, addresses or locations from a phone number, and we
              cannot block, transfer or recover SIMs — operators do those things after biometric verification. Our{' '}
              <Link href="/sim-safety" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">SIM safety hub</Link> routes every common problem to the right official channel.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 text-2xl text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
              Before you email: three quick routes
            </h2>
            <ul className="list-disc space-y-2 pl-6 leading-relaxed text-foreground/90">
              <li>
                <strong>Something is wrong with your SIM or account</strong> — your operator answers in minutes on the
                helplines above; we cannot change accounts, so official channels will always be faster than us.
              </li>
              <li>
                <strong>You found harassment, fraud or a scam number</strong> — preserve screenshots and numbers, then
                forward spam SMS to 9000 or report crimes to NCCIA on 1799. Emailing us a screenshot does not start an
                official case.
              </li>
              <li>
                <strong>A guide is wrong or outdated</strong> — that is exactly what our inbox is for. Include the guide
                URL, what changed, and a link to the official PTA/operator page; corrections with sources are published
                first.
              </li>
            </ul>
            <p className="mt-4 leading-relaxed text-foreground/90">
              What happens next: we read every message, verify corrections against official sources, and update the
              affected guide with a fresh &ldquo;Last updated&rdquo; date. If your email needs a document we cannot
              accept (CNIC images, OTPs, passwords), we will reply asking you to remove it and use the official channel
              instead — never send those to us. Privacy questions about the little data this site actually holds are
              covered in our{' '}
              <Link href="/privacy" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Privacy Policy</Link>.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 flex items-center gap-2 text-2xl text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
              <BookOpenCheck className="h-6 w-6 text-primary" aria-hidden="true" /> Guide corrections
            </h2>
            <p className="leading-relaxed text-foreground/90">
              Spotted a changed helpline number, code or procedure? Email the guide URL plus a link to the official
              source (PTA or operator page) and we will update it. Corrections with official sources jump the queue.
              Topic requests are welcome too — we prioritise questions about checking your own CNIC SIMs, blocking
              lost SIMs, biometric verification, transfers/duplicate SIMs, and reporting spam or fraud.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
