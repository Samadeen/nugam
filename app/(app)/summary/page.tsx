import type { Metadata } from 'next';
import { SummaryCalc } from '@/components/app/SummaryCalc';

export const metadata: Metadata = { title: 'Summary · Nugam ' };

export default function Page() {
  return <SummaryCalc />;
}
