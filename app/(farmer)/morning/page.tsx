'use client';

import { useState } from 'react';
import { Check, CircleHelp, Heart, Send, Sunrise, ThumbsDown, ThumbsUp, type LucideIcon } from 'lucide-react';
import { AppShell, Card } from '@/components/AppShell';
import { useApp, usePondName } from '@/components/AppProvider';
import type { ActionKey } from '@/data/mock';
import { actionKey, type DictKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { cx } from '@/lib/risk';

type Answer = 'yes' | 'no' | 'unsure';

const ANSWERS: { id: Answer; label: DictKey; Icon: LucideIcon; tone: string }[] = [
  { id: 'yes', label: 'yes', Icon: ThumbsUp, tone: 'border-danger bg-danger-bg text-danger-ink' },
  { id: 'no', label: 'no', Icon: ThumbsDown, tone: 'border-safe bg-safe-bg text-safe-ink' },
  { id: 'unsure', label: 'notSure', Icon: CircleHelp, tone: 'border-slate-400 bg-slate-100 text-ink' },
];

const FOLLOWED: ActionKey[] = ['stopFeed', 'aeratorFrom1', 'noFertilizer'];

export default function MorningPage() {
  const { t } = useT();
  const { ponds, currentPondId, toast } = useApp();
  const pondName = usePondName();
  const pond = ponds.find((p) => p.id === currentPondId) ?? ponds[0];
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [followed, setFollowed] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggle = (k: string) => {
    setSubmitted(false);
    setFollowed((prev) => {
      if (k === 'none') return prev.includes('none') ? [] : ['none'];
      const base = prev.filter((x) => x !== 'none');
      return base.includes(k) ? base.filter((x) => x !== k) : [...base, k];
    });
  };

  return (
    <AppShell title={t('morningTitle')} backHref="/home">
      <div className="space-y-4">
        <Card labelledBy="morning-q" className="bg-gradient-to-b from-amber-50 to-white">
          <Sunrise className="h-12 w-12 text-watch-ink" aria-hidden="true" />
          <p className="mt-2 text-2xl font-bold text-ink">{t('goodMorning')}</p>
          <h2 id="morning-q" className="mt-2 text-xl font-semibold leading-relaxed text-ink">
            {t('morningQ', { pond: pondName(pond) })}
          </h2>

          <div role="group" aria-labelledby="morning-q" className="mt-5 grid gap-3">
            {ANSWERS.map(({ id, label, Icon, tone }) => {
              const on = answer === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setAnswer(id)}
                  className={cx(
                    'flex min-h-[64px] items-center justify-center gap-3 rounded-2xl border-2 text-xl font-bold transition-colors',
                    on ? tone : 'border-line bg-white text-ink hover:border-primary/50',
                  )}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                  {t(label)}
                  {on ? <Check className="h-6 w-6" strokeWidth={3} aria-hidden="true" /> : null}
                </button>
              );
            })}
          </div>

          {answer ? (
            <p
              role="status"
              className="mt-4 flex animate-fade-up items-center gap-2 rounded-xl bg-primary-light p-3 text-base font-semibold text-primary-dark"
            >
              <Heart className="h-5 w-5 shrink-0" aria-hidden="true" />
              {t('morningThanks')}
            </p>
          ) : null}
        </Card>

        {answer ? (
          <Card labelledBy="follow-q" className="animate-fade-up">
            <fieldset>
              <legend id="follow-q" className="mb-3 text-lg font-bold text-ink">
                {t('followQ')}
              </legend>
              <div className="space-y-2">
                {[...FOLLOWED.map((a) => ({ k: a as string, label: t(actionKey(a)) })), { k: 'none', label: t('followNone') }].map(
                  ({ k, label }) => {
                    const on = followed.includes(k);
                    return (
                      <label
                        key={k}
                        className={cx(
                          'flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl border-2 p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary',
                          on ? 'border-primary bg-primary-light' : 'border-line bg-white',
                        )}
                      >
                        <input type="checkbox" checked={on} onChange={() => toggle(k)} className="h-6 w-6 shrink-0 accent-primary" />
                        <span className="text-base font-medium text-ink">{label}</span>
                      </label>
                    );
                  },
                )}
              </div>
            </fieldset>
            <button
              type="button"
              disabled={!followed.length || submitted}
              onClick={() => {
                setSubmitted(true);
                toast(t('followSaved'));
              }}
              className="mt-4 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-primary text-lg font-bold text-white transition-colors hover:bg-primary-dark disabled:bg-slate-300 disabled:text-slate-600"
            >
              {submitted ? <Check className="h-6 w-6" aria-hidden="true" /> : <Send className="h-6 w-6" aria-hidden="true" />}
              {t('submit')}
            </button>
          </Card>
        ) : null}
      </div>
    </AppShell>
  );
}
