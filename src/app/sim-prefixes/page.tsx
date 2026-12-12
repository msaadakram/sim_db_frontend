import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { RelatedGuides } from '@/components/RelatedGuides';
import { AppPromoBlock } from '@/components/AppPromoBlock';
import { getAllBlogPosts } from '@/lib/blog';
import { OPERATORS } from '@/data/operators';
import { generateFaqSchema, generateMeta } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'Pakistan Mobile Prefixes 0300–0371: Which Network Is It?',
  description:
    '030x Jazz, 031x Zong, 032x Jazz, 033x Ufone, 034x Telenor, 0355 SCOM. Full prefix table, the number-porting caveat, and each operator\u2019s official helpline.',
  path: '/sim-prefixes',
  images: ['/blog/network-provider-information-what-you-need-to-know-v2.webp'],
});

const FAQS = [
  {
    question: 'Which network does a 0300 number belong to?',
    answer:
      '0300–0309 numbers were originally issued by Jazz (including legacy Warid series in 032x). After number porting, though, the owner may have moved the number to another network while keeping the 0300 prefix — so the prefix tells you the issuing network, not always today\u2019s network.',
  },
  {
    question: 'What are Zong\u2019s number series?',
    answer:
      'Zong numbers were originally issued in the 0310–0319 series, with newer allocations in the 0370–0371 range. As with all networks, ported numbers keep their original prefix.',
  },
  {
    question: 'Which prefixes are Ufone, Telenor and SCOM?',
    answer:
      'Ufone: 0330–0339. Telenor: 0340–0349. SCOM (SCO, for Gilgit-Baltistan and Azad Kashmir): 0355. Since the 2026 merger Telenor and Ufone share a parent company (PTML) but keep separate brands, series and helplines.',
  },
  {
    question: 'Can I look up who owns a number from its prefix?',
    answer:
      'No. A prefix only indicates the issuing network’s series; it reveals nothing about the owner\u2019s name, CNIC or address, and there is no lawful public lookup for that. If a number is harassing or defrauding you, preserve the evidence and report it via 9000 / PTA CMS / NCCIA 1799.',
  },
] as const;

const SERIES = [
  { range: '0300 – 0309', network: 'Jazz', hub: '/carrier/jazz', note: 'Original Jazz (Mobilink) series.' },
  { range: '0310 – 0319', network: 'Zong', hub: '/carrier/zong', note: 'Original Zong (CMPak) series.' },
  { range: '0320 – 0329', network: 'Jazz', hub: '/carrier/jazz', note: 'Jazz series including legacy Warid numbers.' },
  { range: '0330 – 0339', network: 'Ufone', hub: '/carrier/ufone', note: 'Original Ufone (PTML) series.' },
  { range: '0340 – 0349', network: 'Telenor', hub: '/carrier/telenor', note: 'Original Telenor series; brand continues under PTML since 2026.' },
  { range: '0355', network: 'SCOM', hub: '/carrier/scom', note: 'SCO/Sco mobile series for Gilgit-Baltistan & Azad Kashmir.' },
  { range: '0370 – 0371', network: 'Zong', hub: '/carrier/zong', note: 'Newer Zong allocations.' },
] as const;

export default function SimPrefixesPage() {
  const faqSchema = generateFaqSchema([...FAQS]);
  const related = getAllBlogPosts()
    .filter((post) => ['check-your-own-mobile-number-pakistan', 'sim-fraud-and-scam-protection-pakistan', 'report-spam-and-fraud-calls-pakistan', 'check-sims-registered-on-your-cnic'].includes(post.slug))
    .slice(0, 4);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Number prefixes', href: '/sim-prefixes' },
          ]}
        />
        <article className="mx-auto w-full max-w-4xl px-4 pt-6 sm:px-6 lg:px-8">
          <p className="mb-2 text-sm text-muted-foreground">Last updated 12 December 2026</p>
          <h1 className="text-3xl leading-tight text-primary sm:text-4xl lg:text-[2.75rem]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Pakistan mobile prefixes: which network does 03xx belong to?
          </h1>
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
            <p>
              Every Pakistani mobile number begins with <strong>03</strong>, followed by a series that identifies the
              network which <em>originally issued</em> the number. The short answer: <strong>030x and 032x are Jazz
              series, 031x (and newer 037x) are Zong, 033x is Ufone, 034x is Telenor, and 0355 is SCOM</strong> for
              Gilgit-Baltistan and Azad Kashmir. The full table, the important porting caveat, and each
              operator&rsquo;s official helpline are below.
            </p>
            <p>
              One caveat matters for accuracy: since number portability was introduced, Pakistanis can keep their
              number while switching networks. A ported number keeps its original prefix forever, so the prefix tells
              you where the number started — not guaranteed where it is today. Most numbers are still on their issuing
              network, but never treat a prefix alone as proof of the current operator, and never as a shortcut to
              anyone&rsquo;s personal details.
            </p>
          </div>

          <figure className="mt-8">
            <Image
              src="/blog/network-provider-information-what-you-need-to-know-v2.webp"
              alt="Overview of Pakistan mobile network operators and their number series"
              width={1200}
              height={675}
              priority
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
          </figure>

          <section className="mt-10">
            <h2 className="mb-4 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Prefix table: series by issuing network
            </h2>
            <figure className="overflow-x-auto rounded-2xl border border-border/70">
              <table className="w-full min-w-[560px] text-left text-sm sm:text-base">
                <thead>
                  <tr className="bg-primary/5">
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Prefix range</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Issuing network</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {SERIES.map((row) => (
                    <tr key={row.range} className="border-t border-border/60">
                      <td className="px-4 py-3 font-medium">{row.range}</td>
                      <td className="px-4 py-3">
                        <Link href={row.hub} className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                          {row.network}
                        </Link>
                      </td>
                      <td className="px-4 py-3 leading-relaxed text-foreground/85">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </figure>
            <p className="mt-3 text-sm text-muted-foreground">
              PTA allocates series to operators and can reallocate ranges over time; ported numbers retain their
              original prefix. When in doubt, the operator of a number you own is shown in your own account app.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              The porting caveat, properly understood
            </h2>
            <div className="space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
              <p>
                Mobile Number Portability (MNP) lets you move your number to another operator and keep the same digits.
                Because the prefix never changes, a “0300” number might today be on Jazz, Zong, Ufone or Telenor. For
                everyday purposes — recognising roughly which network a new number started on, choosing the right
                operator hub for a lost-SIM call — the table above is the correct starting point. For anything that
                matters (blocking a SIM, complaining about a number), act on the <em>current</em> operator: ask the
                person directly, check your own app if it is your number, or call the helplines below and let the agent
                verify the record.
              </p>
              <p>
                SCOM&rsquo;s 0355 series is a special case: it was issued by SCO for Gilgit-Baltistan and Azad Kashmir,
                where SCOM runs its own network. SCOM numbers roam on partner networks elsewhere in Pakistan, so
                coverage and bundle behaviour outside GB/AJK follow roaming terms — confirm with the 355 helpline
                before travel.
              </p>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 text-2xl text-primary sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Operators compared: helplines and official apps
            </h2>
            <figure className="overflow-x-auto rounded-2xl border border-border/70">
              <table className="w-full min-w-[560px] text-left text-sm sm:text-base">
                <thead>
                  <tr className="bg-primary/5">
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Operator</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Helpline (own network)</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">From other networks</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-primary">Official app</th>
                  </tr>
                </thead>
                <tbody>
                  {OPERATORS.map((op) => (
                    <tr key={op.slug} className="border-t border-border/60">
                      <td className="px-4 py-3">
                        <Link href={`/carrier/${op.slug}`} className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                          {op.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3">{op.helplineOwn}</td>
                      <td className="px-4 py-3">{op.helplineOther}</td>
                      <td className="px-4 py-3">{op.appName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </figure>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-foreground/90">
              Lost a phone? Block the SIM through the helpline first, then follow our{' '}
              <Link href="/blog/block-lost-sim-pakistan" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">lost-SIM guide</Link>.
              Checking your own number? See our{' '}
              <Link href="/blog/check-your-own-mobile-number-pakistan" className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">own-number guide</Link> for
              USSD codes per network.
            </p>
          </section>

          <section aria-label="Prefix frequently asked questions" className="mt-12 rounded-2xl bg-muted/40 p-6 sm:p-8">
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
            guides={related.map((post) => ({ slug: post.slug, title: post.title, excerpt: post.excerpt, category: post.category }))}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
