import { en } from './en';
import { es } from './es';
import type { Messages } from './types';
import { uk } from './uk';
import { defaultLocale, isLocale, type Locale } from '../data/site';

const catalog: Record<Locale, Messages> = { uk, es, en };

export function t(locale: string | undefined): Messages {
  if (isLocale(locale)) return catalog[locale];
  return catalog[defaultLocale];
}

export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}
