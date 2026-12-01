'use client';

import { useEffect, useRef, useState } from 'react';
import { Captions, Phone, PhoneOff } from 'lucide-react';
import { useApp } from '@/components/AppProvider';
import { LogoMark } from '@/components/Logo';
import { OverlayPortal } from '@/components/Overlay';
import { useT } from '@/lib/useT';
import { cx } from '@/lib/risk';

type Phase = 'ringing' | 'live' | 'ended';

const LINE_MS = 1900;

/** Simulated incoming call with line-by-line captions. No audio, no TTS, no network. */
export function IncomingCallOverlay() {
  const { t, n } = useT();
  const { callOpen: open, closeCall: onClose } = useApp();
  const [phase, setPhase] = useState<Phase>('ringing');
  const [shown, setShown] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const captionBox = useRef<HTMLDivElement>(null);
  const lines = t('callScript').split('|');

  // Reset each time the overlay opens.
  useEffect(() => {
    if (open) {
      setPhase('ringing');
      setShown(0);
      setSeconds(0);
    }
  }, [open]);

  // Reveal captions one by one.
  useEffect(() => {
    if (!open || phase !== 'live') return;
    if (shown >= lines.length) {
      const done = window.setTimeout(() => setPhase('ended'), 2200);
      return () => window.clearTimeout(done);
    }
    const id = window.setTimeout(() => setShown((s) => s + 1), shown === 0 ? 500 : LINE_MS);
    return () => window.clearTimeout(id);
  }, [open, phase, shown, lines.length]);

  // Call timer.
  useEffect(() => {
    if (!open || phase !== 'live') return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [open, phase]);

  useEffect(() => {
    const box = captionBox.current;
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
  }, [shown]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <OverlayPortal>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="call-name"
        className="pointer-events-auto absolute inset-0 z-[70] flex animate-fade-up flex-col bg-gradient-to-b from-slate-900 via-primary-dark to-slate-900 px-6 pb-10 pt-16 text-white"
      >
        <div className="flex flex-col items-center text-center">
          <p className="text-base text-cyan-100">
            {phase === 'ringing' ? t('incomingCall') : phase === 'live' ? `${n(mm)}:${n(ss)}` : t('callEnded')}
          </p>
          <div className="relative mt-6 flex h-28 w-28 items-center justify-center">
            {phase === 'ringing' ? (
              <>
                <span className="absolute inset-0 rounded-full bg-cyan-300/40 motion-safe:animate-call-ring" />
                <span className="absolute inset-0 rounded-full bg-cyan-300/30 motion-safe:animate-call-ring [animation-delay:0.8s]" />
              </>
            ) : null}
            <span className="relative flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-xl">
              <LogoMark className="h-16 w-16" />
            </span>
          </div>
          <h2 id="call-name" className="mt-5 text-2xl font-bold">
            {t('callerName')}
          </h2>
        </div>

        {phase !== 'ringing' ? (
          <div className="mt-6 flex min-h-0 flex-1 flex-col rounded-2xl bg-black/30 p-4">
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-cyan-200">
              <Captions className="h-5 w-5" aria-hidden="true" />
              {t('liveCaption')}
            </p>
            <div ref={captionBox} className="min-h-0 flex-1 space-y-2 overflow-y-auto" aria-live="polite">
              {lines.slice(0, shown).map((line, i) => (
                <p
                  key={`${i}-${line}`}
                  className={cx(
                    'animate-fade-up text-lg leading-relaxed',
                    i === shown - 1 && phase === 'live' ? 'text-white' : 'text-cyan-50/80',
                  )}
                >
                  {line}
                </p>
              ))}
              {phase === 'live' && shown < lines.length ? (
                <p className="flex gap-1 pt-1" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-cyan-200 motion-safe:animate-bounce" />
                  <span className="h-2 w-2 rounded-full bg-cyan-200 motion-safe:animate-bounce [animation-delay:0.15s]" />
                  <span className="h-2 w-2 rounded-full bg-cyan-200 motion-safe:animate-bounce [animation-delay:0.3s]" />
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        <div className="mt-8 flex items-end justify-center gap-16">
          {phase === 'ringing' ? (
            <>
              <CallButton label={t('decline')} onClick={onClose} tone="decline" />
              <CallButton label={t('accept')} onClick={() => setPhase('live')} tone="accept" autoFocus />
            </>
          ) : phase === 'live' ? (
            <CallButton label={t('endCall')} onClick={() => setPhase('ended')} tone="decline" />
          ) : (
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="min-h-[52px] rounded-2xl bg-white px-8 text-lg font-bold text-primary-dark"
            >
              {t('close')}
            </button>
          )}
        </div>
      </div>
    </OverlayPortal>
  );
}

function CallButton({
  label,
  onClick,
  tone,
  autoFocus,
}: {
  label: string;
  onClick: () => void;
  tone: 'accept' | 'decline';
  autoFocus?: boolean;
}) {
  const Icon = tone === 'accept' ? Phone : PhoneOff;
  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        autoFocus={autoFocus}
        className={cx(
          'flex h-[72px] w-[72px] items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-white',
          tone === 'accept' ? 'bg-green-600' : 'bg-red-600',
        )}
      >
        <Icon className="h-8 w-8 text-white" aria-hidden="true" />
      </button>
      <span className="text-base font-semibold" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
