'use client';

import { ShieldCheck, Siren, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { RiskState } from '@/data/mock';
import { stateKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { cx, RISK_STYLE } from '@/lib/risk';

export const RISK_ICON: Record<RiskState, LucideIcon> = {
  safe: ShieldCheck,
  watch: TriangleAlert,
  danger: Siren,
};

/** Colour + icon + word — colour is never the only signal. */
export function RiskBadge({
  state,
  size = 'md',
  pulse = false,
  suffix,
  className,
}: {
  state: RiskState;
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
  suffix?: string;
  className?: string;
}) {
  const { t } = useT();
  const Icon = RISK_ICON[state];
  const s = RISK_STYLE[state];
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border font-semibold',
        s.bg,
        s.ink,
        s.border,
        size === 'sm' && 'px-2 py-0.5 text-sm',
        size === 'md' && 'px-3 py-1 text-base',
        size === 'lg' && 'px-4 py-1.5 text-lg',
        pulse && state === 'danger' && 'motion-safe:animate-pulse-ring',
        className,
      )}
    >
      <Icon className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden="true" />
      {t(stateKey(state))}
      {suffix ? <span className="font-bold">· {suffix}</span> : null}
    </span>
  );
}
