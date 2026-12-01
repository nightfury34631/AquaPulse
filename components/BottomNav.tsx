'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, ClipboardList, House, Waves, type LucideIcon } from 'lucide-react';
import { useT } from '@/lib/useT';
import type { DictKey } from '@/lib/i18n';
import { cx } from '@/lib/risk';

const TABS: { href: string; label: DictKey; Icon: LucideIcon; match: string[] }[] = [
  { href: '/home', label: 'navHome', Icon: House, match: ['/home', '/morning'] },
  { href: '/log', label: 'navLog', Icon: ClipboardList, match: ['/log'] },
  { href: '/alerts', label: 'navAlerts', Icon: Bell, match: ['/alerts'] },
  { href: '/ponds', label: 'navPonds', Icon: Waves, match: ['/ponds', '/setup'] },
];

export function BottomNav() {
  const { t } = useT();
  const pathname = (usePathname() || '/').replace(/\/$/, '') || '/';
  return (
    <nav
      aria-label={t('navLabel')}
      className="sticky bottom-0 z-30 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="grid grid-cols-4">
        {TABS.map(({ href, label, Icon, match }) => {
          const active = match.some((m) => pathname === m || pathname.startsWith(m + '/'));
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'flex min-h-[64px] flex-col items-center justify-center gap-0.5 text-sm font-semibold transition-colors',
                  active ? 'text-primary-dark' : 'text-ink-muted hover:text-ink',
                )}
              >
                <span
                  className={cx(
                    'flex h-8 w-14 items-center justify-center rounded-full transition-colors',
                    active && 'bg-primary-light',
                  )}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={active ? 2.5 : 2} />
                </span>
                {t(label)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
