import type { Metadata } from 'next';
import { HomeContent } from '@/components/HomeContent';
import { getHomepageBlogPosts } from '@/lib/blog';
import { generateMeta } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'SIM Owner Detail — Pakistan SIM Guides & CNIC Check',
  description:
    'Check SIMs on your CNIC via PTA 668, block a lost SIM, and report fraud. Official-method guides for Jazz, Zong, Ufone, Telenor and SCOM users in Pakistan.',
  path: '/',
});

export default function Page() {
  const blogPosts = getHomepageBlogPosts(6);
  return <HomeContent blogPosts={blogPosts} />;
}
