import type { Metadata } from 'next';
import { OperatorHub } from '@/components/OperatorHub';
import { getOperatorBySlug } from '@/data/operators';
import { generateMeta } from '@/lib/generate-meta';

const operator = getOperatorBySlug('jazz')!;

export const metadata: Metadata = generateMeta({
  title: operator.metaTitle,
  description: operator.metaDescription,
  path: '/carrier/jazz',
});

export default function Page() {
  return <OperatorHub slug="jazz" />;
}
