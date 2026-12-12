import type { Metadata } from 'next';
import { Subscription } from '@/components/app/Subscription';

export const metadata: Metadata = { title: 'Subscription · Nugam ' };

export default function Page() {
  return <Subscription />;
}
