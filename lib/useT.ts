'use client';

import { useCallback, useMemo } from 'react';
import { useApp } from '@/components/AppProvider';
import {
  formatHour,
  formatWindow,
  localDigits,
  translate,
  type DictKey,
} from '@/lib/i18n';

/** Small translation hook: t(key, vars), n(number) and time helpers for the active language. */
export function useT() {
  const { lang, setLang } = useApp();

  const t = useCallback(
    (key: DictKey, vars?: Record<string, string | number>) => translate(lang, key, vars),
    [lang],
  );
  const n = useCallback((v: string | number) => localDigits(v, lang), [lang]);
  const hour = useCallback((time: string, short = false) => formatHour(time, lang, short), [lang]);
  const win = useCallback((w: string) => formatWindow(w, lang), [lang]);

  return useMemo(() => ({ t, n, hour, win, lang, setLang }), [t, n, hour, win, lang, setLang]);
}
