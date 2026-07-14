import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SearchPageClient } from './SearchPageClient';
import { getCanonicalUrl } from '@/lib/site-url';

const CANONICAL_URL = getCanonicalUrl();

export const metadata: Metadata = {
  title: 'Search SIM Owner Details – Find Mobile Number Information & SIM Card Data',
  description:
    'Search for SIM owner details, mobile number details with owner name and address, SIM card information by number, sim details check, and check sim owner name by mobile number online.',
  keywords: [
    'search sim card number',
    'sim details by number',
    'mobile number detail with name',
    'check sim details by number',
    'sim owner details online',
    'sim information with number online',
    'check sim owner name by mobile number',
    'mobile number details with owner name',
    'sim card number details online',
    'owner details by phone number',
    'sim number details online',
    'check sim owner',
    'sim data check online',
    'mobile number data check',
    'online mobile number details',
  ],
  alternates: {
    canonical: `${CANONICAL_URL}/search`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading search...</div>}>
      <SearchPageClient />
    </Suspense>
  );
}
