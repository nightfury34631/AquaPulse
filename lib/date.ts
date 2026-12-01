'use client';

import { useEffect, useState } from 'react';
import { toBnDigits, type Lang } from '@/lib/i18n';

/**
 * Today's date, set only on the client so static HTML and hydration always match.
 * Re-checks every minute so the date rolls over at midnight.
 */
export function useToday(): Date | null {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    setToday(new Date());
    const id = window.setInterval(() => {
      const now = new Date();
      setToday((prev) => (prev && prev.toDateString() === now.toDateString() ? prev : now));
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return today;
}

export function addDays(d: Date, days: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + days);
  return x;
}

// Bangla names written out so output never depends on the browser's locale data.
const BN_WEEKDAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
const BN_WEEKDAYS_SHORT = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
const BN_MONTHS = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর',
];

/** bn: "মঙ্গলবার, ১ ডিসেম্বর" · en: "Tuesday 1 December" */
export function formatLongDate(d: Date, lang: Lang): string {
  if (lang === 'bn') return `${BN_WEEKDAYS[d.getDay()]}, ${toBnDigits(d.getDate())} ${BN_MONTHS[d.getMonth()]}`;
  return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
}

/** bn: "২৯ নভেম্বর" · en: "29 Nov" */
export function formatShortDate(d: Date, lang: Lang): string {
  if (lang === 'bn') return `${toBnDigits(d.getDate())} ${BN_MONTHS[d.getMonth()]}`;
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(d);
}

export function formatWeekdayShort(d: Date, lang: Lang): string {
  if (lang === 'bn') return BN_WEEKDAYS_SHORT[d.getDay()];
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short' }).format(d);
}
