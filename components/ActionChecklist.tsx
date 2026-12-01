'use client';

import { Check } from 'lucide-react';
import type { ActionKey } from '@/data/mock';
import { actionKey } from '@/lib/i18n';
import { useApp } from '@/components/AppProvider';
import { useT } from '@/lib/useT';
import { cx } from '@/lib/risk';

/** Tickable advice list. Ticks live in app state only. */
export function ActionChecklist({ actions, scope }: { actions: ActionKey[]; scope: string }) {
  const { t } = useT();
  const { checkedActions, toggleAction } = useApp();
  const done = actions.filter((a) => checkedActions[`${scope}:${a}`]).length;

  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-ink-muted" aria-live="polite">
        {t('actionsDone', { done, total: actions.length })}
      </p>
      <ul className="space-y-2">
        {actions.map((a) => {
          const key = `${scope}:${a}`;
          const checked = Boolean(checkedActions[key]);
          const id = `action-${scope}-${a}`;
          return (
            <li key={a} className="animate-fade-up">
              <label
                htmlFor={id}
                className={cx(
                  'flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl border-2 p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-2',
                  checked ? 'border-safe bg-safe-bg' : 'border-line bg-white hover:border-primary/50',
                )}
              >
                <input
                  id={id}
                  type="checkbox"
                  className="peer sr-only"
                  checked={checked}
                  onChange={() => toggleAction(key)}
                />
                <span
                  aria-hidden="true"
                  className={cx(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition-colors',
                    checked ? 'border-safe bg-safe text-white' : 'border-slate-400 bg-white',
                  )}
                >
                  {checked ? <Check className="h-5 w-5" strokeWidth={3} /> : null}
                </span>
                <span
                  className={cx(
                    'text-base font-medium leading-snug',
                    checked ? 'text-safe-ink line-through decoration-2' : 'text-ink',
                  )}
                >
                  {t(actionKey(a))}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
