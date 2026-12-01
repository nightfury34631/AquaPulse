'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

/** The element overlays render into: the phone screen on desktop, the viewport on mobile. */
export const OverlayHostContext = createContext<HTMLElement | null>(null);

export function OverlayPortal({ children }: { children: ReactNode }) {
  const host = useContext(OverlayHostContext);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(children, host ?? document.body);
}
