'use client';

import { CircleCheck, Clock, PhoneIncoming, RefreshCw, Zap } from 'lucide-react';
import type { Forecast } from '@/data/mock';
import { actionKey, headlineKey, peakKey } from '@/lib/i18n';
import { useApp } from '@/components/AppProvider';
import { useT } from '@/lib/useT';
import { cx, RISK_STYLE } from '@/lib/risk';
import { RiskBadge } from '@/components/RiskBadge';

const R = 52;
const C = 2 * Math.PI * R;

/** The big "tonight's oxygen risk" card with a circular gauge. */
export function RiskCard({ forecast }: { forecast: Forecast }) {
  const { t, n, win } = useT();
  const { openCall } = useApp();
  const s = RISK_STYLE[forecast.state];
  const offset = C * (1 - forecast.riskPct / 100);
  const topActions = forecast.actions.slice(0, 2);

  return (
    <section
      aria-labelledby="risk-label"
      className={cx('rounded-2xl border-2 p-4 shadow-sm transition-colors duration-500', s.bg, s.border)}
    >
      <h2 id="risk-label" className="text-lg font-bold text-ink">
        {t('riskLabel')}
      </h2>

      <div className="mt-3 flex items-center gap-3">
        <div
          className="relative h-[7.5rem] w-[7.5rem] shrink-0"
          role="img"
          aria-label={`${t('riskLabel')}: ${n(forecast.riskPct)}%`}
        >
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r={R} fill="white" stroke="#E2E8F0" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={offset}
              className={cx(s.stroke, 'transition-[stroke-dashoffset,stroke] duration-700 ease-out')}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={cx('text-5xl font-bold leading-none tabular-nums', s.ink)}>
              {n(forecast.riskPct)}
              <span className="text-2xl">%</span>
            </span>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <RiskBadge state={forecast.state} pulse />
          <p className={cx('mt-2 text-lg font-bold leading-snug', s.ink)}>{t(headlineKey(forecast.state))}</p>
        </div>
      </div>

      <div className="mt-4 space-y-1.5 rounded-xl bg-white/80 p-3 text-base">
        <p className="flex items-start gap-2 text-ink">
          <Clock className={cx('mt-0.5 h-5 w-5 shrink-0', s.ink)} aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-sm text-ink-muted">{t(peakKey(forecast.state))}</span>
            <strong className="block whitespace-nowrap font-bold">{win(forecast.peakWindow)}</strong>
          </span>
        </p>
        <p className="flex items-center gap-2 pl-0.5 text-sm text-ink-muted">
          <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
          {t('updatedAt')}
        </p>
      </div>

      {topActions.length ? (
        <div className="mt-3 rounded-xl bg-white p-3" key={forecast.state}>
          <p className={cx('flex items-center gap-1.5 text-base font-bold', s.ink)}>
            <Zap className="h-5 w-5 shrink-0" aria-hidden="true" />
            {t('doNow')}
          </p>
          <ul className="mt-1.5 space-y-1">
            {topActions.map((a) => (
              <li key={a} className="flex animate-fade-up items-start gap-2 text-base font-medium text-ink">
                <span aria-hidden="true" className={cx('mt-2 h-2 w-2 shrink-0 rounded-full', s.solid)} />
                {t(actionKey(a))}
              </li>
            ))}
          </ul>
          {forecast.state === 'danger' ? (
            <button
              type="button"
              onClick={openCall}
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-primary/30 px-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-primary-light"
            >
              <PhoneIncoming className="h-5 w-5" aria-hidden="true" />
              {t('hearCall')}
            </button>
          ) : null}
        </div>
      ) : (
        <p className="mt-3 flex animate-fade-up items-start gap-2 rounded-xl bg-white p-3 text-base font-medium text-safe-ink">
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          {t('calmTip')}
        </p>
      )}
    </section>
  );
}
