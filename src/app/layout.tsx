import type { Metadata } from 'next';
import './globals.css';
import { getSiteUrl, getCanonicalUrl } from '@/lib/site-url';

const SITE_URL = getSiteUrl();
const CANONICAL_URL = getCanonicalUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SIM Owner Details – Mobile Number Information, SIM Card Details Online',
    template: '%s | SIM Owner Details',
  },
  description:
    'Find SIM owner details, mobile number details with owner name and address, check sim owner online, live tracker SIM data, SIM information by number, and registered SIM card details. Fast, free, and accurate SIM data lookup for Pakistan.',
  keywords: [
    'sim owner details',
    'mobile number details',
    'sim card details',
    'sim information',
    'sim details by number',
    'check sim owner',
    'live tracker sim data',
    'phone number details with name',
    'mobile number details with owner name and address',
    'sim owner details online check',
    'check sim owner name by mobile number online',
    'owner details by mobile number',
    'mobile number owner details',
    'sim details check',
    'sim ownership check',
    'sim tracking number',
    'sim tracker online',
    'sim number check',
    'registered sim card',
    'sim name check',
    'sim no details',
    'mobile number detail with name',
    'sim owner name',
    'check sim details by number',
    'sim card information',
    'sim data',
    'sim info',
    'sim card',
    'phone number data',
    'mobile number information',
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  verification: {
    google: 'OKsQOE0_msEJg2uxDRX_-2z9ec2YQCZxhc4XQwDz5kQ',
  },
  openGraph: {
    type: 'website',
    siteName: 'SIM Owner Details',
    locale: 'en_PK',
    title: 'SIM Owner Details – Mobile Number Information & SIM Card Details Online',
    description:
      'Check SIM owner details, mobile number information, live tracker SIM data, SIM card details by number, and registered SIM information online. Free and instant lookup.',
    url: CANONICAL_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SIM Owner Details – Mobile Number Information Online',
    description:
      'Check SIM owner details, mobile number details with owner name and address, live SIM data tracker, and SIM information by number instantly online.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon-32x32.png',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="geo.region" content="PK" />
        <meta name="geo.placename" content="Pakistan" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="general" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
