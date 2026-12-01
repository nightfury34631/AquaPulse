'use client';

import { useState } from 'react';
import { Cloud, CloudMoon, Info, Moon, type LucideIcon } from 'lucide-react';
import { AppShell, Card } from '@/components/AppShell';
import { useApp, usePondName } from '@/components/AppProvider';
import { RiskBadge, RISK_ICON } from '@/components/RiskBadge';
import { RiskTimelineChart } from '@/components/RiskTimelineChart';
import { forecastFor, stateFromRisk, type HourPoint } from '@/data/mock';
import type { DictKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { cx, RISK_STYLE } from '@/lib/risk';

function skyIcon(h: HourPoint): LucideIcon {
  if (h.cloud >= 70) return Cloud;
  if (h.cloud >= 30) return CloudMoon;
  return Moon;
}

export default function TimelinePage() {
  const { t, n, hour } = useT();
  const { currentPondId, ponds } = useApp();
  const pondName = usePondName();
  const [mode, setMode] = useState<'risk' | 'oxygen'>('risk');
  const forecast = forecastFor(currentPondId);
  const pond = ponds.find((p) => p.id === currentPondId) ?? ponds[0];
  const peakIdx = forecast.hours.reduce((b, h, i) => (h.risk > forecast.hours[b].risk ? i : b), 0);

  const noteFor = (h: HourPoint, i: number): DictKey => {
    if (i === peakIdx) return h.risk >= 70 ? 'note_peakDanger' : 'note_peak';
    const st = stateFromRisk(h.risk);
    return st === 'danger' ? 'note_danger' : st === 'watch' ? 'note_watch' : 'note_safe';
  };

  return (
    <AppShell title={t('timelineTitle')} backHref="/home">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-lg font-bold text-ink">{pondName(pond)}</p>
          <RiskBadge state={forecast.state} suffix={`${n(forecast.riskPct)}%`} />
        </div>

        <Card>
          <div role="tablist" aria-label={t('timelineTitle')} className="mb-3 grid grid-cols-2 gap-1 rounded-xl bg-page p-1">
            {(['risk', 'oxygen'] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                id={`tab-${m}`}
                aria-selected={mode === m}
                aria-controls="chart-panel"
                onClick={() => setMode(m)}
                className={cx(
                  'min-h-[44px] rounded-lg px-2 text-sm font-semibold leading-tight transition-colors',
                  mode === m ? 'bg-white text-primary-dark shadow-sm' : 'text-ink-muted hover:text-ink',
                )}
              >
                {m === 'risk' ? t('tabRisk') : t('tabOxygen')}
              </button>
            ))}
          </div>
          <div id="chart-panel" role="tabpanel" aria-labelledby={`tab-${mode}`}>
            <RiskTimelineChart forecast={forecast} mode={mode} />
            {mode === 'risk' ? (
              <p className="mt-2 text-sm text-ink-muted">{t('bandLegend')}</p>
            ) : (
              <p className="mt-2 flex items-center gap-1.5 rounded-lg bg-watch-bg px-3 py-2 text-sm font-semibold text-watch-ink">
                <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                {t('oxygenCaption')}
              </p>
            )}
          </div>
        </Card>

        <Card labelledBy="hourly-title">
          <h2 id="hourly-title" className="mb-2 text-lg font-bold text-ink">
            {t('hourlyList')}
          </h2>
          <ol className="divide-y divide-line">
            {forecast.hours.map((h, i) => {
              const st = stateFromRisk(h.risk);
              const StIcon = RISK_ICON[st];
              const Icon = skyIcon(h);
              const isPeak = i === peakIdx;
              return (
                <li
                  key={h.time}
                  className={cx(
                    'flex items-center gap-3 py-2.5',
                    isPeak && cx('-mx-2 rounded-xl px-2', RISK_STYLE[st].bg),
                  )}
                >
                  <span className="w-[5.5rem] shrink-0 text-base font-semibold text-ink">{hour(h.time)}</span>
                  <Icon role="img" className="h-5 w-5 shrink-0 text-slate-600" aria-label={`${t('wCloud')} ${n(h.cloud)}%`} />
                  <span className={cx('flex w-16 shrink-0 items-center gap-1 text-base font-bold tabular-nums', RISK_STYLE[st].ink)}>
                    <StIcon className="h-4 w-4" aria-hidden="true" />
                    {n(h.risk)}%
                  </span>
                  <span className={cx('min-w-0 flex-1 text-sm', isPeak ? 'font-bold text-ink' : 'text-ink-muted')}>
                    {t(noteFor(h, i))}
                  </span>
                </li>
              );
            })}
          </ol>
        </Card>
      </div>
    </AppShell>
  );
}
