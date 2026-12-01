'use client';

import { Cloud, Sun, Thermometer, Wind } from 'lucide-react';
import type { Weather } from '@/data/mock';
import { useT } from '@/lib/useT';

export function WeatherStrip({ weather }: { weather: Weather }) {
  const { t, n } = useT();
  const items = [
    { Icon: Cloud, label: t('wCloud'), value: `${n(weather.cloudPct)}%`, tone: 'text-slate-700' },
    { Icon: Thermometer, label: t('wTemp'), value: `${n(weather.tempNightC)}°`, tone: 'text-orange-700' },
    { Icon: Wind, label: t('wWind'), value: t('kmh', { n: weather.windKmh }), tone: 'text-sky-700' },
    { Icon: Sun, label: t('wSun'), value: t('hours', { n: weather.sunHours }), tone: 'text-yellow-700' },
  ];
  return (
    <ul className="grid grid-cols-2 gap-2 min-[380px]:grid-cols-4">
      {items.map(({ Icon, label, value, tone }) => (
        <li
          key={label}
          className="flex flex-col items-center rounded-xl bg-page px-1 py-2.5 text-center"
        >
          <Icon className={`h-6 w-6 ${tone}`} aria-hidden="true" />
          <span className="mt-1 whitespace-nowrap text-base font-bold text-ink">{value}</span>
          <span className="text-xs leading-tight text-ink-muted">{label}</span>
        </li>
      ))}
    </ul>
  );
}
