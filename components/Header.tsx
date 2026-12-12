'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { DEV } from '@/lib/config';
import { useApp } from '@/lib/store';
import { PlanLink } from './PlanLink';
import { cx } from './ui';

const ANCHORS = [
  ['product', 'Product'],
  ['tradebook', 'Trade Book'],
  ['pricing', 'Pricing'],
] as const;

const linkBase = 'rounded-lg px-2 py-1.5 text-sm text-muted no-underline';

export function Header() {
  const pathname = usePathname();
  const { me, plan } = useApp();
  const [open, setOpen] = useState(false);
  const marketing = pathname === '/' || !me;
  const close = () => setOpen(false);

  const tabs = [
    ['/overview', 'Overview'],
    ['/summary', 'Summary'],
    ['/book', 'Trade Book' + (me && plan !== 'pro' ? ' (Pro)' : '')],
    ['/subscription', 'Subscription'],
    ['/account', 'Account'],
  ];

  return (
    <div className="relative mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 px-5 py-3.5">
      <div className="flex items-center gap-1.5">
        <Link
          href="/"
          onClick={close}
          className="font-serif text-[26px] leading-none tracking-[-0.02em] text-ink no-underline"
        >
          Nugam
        </Link>
      </div>

      {marketing ? (
        <nav
          aria-label="Main"
          className="flex flex-wrap items-center justify-end gap-1.5"
        >
          {ANCHORS.map(([id, label]) => (
            <Link
              key={id}
              href={`/#${id}`}
              className={cx(linkBase, 'hidden min-[760px]:inline-block')}
            >
              {label}
            </Link>
          ))}
          <Link
            href={DEV ? '/overview' : '/auth?tab=in'}
            className={cx(linkBase, 'hidden min-[760px]:inline-block')}
          >
            Sign In
          </Link>
          <PlanLink plan="free" size="sm">
            Get Started
          </PlanLink>
          <button
            type="button"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="rounded-lg border border-line px-2.5 py-1 text-lg text-ink min-[760px]:hidden"
          >
            {open ? '✕' : '☰'}
          </button>
        </nav>
      ) : (
        <nav
          aria-label="App"
          className="flex flex-wrap items-center justify-end gap-1.5"
        >
          {tabs.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={cx(
                linkBase,
                pathname === href && 'bg-accent-soft text-ink'
              )}
              aria-current={pathname === href ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}

      {marketing && open && (
        <div className="flex basis-full flex-col pb-2.5 pt-1.5 min-[760px]:hidden">
          {[
            ...ANCHORS.map(([id, l]) => [`/#${id}`, l] as const),
            [DEV ? '/overview' : '/auth?tab=in', 'Sign In'] as const,
          ].map(([href, label]) => (
            <Link
              key={label}
              href={href}
              onClick={close}
              className="border-b border-line px-1 py-[11px] text-ink no-underline"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
