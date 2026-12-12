import type { Metadata } from 'next';
import { Account } from '@/components/app/Account';

export const metadata: Metadata = { title: 'Account · Nugam ' };

export default function Page() {
  return <Account />;
}
