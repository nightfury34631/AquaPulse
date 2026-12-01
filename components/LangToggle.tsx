'use client';

import { useT } from '@/lib/useT';
import { cx } from '@/lib/risk';
import type { Lang } from '@/lib/i18n';

export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useT();
  const opts: { id: Lang; label: string }[] = [
    { id: 'bn', label: t('langBn') },
    { id: 'en', label: t('langEn') },
  ];
  return (
    <div
      role="group"
      aria-label={t('langLabel')}
      className={cx('inline-flex shrink-0 rounded-full border border-line bg-white p-0.5', className)}
    >
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          lang={o.id}
          aria-pressed={lang === o.id}
          onClick={() => setLang(o.id)}
          className={cx(
            'min-h-[36px] min-w-[44px] rounded-full px-3 text-sm font-semibold transition-colors',
            lang === o.id ? 'bg-primary text-white' : 'text-ink-muted hover:text-ink',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
