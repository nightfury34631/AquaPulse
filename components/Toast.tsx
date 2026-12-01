'use client';

import { CircleCheck } from 'lucide-react';
import { useApp } from '@/components/AppProvider';
import { cx } from '@/lib/risk';

/** Renders active toasts. `contained` places it inside the phone frame overlay layer. */
export function ToastViewport({ contained = false }: { contained?: boolean }) {
  const { toasts } = useApp();
  return (
    <div
      role="status"
      aria-live="polite"
      className={cx(
        'pointer-events-none inset-x-0 z-[60] flex flex-col items-center gap-2 px-4',
        contained ? 'absolute bottom-24' : 'fixed bottom-6',
      )}
    >
      {toasts.map((x) => (
        <div
          key={x.id}
          className="pointer-events-auto flex max-w-sm animate-fade-up items-start gap-2 rounded-2xl bg-ink px-4 py-3 text-base text-white shadow-lg"
        >
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
          <span>{x.message}</span>
        </div>
      ))}
    </div>
  );
}
