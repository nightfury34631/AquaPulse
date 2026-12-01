'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpen, CircleCheck, Map as MapIcon, Phone, Search, Siren, Smartphone, TableProperties, TriangleAlert, Waves, type LucideIcon } from 'lucide-react';
import { useApp } from '@/components/AppProvider';
import { LangToggle } from '@/components/LangToggle';
import { Logo } from '@/components/Logo';
import { RiskBadge } from '@/components/RiskBadge';
import { ToastViewport } from '@/components/Toast';
import { DEALER_KPIS, DEALER_PONDS, stateFromRisk, type DealerPond, type RiskState } from '@/data/mock';
import { speciesKey, stateKey, upazilaKey, type DictKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { cx, RISK_STYLE } from '@/lib/risk';

type Filter = 'all' | RiskState;

function Kpi({ label, value, Icon, tone }: { label: string; value: string; Icon: LucideIcon; tone: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span className={cx('flex h-11 w-11 items-center justify-center rounded-xl', tone)}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="text-base font-semibold text-ink-muted">{label}</p>
      </div>
      <p className="mt-2 text-4xl font-bold tabular-nums text-ink">{value}</p>
    </div>
  );
}

/** Marker shape differs per state so colour is never the only signal. */
function Marker({ p, active }: { p: DealerPond; active: boolean }) {
  const st = stateFromRisk(p.risk);
  const fill = RISK_STYLE[st].hex;
  const s = active ? 1.35 : 1;
  const common = { fill, stroke: '#fff', strokeWidth: 2.5 };
  if (st === 'danger') {
    return <polygon points="0,-11 10,7 -10,7" transform={`translate(${p.x} ${p.y}) scale(${s})`} {...common} />;
  }
  if (st === 'watch') {
    return <rect x="-7" y="-7" width="14" height="14" transform={`translate(${p.x} ${p.y}) rotate(45) scale(${s})`} {...common} />;
  }
  return <circle cx={p.x} cy={p.y} r={8 * s} {...common} />;
}

function RiskMap({ ponds }: { ponds: DealerPond[] }) {
  const { t, n, lang } = useT();
  const [hover, setHover] = useState<string | null>(null);
  const hp = ponds.find((p) => p.id === hover);

  return (
    <div className="relative">
      <svg viewBox="0 0 400 300" className="h-auto w-full" role="group" aria-label={t('mapAria')}>
        <defs>
          <pattern id="map-dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#CBD5E1" />
          </pattern>
        </defs>
        <rect width="400" height="300" rx="16" fill="#F1F5F9" />
        <rect width="400" height="300" rx="16" fill="url(#map-dots)" />
        {/* abstract district outline */}
        <path
          d="M30 70 L90 34 L170 40 L230 22 L310 38 L370 80 L380 150 L355 220 L370 270 L280 284 L190 278 L110 286 L40 262 L22 190 L36 130 Z"
          fill="#ECFEFF"
          stroke="#0E7490"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* stylised river */}
        <path d="M60 40 C120 110 90 170 170 190 S300 210 340 290" fill="none" stroke="#7DD3FC" strokeWidth="9" strokeLinecap="round" opacity="0.7" />
        {/* sub-area borders */}
        <path d="M160 40 L150 160 L110 286" fill="none" stroke="#94A3B8" strokeDasharray="5 5" />
        <path d="M150 160 L380 150" fill="none" stroke="#94A3B8" strokeDasharray="5 5" />
        <text x="60" y="80" fontSize="12" fontWeight="600" fill="#475569">{t('up_muktagacha')}</text>
        <text x="220" y="62" fontSize="12" fontWeight="600" fill="#475569">{t('up_trishal')}</text>
        <text x="270" y="190" fontSize="12" fontWeight="600" fill="#475569">{t('up_phulpur')}</text>
        {ponds.map((p) => {
          const st = stateFromRisk(p.risk);
          const label = `${lang === 'bn' ? p.name_bn : p.name_en}, ${lang === 'bn' ? p.farmer_bn : p.farmer_en}: ${n(p.risk)}% ${t(stateKey(st))}`;
          return (
            <g
              key={p.id}
              tabIndex={0}
              role="img"
              aria-label={label}
              className="cursor-pointer outline-none [&:focus-visible>*]:stroke-ink"
              onMouseEnter={() => setHover(p.id)}
              onMouseLeave={() => setHover((h) => (h === p.id ? null : h))}
              onFocus={() => setHover(p.id)}
              onBlur={() => setHover((h) => (h === p.id ? null : h))}
            >
              <Marker p={p} active={hover === p.id} />
            </g>
          );
        })}
      </svg>

      {hp ? (
        <div
          className="pointer-events-none absolute z-10 w-56 -translate-x-1/2 -translate-y-[calc(100%+14px)] rounded-xl border border-line bg-white p-3 text-sm shadow-lg"
          style={{ left: `${(hp.x / 400) * 100}%`, top: `${(hp.y / 300) * 100}%` }}
          role="tooltip"
        >
          <p className="text-base font-bold text-ink">{lang === 'bn' ? hp.name_bn : hp.name_en}</p>
          <p className="text-ink-muted">{lang === 'bn' ? hp.farmer_bn : hp.farmer_en} · {t(upazilaKey(hp.upazila))}</p>
          <div className="mt-1.5">
            <RiskBadge state={stateFromRisk(hp.risk)} size="sm" suffix={`${n(hp.risk)}%`} />
          </div>
        </div>
      ) : null}

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink">
        {(
          [
            ['safe', <circle key="c" cx="8" cy="8" r="6" fill={RISK_STYLE.safe.hex} />],
            ['watch', <rect key="r" x="3" y="3" width="10" height="10" transform="rotate(45 8 8)" fill={RISK_STYLE.watch.hex} />],
            ['danger', <polygon key="p" points="8,1 15,14 1,14" fill={RISK_STYLE.danger.hex} />],
          ] as const
        ).map(([s, shape]) => (
          <li key={s} className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
              {shape}
            </svg>
            {t(stateKey(s))}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DealerPage() {
  const { t, n, lang } = useT();
  const { toast } = useApp();
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEALER_PONDS.filter((p) => filter === 'all' || stateFromRisk(p.risk) === filter)
      .filter((p) => {
        if (!q) return true;
        const hay = [p.name_bn, p.name_en, p.farmer_bn, p.farmer_en, t(upazilaKey(p.upazila)), t(speciesKey(p.species))]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => b.risk - a.risk);
  }, [filter, query, t]);

  const lastLog = (d: number) => (d === 0 ? t('today') : d === 1 ? t('yesterday') : t('daysAgo', { n: d }));
  const filters: { id: Filter; label: DictKey }[] = [
    { id: 'all', label: 'filterAll' },
    { id: 'danger', label: 'state_danger' },
    { id: 'watch', label: 'state_watch' },
    { id: 'safe', label: 'state_safe' },
  ];

  return (
    <div className="min-h-dvh bg-page">
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/" aria-label="AquaPulse AI">
            <Logo />
          </Link>
          <nav className="ml-auto flex flex-wrap items-center gap-2">
            <Link href="/home" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 font-semibold text-primary-dark hover:bg-primary-light">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
              {t('farmerApp')}
            </Link>
            <Link href="/about" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 font-semibold text-primary-dark hover:bg-primary-light">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              {t('sideAbout')}
            </Link>
            <LangToggle />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-ink sm:text-3xl">{t('dealerTitle')}</h1>
            <p className="mt-1 text-lg text-ink-muted">{t('dealerSub')}</p>
          </div>
        </div>

        <section aria-label={t('dealerSub')} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Kpi label={t('kpiFollowed')} value={n(DEALER_KPIS.pondsFollowed)} Icon={Waves} tone="bg-primary-light text-primary-dark" />
          <Kpi label={t('kpiRed')} value={n(DEALER_KPIS.redTonight)} Icon={Siren} tone="bg-danger-bg text-danger-ink" />
          <Kpi label={t('kpiAmber')} value={n(DEALER_KPIS.amberTonight)} Icon={TriangleAlert} tone="bg-watch-bg text-watch-ink" />
          <Kpi label={t('kpiActed')} value={`${n(DEALER_KPIS.actedYesterdayPct)}%`} Icon={CircleCheck} tone="bg-safe-bg text-safe-ink" />
        </section>

        <div className="mt-6 grid items-start gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <section aria-labelledby="map-title" className="rounded-2xl xl:sticky xl:top-24 border border-line bg-white p-4 shadow-sm">
            <h2 id="map-title" className="flex items-center gap-2 text-lg font-bold text-ink">
              <MapIcon className="h-5 w-5 text-primary" aria-hidden="true" />
              {t('mapTitle')}
            </h2>
            <RiskMap ponds={rows} />
          </section>

          <section aria-labelledby="table-title" className="rounded-2xl border border-line bg-white p-4 shadow-sm">
            <h2 id="table-title" className="flex items-center gap-2 text-lg font-bold text-ink">
              <TableProperties className="h-5 w-5 text-primary" aria-hidden="true" />
              {t('tableTitle')}
            </h2>

            <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center">
              <div role="group" aria-label={t('filterLabel')} className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                    className={cx(
                      'min-h-[40px] rounded-full border-2 px-3 text-sm font-semibold transition-colors',
                      filter === f.id
                        ? f.id === 'all'
                          ? 'border-primary bg-primary text-white'
                          : cx(RISK_STYLE[f.id].border, RISK_STYLE[f.id].bg, RISK_STYLE[f.id].ink)
                        : 'border-line bg-white text-ink hover:border-slate-400',
                    )}
                  >
                    {t(f.label)}
                  </button>
                ))}
              </div>
              <div className="relative lg:ml-auto lg:w-72">
                <label htmlFor="dealer-search" className="sr-only">
                  {t('search')}
                </label>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
                <input
                  id="dealer-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('search')}
                  className="h-11 w-full rounded-xl border-2 border-line bg-white pl-10 pr-3 text-base text-ink placeholder:text-slate-500 focus:border-primary"
                />
              </div>
            </div>
            <p className="mt-2 text-sm text-ink-muted" aria-live="polite">
              {t('showing', { n: rows.length })}
            </p>

            <div className="mt-2 overflow-x-auto">
              <table className="w-full min-w-[760px] whitespace-nowrap text-left text-base">
                <thead>
                  <tr className="border-b-2 border-line text-sm text-ink-muted">
                    <th scope="col" className="py-2 pr-3 font-semibold">{t('colPond')}</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">{t('colFarmer')}</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">{t('colUpazila')}</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">{t('colSpecies')}</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">{t('colRisk')}</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">{t('colLastLog')}</th>
                    <th scope="col" className="py-2 font-semibold"><span className="sr-only">{t('colAction')}</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((p) => {
                    const farmer = lang === 'bn' ? p.farmer_bn : p.farmer_en;
                    return (
                      <tr key={p.id} className="hover:bg-page">
                        <td className="py-2.5 pr-3 font-semibold text-ink">{lang === 'bn' ? p.name_bn : p.name_en}</td>
                        <td className="py-2.5 pr-3 text-ink">{farmer}</td>
                        <td className="py-2.5 pr-3 text-ink-muted">{t(upazilaKey(p.upazila))}</td>
                        <td className="py-2.5 pr-3 text-ink-muted">{t(speciesKey(p.species))}</td>
                        <td className="py-2.5 pr-3">
                          <RiskBadge state={stateFromRisk(p.risk)} size="sm" suffix={`${n(p.risk)}%`} />
                        </td>
                        <td className={cx('py-2.5 pr-3', p.lastLogDaysAgo >= 3 ? 'font-semibold text-watch-ink' : 'text-ink-muted')}>
                          {lastLog(p.lastLogDaysAgo)}
                        </td>
                        <td className="py-2.5">
                          <button
                            type="button"
                            onClick={() => toast(t('callToast', { name: farmer }))}
                            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-3 text-sm font-semibold text-white hover:bg-primary-dark"
                          >
                            <Phone className="h-4 w-4" aria-hidden="true" />
                            {t('call')}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {rows.length === 0 ? <p className="py-8 text-center text-base text-ink-muted">{t('noResults')}</p> : null}
            </div>
          </section>
        </div>
      </main>
      <ToastViewport />
    </div>
  );
}
