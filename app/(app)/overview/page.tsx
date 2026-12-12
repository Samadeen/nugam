import type { Metadata } from 'next';
import { Overview } from '@/components/app/Overview';

export const metadata: Metadata = { title: 'Overview · Nugam ' };

export default function Page() {
  return <Overview />;
}
