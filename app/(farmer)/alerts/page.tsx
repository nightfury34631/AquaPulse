'use client';

import Link from 'next/link';
import { Check, ChevronRight, History, Minus, MessageSquare, PhoneIncoming, Smartphone, Sunrise, X } from 'lucide-react';
import { AppShell, Card, CardTitle } from '@/components/AppShell';
import { useApp, usePondName } from '@/components/AppProvider';
import { RiskBadge } from '@/components/RiskBadge';
import { ALERT_HISTORY, PONDS, type AlertRecord } from '@/data/mock';
import { addDays, formatShortDate, useToday } from '@/lib/date';
import { useT } from '@/lib/useT';


function ActionMark({ taken }: { taken: AlertRecord['actionTaken'] }) {
  const { t } = useT();
  if (taken === null) {
    return (
      <span className="flex items-center gap-1 text-sm text-ink-muted" title={t('actionNotNeeded')}>
        <Minus className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">{t('actionNotNeeded')}</span>
      </span>
    );
  }
  return taken ? (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-safe-bg text-safe-ink" title={t('actionTaken')}>
      <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
      <span className="sr-only">{t('actionTaken')}</span>
    </span>
  ) : (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-danger-bg text-danger-ink" title={t('actionNotTaken')}>
      <X className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
      <span className="sr-only">{t('actionNotTaken')}</span>
    </span>
  );
}

export default function AlertsPage() {
  const { t, lang } = useT();
  const pondName = usePondName();
  const { ponds, openCall } = useApp();
  const today = useToday();
  const sms = t('smsText');
  const smsLimit = lang === 'bn' ? 70 : 160;

  return (
    <AppShell title={t('alertsTitle')}>
      <div className="space-y-4">
        <section
          aria-labelledby="call-title"
          className="overflow-hidden rounded-2xl bg-gradient-to-br from-primary-dark to-primary p-5 text-white shadow-sm"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
              <PhoneIncoming className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 id="call-title" className="text-xl font-bold leading-snug">
                {t('callCardTitle')}
              </h2>
              <p className="mt-1 text-base text-cyan-50">{t('callCardBody')}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={openCall}
            className="mt-4 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-white text-lg font-bold text-primary-dark shadow-sm transition-transform hover:scale-[1.01] focus-visible:ring-white"
          >
            <PhoneIncoming className="h-6 w-6" aria-hidden="true" />
            {t('seeCall')}
          </button>
        </section>

        <Card labelledBy="sms-title">
          <CardTitle id="sms-title" icon={<MessageSquare className="h-5 w-5 text-primary" aria-hidden="true" />}>
            {t('smsTitle')}
          </CardTitle>
          <div className="mx-auto max-w-[300px] rounded-[1.75rem] border-4 border-slate-800 bg-slate-100 p-3">
            <p className="mb-2 text-center text-xs font-semibold text-ink-muted">AquaPulse</p>
            <p className="rounded-2xl rounded-bl-sm bg-white p-3 text-base leading-relaxed text-ink shadow-sm">{sms}</p>
            <p className="mt-2 text-right text-xs text-ink-muted">
              {t('smsCount', { n: sms.length })}
              {sms.length > smsLimit ? ' ⚠' : ''}
            </p>
          </div>
          <p className="mt-3 flex items-center gap-2 rounded-xl bg-primary-light p-3 text-base font-semibold text-primary-dark">
            <Smartphone className="h-6 w-6 shrink-0" aria-hidden="true" />
            {t('featurePhone')}
          </p>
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

        <Card labelledBy="history-title">
          <CardTitle id="history-title" icon={<History className="h-5 w-5 text-primary" aria-hidden="true" />}>
            {t('historyTitle')}
          </CardTitle>
          <ul className="divide-y divide-line">
            {ALERT_HISTORY.map((a) => {
              const pond = ponds.find((p) => p.id === a.pondId) ?? PONDS[0];
              return (
                <li key={a.id} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-ink-muted">
                      {a.daysAgo === 1 ? t('yesterday') : t('daysAgo', { n: a.daysAgo })}
                      {today ? ` · ${formatShortDate(addDays(today, -a.daysAgo), lang)}` : ''}
                    </p>
                    <p className="text-base font-semibold text-ink">{pondName(pond)}</p>
                  </div>
                  <RiskBadge state={a.state} size="sm" />
                  <span className="flex w-8 shrink-0 justify-center">
                    <ActionMark taken={a.actionTaken} />
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <Check className="h-4 w-4 text-safe-ink" aria-hidden="true" /> {t('actionTaken')}
            </span>
            <span className="inline-flex items-center gap-1">
              <X className="h-4 w-4 text-danger-ink" aria-hidden="true" /> {t('actionNotTaken')}
            </span>
            <span className="inline-flex items-center gap-1">
              <Minus className="h-4 w-4" aria-hidden="true" /> {t('actionNotNeeded')}
            </span>
          </p>
        </Card>
      </div>

    </AppShell>
  );
}
