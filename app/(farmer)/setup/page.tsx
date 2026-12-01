'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Fan, MapPin, Save, TriangleAlert } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { useApp } from '@/components/AppProvider';
import { Stepper } from '@/components/Stepper';
import { SPECIES, UPAZILAS, type SpeciesKey, type UpazilaKey } from '@/data/mock';
import { speciesKey, upazilaKey } from '@/lib/i18n';
import { useT } from '@/lib/useT';
import { cx } from '@/lib/risk';

const fieldLabel = 'mb-2 block text-base font-semibold text-ink';

export default function SetupPage() {
  const { t } = useT();
  const router = useRouter();
  const { addPond, setCurrentPondId, toast, ponds } = useApp();

  const [name, setName] = useState('');
  const [nameError, setNameError] = useState(false);
  const [area, setArea] = useState(20);
  const [depth, setDepth] = useState(4);
  const [species, setSpecies] = useState<SpeciesKey[]>(['pangas']);
  const [fishCount, setFishCount] = useState(3000);
  const [avgWeight, setAvgWeight] = useState(150);
  const [hasAerator, setHasAerator] = useState(false);
  const [upazila, setUpazila] = useState<UpazilaKey>('trishal');

  const toggleSpecies = (s: SpeciesKey) =>
    setSpecies((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError(true);
      document.getElementById('pond-name')?.focus();
      return;
    }
    const id = `pond-${ponds.length + 1}-${Date.now().toString(36)}`;
    addPond({
      id,
      name_bn: trimmed,
      name_en: trimmed,
      areaDecimal: area,
      depthFt: depth,
      species: species.length ? species : ['pangas'],
      fishCount,
      avgWeightG: avgWeight,
      hasAerator,
      upazila,
    });
    setCurrentPondId(id);
    toast(t('pondSaved'));
    router.push('/home');
  };

  return (
    <AppShell title={t('setupTitle')} backHref="/" hideNav>
      <p className="mb-4 text-base text-ink-muted">{t('setupIntro')}</p>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="pond-name" className={fieldLabel}>
            {t('pondName')}
          </label>
          <input
            id="pond-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (nameError) setNameError(false);
            }}
            placeholder={t('pondNamePh')}
            aria-invalid={nameError}
            aria-describedby={nameError ? 'pond-name-error' : undefined}
            className={cx(
              'h-14 w-full rounded-2xl border-2 bg-white px-4 text-lg text-ink placeholder:text-slate-500',
              nameError ? 'border-danger' : 'border-line focus:border-primary',
            )}
          />
          {nameError ? (
            <p id="pond-name-error" className="mt-1.5 flex items-center gap-1.5 text-base font-semibold text-danger-ink">
              <TriangleAlert className="h-5 w-5" aria-hidden="true" />
              {t('pondNameError')}
            </p>
          ) : null}
        </div>

        <div>
          <span id="area-label" className={fieldLabel}>
            {t('area')}
          </span>
          <Stepper id="area" labelledBy="area-label" value={area} onChange={setArea} step={1} min={1} max={500} unit={t('decimal')} />
        </div>

        <div>
          <span id="depth-label" className={fieldLabel}>
            {t('depth')}
          </span>
          <Stepper id="depth" labelledBy="depth-label" value={depth} onChange={setDepth} step={0.5} min={1} max={20} unit={t('ft')} />
        </div>

        <fieldset>
          <legend className={fieldLabel}>
            {t('species')} <span className="font-normal text-ink-muted">— {t('speciesHint')}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {SPECIES.map((s) => {
              const on = species.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleSpecies(s)}
                  className={cx(
                    'inline-flex min-h-[48px] items-center gap-1.5 rounded-full border-2 px-4 text-base font-semibold transition-colors',
                    on ? 'border-primary bg-primary text-white' : 'border-line bg-white text-ink hover:border-primary/50',
                  )}
                >
                  {on ? <Check className="h-5 w-5" aria-hidden="true" /> : null}
                  {t(speciesKey(s))}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div>
          <span id="count-label" className={fieldLabel}>
            {t('fishCount')}
          </span>
          <Stepper id="count" labelledBy="count-label" value={fishCount} onChange={setFishCount} step={500} min={0} max={100000} />
        </div>

        <div>
          <span id="weight-label" className={fieldLabel}>
            {t('avgWeight')}
          </span>
          <Stepper id="weight" labelledBy="weight-label" value={avgWeight} onChange={setAvgWeight} step={10} min={1} max={5000} unit={t('gram')} />
        </div>

        <fieldset>
          <legend className={cx(fieldLabel, 'flex items-center gap-2')}>
            <Fan className="h-5 w-5 text-primary" aria-hidden="true" />
            {t('hasAerator')}
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {[true, false].map((v) => (
              <button
                key={String(v)}
                type="button"
                aria-pressed={hasAerator === v}
                onClick={() => setHasAerator(v)}
                className={cx(
                  'min-h-[52px] rounded-2xl border-2 text-lg font-bold transition-colors',
                  hasAerator === v
                    ? 'border-primary bg-primary-light text-primary-dark'
                    : 'border-line bg-white text-ink hover:border-primary/50',
                )}
              >
                {v ? t('yes') : t('no')}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="upazila" className={cx(fieldLabel, 'flex items-center gap-2')}>
            <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
            {t('upazila')}
          </label>
          <select
            id="upazila"
            value={upazila}
            onChange={(e) => setUpazila(e.target.value as UpazilaKey)}
            className="h-14 w-full rounded-2xl border-2 border-line bg-white px-4 text-lg text-ink focus:border-primary"
          >
            {UPAZILAS.map((u) => (
              <option key={u} value={u}>
                {t(upazilaKey(u))}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-primary text-xl font-bold text-white shadow-sm transition-colors hover:bg-primary-dark"
        >
          <Save className="h-6 w-6" aria-hidden="true" />
          {t('save')}
        </button>
      </form>
    </AppShell>
  );
}
