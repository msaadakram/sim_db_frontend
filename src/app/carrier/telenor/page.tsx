import type { Metadata } from 'next';
import { OperatorHub } from '@/components/OperatorHub';
import { getOperatorBySlug } from '@/data/operators';
import { generateMeta } from '@/lib/generate-meta';

const operator = getOperatorBySlug('telenor')!;

export const metadata: Metadata = generateMeta({
  title: operator.metaTitle,
  description: operator.metaDescription,
  path: '/carrier/telenor',
});

export default function Page() {
  return <OperatorHub slug="telenor" />;
}
