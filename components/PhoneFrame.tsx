'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, ChartSpline, ChevronRight, Disc3, LayoutDashboard, PhoneIncoming, type LucideIcon } from 'lucide-react';
import { useApp } from '@/components/AppProvider';
import { DemoStateControl, SettingsSheet } from '@/components/DemoSwitcher';
import { IncomingCallOverlay } from '@/components/IncomingCallOverlay';
import { Logo } from '@/components/Logo';
import { LangToggle } from '@/components/LangToggle';
import { OverlayHostContext } from '@/components/Overlay';
import { ToastViewport } from '@/components/Toast';
import { useT } from '@/lib/useT';

const jumpClass =
  'group flex min-h-[52px] w-full items-center gap-2.5 rounded-xl border border-line bg-white px-2.5 py-2 text-left text-base font-semibold text-ink shadow-sm transition-colors hover:border-primary hover:text-primary-dark';

/** Icon chip + label, consistent with the icon style used across the app. */
function JumpContent({ Icon, tone, label, hint }: { Icon: LucideIcon; tone: string; label: string; hint?: string }) {
  return (
    <>
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tone}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block leading-snug">{label}</span>
        {hint ? <span className="mt-0.5 block text-sm font-normal leading-snug text-ink-muted">{hint}</span> : null}
      </span>
      <ChevronRight
        className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
        aria-hidden="true"
      />
    </>
  );
}

/** Desktop-only panel beside the phone: explains the product and drives the phone screen. */
function SidePanel() {
  const { t } = useT();
  const { openCall } = useApp();
  const router = useRouter();
  const pathname = usePathname() || '/';

  return (
    <aside className="hidden w-[26rem] shrink-0 lg:block">
      <Logo size="lg" />
      <h2 className="mt-4 text-2xl font-bold leading-snug text-ink">{t('sideTitle')}</h2>
      <p className="mt-1 text-lg font-semibold text-primary-dark">{t('tagline')}</p>
      <p className="mt-2 text-base leading-relaxed text-ink-muted">{t('sideBody')}</p>

      <section aria-labelledby="demo-panel-title" className="mt-5 rounded-2xl border border-line bg-white/80 p-4 shadow-sm">
        <h3 id="demo-panel-title" className="text-lg font-bold text-ink">
          {t('demoPanelTitle')}
        </h3>
        <p className="mb-3 text-sm text-ink-muted">{t('demoPanelHint')}</p>
        <DemoStateControl
          onSelect={() => {
            if (!pathname.startsWith('/home')) router.push('/home');
          }}
        />
      </section>

      <section aria-labelledby="jump-title" className="mt-4">
        <h3 id="jump-title" className="mb-2 text-base font-bold text-ink-muted">
          {t('quickJump')}
        </h3>
        <ul className="grid grid-cols-2 gap-2">
          <li>
            <button type="button" onClick={openCall} className={jumpClass}>
              <JumpContent Icon={PhoneIncoming} tone="bg-danger-bg text-danger-ink" label={t('jumpCall')} />
            </button>
          </li>
          <li>
            <Link href="/home/timeline" className={jumpClass}>
              <JumpContent Icon={ChartSpline} tone="bg-primary-light text-primary-dark" label={t('jumpTimeline')} />
            </Link>
          </li>
          <li className="col-span-2">
            <Link href="/log" className={jumpClass}>
              <JumpContent
                Icon={Disc3}
                tone="bg-green-100 text-green-800"
                label={t('jumpPlate')}
                hint={t('jumpPlateHint')}
              />
            </Link>
          </li>
          <li>
            <Link href="/dealer" className={jumpClass}>
              <JumpContent Icon={LayoutDashboard} tone="bg-watch-bg text-watch-ink" label={t('sideDealer')} />
            </Link>
          </li>
          <li>
            <Link href="/about" className={jumpClass}>
              <JumpContent Icon={BookOpen} tone="bg-slate-100 text-slate-700" label={t('sideAbout')} />
            </Link>
          </li>
        </ul>
      </section>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-sm font-semibold text-ink-muted">{t('langLabel')}</span>
        <LangToggle />
      </div>
    </aside>
  );
}

/**
 * Mobile: the app fills the screen.
 * Desktop (≥1024px): the app sits in a 390×844 phone frame with the product panel beside it.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  // Reset the inner scroll position (desktop frame) on every route change.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="min-h-dvh bg-page lg:flex lg:items-center lg:justify-center lg:gap-14 lg:bg-gradient-to-br lg:from-primary-light lg:via-page lg:to-sky-100 lg:px-10 lg:py-6">
      <SidePanel />

      <div className="relative w-full bg-page lg:h-[844px] lg:w-[390px] lg:shrink-0 lg:overflow-hidden lg:rounded-[3rem] lg:border-[10px] lg:border-slate-900 lg:shadow-2xl">
        <div
          ref={scrollRef}
          className="flex min-h-dvh flex-col lg:no-scrollbar lg:h-full lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain"
        >
          <OverlayHostContext.Provider value={host}>
            {children}
            <IncomingCallOverlay />
            <SettingsSheet />
          </OverlayHostContext.Provider>
        </div>
        <div ref={setHost} className="pointer-events-none fixed inset-0 z-50 lg:absolute">
          <ToastViewport contained />
        </div>
      </div>
    </div>
  );
}
