'use client';

import { Minus, Plus } from 'lucide-react';
import { useT } from '@/lib/useT';

/** Large +/− number stepper. Values are shown in the active language's digits. */
export function Stepper({
  id,
  value,
  onChange,
  step = 1,
  min = 0,
  max = 100000,
  unit,
  labelledBy,
}: {
  id: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  min?: number;
  max?: number;
  unit?: string;
  labelledBy: string;
}) {
  const { t, n } = useT();
  const round = (v: number) => Math.round(v * 100) / 100;
  const set = (v: number) => onChange(round(Math.min(max, Math.max(min, v))));

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => set(value - step)}
        disabled={value <= min}
        aria-label={t('decrease')}
        aria-controls={id}
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-line bg-white text-primary-dark transition-colors hover:border-primary disabled:opacity-40"
      >
        <Minus className="h-6 w-6" aria-hidden="true" />
      </button>
      <output
        id={id}
        aria-labelledby={labelledBy}
        aria-live="polite"
        className="flex h-14 flex-1 items-center justify-center rounded-2xl bg-primary-light text-2xl font-bold tabular-nums text-primary-dark"
      >
        {n(value)}
        {unit ? <span className="ml-1.5 text-base font-semibold">{unit}</span> : null}
      </output>
      <button
        type="button"
        onClick={() => set(value + step)}
        disabled={value >= max}
        aria-label={t('increase')}
        aria-controls={id}
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-line bg-white text-primary-dark transition-colors hover:border-primary disabled:opacity-40"
      >
        <Plus className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>
  );
}
