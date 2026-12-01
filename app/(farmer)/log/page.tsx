'use client';

import { useEffect, useRef, useState } from 'react';
import { Camera, CircleCheck, Disc3, LoaderCircle, Lock, Save, Wheat, type LucideIcon } from 'lucide-react';
import { AppShell, Card, CardTitle } from '@/components/AppShell';
import { useApp, usePondName } from '@/components/AppProvider';
import { Stepper } from '@/components/Stepper';
import { FEED_LOG_PREV_KG, FEED_TODAY_DEFAULT_KG, FEED_USUAL_KG } from '@/data/mock';
import { addDays, formatWeekdayShort, useToday } from '@/lib/date';
import type { DictKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { cx } from '@/lib/risk';

/* ---------- Feed ---------- */

function FeedCard({ kg, setKg }: { kg: number; setKg: (v: number) => void }) {
  const { t, n, lang } = useT();
  const today = useToday();
  const values = [...FEED_LOG_PREV_KG, kg];
  const max = Math.max(...values, FEED_USUAL_KG) * 1.1;
  const above = kg > FEED_USUAL_KG;

  return (
    <Card labelledBy="feed-title">
      <CardTitle id="feed-title" icon={<Wheat className="h-5 w-5 text-primary" aria-hidden="true" />}>
        {t('feedTitle')}
      </CardTitle>
      <p id="feed-q" className="mb-2 text-base font-semibold text-ink">
        {t('feedQ')}
      </p>
      <Stepper id="feed-kg" labelledBy="feed-q" value={kg} onChange={setKg} step={0.5} min={0} max={200} unit={t('kg')} />
      <p className={cx('mt-2 text-sm font-semibold', above ? 'text-watch-ink' : 'text-safe-ink')}>
        {above ? `▲ ${t('feedAboveUsual', { n: FEED_USUAL_KG })}` : `✓ ${t('feedUsual')}`}
      </p>

      <h3 className="mb-2 mt-4 text-base font-semibold text-ink-muted">{t('last7')}</h3>
      <ul className="flex h-32 items-end gap-2" aria-label={t('last7')}>
        {values.map((v, i) => {
          const isToday = i === values.length - 1;
          const label = isToday
            ? t('today')
            : today
              ? formatWeekdayShort(addDays(today, i - (values.length - 1)), lang)
              : '';
          return (
            <li key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-xs font-semibold tabular-nums text-ink">{n(v)}</span>
              <span
                className={cx(
                  'w-full rounded-t-md transition-all duration-300',
                  isToday ? (above ? 'bg-watch' : 'bg-primary') : 'bg-primary/35',
                )}
                style={{ height: `${(v / max) * 100}%` }}
                aria-hidden="true"
              />
              <span className={cx('min-h-[1rem] text-xs', isToday ? 'font-bold text-ink' : 'text-ink-muted')}>
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ---------- Water photo ---------- */

const COLOUR_CLASSES: { key: DictKey; swatch: string }[] = [
  { key: 'c_clear', swatch: 'bg-[#BFE3EA]' },
  { key: 'c_lightGreen', swatch: 'bg-[#9ACD7A]' },
  { key: 'c_darkGreen', swatch: 'bg-[#2F6B2F]' },
  { key: 'c_brown', swatch: 'bg-[#8B6B3E]' },
  { key: 'c_scum', swatch: 'bg-[repeating-linear-gradient(45deg,#C9C3A3_0_4px,#7F9C55_4px_8px)]' },
];
const DETECTED: DictKey = 'c_darkGreen';

function PhotoCard() {
  const { t } = useT();
  const [preview, setPreview] = useState<string | null>(null);
  const [phase, setPhase] = useState<'idle' | 'analyzing' | 'done'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);

  // Free the local object URL when replaced or unmounted.
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  useEffect(() => {
    if (phase !== 'analyzing') return;
    const id = window.setTimeout(() => setPhase('done'), 1500);
    return () => window.clearTimeout(id);
  }, [phase, preview]);

  const onFile = (file: File | undefined) => {
    if (!file) return;
    // Local preview only — the file never leaves the device.
    setPreview(URL.createObjectURL(file));
    setPhase('analyzing');
  };

  return (
    <Card labelledBy="photo-title">
      <CardTitle id="photo-title" sub={t('photoHint')} icon={<Camera className="h-5 w-5 text-primary" aria-hidden="true" />}>
        {t('photoTitle')}
      </CardTitle>

      <input
        ref={inputRef}
        id="water-photo"
        type="file"
        accept="image/*"
        capture="environment"
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        onChange={(e) => {
          onFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      {preview ? (
        <div className="relative overflow-hidden rounded-xl border border-line">
          {/* eslint-disable-next-line @next/next/no-img-element -- local blob: preview, never uploaded */}
          <img src={preview} alt={t('photoPreview')} className="h-48 w-full object-cover" />
          {phase === 'analyzing' ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/60 text-white" role="status">
              <LoaderCircle className="h-10 w-10 motion-safe:animate-spin" aria-hidden="true" />
              <span className="text-lg font-semibold">{t('analyzing')}</span>
            </div>
          ) : null}
        </div>
      ) : null}

      <label
        htmlFor="water-photo"
        className={cx(
          'flex min-h-[56px] cursor-pointer items-center justify-center gap-2 rounded-2xl text-lg font-bold transition-colors has-[:focus-visible]:ring-2',
          preview
            ? 'mt-3 border-2 border-primary/40 text-primary-dark hover:bg-primary-light'
            : 'border-2 border-dashed border-primary bg-primary-light py-6 text-primary-dark hover:bg-cyan-100',
        )}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        tabIndex={0}
        role="button"
      >
        <Camera className="h-6 w-6" aria-hidden="true" />
        {preview ? t('retakePhoto') : t('takePhoto')}
      </label>
      <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-muted">
        <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
        {t('photoLocal')}
      </p>

      {phase === 'done' ? (
        <div className="mt-3 animate-fade-up rounded-xl border-2 border-watch bg-watch-bg p-3" aria-live="polite">
          <div className="mt-1 flex items-center gap-3">
            <span className="h-12 w-12 shrink-0 rounded-xl bg-[#2F6B2F] ring-2 ring-white" aria-hidden="true" />
            <div>
              <p className="text-base text-ink">
                {t('waterColour')}: <strong className="text-lg">{t(DETECTED)}</strong>
              </p>
              <p className="text-base font-bold text-watch-ink">{t('algaeDensity')}</p>
            </div>
          </div>
        </div>
      ) : null}

      <h3 className="mb-2 mt-4 text-base font-semibold text-ink-muted">{t('colourClasses')}</h3>
      <ul className="grid grid-cols-5 gap-1.5">
        {COLOUR_CLASSES.map((c) => {
          const hit = phase === 'done' && c.key === DETECTED;
          return (
            <li key={c.key} className="flex flex-col items-center gap-1 text-center">
              <span
                className={cx(
                  'relative flex h-11 w-full items-center justify-center rounded-lg',
                  c.swatch,
                  hit && 'ring-4 ring-ink ring-offset-2',
                )}
                aria-hidden="true"
              >
                {hit ? <CircleCheck className="h-6 w-6 text-white" /> : null}
              </span>
              <span className={cx('text-xs leading-tight', hit ? 'font-bold text-ink' : 'text-ink-muted')}>
                {t(c.key)}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ---------- White plate (Secchi-style) test ---------- */

/**
 * ILLUSTRATIVE thresholds only, for the Round 1 mockup.
 * The team will confirm the real cut-offs from published aquaculture guidance in the build phase.
 */
const PLATE_DENSE_BELOW_CM = 25;
const PLATE_LOW_ABOVE_CM = 45;

function plateReading(cm: number): { key: DictKey; tone: string; Icon: LucideIcon } {
  if (cm < PLATE_DENSE_BELOW_CM) return { key: 'plateDense', tone: 'border-danger bg-danger-bg text-danger-ink', Icon: Disc3 };
  if (cm <= PLATE_LOW_ABOVE_CM) return { key: 'plateNormal', tone: 'border-safe bg-safe-bg text-safe-ink', Icon: CircleCheck };
  return { key: 'plateLow', tone: 'border-primary bg-primary-light text-primary-dark', Icon: Disc3 };
}

function PlateIllustration({ cm }: { cm: number }) {
  const { t, n } = useT();
  const surface = 46;
  const scale = 1.05;
  const plateY = surface + cm * scale;
  return (
    <svg viewBox="0 0 220 165" className="h-auto w-full" role="img" aria-label={t('plateIllustration')}>
      <defs>
        <linearGradient id="pond-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5E9E4A" />
          <stop offset="1" stopColor="#1F4D2A" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="220" height={surface} fill="#E0F2FE" />
      <rect x="0" y={surface} width="220" height={165 - surface} fill="url(#pond-water)" />
      <path d={`M0 ${surface} q14 -5 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0`} fill="none" stroke="#fff" strokeWidth="2" />
      {/* ruler */}
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={v}>
          <line x1="22" x2="32" y1={surface + v * scale} y2={surface + v * scale} stroke="#fff" strokeWidth="1.5" />
          <text x="18" y={surface + v * scale + 4} textAnchor="end" fontSize="10" fill={v === 0 ? '#0F172A' : '#fff'}>
            {n(v)}
          </text>
        </g>
      ))}
      {/* hand + stick */}
      <rect x="128" y="4" width="5" height={plateY - 4} rx="2" fill="#92400E" />
      <ellipse cx="130" cy="14" rx="10" ry="8" fill="#F5C99B" />
      {/* plate, fading with depth */}
      <ellipse cx="130" cy={plateY} rx="22" ry="5" fill="#fff" opacity={Math.max(0.18, 1 - cm / 110)} stroke="#fff" strokeOpacity="0.5" />
      <line x1="150" x2="182" y1={plateY} y2={plateY} stroke="#FDE68A" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="186" y={plateY + 4} fontSize="11" fontWeight="700" fill="#FDE68A">
        {n(cm)}
      </text>
    </svg>
  );
}

function PlateCard({ cm, setCm }: { cm: number; setCm: (v: number) => void }) {
  const { t, n } = useT();
  const reading = plateReading(cm);
  const steps: DictKey[] = ['plateStep1', 'plateStep2', 'plateStep3'];
  return (
    <Card labelledBy="plate-title">
      <CardTitle id="plate-title" icon={<Disc3 className="h-5 w-5 text-primary" aria-hidden="true" />}>
        {t('plateTitle')}
      </CardTitle>
      <div className="overflow-hidden rounded-xl">
        <PlateIllustration cm={cm} />
      </div>
      <ol className="mt-3 space-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-start gap-3 text-base text-ink">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
              {n(i + 1)}
            </span>
            <span className="pt-0.5">{t(s)}</span>
          </li>
        ))}
      </ol>

      <div className="mt-4">
        <div className="flex items-baseline justify-between">
          <label htmlFor="plate-depth" className="text-base font-semibold text-ink">
            {t('plateDepth')}
          </label>
          <span className="text-2xl font-bold tabular-nums text-primary-dark">
            {n(cm)} <span className="text-base">{t('cm')}</span>
          </span>
        </div>
        <input
          id="plate-depth"
          type="range"
          min={0}
          max={100}
          step={1}
          value={cm}
          onChange={(e) => setCm(Number(e.target.value))}
          aria-valuetext={`${n(cm)} ${t('cm')} — ${t(reading.key)}`}
          className="mt-2 h-10 w-full cursor-pointer"
        />
        <div className="flex justify-between text-xs text-ink-muted" aria-hidden="true">
          <span>{n(0)}</span>
          <span>{n(25)}</span>
          <span>{n(45)}</span>
          <span>{n(100)}</span>
        </div>
        <p
          aria-live="polite"
          className={cx('mt-3 flex items-center gap-2 rounded-xl border-2 p-3 text-base font-bold transition-colors', reading.tone)}
        >
          <reading.Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
          {t(reading.key)}
        </p>
      </div>
    </Card>
  );
}

export default function LogPage() {
  const { t } = useT();
  const { currentPondId, ponds, markLogged, toast } = useApp();
  const pondName = usePondName();
  const pond = ponds.find((p) => p.id === currentPondId) ?? ponds[0];
  const [kg, setKg] = useState(FEED_TODAY_DEFAULT_KG);
  const [cm, setCm] = useState(22);

  return (
    <AppShell title={`${t('logTitle')} · ${pondName(pond)}`}>
      <div className="space-y-4">
        <FeedCard kg={kg} setKg={setKg} />
        <PhotoCard />
        <PlateCard cm={cm} setCm={setCm} />
        <button
          type="button"
          onClick={() => {
            markLogged(pond.id);
            toast(t('logSaved'));
          }}
          className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-primary text-xl font-bold text-white shadow-sm transition-colors hover:bg-primary-dark"
        >
          <Save className="h-6 w-6" aria-hidden="true" />
          {t('save')}
        </button>
      </div>
    </AppShell>
  );
}
