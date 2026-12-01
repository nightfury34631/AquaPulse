'use client';

import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipProps,
} from 'recharts';
import type { Forecast } from '@/data/mock';
import { BANDS, stateFromRisk } from '@/data/mock';
import { stateKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { RISK_STYLE } from '@/lib/risk';

type Mode = 'risk' | 'oxygen';

function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

/**
 * Relative oxygen trend derived from the mock risk curve, purely for illustration.
 * Deliberately unitless — the UI never shows mg/L.
 */
function oxygenTrend(f: Forecast) {
  return f.hours.map((h) => ({ time: h.time, o2: Math.max(5, Math.round(100 - h.risk * 0.92)) }));
}

export function RiskTimelineChart({ forecast, mode }: { forecast: Forecast; mode: Mode }) {
  const { t, n, hour } = useT();
  const mounted = useMounted();
  const color = RISK_STYLE[forecast.state].hex;
  const [peakStart, peakEnd] = forecast.peakWindow.split('-');

  if (!mounted) return <div className="h-64 w-full animate-pulse rounded-xl bg-page" />;

  const xTick = (v: string) => hour(v, true);

  const RiskTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (!active || !payload?.length || typeof label !== 'string') return null;
    const v = Number(payload[0].value);
    const st = stateFromRisk(v);
    return (
      <div className="rounded-xl border border-line bg-white px-3 py-2 text-base shadow-lg">
        <p className="font-bold text-ink">{hour(label)}</p>
        <p className={RISK_STYLE[st].ink}>
          {t('riskPctAxis')}: <strong>{n(v)}%</strong> · {t(stateKey(st))}
        </p>
      </div>
    );
  };

  const OxyTooltip = ({ active, label }: TooltipProps<number, string>) => {
    if (!active || typeof label !== 'string') return null;
    return (
      <div className="rounded-xl border border-line bg-white px-3 py-2 text-base shadow-lg">
        <p className="font-bold text-ink">{hour(label)}</p>
        <p className="text-ink-muted">{t('oxygenRel')}</p>
      </div>
    );
  };

  if (mode === 'oxygen') {
    return (
      <div className="relative">
        <div
          className="pointer-events-none absolute left-0 top-0 flex h-[220px] flex-col justify-between py-1 text-xs font-semibold text-ink-muted"
          aria-hidden="true"
        >
          <span>▲ {t('oxygenHigh')}</span>
          <span>▼ {t('oxygenLow')}</span>
        </div>
        <div className="h-64 w-full" role="img" aria-label={`${t('tabOxygen')} — ${t('oxygenCaption')}`}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={oxygenTrend(forecast)} margin={{ top: 8, right: 8, bottom: 0, left: 36 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="time"
                tickFormatter={xTick}
                interval={1}
                tick={{ fontSize: 12, fill: '#475569' }}
                tickLine={false}
                axisLine={{ stroke: '#E2E8F0' }}
              />
              <YAxis hide domain={[0, 100]} />
              <ReferenceArea x1={peakStart} x2={peakEnd} fill="#94A3B8" fillOpacity={0.15} />
              <Tooltip content={<OxyTooltip />} />
              <Line
                type="monotone"
                dataKey="o2"
                stroke="#0E7490"
                strokeWidth={3}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-64 w-full"
      role="img"
      aria-label={`${t('tabRisk')}: ${forecast.hours.map((h) => `${hour(h.time)} ${n(h.risk)}%`).join(', ')}`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={forecast.hours} margin={{ top: 16, right: 8, bottom: 0, left: -16 }}>
          <defs>
            <linearGradient id="riskFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <ReferenceArea y1={0} y2={BANDS.watch} fill="#DCFCE7" fillOpacity={0.7} ifOverflow="hidden" />
          <ReferenceArea y1={BANDS.watch} y2={BANDS.danger} fill="#FEF3C7" fillOpacity={0.7} ifOverflow="hidden" />
          <ReferenceArea y1={BANDS.danger} y2={100} fill="#FEE2E2" fillOpacity={0.7} ifOverflow="hidden" />
          <ReferenceArea
            x1={peakStart}
            x2={peakEnd}
            fill={color}
            fillOpacity={0.12}
            stroke={color}
            strokeDasharray="4 3"
            label={{ value: t('peakArea'), position: 'insideTop', fill: '#0F172A', fontSize: 12, fontWeight: 600 }}
          />
          <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" vertical={false} />
          <XAxis
            dataKey="time"
            tickFormatter={xTick}
            interval={1}
            tick={{ fontSize: 12, fill: '#475569' }}
            tickLine={false}
            axisLine={{ stroke: '#CBD5E1' }}
          />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 40, 70, 100]}
            tickFormatter={(v: number) => n(v)}
            tick={{ fontSize: 12, fill: '#475569' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<RiskTooltip />} cursor={{ stroke: '#0F172A', strokeDasharray: '3 3' }} />
          <Area
            type="monotone"
            dataKey="risk"
            stroke={color}
            strokeWidth={3}
            fill="url(#riskFill)"
            dot={{ r: 3, fill: color, strokeWidth: 0 }}
            activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
