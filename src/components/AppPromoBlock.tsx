import Image from 'next/image';
import Link from 'next/link';
import {
  APP_DISCLAIMER,
  APP_FALLBACK_TEXT,
  APP_PAGE_PATH,
  APP_PROMO_TEXT,
  PLAY_BADGE_ALT,
  PLAY_BADGE_HEIGHT,
  PLAY_BADGE_SRC,
  PLAY_BADGE_WIDTH,
  getPlayStoreUrl,
  type PlayPlacement,
} from '@/lib/app-promo';

/**
 * Reusable Phase 3B app promotion blocks. All copy/URLs come from
 * `@/lib/app-promo` (single source of truth). Inline blocks only — never
 * auto-redirect, popups or interstitials. Max one block per page section.
 */

function Urdu({
  children,
  className = '',
  as: Tag = 'span',
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'span' | 'p' | 'div';
}) {
  return (
    <Tag lang="ur" dir="rtl" className={`urdu-text ${className}`.trim()}>
      {children}
    </Tag>
  );
}

export function AppDisclaimer({
  className = '',
  textClassName = 'text-muted-foreground',
}: {
  className?: string;
  textClassName?: string;
}) {
  return (
    <div className={className}>
      <p className={`text-xs leading-relaxed ${textClassName}`}>{APP_DISCLAIMER.en}</p>
      <Urdu as="p" className={`mt-1 text-xs ${textClassName}`}>
        {APP_DISCLAIMER.ur}
      </Urdu>
    </div>
  );
}

/** Official Google Play badge as a keyboard-accessible link. */
export function PlayStoreBadgeLink({
  placement,
  className = '',
  width = PLAY_BADGE_WIDTH,
  height = PLAY_BADGE_HEIGHT,
}: {
  placement: PlayPlacement;
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <a
      href={getPlayStoreUrl(placement)}
      target="_blank"
      rel="noopener"
      aria-label={PLAY_BADGE_ALT}
      className={`inline-block shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`.trim()}
    >
      <Image
        src={PLAY_BADGE_SRC}
        alt={PLAY_BADGE_ALT}
        width={width}
        height={height}
        className="h-auto w-full max-w-[180px]"
      />
    </a>
  );
}

/** Small header button: "Get the App / ایپ ڈاؤن لوڈ کریں" -> Google Play (header). */
export function HeaderAppButton({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { en: enT, ur: urT } = APP_PROMO_TEXT;
  return (
    <a
      href={getPlayStoreUrl('header')}
      target="_blank"
      rel="noopener"
      aria-label={`${enT.headerButton} — ${urT.headerButton}`}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm lg:px-5'
      } ${className}`.trim()}
    >
      {compact ? (
        <>
          <SmartphoneIcon />
          <span>Get App</span>
        </>
      ) : (
        <>
          <span>{enT.headerButton}</span>
          <Urdu className="hidden text-sm leading-relaxed lg:inline">{urT.headerButton}</Urdu>
        </>
      )}
    </a>
  );
}

function SmartphoneIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  );
}

export function AppPromoBlock({
  placement,
  variant = 'default',
  headingLevel = 'h2',
  showDisclaimer = true,
  showAppPageLink = false,
  className = '',
}: {
  placement: PlayPlacement;
  variant?: 'default' | 'compact';
  headingLevel?: 'h2' | 'h3';
  showDisclaimer?: boolean;
  showAppPageLink?: boolean;
  className?: string;
}) {
  const { en: enT, ur: urT } = APP_PROMO_TEXT;
  const compact = variant === 'compact';
  const Heading = headingLevel;
  const headingClass = compact
    ? 'text-xl sm:text-2xl text-primary'
    : 'text-2xl sm:text-3xl text-primary';

  return (
    <section
      aria-label={`${enT.title} — ${urT.title}`}
      className={`rounded-2xl border border-border/60 bg-white p-5 shadow-sm sm:p-6 ${className}`.trim()}
    >
      <Heading className={headingClass} style={{ fontFamily: "'Playfair Display', serif" }}>
        {enT.title}
      </Heading>
      <Urdu as="p" className="mt-1 text-lg text-primary">
        {urT.title}
      </Urdu>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{enT.text}</p>
      <Urdu as="p" className="mt-1 max-w-2xl text-base text-muted-foreground">
        {urT.text}
      </Urdu>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <a
          href={getPlayStoreUrl(placement)}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>{enT.button}</span>
          <Urdu>{urT.button}</Urdu>
        </a>
        <PlayStoreBadgeLink placement={placement} />
      </div>

      {showAppPageLink ? (
        <p className="mt-4 text-sm">
          <Link
            href={APP_PAGE_PATH}
            className="text-accent underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {enT.learnMore}
            <Urdu> — {urT.learnMore}</Urdu>
          </Link>
        </p>
      ) : null}

      {showDisclaimer ? <AppDisclaimer className="mt-4 border-t border-border/50 pt-3" /> : null}
    </section>
  );
}

/**
 * Fallback block for pages/sections with no data yet (instead of a blank area
 * or "empty" state). Does not replace fixing thin pages (Phase 2/4).
 */
export function AppFallbackBlock({
  placement = 'fallback',
  className = '',
}: {
  placement?: PlayPlacement;
  className?: string;
}) {
  const { en: enT, ur: urT } = APP_FALLBACK_TEXT;
  return (
    <section
      aria-label={`${enT.button} — ${urT.button}`}
      className={`rounded-2xl border border-border/60 bg-white p-5 shadow-sm sm:p-6 ${className}`.trim()}
    >
      <p className="max-w-2xl leading-relaxed text-foreground">{enT.text}</p>
      <Urdu as="p" className="mt-1 max-w-2xl text-base text-muted-foreground">
        {urT.text}
      </Urdu>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <a
          href={getPlayStoreUrl(placement)}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>{enT.button}</span>
          <Urdu>{urT.button}</Urdu>
        </a>
        <PlayStoreBadgeLink placement={placement} />
      </div>
      <AppDisclaimer className="mt-4 border-t border-border/50 pt-3" />
    </section>
  );
}
