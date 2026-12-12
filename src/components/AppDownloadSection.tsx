import { AppPromoBlock } from './AppPromoBlock';

/**
 * Homepage app section (Phase 3B, placement "home").
 * One compliant section below the main homepage content. All copy, the Play
 * Store URL (home placement) and the badge come from the reusable
 * AppPromoBlock backed by `@/lib/app-promo` — no invented ratings/downloads
 * and no capability claims beyond the Play listing description.
 */
export function AppDownloadSection() {
  return (
    <section id="apps" aria-label="Android app" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AppPromoBlock placement="home" showAppPageLink />
      </div>
    </section>
  );
}
