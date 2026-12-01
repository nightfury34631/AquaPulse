import type { RiskState } from '@/data/mock';

/** Tailwind classes per risk state. Text uses the darker "ink" shade for AA contrast. */
export const RISK_STYLE: Record<
  RiskState,
  { bg: string; ink: string; stroke: string; fill: string; border: string; hex: string; solid: string }
> = {
  safe: {
    bg: 'bg-safe-bg',
    ink: 'text-safe-ink',
    stroke: 'stroke-safe',
    fill: 'fill-safe',
    border: 'border-safe',
    hex: '#16A34A',
    solid: 'bg-safe',
  },
  watch: {
    bg: 'bg-watch-bg',
    ink: 'text-watch-ink',
    stroke: 'stroke-watch',
    fill: 'fill-watch',
    border: 'border-watch',
    hex: '#D97706',
    solid: 'bg-watch',
  },
  danger: {
    bg: 'bg-danger-bg',
    ink: 'text-danger-ink',
    stroke: 'stroke-danger',
    fill: 'fill-danger',
    border: 'border-danger',
    hex: '#DC2626',
    solid: 'bg-danger',
  },
};

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
