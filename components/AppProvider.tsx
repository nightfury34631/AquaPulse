'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { PONDS, STATE_POND, type Pond, type RiskState } from '@/data/mock';
import type { Lang } from '@/lib/i18n';
import { readStore, STORE_KEYS, writeStore } from '@/lib/storage';

export interface ToastItem {
  id: number;
  message: string;
}

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;

  /** In-phone demo controls (mobile) — enabled via ?demo=1, disabled via ?demo=0. */
  demoEnabled: boolean;
  setDemoEnabled: (v: boolean) => void;
  /** Demo: switch to the pond whose forecast has this state, so name and risk never contradict. */
  selectState: (s: RiskState) => void;

  ponds: Pond[];
  addPond: (p: Pond) => void;
  currentPondId: string;
  setCurrentPondId: (id: string) => void;

  loggedToday: Record<string, boolean>;
  markLogged: (pondId: string) => void;

  checkedActions: Record<string, boolean>;
  toggleAction: (key: string) => void;

  /** Shared overlays, openable from the desktop panel, the risk card and the alerts screen. */
  callOpen: boolean;
  openCall: () => void;
  closeCall: () => void;
  settingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;

  toasts: ToastItem[];
  toast: (message: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('bn');
  const [demoEnabled, setDemoEnabledState] = useState(false);
  const [ponds, setPonds] = useState<Pond[]>(PONDS);
  const [currentPondId, setCurrentPondId] = useState<string>(PONDS[0].id);
  const [loggedToday, setLoggedToday] = useState<Record<string, boolean>>({});
  const [checkedActions, setCheckedActions] = useState<Record<string, boolean>>({});
  const [callOpen, setCallOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastId = useRef(0);

  // Restore preferences on the client only (static export → no server state).
  useEffect(() => {
    const storedLang = readStore(STORE_KEYS.lang);
    if (storedLang === 'bn' || storedLang === 'en') setLangState(storedLang);

    const demoParam = new URLSearchParams(window.location.search).get('demo');
    if (demoParam === '1') {
      writeStore(STORE_KEYS.demoEnabled, '1');
      setDemoEnabledState(true);
    } else if (demoParam === '0') {
      writeStore(STORE_KEYS.demoEnabled, null);
    } else if (readStore(STORE_KEYS.demoEnabled) === '1') {
      setDemoEnabledState(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    writeStore(STORE_KEYS.lang, l);
  }, []);

  const setDemoEnabled = useCallback((v: boolean) => {
    setDemoEnabledState(v);
    writeStore(STORE_KEYS.demoEnabled, v ? '1' : null);
  }, []);

  const selectState = useCallback((s: RiskState) => setCurrentPondId(STATE_POND[s]), []);

  const addPond = useCallback((p: Pond) => setPonds((prev) => [...prev, p]), []);

  const markLogged = useCallback((pondId: string) => {
    setLoggedToday((prev) => ({ ...prev, [pondId]: true }));
  }, []);

  const toggleAction = useCallback((key: string) => {
    setCheckedActions((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const openCall = useCallback(() => {
    setSettingsOpen(false);
    setCallOpen(true);
  }, []);
  const closeCall = useCallback(() => setCallOpen(false), []);
  const openSettings = useCallback(() => setSettingsOpen(true), []);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  const toast = useCallback((message: string) => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 3500);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      lang,
      setLang,
      demoEnabled,
      setDemoEnabled,
      selectState,
      ponds,
      addPond,
      currentPondId,
      setCurrentPondId,
      loggedToday,
      markLogged,
      checkedActions,
      toggleAction,
      callOpen,
      openCall,
      closeCall,
      settingsOpen,
      openSettings,
      closeSettings,
      toasts,
      toast,
    }),
    [
      lang,
      setLang,
      demoEnabled,
      setDemoEnabled,
      selectState,
      ponds,
      addPond,
      currentPondId,
      loggedToday,
      markLogged,
      checkedActions,
      toggleAction,
      callOpen,
      openCall,
      closeCall,
      settingsOpen,
      openSettings,
      closeSettings,
      toasts,
      toast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}

/** Name of a pond in the active language. */
export function usePondName() {
  const { lang } = useApp();
  return useCallback((p: Pond) => (lang === 'bn' ? p.name_bn : p.name_en), [lang]);
}
