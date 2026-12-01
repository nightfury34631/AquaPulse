'use client';

import { useId } from 'react';
import { cx } from '@/lib/risk';

/** Water drop with a pulse line — original SVG mark. */
export function LogoMark({ className }: { className?: string }) {
  // Unique per instance: a gradient defined inside a hidden (display:none) SVG would not render elsewhere.
  const gid = `ap-drop-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg viewBox="0 0 48 48" className={cx('h-10 w-10', className)} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#0E7490" />
        </linearGradient>
      </defs>
      <path
        d="M24 3C24 3 8 21 8 31a16 16 0 0 0 32 0C40 21 24 3 24 3Z"
        fill={`url(#${gid})`}
      />
      <polyline
        points="12,31 18,31 21,25 25,37 28,28 30,31 36,31"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className, size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  return (
    <span className={cx('inline-flex items-center gap-2', className)}>
      <LogoMark className={size === 'lg' ? 'h-14 w-14' : 'h-9 w-9'} />
      <span
        className={cx(
          'font-bold tracking-tight text-primary-dark',
          size === 'lg' ? 'text-3xl' : 'text-xl',
        )}
      >
        AquaPulse <span className="text-primary">AI</span>
      </span>
    </span>
  );
}
