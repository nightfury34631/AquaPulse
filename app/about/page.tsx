'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  CloudSun,
  Disc3,
  Fish,
  FlaskConical,
  LayoutDashboard,
  PhoneCall,
  RotateCcw,
  Smartphone,
  Sunrise,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import { LangToggle } from '@/components/LangToggle';
import { Logo } from '@/components/Logo';
import type { DictKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { cx } from '@/lib/risk';

function Box({
  title,
  items,
  tone,
  Icon,
  className,
  children,
}: {
  title: string;
  items?: { Icon: LucideIcon; label: string }[];
  tone: 'input' | 'model' | 'model2' | 'output' | 'feedback';
  Icon?: LucideIcon;
  className?: string;
  children?: ReactNode;
}) {
  const tones = {
    input: 'border-primary/40 bg-white',
    model: 'border-primary bg-primary text-white',
    model2: 'border-primary-dark bg-primary-dark text-white',
    output: 'border-safe/50 bg-safe-bg',
    feedback: 'border-dashed border-watch bg-watch-bg',
  } as const;
  const dark = tone === 'model' || tone === 'model2';
  return (
    <div className={cx('rounded-2xl border-2 p-4 shadow-sm', tones[tone], className)}>
      <h3 className={cx('flex items-center gap-2 text-base font-bold leading-snug', dark ? 'text-white' : 'text-ink')}>
        {Icon ? <Icon className="h-6 w-6 shrink-0" aria-hidden="true" /> : null}
        {title}
      </h3>
      {items ? (
        <ul className="mt-3 space-y-2">
          {items.map(({ Icon: I, label }) => (
            <li key={label} className="flex items-center gap-2 text-base text-ink">
              <I className="h-5 w-5 shrink-0 text-primary-dark" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      ) : null}
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center text-primary" aria-hidden="true">
      <ArrowDown className="h-8 w-8 lg:hidden" />
      <ArrowRight className="hidden h-8 w-8 lg:block" />
    </div>
  );
}

export default function AboutPage() {
  const { t } = useT();
  const i = (Icon: LucideIcon, k: DictKey) => ({ Icon, label: t(k) });

  return (
    <div className="min-h-dvh bg-page">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/" aria-label="AquaPulse AI">
            <Logo />
          </Link>
          <nav className="ml-auto flex flex-wrap items-center gap-2">
            <Link href="/home" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 font-semibold text-primary-dark hover:bg-primary-light">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
              {t('openApp')}
            </Link>
            <Link href="/dealer" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 font-semibold text-primary-dark hover:bg-primary-light">
              <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
              {t('sideDealer')}
            </Link>
            <LangToggle />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-bold text-ink">{t('aboutTitle')}</h1>
        <p className="mt-1 text-lg text-ink-muted">{t('aboutSub')}</p>

        <section aria-label={t('aboutTitle')} className="mt-8">
          <div className="grid items-stretch gap-3 lg:grid-cols-[minmax(0,1.15fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1.1fr)]">
            <Box
              tone="input"
              title={t('inputs')}
              items={[
                i(CloudSun, 'inWeather'),
                i(Disc3, 'inPlate'),
                i(Fish, 'inFeed'),
                i(Waves, 'inPond'),
              ]}
            />
            <Arrow />
            <Box tone="model" title={t('modelO2')} Icon={FlaskConical} className="flex items-center" />
            <Arrow />
            <Box tone="model2" title={t('modelXgb')} Icon={BrainCircuit} className="flex items-center" />
            <Arrow />
            <Box
              tone="output"
              title={t('outputs')}
              items={[i(Sunrise, 'outRisk'), i(PhoneCall, 'outCall'), i(LayoutDashboard, 'outDealer')]}
            />
          </div>

          {/* Feedback loop: morning question → XGBoost. */}
          <div className="mt-3 lg:grid lg:grid-cols-[minmax(0,1.15fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1.1fr)] lg:gap-3">
            <div className="hidden lg:col-span-4 lg:block" />
            <div className="relative lg:col-span-3">
              <div className="relative hidden h-14 lg:block" aria-hidden="true">
                {/* up into the XGBoost box */}
                <span className="absolute bottom-1/2 left-[21%] top-2 border-l-[3px] border-dashed border-watch-ink" />
                <span className="absolute left-[21%] top-0 h-0 w-0 -translate-x-[7px] border-x-[8px] border-b-[10px] border-x-transparent border-b-watch-ink" />
                {/* across */}
                <span className="absolute left-[21%] right-[30%] top-1/2 border-t-[3px] border-dashed border-watch-ink" />
                {/* down from the morning-question box */}
                <span className="absolute bottom-0 right-[30%] top-1/2 border-l-[3px] border-dashed border-watch-ink" />
              </div>
              <p className="mb-2 flex items-center justify-center gap-1 text-sm font-semibold text-watch-ink lg:hidden" aria-hidden="true">
                <RotateCcw className="h-4 w-4" /> XGBoost ↑
              </p>
              <Box tone="feedback" title={t('morningQBox')} Icon={Sunrise} className="lg:ml-auto lg:w-[60%]">
                <p className="mt-2 flex items-center gap-2 text-base font-semibold text-watch-ink">
                  <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {t('feedback')} → XGBoost
                </p>
              </Box>
            </div>
          </div>
        </section>

        <p className="mt-10 rounded-2xl border-l-4 border-primary bg-white p-5 text-lg leading-relaxed text-ink shadow-sm">
          {t('aboutNote')}
        </p>
      </main>
    </div>
  );
}
