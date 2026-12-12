import type { Metadata } from 'next';
import { Noto_Nastaliq_Urdu } from 'next/font/google';
import './globals.css';

// Urdu webfont (Phase 3B): self-hosted subset via next/font, font-display: swap,
// preload disabled — the woff2 subset is downloaded only when Urdu text renders
// and is cached thereafter. Falls back to system Nastaliq/Naskh stacks.
const urduFont = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-urdu-webfont',
});
import { generateMeta, generateOrganizationSchema, generateWebsiteSchema } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'SIM Owner Detail — Pakistan SIM Guides & CNIC Check',
  description:
    'Check SIMs on your CNIC via PTA 668, block a lost SIM, and report fraud. Official-method guides for Jazz, Zong, Ufone, Telenor and SCOM users in Pakistan.',
  path: '/',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteSchema = generateWebsiteSchema();
  const orgSchema = generateOrganizationSchema();

  return (
    <html lang="en" className={urduFont.variable}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        {children}
      </body>
    </html>
  );
}
