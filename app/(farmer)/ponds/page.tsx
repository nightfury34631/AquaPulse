'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, House, Plus, Waves } from 'lucide-react';
import { AppShell, Card, CardTitle } from '@/components/AppShell';
import { useApp, usePondName } from '@/components/AppProvider';
import { RiskBadge, RISK_ICON } from '@/components/RiskBadge';
import { POND_HISTORY, pondStateTonight, type Pond, type RiskState } from '@/data/mock';
import { speciesKey, stateKey, upazilaKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { cx, RISK_STYLE } from '@/lib/risk';

function PondIllustration({ state }: { state: RiskState }) {
  return (
    <span className={cx('flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl', RISK_STYLE[state].bg)}>
      <Waves className={cx('h-8 w-8', RISK_STYLE[state].ink)} aria-hidden="true" />
    </span>
  );
}

function PondDetails({ pond, onBack }: { pond: Pond; onBack: () => void }) {
  const { t, n } = useT();
  const pondName = usePondName();
  const router = useRouter();
  const { setCurrentPondId } = useApp();
  const history = POND_HISTORY[pond.id] ?? [];
  const tonight = pondStateTonight(pond.id);

  const rows: [string, string][] = [
    [t('area'), `${n(pond.areaDecimal)} ${t('decimal')}`],
    [t('depth'), `${n(pond.depthFt)} ${t('ft')}`],
    [t('species'), pond.species.map((s) => t(speciesKey(s))).join(', ')],
    [t('fishCount'), `${n(pond.fishCount.toLocaleString('en-US'))}${t('pcs') ? ` ${t('pcs')}` : ''}`],
    [t('avgWeight'), `${n(pond.avgWeightG)} ${t('gram')}`],
    [t('hasAerator'), pond.hasAerator ? t('yes') : t('no')],
    [t('upazila'), t(upazilaKey(pond.upazila))],
  ];

  return (
    <div className="animate-fade-up space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="-ml-1 flex min-h-[44px] items-center gap-1 text-base font-semibold text-primary-dark"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        {t('pondsTitle')}
      </button>

      <div className="flex items-center gap-3">
        <PondIllustration state={tonight} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-2xl font-bold text-ink">{pondName(pond)}</h2>
          <p className="text-base text-ink-muted">
            {t('tonight')}: <RiskBadge state={tonight} size="sm" />
          </p>
        </div>
      </div>

      <Card labelledBy="profile-title">
        <CardTitle id="profile-title">{t('profile')}</CardTitle>
        <dl className="divide-y divide-line">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 py-2.5 text-base">
              <dt className="text-ink-muted">{k}</dt>
              <dd className="text-right font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card labelledBy="history14-title">
        <CardTitle id="history14-title">{t('history14')}</CardTitle>
        {history.length ? (
          <>
            <ol className="grid grid-cols-7 gap-1.5">
              {history.map((s, i) => {
                const Icon = RISK_ICON[s];
                const daysAgo = history.length - i;
                return (
                  <li
                    key={i}
                    className={cx(
                      'flex aspect-square items-center justify-center rounded-lg border-2',
                      RISK_STYLE[s].bg,
                      RISK_STYLE[s].border,
                      RISK_STYLE[s].ink,
                    )}
                    title={`${t('daysAgo', { n: daysAgo })}: ${t(stateKey(s))}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span className="sr-only">
                      {t('daysAgo', { n: daysAgo })}: {t(stateKey(s))}
                    </span>
                  </li>
                );
              })}
            </ol>
            <div className="mt-1.5 flex justify-between text-xs text-ink-muted" aria-hidden="true">
              <span>{t('oldest')}</span>
              <span>{t('yesterday')}</span>
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {(['safe', 'watch', 'danger'] as const).map((s) => (
                <li key={s}>
                  <RiskBadge state={s} size="sm" />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-base text-ink-muted">{t('noHistory')}</p>
        )}
      </Card>

      <button
        type="button"
        onClick={() => {
          setCurrentPondId(pond.id);
          router.push('/home');
        }}
        className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-primary text-lg font-bold text-white hover:bg-primary-dark"
      >
        <House className="h-6 w-6" aria-hidden="true" />
        {t('viewOnHome')}
      </button>
    </div>
  );
}

export default function PondsPage() {
  const { t, n } = useT();
  const { ponds } = useApp();
  const pondName = usePondName();
  const [selected, setSelected] = useState<string | null>(null);
  const pond = ponds.find((p) => p.id === selected);

  return (
    <AppShell title={t('pondsTitle')}>
      {pond ? (
        <PondDetails pond={pond} onBack={() => setSelected(null)} />
      ) : (
        <div className="space-y-3">
          <ul className="space-y-3">
            {ponds.map((p) => {
              const st = pondStateTonight(p.id);
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(p.id)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-4 text-left shadow-sm transition-colors hover:border-primary/50"
                  >
                    <PondIllustration state={st} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-lg font-bold text-ink">{pondName(p)}</span>
                      <span className="block text-sm text-ink-muted">
                        {n(p.areaDecimal)} {t('decimal')} · {p.species.map((s) => t(speciesKey(s))).join(', ')}
                      </span>
                      <span className="mt-1.5 flex items-center gap-2 text-sm text-ink-muted">
                        {t('tonight')}: <RiskBadge state={st} size="sm" />
                      </span>
                    </span>
                    <ChevronRight className="h-6 w-6 shrink-0 text-ink-muted" aria-hidden="true" />
                    <span className="sr-only">{t('openDetails')}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <Link
            href="/setup"
            className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary text-lg font-bold text-primary-dark hover:bg-primary-light"
          >
            <Plus className="h-6 w-6" aria-hidden="true" />
            {t('addPond')}
          </Link>
        </div>
      )}
    </AppShell>
  );
}
