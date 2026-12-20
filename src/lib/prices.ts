import type { Locale } from '../data/site';

/** Official NBU rate in force on 20 December 2026: 1 EUR = 48.4295 UAH. */
export const eurRate = {
  uahPerEur: 48.4295,
  date: '2026-12-20',
  source: 'National Bank of Ukraine',
} as const;

export function eurosFromUah(amountUah: number): number {
  return Math.ceil(amountUah / eurRate.uahPerEur);
}

export function formatLessonPrice(locale: Locale, amountUah: number, perHour?: string): string {
  const amount = locale === 'es' ? `${eurosFromUah(amountUah)} €` : `${amountUah} UAH`;
  return perHour ? `${amount} ${perHour}` : amount;
}

export function formatTrialPrice(locale: Locale): string {
  if (locale === 'uk') return 'Безкоштовно';
  if (locale === 'en') return 'Free';
  return 'Gratis';
}
