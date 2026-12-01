'use client';

import Link from 'next/link';
import { ArrowRight, BellRing, CircleCheck, MoonStar, PlayCircle, Wheat, type LucideIcon } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useT } from '@/lib/useT';
import type { DictKey, Lang } from '@/lib/i18n';
import { cx } from '@/lib/risk';

const STEPS: { key: DictKey; Icon: LucideIcon }[] = [
  { key: 'step1', Icon: Wheat },
  { key: 'step2', Icon: MoonStar },
  { key: 'step3', Icon: BellRing },
];

function DuskPond() {
  return (
    <svg viewBox="0 0 320 150" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E3A5F" />
          <stop offset="0.6" stopColor="#F59E0B" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FDE68A" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E7490" />
          <stop offset="1" stopColor="#155E75" />
        </linearGradient>
      </defs>
      <rect width="320" height="150" rx="20" fill="url(#sky)" />
      <circle cx="240" cy="70" r="18" fill="#FEF3C7" />
      <path d="M0 92 Q40 78 80 90 T160 88 T240 86 T320 90 V150 H0Z" fill="#166534" />
      <path d="M20 108 Q160 92 300 108 Q300 140 160 142 Q20 140 20 108Z" fill="url(#water)" />
      <path d="M60 118 q10 -4 20 0 t20 0" stroke="#A5F3FC" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M170 126 q10 -4 20 0 t20 0" stroke="#A5F3FC" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="46" y="62" width="4" height="32" fill="#3F2A14" />
      <circle cx="48" cy="56" r="14" fill="#15803D" />
      <rect x="272" y="66" width="4" height="26" fill="#3F2A14" />
      <circle cx="274" cy="60" r="11" fill="#15803D" />
      <g transform="translate(206 26)">
        <circle r="16" fill="#fff" />
        <path d="M0 -9 v10 M0 6 v1" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function LandingPage() {
  const { t, lang, setLang } = useT();
  const langs: { id: Lang; label: string; sub: string }[] = [
    { id: 'bn', label: 'বাংলা', sub: 'Bangla' },
    { id: 'en', label: 'English', sub: 'ইংরেজি' },
  ];

  return (
    <main className="flex flex-1 flex-col px-5 pb-8 pt-6 lg:pt-10">
      <div className="flex items-center justify-between">
        <Logo />
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl shadow-sm">
        <DuskPond />
      </div>

      <h1 className="mt-6 text-[1.7rem] font-bold leading-snug text-ink">{t('tagline')}</h1>
      <p className="mt-2 text-lg text-ink-muted">{t('taglineSub')}</p>

      <h2 className="sr-only">{t('howSteps')}</h2>
      <ol className="mt-6 space-y-3">
        {STEPS.map(({ key, Icon }, i) => (
          <li key={key} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-sm">
            <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary-dark">
              <Icon className="h-6 w-6" aria-hidden="true" />
              <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {lang === 'bn' ? ['১', '২', '৩'][i] : i + 1}
              </span>
            </span>
            <span className="text-base font-semibold leading-snug text-ink">{t(key)}</span>
          </li>
        ))}
      </ol>

      <fieldset className="mt-6">
        <legend className="mb-2 text-base font-semibold text-ink">{t('langLabel')}</legend>
        <div className="grid grid-cols-2 gap-3">
          {langs.map((l) => (
            <button
              key={l.id}
              type="button"
              lang={l.id}
              aria-pressed={lang === l.id}
              onClick={() => setLang(l.id)}
              className={cx(
                'flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border-2 text-lg font-bold transition-colors',
                lang === l.id
                  ? 'border-primary bg-primary-light text-primary-dark'
                  : 'border-line bg-white text-ink hover:border-primary/50',
              )}
            >
              {lang === l.id ? <CircleCheck className="h-5 w-5" aria-hidden="true" /> : null}
              {l.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 space-y-3">
        <Link
          href="/setup"
          className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-primary text-xl font-bold text-white shadow-sm transition-colors hover:bg-primary-dark"
        >
          {t('start')}
          <ArrowRight className="h-6 w-6" aria-hidden="true" />
        </Link>
        <Link
          href="/home?demo=1"
          className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl text-lg font-semibold text-primary-dark underline-offset-4 hover:underline"
        >
          <PlayCircle className="h-6 w-6" aria-hidden="true" />
          {t('seeDemo')}
        </Link>
      </div>

      <p className="mt-auto pt-6 text-center text-base font-semibold text-ink-muted">
        <CircleCheck className="mr-1 inline h-5 w-5 align-[-4px] text-safe-ink" aria-hidden="true" />
        {t('noSensor')}
      </p>
    </main>
  );
}
