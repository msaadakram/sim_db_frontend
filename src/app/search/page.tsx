import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SiteSearch } from '@/components/SiteSearch';
import { generateMeta } from '@/lib/generate-meta';

export const metadata: Metadata = generateMeta({
  title: 'Number & CNIC Search — SIM Owner Detail Pakistan',
  description:
    'Search Pakistani mobile numbers and CNIC records in the database. If data is not available here, download the app to get the data there.',
  path: '/search',
  noindex: true,
});

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ query?: string; type?: string }> }) {
  const params = await searchParams;
  const initialType = params.type === 'cnic' ? 'cnic' : 'mobile';
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Number & CNIC Search', href: '/search' }]} />
        <div className="mx-auto w-full max-w-4xl px-4 pt-6 pb-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl leading-tight text-primary sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Number &amp; CNIC Search
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/85">
            Search a mobile number or a CNIC in the database. Results appear here instantly when data is available —
            and when it is not, you can download the app and get the data there.
          </p>
          <p lang="ur" dir="rtl" className="urdu-text mt-2 max-w-2xl text-base leading-relaxed text-foreground/75">
            اگر ڈیٹا یہاں سے نہیں ملتا تو ایپ ڈاؤن لوڈ کر کے وہاں سے ڈیٹا حاصل کر سکتے ہیں۔
          </p>
          <div className="mt-8">
            <SiteSearch initialQuery={params.query || ''} initialType={initialType} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
