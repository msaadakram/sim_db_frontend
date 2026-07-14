import type { Metadata } from 'next';
import { HomeContent } from '@/components/HomeContent';
import { getHomepageBlogPosts } from '@/lib/blog';
import { getCanonicalUrl } from '@/lib/site-url';

const CANONICAL_URL = getCanonicalUrl();

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'SIM Owner Details – Check Mobile Number Details, SIM Information & Live Tracker',
  description:
    'Instantly check SIM owner details by number, mobile number details with owner name and address, live tracker SIM data, SIM card details, sim ownership check, and registered SIM information online. Pakistan\'s #1 SIM data lookup tool.',
  keywords: [
    'sim owner details',
    'mobile number details',
    'sim card details',
    'sim information with number',
    'live tracker sim data',
    'check sim owner name by mobile number online',
    'mobile number details with owner name and address',
    'sim details by number',
    'sim owner details online check',
    'phone number details with name',
    'sim tracking number',
    'owner details by mobile number',
    'mobile number owner details',
    'check sim details by number',
    'sim ownership check',
    'sim name check',
    'registered sim card',
    'sim no details',
    'sim tracker online',
    'sim data information',
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'SIM Owner Details – Check Mobile Number Details & SIM Information Online',
    description:
      'Find SIM owner details, mobile number information with name and address, live SIM data tracker, SIM card details by number, and sim ownership check for Pakistan.',
    type: 'website',
    url: CANONICAL_URL,
  },
};

export default async function Page() {
  const blogPosts = getHomepageBlogPosts(6);

  return <HomeContent blogPosts={blogPosts} />;
}
