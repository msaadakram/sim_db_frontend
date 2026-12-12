'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Smartphone } from 'lucide-react';
import { HeaderAppButton } from './AppPromoBlock';
import { APP_PROMO_TEXT, getPlayStoreUrl } from '@/lib/app-promo';

/**
 * Site header (SEO cleanup, Phase 3).
 * Simple, consistent navigation on every page:
 * Home · Check CNIC SIMs · operator hubs · Prefixes · Safety · Guides · App · Contact
 * The former lookup search bar was removed with the /search feature.
 */

const OPERATOR_LINKS = [
  { label: 'Jazz', href: '/carrier/jazz' },
  { label: 'Zong', href: '/carrier/zong' },
  { label: 'Ufone', href: '/carrier/ufone' },
  { label: 'Telenor', href: '/carrier/telenor' },
  { label: 'SCOM', href: '/carrier/scom' },
] as const;

const MAIN_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Search', href: '/search' },
  { label: 'Check CNIC SIMs', href: '/blog/check-sims-registered-on-your-cnic' },
  ...OPERATOR_LINKS,
  { label: 'Prefixes', href: '/sim-prefixes' },
  { label: 'Safety', href: '/sim-safety' },
  { label: 'Guides', href: '/blog' },
  { label: 'Android App', href: '/app' },
  { label: 'Contact', href: '/contact' },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const linkClass = (href: string) =>
    `whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
      isActive(pathname, href) ? 'bg-primary text-white' : 'text-foreground hover:bg-accent/10 hover:text-primary'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" aria-label="SIM OWNER DETAIL — home">
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
            <Image src="/app-logo.png" alt="SIM OWNER DETAIL logo" width={36} height={36} className="h-full w-full object-cover" priority />
          </span>
          <span className="truncate text-base font-bold text-primary min-[420px]:text-xl sm:text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            SIM OWNER DETAIL
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {MAIN_LINKS.slice(0, 4).map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(link.href)} aria-current={isActive(pathname, link.href) ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
          <Link href="/blog" className={linkClass('/blog')} aria-current={isActive(pathname, '/blog') ? 'page' : undefined}>
            Guides
          </Link>
          <Link href="/app" className={linkClass('/app')} aria-current={isActive(pathname, '/app') ? 'page' : undefined}>
            Android App
          </Link>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <HeaderAppButton />
          <Link
            href="/blog/check-sims-registered-on-your-cnic"
            className="hidden rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-medium text-white transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent xl:block"
          >
            Check CNIC SIMs
          </Link>
        </div>

        <div className="md:hidden">
          <HeaderAppButton compact />
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-primary transition hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {/* Second nav row (desktop): operator hubs + utility sections */}
      <nav aria-label="Operators and sections" className="hidden border-t border-border/60 lg:block">
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6 lg:px-8">
          <span className="pr-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Operators</span>
          {OPERATOR_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(link.href)} aria-current={isActive(pathname, link.href) ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
          <span className="mx-2 h-4 w-px bg-border" aria-hidden="true" />
          <Link href="/sim-prefixes" className={linkClass('/sim-prefixes')} aria-current={isActive(pathname, '/sim-prefixes') ? 'page' : undefined}>
            Number prefixes
          </Link>
          <Link href="/sim-safety" className={linkClass('/sim-safety')} aria-current={isActive(pathname, '/sim-safety') ? 'page' : undefined}>
            SIM safety
          </Link>
          <Link href="/contact" className={linkClass('/contact')} aria-current={isActive(pathname, '/contact') ? 'page' : undefined}>
            Contact
          </Link>
        </div>
      </nav>

      {mobileMenuOpen ? (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-white md:hidden">
          <div className="space-y-1 px-4 py-4">
            <Link href="/" className="block rounded-xl px-4 py-3 font-medium text-foreground transition hover:bg-accent/10" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link
              href="/blog/check-sims-registered-on-your-cnic"
              className="block rounded-xl bg-primary px-4 py-3 font-semibold text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              Check SIMs on your CNIC (PTA 668)
            </Link>

            <p className="px-4 pt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Operators</p>
            {OPERATOR_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-xl px-4 py-3 text-foreground transition hover:bg-accent/10"
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive(pathname, link.href) ? 'page' : undefined}
              >
                {link.label} SIM guide
              </Link>
            ))}

            <p className="px-4 pt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sections</p>
            {[
              { label: 'Number & CNIC Search', href: '/search' },
              { label: 'Number prefixes', href: '/sim-prefixes' },
              { label: 'SIM safety', href: '/sim-safety' },
              { label: 'All guides', href: '/blog' },
              { label: 'Android App', href: '/app' },
              { label: 'About us', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-xl px-4 py-3 text-foreground transition hover:bg-accent/10"
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive(pathname, link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}

            <a
              href={getPlayStoreUrl('header')}
              target="_blank"
              rel="noopener"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-accent px-6 py-4 font-semibold text-white shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Smartphone className="h-5 w-5" aria-hidden="true" />
              <span>{APP_PROMO_TEXT.en.headerButton}</span>
              <span lang="ur" dir="rtl" className="urdu-text">
                {APP_PROMO_TEXT.ur.headerButton}
              </span>
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
