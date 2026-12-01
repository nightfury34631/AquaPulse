/** localStorage wrappers — used only for language and demo-mode preferences. */
export function readStore(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStore(key: string, value: string | null): void {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable (private mode etc.) — ignore */
  }
}

export const STORE_KEYS = {
  lang: 'aquapulse.lang',
  demoEnabled: 'aquapulse.demoEnabled',
} as const;
