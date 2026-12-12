import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthForm } from '@/components/app/AuthForm';

export const metadata: Metadata = { title: 'Sign in · Nugam ' };

export default function AuthPage() {
  return (
    <main>
      <Suspense>
        <AuthForm />
      </Suspense>
    </main>
  );
}
