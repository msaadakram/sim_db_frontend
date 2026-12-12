/**
 * Single source of truth for Android app promotion (Phase 3B).
 *
 * Play Store URL, badge, all English/Urdu copy and the disclaimer live here
 * so every placement (header, footer, home, guide, fallback, 404, app-page)
 * stays in sync. Do not hard-code the Play URL or this copy in components.
 *
 * Copy rules: no claim that the app/site can show any person's CNIC, address,
 * name or live location from a phone number; no "100% working", "live tracker",
 * "any number", or invented download/rating numbers. The description below is
 * the approved Play listing wording.
 */

export const APP_NAME = 'SIM OWNER DETAIL - PAK SIM';
export const APP_DEVELOPER = 'infinity casual';
export const APP_PACKAGE_ID = 'com.msaadakram.simownerdetail';

/** Play Store URL — use exactly this base (UTM referrer is appended per placement). */
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.msaadakram.simownerdetail';

/** Approved Play listing description. Do not exaggerate. */
export const APP_DESCRIPTION =
  'A simple utility app for convenient access to SIM-related information and services in Pakistan.';

/** The app's own privacy policy. Linked from /app/ and from the Privacy Policy page. */
export const APP_PRIVACY_POLICY_URL = 'https://sim-owner-details-policy.pages.dev/';

/** Dedicated, indexable app page. */
export const APP_PAGE_PATH = '/app';

/** Official Google Play badge, self-hosted (compressed PNG, 646x250 source). */
export const PLAY_BADGE_SRC = '/google-play-badge.png';
export const PLAY_BADGE_WIDTH = 180;
export const PLAY_BADGE_HEIGHT = 70;
export const PLAY_BADGE_ALT =
  'Get it on Google Play — Download from Google Play / گوگل پلے سے ڈاؤن لوڈ کریں';

export type PlayPlacement =
  | 'header'
  | 'footer'
  | 'home'
  | 'guide'
  | 'fallback'
  | '404'
  | 'app-page';

export const PLAY_PLACEMENTS: PlayPlacement[] = [
  'header',
  'footer',
  'home',
  'guide',
  'fallback',
  '404',
  'app-page',
];

/**
 * Play Store link with UTM attribution for one placement.
 * Format (per Phase 3B spec):
 *   <base>&referrer=utm_source%3Dwebsite%26utm_medium%3D{placement}%26utm_campaign%3Dapp_promo
 */
export function getPlayStoreUrl(placement: PlayPlacement): string {
  return `${PLAY_STORE_URL}&referrer=utm_source%3Dwebsite%26utm_medium%3D${placement}%26utm_campaign%3Dapp_promo`;
}

const en = {
  title: 'Download our Android app',
  text: 'SIM-related information and services for Pakistan in one simple app.',
  button: 'Download from Google Play',
  headerButton: 'Get the App',
  footerLink: 'Android App',
  learnMore: 'Learn more about the Android app',
} as const;

const ur = {
  title: 'ہماری اینڈرائیڈ ایپ ڈاؤن لوڈ کریں',
  text: 'پاکستان میں سم سے متعلق معلومات اور سہولیات ایک ہی آسان ایپ میں۔',
  button: 'گوگل پلے سے ڈاؤن لوڈ کریں',
  headerButton: 'ایپ ڈاؤن لوڈ کریں',
  footerLink: 'اینڈرائیڈ ایپ',
  learnMore: 'اینڈرائیڈ ایپ کے بارے میں مزید جانیں',
} as const;

export const APP_PROMO_TEXT = { en, ur } as const;

export const APP_FALLBACK_TEXT = {
  en: {
    text: 'This information is not available on the website right now. You can find more SIM-related information and services in our app.',
    button: 'Open in Google Play',
  },
  ur: {
    text: 'یہ معلومات فی الحال ویب سائٹ پر دستیاب نہیں ہیں۔ سم سے متعلق مزید معلومات اور سہولیات کے لیے ہماری ایپ دیکھیں۔',
    button: 'گوگل پلے پر کھولیں',
  },
} as const;

export const APP_NOT_FOUND_TEXT = {
  en: 'The page you are looking for does not exist. Go to the homepage or download our app.',
  ur: 'آپ جو صفحہ تلاش کر رہے ہیں وہ موجود نہیں ہے۔ ہوم پیج پر جائیں یا ہماری ایپ ڈاؤن لوڈ کریں۔',
} as const;

export const APP_DISCLAIMER = {
  en: 'Information and services in the app depend on the underlying sources, permissions and the applicable laws of Pakistan. Use the app responsibly and only for lawful purposes. This is an independent app and is not affiliated with PTA, the government or any mobile operator. The app contains ads.',
  ur: 'ایپ میں دستیاب معلومات اور سروسز متعلقہ ذرائع، اجازتوں اور پاکستان کے قوانین پر منحصر ہیں۔ ایپ کو ذمہ داری سے اور صرف قانونی مقاصد کے لیے استعمال کریں۔ یہ ایک آزاد ایپ ہے اور PTA، حکومت یا کسی موبائل آپریٹر سے منسلک نہیں ہے۔ ایپ میں اشتہارات موجود ہیں۔',
} as const;

/** True-data MobileApplication JSON-LD for /app/. No ratings/reviews/downloads. */
export function getAppJsonLd(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: APP_NAME,
    operatingSystem: 'Android',
    applicationCategory: 'UtilitiesApplication',
    description: APP_DESCRIPTION,
    url: PLAY_STORE_URL,
    installUrl: PLAY_STORE_URL,
    author: {
      '@type': 'Organization',
      name: APP_DEVELOPER,
    },
    publisher: {
      '@type': 'Organization',
      name: APP_DEVELOPER,
    },
    inLanguage: ['en', 'ur'],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}${APP_PAGE_PATH}`,
    },
  } as const;
}
