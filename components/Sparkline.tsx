'use client';

import type { HourPoint, RiskState } from '@/data/mock';
import { BANDS } from '@/data/mock';
import { useT } from '@/lib/useT';
import { RISK_STYLE } from '@/lib/risk';

const W = 320;
const H = 90;
const PAD_Y = 6;

/** Lightweight SVG preview of the night's risk curve (keeps Recharts off the home screen). */
export function Sparkline({ hours, state }: { hours: HourPoint[]; state: RiskState }) {
  const { t, n, hour } = useT();
  const y = (v: number) => PAD_Y + (H - 2 * PAD_Y) * (1 - v / 100);
  const x = (i: number) => (W * i) / (hours.length - 1);
  const pts = hours.map((h, i) => `${x(i).toFixed(1)},${y(h.risk).toFixed(1)}`).join(' ');
  const peakIdx = hours.reduce((best, h, i) => (h.risk > hours[best].risk ? i : best), 0);
  const peak = hours[peakIdx];
  const color = RISK_STYLE[state].hex;

  const summary = `${t('chartPreview')}: ${hours
    .map((h) => `${hour(h.time)} ${n(h.risk)}%`)
    .join(', ')}`;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={summary}
      >
        <rect x="0" y={y(100)} width={W} height={y(BANDS.danger) - y(100)} fill="#FEE2E2" />
        <rect
          x="0"
          y={y(BANDS.danger)}
          width={W}
          height={y(BANDS.watch) - y(BANDS.danger)}
          fill="#FEF3C7"
        />
        <rect x="0" y={y(BANDS.watch)} width={W} height={y(0) - y(BANDS.watch)} fill="#DCFCE7" />
        <polyline
          points={pts}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx={x(peakIdx)} cy={y(peak.risk)} r="5" fill={color} stroke="#fff" strokeWidth="2" />
      </svg>
      <figcaption className="mt-1 flex justify-between text-sm text-ink-muted" aria-hidden="true">
        <span>{hour(hours[0].time)}</span>
        <span className="font-semibold text-ink">
          ▲ {hour(peak.time)} · {n(peak.risk)}%
        </span>
        <span>{hour(hours[hours.length - 1].time)}</span>
      </figcaption>
    </figure>
  );
}
