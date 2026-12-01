'use client';

import { useEffect } from 'react';
import { FlaskConical, Languages, Settings, X } from 'lucide-react';
import { pondStateTonight, type RiskState } from '@/data/mock';
import { stateKey } from '@/lib/i18n';
import { useApp } from '@/components/AppProvider';
import { LangToggle } from '@/components/LangToggle';
import { OverlayPortal } from '@/components/Overlay';
import { RISK_ICON } from '@/components/RiskBadge';
import { useT } from '@/lib/useT';
import { cx, RISK_STYLE } from '@/lib/risk';

const STATES: RiskState[] = ['safe', 'watch', 'danger'];

/**
 * Safe / Watch / Danger. Each button selects the pond that has that state tonight,
 * so the pond name and the risk shown can never contradict each other.
 */
export function DemoStateControl({
  onSelect,
  size = 'md',
  className,
}: {
  onSelect?: (s: RiskState) => void;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const { t } = useT();
  const { currentPondId, selectState } = useApp();
  const current = pondStateTonight(currentPondId);
  return (
    <div role="group" aria-label={t('demoPanelTitle')} className={cx('flex gap-2', className)}>
      {STATES.map((s) => {
        const Icon = RISK_ICON[s];
        const active = current === s;
        return (
          <button
            key={s}
            type="button"
            aria-pressed={active}
            onClick={() => {
              selectState(s);
              onSelect?.(s);
            }}
            className={cx(
              'inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 font-semibold transition-colors',
              size === 'sm' ? 'min-h-[40px] px-2 text-sm' : 'min-h-[48px] px-3 text-base',
              active
                ? cx(RISK_STYLE[s].border, RISK_STYLE[s].bg, RISK_STYLE[s].ink)
                : 'border-line bg-white text-ink hover:border-slate-400',
            )}
          >
            <Icon className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden="true" />
            {t(stateKey(s))}
          </button>
        );
      })}
    </div>
  );
}

/** In-phone demo strip — mobile only, only with ?demo=1. Sits in the page flow, so it never covers content or the nav. */
export function MobileDemoStrip() {
  const { t } = useT();
  const { demoEnabled } = useApp();
  if (!demoEnabled) return null;
  return (
    <div className="mb-4 flex items-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-2 lg:hidden">
      <span className="flex shrink-0 items-center gap-1 pl-1 text-sm font-semibold text-ink-muted">
        <FlaskConical className="h-4 w-4" aria-hidden="true" />
        {t('demoStrip')}
      </span>
      <DemoStateControl size="sm" className="min-w-0 flex-1" />
    </div>
  );
}

/** ⚙️ button for phone headers. */
export function SettingsButton() {
  const { t } = useT();
  const { openSettings } = useApp();
  return (
    <button
      type="button"
      onClick={openSettings}
      aria-label={t('settings')}
      className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-page hover:text-ink"
    >
      <Settings className="h-6 w-6" aria-hidden="true" />
    </button>
  );
}

/** Settings sheet (opened from ⚙️): language, plus demo controls when demo mode is on. */
export function SettingsSheet() {
  const { t } = useT();
  const { settingsOpen, closeSettings, demoEnabled, setDemoEnabled } = useApp();

  useEffect(() => {
    if (!settingsOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeSettings();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [settingsOpen, closeSettings]);

  if (!settingsOpen) return null;
  return (
    <OverlayPortal>
      <div className="pointer-events-auto absolute inset-0 z-[65] flex items-end bg-ink/40" onClick={closeSettings}>
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-title"
          className="w-full animate-slide-up rounded-t-3xl bg-white p-5 pb-8 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between">
            <h2 id="settings-title" className="flex items-center gap-2 text-xl font-bold text-ink">
              <Settings className="h-6 w-6 text-primary" aria-hidden="true" />
              {t('settings')}
            </h2>
            <button
              type="button"
              onClick={closeSettings}
              aria-label={t('close')}
              autoFocus
              className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-page"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-page p-3">
            <span className="flex items-center gap-2 text-base font-semibold text-ink">
              <Languages className="h-5 w-5 text-primary" aria-hidden="true" />
              {t('langLabel')}
            </span>
            <LangToggle />
          </div>

          {demoEnabled ? (
            <div className="mt-4 lg:hidden">
              <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-ink">
                <FlaskConical className="h-5 w-5 text-primary" aria-hidden="true" />
                {t('demoPanelTitle')}
              </h3>
              <DemoStateControl size="sm" onSelect={closeSettings} />
            </div>
          ) : null}

          <label className="mt-4 flex min-h-[48px] cursor-pointer items-center gap-3 text-base text-ink lg:hidden">
            <input
              type="checkbox"
              checked={demoEnabled}
              onChange={(e) => setDemoEnabled(e.target.checked)}
              className="h-6 w-6 accent-primary"
            />
            {t('demoShowButton')}
          </label>
        </div>
      </div>
    </OverlayPortal>
  );
}
