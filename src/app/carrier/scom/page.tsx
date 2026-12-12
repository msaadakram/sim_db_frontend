import type { Metadata } from 'next';
import { OperatorHub } from '@/components/OperatorHub';
import { getOperatorBySlug } from '@/data/operators';
import { generateMeta } from '@/lib/generate-meta';

const operator = getOperatorBySlug('scom')!;

export const metadata: Metadata = generateMeta({
  title: operator.metaTitle,
  description: operator.metaDescription,
  path: '/carrier/scom',
});

export default function Page() {
  return <OperatorHub slug="scom" />;
}
