import type { Metadata } from 'next';
import './globals.css';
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
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        {children}
      </body>
    </html>
  );
}
