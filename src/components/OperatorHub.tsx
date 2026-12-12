import Link from 'next/link';
import { PhoneCall, ShieldCheck, RefreshCcw, ArrowRight, Mail, Smartphone } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { RelatedGuides } from '@/components/RelatedGuides';
import { AppPromoBlock } from '@/components/AppPromoBlock';
import { getOperatorBySlug, type OperatorInfo } from '@/data/operators';
import { GUIDES } from '@/data/guides';
import { generateFaqSchema } from '@/lib/generate-meta';
import { notFound } from 'next/navigation';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
        {title}
      </h2>
      <div className="space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">{children}</div>
    </section>
  );
}

export function OperatorHub({ slug }: { slug: string }) {
  const operator: OperatorInfo | undefined = getOperatorBySlug(slug);
  if (!operator) notFound();

  const faqSchema = generateFaqSchema(operator.faqs);
  const related = GUIDES.filter(
    (guide) =>
      guide.tags.includes(operator.slug) ||
      guide.tags.includes('helpline') ||
      guide.tags.includes('block') ||
      guide.tags.includes('biometric')
  ).slice(0, 4);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: `${operator.name} SIM guide`, href: `/carrier/${operator.slug}` },
          ]}
        />
        <div className="mx-auto w-full max-w-4xl px-4 pt-6 pb-4 sm:px-6 lg:px-8">
          <p className="mb-2 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Operator hub
          </p>
          <h1 className="text-3xl leading-tight text-primary sm:text-4xl lg:text-[2.75rem]" style={{ fontFamily: "'Playfair Display', serif" }}>
            {operator.name} SIM guide: helpline, blocking &amp; verification
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {operator.regionNote} Last updated 12 December 2026.
          </p>

          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
            {operator.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <figure className="mt-8 overflow-x-auto rounded-2xl border border-border/70">
            <figcaption className="border-b border-border/70 bg-muted/40 px-4 py-2.5 text-sm font-semibold">
              {operator.name} official contact channels
            </figcaption>
            <table className="w-full min-w-[520px] text-left text-sm sm:text-base">
              <tbody>
                <tr className="border-t border-border/60">
                  <th scope="row" className="px-4 py-3 font-semibold text-primary">
                    <PhoneCall className="mr-1.5 inline h-4 w-4" aria-hidden="true" /> Helpline from a {operator.name} SIM
                  </th>
                  <td className="px-4 py-3">{operator.helplineOwn}</td>
                </tr>
                <tr className="border-t border-border/60">
                  <th scope="row" className="px-4 py-3 font-semibold text-primary">From any other network / landline</th>
                  <td className="px-4 py-3">{operator.helplineOther}</td>
                </tr>
                {operator.email ? (
                  <tr className="border-t border-border/60">
                    <th scope="row" className="px-4 py-3 font-semibold text-primary">
                      <Mail className="mr-1.5 inline h-4 w-4" aria-hidden="true" /> Email
                    </th>
                    <td className="px-4 py-3">
                      <a href={`mailto:${operator.email}`} className="text-primary underline underline-offset-4 hover:text-accent">
                        {operator.email}
                      </a>
                    </td>
                  </tr>
                ) : null}
                <tr className="border-t border-border/60">
                  <th scope="row" className="px-4 py-3 font-semibold text-primary">
                    <Smartphone className="mr-1.5 inline h-4 w-4" aria-hidden="true" /> Official app
                  </th>
                  <td className="px-4 py-3">
                    {operator.appName} — {operator.appNote}
                  </td>
                </tr>
              </tbody>
            </table>
          </figure>

          <Section title={`Block a lost ${operator.name} SIM`}>
            <p>{operator.blockNote}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Keep the complaint reference number from the helpline call.</li>
              <li>Visit an authorised {operator.name} outlet with your <strong>original CNIC</strong> for biometric verification.</li>
              <li>Test the replacement SIM (call, SMS, OTP) before leaving, and read our{' '}
                <Link href="/blog/block-lost-sim-pakistan" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">lost-SIM blocking guide</Link> for the account-protection checklist.</li>
            </ul>
          </Section>

          <Section title={`Biometric verification for ${operator.name} SIMs`}>
            <p>{operator.biometricNote}</p>
            <p>
              After issuance, confirm the connection appears on your own record with the official check — SMS your CNIC
              to <strong>668</strong> or use <a href="https://cnic.sims.pk/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">cnic.sims.pk</a>.
              Our <Link href="/blog/check-sims-registered-on-your-cnic" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">CNIC SIM check guide</Link> walks through both methods.
            </p>
          </Section>

          <Section title={`Ownership transfer & duplicate ${operator.name} SIMs`}>
            <p className="flex items-start gap-2">
              <RefreshCcw className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span>{operator.transferNote}</span>
            </p>
            <p>
              Transfer (new CNIC holder), duplicate (new physical SIM, same owner) and porting (new network, same owner)
              are three different processes — our{' '}
              <Link href="/blog/sim-ownership-transfer-pakistan" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">transfer &amp; duplicate SIM guide</Link> compares them side by side.
            </p>
          </Section>

          <Section title={`${operator.name} number prefixes`}>
            <p>
              <ShieldCheck className="mr-1.5 inline h-5 w-5 text-primary" aria-hidden="true" />
              {operator.prefixes} Because of number portability, a prefix shows the issuing network — not necessarily
              the network a number is on today. See the full{' '}
              <Link href="/sim-prefixes" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">Pakistan prefix guide</Link> for every series and the porting caveat.
            </p>
          </Section>

          <Section title={`Complaints about ${operator.name}`}>
            <p>{operator.complaintNote}</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Fraud, harassment or impersonation: report to NCCIA on <strong>1799</strong> and preserve screenshots and numbers.</li>
              <li>Bulk spam SMS: forward to <strong>9000</strong>; telemarketing opt-out via <strong>3627</strong>.</li>
              <li>Read our <Link href="/blog/pta-complaint-guide-pakistan" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">PTA complaint guide</Link> for the full escalation ladder.</li>
            </ul>
          </Section>

          <section aria-label={` ${operator.name} frequently asked questions`} className="mt-12 rounded-2xl bg-muted/40 p-6 sm:p-8">
            <h2 className="mb-5 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              {operator.name} FAQs
            </h2>
            <dl className="space-y-6">
              {operator.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="mb-1.5 font-semibold text-foreground">{faq.question}</dt>
                  <dd className="leading-relaxed text-foreground/85">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <p className="mt-10 text-sm text-muted-foreground">
            Operator procedures can change — confirm on {operator.name}&rsquo;s official website before acting. SIM OWNER
            DETAIL is independent and not affiliated with {operator.name} or PTA; see our{' '}
            <Link href="/disclaimer" className="text-primary underline underline-offset-4 hover:text-accent">disclaimer</Link>.
          </p>

          <div className="mt-8">
            <AppPromoBlock placement="guide" variant="compact" showAppPageLink />
          </div>

          <p className="mt-8">
            <Link href="/blog" className="inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              Browse all SIM guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>

        <div className="pt-8">
          <RelatedGuides
            guides={related.map((guide) => ({
              slug: guide.slug,
              title: guide.title,
              excerpt: guide.excerpt,
              category: guide.category,
            }))}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
