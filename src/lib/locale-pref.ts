import { isLocale, type Locale } from '../data/site';

export const LOCALE_PREF_KEY = 'unmuted-locale';

export function readLocalePref(): Locale | null {
  try {
    const value = localStorage.getItem(LOCALE_PREF_KEY) ?? undefined;
    return isLocale(value) ? value : null;
  } catch {
    return null;
  }
}

export function saveLocalePref(locale: Locale): void {
  try {
    localStorage.setItem(LOCALE_PREF_KEY, locale);
  } catch {
    /* private mode or blocked storage */
  }
}
