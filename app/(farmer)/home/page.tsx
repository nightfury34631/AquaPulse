'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import {
  ChartSpline,
  ChevronRight,
  CircleCheck,
  ClipboardPen,
  CloudSun,
  Lightbulb,
  ListChecks,
  Sunrise,
  Waves,
} from 'lucide-react';
import { AppShell, Card, CardTitle } from '@/components/AppShell';
import { useApp, usePondName } from '@/components/AppProvider';
import { ActionChecklist } from '@/components/ActionChecklist';
import { MobileDemoStrip, SettingsButton } from '@/components/DemoSwitcher';
import { ReasonChip } from '@/components/ReasonChip';
import { RiskCard } from '@/components/RiskCard';
import { Sparkline } from '@/components/Sparkline';
import { WeatherStrip } from '@/components/WeatherStrip';
import { forecastFor } from '@/data/mock';
import { formatLongDate, useToday } from '@/lib/date';
import { useT } from '@/lib/useT';

function HomeHeader() {
  const { t, lang } = useT();
  const { ponds, currentPondId, setCurrentPondId } = useApp();
  const pondName = usePondName();
  const today = useToday();

  return (
    <div>
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-bold leading-snug text-ink">{t('greeting')}</h1>
          <p className="min-h-[1.5rem] text-base text-ink-muted">
            {today ? formatLongDate(today, lang) : ' '}
          </p>
        </div>
        <SettingsButton />
      </div>
      <div className="relative mt-2">
        <label htmlFor="pond-switcher" className="sr-only">
          {t('pondSwitcher')}
        </label>
        <Waves className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" aria-hidden="true" />
        <select
          id="pond-switcher"
          value={currentPondId}
          onChange={(e) => setCurrentPondId(e.target.value)}
          className="h-12 w-full appearance-none rounded-xl border-2 border-line bg-primary-light pl-10 pr-10 text-lg font-semibold text-primary-dark focus:border-primary"
        >
          {ponds.map((p) => (
            <option key={p.id} value={p.id}>
              {pondName(p)}
            </option>
          ))}
        </select>
        <ChevronRight className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 rotate-90 text-primary-dark" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function HomePage() {
  const { t } = useT();
  const { currentPondId, loggedToday, setDemoEnabled } = useApp();
  const forecast = forecastFor(currentPondId);
  const scope = `${currentPondId}:${forecast.state}`;

  // "ডেমো দেখুন" links here with ?demo=1 — enable the presenter button on client-side navigation too.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('demo') === '1') setDemoEnabled(true);
  }, [setDemoEnabled]);

  return (
    <AppShell header={<HomeHeader />}>
      <MobileDemoStrip />
      <div className="space-y-4">
        <RiskCard forecast={forecast} />

        <Card labelledBy="why-title">
          <CardTitle
            id="why-title"
            sub={t('whySub')}
            icon={<Lightbulb className="h-5 w-5 text-primary" aria-hidden="true" />}
          >
            {t('whyTitle')}
          </CardTitle>
          <ul key={forecast.state} className="space-y-2">
            {forecast.reasons.map((r) => (
              <ReasonChip key={r.key} reason={r.key} impact={r.impact} />
            ))}
          </ul>
        </Card>

        <Card labelledBy="actions-title">
          {forecast.actions.length ? (
            <>
              <CardTitle id="actions-title" icon={<ListChecks className="h-5 w-5 text-primary" aria-hidden="true" />}>
                {t('actionsTitle')}
              </CardTitle>
              <ActionChecklist key={scope} actions={forecast.actions} scope={scope} />
              <p className="mt-3 text-sm text-ink-muted">{t('actionsSource')}</p>
            </>
          ) : (
            <>
              <CardTitle id="actions-title" icon={<CircleCheck className="h-5 w-5 text-safe-ink" aria-hidden="true" />}>
                {t('safeTipTitle')}
              </CardTitle>
              <p className="animate-fade-up rounded-xl bg-safe-bg p-3 text-base leading-relaxed text-safe-ink">
                {t('safeTip')}
              </p>
            </>
          )}
        </Card>

        <Card labelledBy="spark-title">
          <div className="mb-2 flex items-start justify-between gap-2">
            <CardTitle
              id="spark-title"
              sub={t('chartPreviewSub')}
              icon={<ChartSpline className="h-5 w-5 text-primary" aria-hidden="true" />}
            >
              {t('chartPreview')}
            </CardTitle>
          </div>
          <Sparkline hours={forecast.hours} state={forecast.state} />
          <Link
            href="/home/timeline"
            className="mt-3 flex min-h-[48px] items-center justify-center gap-1 rounded-xl border-2 border-primary/30 font-semibold text-primary-dark hover:bg-primary-light"
          >
            {t('seeDetails')}
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </Card>

        {loggedToday[currentPondId] ? (
          <div className="flex items-center gap-3 rounded-2xl border border-safe/40 bg-safe-bg p-4 text-safe-ink">
            <CircleCheck className="h-6 w-6 shrink-0" aria-hidden="true" />
            <p className="text-base font-semibold">{t('logDoneTitle')}</p>
          </div>
        ) : (
          <Link
            href="/log"
            className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-primary bg-primary-light p-4 transition-colors hover:bg-cyan-100"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white">
              <ClipboardPen className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-bold text-primary-dark">{t('logMissingTitle')}</span>
              <span className="block text-base text-ink-muted">{t('logMissingBody')}</span>
            </span>
            <ChevronRight className="h-6 w-6 shrink-0 text-primary-dark" aria-hidden="true" />
          </Link>
        )}

        <Card labelledBy="weather-title">
          <CardTitle id="weather-title" icon={<CloudSun className="h-5 w-5 text-primary" aria-hidden="true" />}>
            {t('weatherTitle')}
          </CardTitle>
          <WeatherStrip weather={forecast.weather} />
        </Card>

        <Link
          href="/morning"
          className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm hover:border-primary/50"
        >
          <Sunrise className="h-7 w-7 shrink-0 text-watch-ink" aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="block text-base font-bold text-ink">{t('morningLink')}</span>
            <span className="block text-sm text-ink-muted">{t('morningLinkSub')}</span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
        </Link>
      </div>
    </AppShell>
  );
}
