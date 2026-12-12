import Link from 'next/link';
import { Phone, Mail } from 'lucide-react';
import { AppDisclaimer, PlayStoreBadgeLink } from './AppPromoBlock';
import { APP_PAGE_PATH, APP_PROMO_TEXT } from '@/lib/app-promo';

/**
 * Site footer (SEO cleanup, Phase 3) — identical on every page.
 * Working links only: category hubs, top guides, company and legal pages,
 * sitemap. Independent-guide disclaimer (not affiliated with PTA/operators).
 */

const OPERATOR_LINKS = [
  { label: 'Jazz SIM guide', href: '/carrier/jazz' },
  { label: 'Zong SIM guide', href: '/carrier/zong' },
  { label: 'Ufone SIM guide', href: '/carrier/ufone' },
  { label: 'Telenor SIM guide', href: '/carrier/telenor' },
  { label: 'SCOM SIM guide', href: '/carrier/scom' },
  { label: 'Number prefix guide', href: '/sim-prefixes' },
] as const;

const TOP_GUIDES = [
  { label: 'Number & CNIC Search', href: '/search' },
  { label: 'Check SIMs on your CNIC (PTA 668)', href: '/blog/check-sims-registered-on-your-cnic' },
  { label: 'Block a lost SIM', href: '/blog/block-lost-sim-pakistan' },
  { label: 'Biometric SIM verification', href: '/blog/biometric-sim-verification-pakistan' },
  { label: 'Report spam & fraud calls', href: '/blog/report-spam-and-fraud-calls-pakistan' },
  { label: 'Ownership transfer & duplicate SIM', href: '/blog/sim-ownership-transfer-pakistan' },
  { label: 'All guides', href: '/blog' },
] as const;

const COMPANY_LINKS = [
  { label: 'About us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Android App', href: '/app' },
  { label: 'SIM safety hub', href: '/sim-safety' },
] as const;

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Sitemap', href: '/sitemap.xml' },
] as const;

function FooterLinks({ links }: { links: readonly { label: string; href: string }[] }) {
  return (
    <ul className="space-y-2.5 text-sm sm:text-base">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="mb-3 flex items-center gap-2 sm:mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#7DB9BC] to-[#5A9EA1]" aria-hidden="true">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl sm:text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                SIM OWNER DETAIL
              </span>
            </div>
            <p className="mb-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              Independent, step-by-step guides for managing your own SIMs in Pakistan: checking SIMs issued on
              your CNIC through PTA&rsquo;s 668 service, blocking a lost SIM, biometric verification, and reporting
              spam or fraud &mdash; for Jazz, Zong, Ufone, Telenor and SCOM.
            </p>
            <a
              href="mailto:support@sim.simownerdetail.app"
              className="inline-flex items-center gap-2 text-sm text-white/80 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              support@sim.simownerdetail.app
            </a>
          </div>

          <nav aria-label="Operator guides">
            <h3 className="mb-3 text-base sm:mb-4 sm:text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
              Operators
            </h3>
            <FooterLinks links={OPERATOR_LINKS} />
          </nav>

          <nav aria-label="Top guides">
            <h3 className="mb-3 text-base sm:mb-4 sm:text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
              Top guides
            </h3>
            <FooterLinks links={TOP_GUIDES} />
          </nav>

          <div>
            <nav aria-label="Company">
              <h3 className="mb-3 text-base sm:mb-4 sm:text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                Company
              </h3>
              <FooterLinks links={COMPANY_LINKS} />
            </nav>
            <nav aria-label="Legal" className="mt-6">
              <h3 className="mb-3 text-base sm:mb-4 sm:text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                Legal
              </h3>
              <FooterLinks links={LEGAL_LINKS} />
            </nav>
          </div>
        </div>

        {/* Android App — link to /app plus Google Play badge (footer placement, Phase 3B) */}
        <div className="mb-8 rounded-2xl border border-white/15 bg-white/5 p-5 sm:mb-10 sm:p-6">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div>
              <Link
                href={APP_PAGE_PATH}
                className="text-lg text-white underline-offset-4 hover:text-white/90 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {APP_PROMO_TEXT.en.footerLink}
              </Link>
              <span lang="ur" dir="rtl" className="urdu-text mt-1 block text-base text-white/80">
                {APP_PROMO_TEXT.ur.footerLink}
              </span>
              <p className="mt-1 max-w-md text-sm text-white/70">{APP_PROMO_TEXT.en.text}</p>
            </div>
            <PlayStoreBadgeLink placement="footer" className="ml-auto" />
          </div>
          <AppDisclaimer className="mt-4" textClassName="text-white/60" />
        </div>

        <div className="border-t border-white/10 pt-6 sm:pt-8">
          <p className="mb-4 max-w-4xl text-xs leading-relaxed text-white/60 sm:text-sm">
            SIM OWNER DETAIL is an independent informational website. It is not affiliated with the Pakistan
            Telecommunication Authority (PTA), the Government of Pakistan, or any mobile operator (Jazz, Zong,
            Ufone, Telenor or SCOM). Operator names belong to their owners. Always confirm procedures on the
            operator&rsquo;s or PTA&rsquo;s official website before acting.
          </p>
          <div className="flex flex-col items-center justify-between gap-3 sm:gap-4 md:flex-row">
            <p className="text-center text-xs text-white/70 sm:text-sm md:text-left">
              &copy; {currentYear} SIM OWNER DETAIL. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs sm:gap-6 sm:text-sm">
              <Link href="/privacy" className="text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Terms
              </Link>
              <Link href="/disclaimer" className="text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Disclaimer
              </Link>
              <Link href="/sitemap.xml" className="text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
