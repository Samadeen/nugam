import type { Metadata } from 'next';
import { BookGate } from '@/components/app/BookGate';

export const metadata: Metadata = { title: 'Trade Book · Nugam ' };

export default function Page() {
  return <BookGate />;
}
