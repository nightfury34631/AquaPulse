'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { BottomNav } from '@/components/BottomNav';
import { SettingsButton } from '@/components/DemoSwitcher';
import { LogoMark } from '@/components/Logo';
import { useT } from '@/lib/useT';

/** Screen chrome for farmer screens: sticky header, content, bottom nav. */
export function AppShell({
  title,
  backHref,
  header,
  children,
  hideNav = false,
}: {
  title?: string;
  backHref?: string;
  /** Fully custom header content (replaces the title row). */
  header?: ReactNode;
  children: ReactNode;
  hideNav?: boolean;
}) {
  const { t } = useT();
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur lg:pt-7">
        {header ?? (
          <div className="flex items-center gap-2">
            {backHref ? (
              <Link
                href={backHref}
                aria-label={t('back')}
                className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-page"
              >
                <ChevronLeft className="h-7 w-7" aria-hidden="true" />
              </Link>
            ) : (
              <LogoMark className="h-8 w-8 shrink-0" />
            )}
            <h1 className="min-w-0 flex-1 truncate text-xl font-bold text-ink">{title}</h1>
            <SettingsButton />
          </div>
        )}
      </header>
      <main className="flex-1 px-4 pb-8 pt-4">{children}</main>
      {hideNav ? null : <BottomNav />}
    </>
  );
}

/** Standard rounded card. */
export function Card({
  children,
  className = '',
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`rounded-2xl border border-line bg-white p-4 shadow-sm ${className}`}
    >
      {children}
    </section>
  );
}

export function CardTitle({
  id,
  icon,
  children,
  sub,
}: {
  id?: string;
  icon?: ReactNode;
  children: ReactNode;
  sub?: string;
}) {
  return (
    <div className="mb-3">
      <h2 id={id} className="flex items-center gap-2 text-lg font-bold text-ink">
        {icon}
        {children}
      </h2>
      {sub ? <p className="mt-0.5 text-base text-ink-muted">{sub}</p> : null}
    </div>
  );
}
