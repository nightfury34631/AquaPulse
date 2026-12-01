'use client';

import {
  Cloud,
  CloudSun,
  Droplets,
  Leaf,
  Sun,
  Thermometer,
  Wheat,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import type { Impact, ReasonKey } from '@/data/mock';
import { impactKey, reasonKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { cx } from '@/lib/risk';

const REASON_ICON: Record<ReasonKey, { Icon: LucideIcon; tone: string }> = {
  cloudy: { Icon: Cloud, tone: 'bg-slate-100 text-slate-700' },
  waterGreen: { Icon: Leaf, tone: 'bg-green-100 text-green-800' },
  feedHigh: { Icon: Wheat, tone: 'bg-amber-100 text-amber-800' },
  hotCalm: { Icon: Thermometer, tone: 'bg-orange-100 text-orange-800' },
  partlyCloudy: { Icon: CloudSun, tone: 'bg-slate-100 text-slate-700' },
  waterGreenMid: { Icon: Leaf, tone: 'bg-green-100 text-green-800' },
  sunny: { Icon: Sun, tone: 'bg-yellow-100 text-yellow-800' },
  waterNormal: { Icon: Droplets, tone: 'bg-cyan-100 text-cyan-800' },
  windy: { Icon: Wind, tone: 'bg-sky-100 text-sky-800' },
};

const LEVEL: Record<Impact, number> = { high: 3, med: 2, low: 1 };

/** One reason with its relative impact — a farmer-friendly view of a SHAP explanation. */
export function ReasonChip({ reason, impact }: { reason: ReasonKey; impact: Impact }) {
  const { t } = useT();
  const { Icon, tone } = REASON_ICON[reason];
  const level = LEVEL[impact];
  return (
    <li className="flex animate-fade-up items-center gap-3 rounded-xl border border-line bg-white p-3">
      <span className={cx('flex h-11 w-11 shrink-0 items-center justify-center rounded-full', tone)}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-base font-medium leading-snug text-ink">{t(reasonKey(reason))}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="flex gap-1" aria-hidden="true">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className={cx(
                  'h-2 w-7 rounded-full transition-colors',
                  i <= level ? 'bg-primary' : 'bg-line',
                )}
              />
            ))}
          </span>
          <span className="text-sm font-semibold text-ink-muted">
            {t('impact')}: {t(impactKey(impact))}
          </span>
        </div>
      </div>
    </li>
  );
}
