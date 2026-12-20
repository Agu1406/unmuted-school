export const locales = ['uk', 'es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'uk';

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Placeholder local. En producción el host temporal es https://unmuted-school.vercel.app. URL principal: /uk/. */
export const siteUrlPlaceholder = 'https://unmuted.invalid';
export const productionHost = 'https://unmuted-school.vercel.app';

export const brand = {
  name: 'UNMUTED',
  fullName: 'UNMUTED Language School',
} as const;

export const contacts = {
  telegramHandle: '@chrystynad',
  telegramUrl: 'https://t.me/chrystynad',
  whatsappDisplay: '+34 611 29 19 13',
  whatsappUrl: 'https://wa.me/34611291913',
  instagramUrl: 'https://www.instagram.com/unmuted.school/',
  instagramHandle: '@unmuted.school',
  tiktokUrl: 'https://www.tiktok.com/@laprofecristy23',
  tiktokHandle: '@laprofecristy23',
  agustinSiteUrl: 'https://agustinmarquez.dev',
  emails: {
    agustin: 'agustin6041@outlook.es',
    cristina: 'storonskakhrystyna@gmail.com',
  },
  /** Cal.com aún no tiene URL pública confirmada. */
  calcomUrl: null as string | null,
} as const;

export const legalControllers = {
  agustin: 'Agustin Antonio Marquez Piña',
  cristina: 'Storonska Khrystyna',
  city: 'Madrid',
  country: {
    uk: 'Іспанія',
    es: 'España',
    en: 'Spain',
  },
} as const;

export const prices = {
  currency: 'UAH',
  spanish: {
    individual: 700,
    pair: 450,
    group: 350,
    trial: 0,
  },
  english: {
    individual: 600,
    pair: 400,
    group: 350,
    trial: 0,
  },
  packs: [
    { classes: 4, weeksLabel: '2', discount: 10 },
    { classes: 8, weeksLabel: '1m', discount: 15 },
    { classes: 24, weeksLabel: '3m', discount: 20 },
  ],
  groupMax: 4,
  lessonMinutes: 60,
  trialMinutes: 30,
} as const;

export const courses = [
  {
    slug: 'espanol',
    language: 'es',
    levels: 'A0–B2+',
    formats: ['individual', 'pair', 'group'] as const,
    minutes: 60,
  },
  {
    slug: 'english',
    language: 'en',
    levels: 'A0–B2+',
    formats: ['individual', 'pair', 'group'] as const,
    minutes: 60,
  },
  {
    slug: 'spanish-for-travel',
    language: 'es',
    levels: 'by-level',
    formats: ['individual', 'group'] as const,
    minutes: null,
  },
  {
    slug: 'dele',
    language: 'es',
    levels: 'target',
    formats: ['individual'] as const,
    minutes: null,
  },
] as const;

export type CourseSlug = (typeof courses)[number]['slug'];

export const resources = [
  { name: 'Wordwall', url: 'https://wordwall.net/' },
  { name: 'Quizlet', url: 'https://quizlet.com/' },
  { name: 'SpanishDict', url: 'https://www.spanishdict.com/' },
  { name: 'Linguee', url: 'https://www.linguee.es/' },
  { name: 'Instituto Cervantes', url: 'https://www.cervantes.es/' },
  { name: 'BBC Learning English', url: 'https://www.bbc.co.uk/learningenglish' },
  { name: 'British Council', url: 'https://learnenglish.britishcouncil.org/' },
] as const;

export const navPaths = [
  { key: 'home', path: '' },
  { key: 'courses', path: 'cursos/' },
  { key: 'method', path: 'metodo/' },
  { key: 'team', path: 'equipo/' },
  { key: 'prices', path: 'precios/' },
  { key: 'faq', path: 'faq/' },
  { key: 'contact', path: 'contacto/' },
] as const;

export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+/, '');
  return clean ? `/${locale}/${clean}` : `/${locale}/`;
}

export function switchLocalePath(pathname: string, nextLocale: Locale): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return localePath(nextLocale);
  if (isLocale(parts[0])) {
    parts[0] = nextLocale;
    return `/${parts.join('/')}/`.replace(/\/+$/, '/');
  }
  return localePath(nextLocale);
}

export function primaryCta(locale: Locale) {
  if (locale === 'uk') {
    return {
      kind: 'telegram' as const,
      href: contacts.telegramUrl,
      external: true,
    };
  }
  return {
    kind: 'whatsapp' as const,
    href: contacts.whatsappUrl,
    external: true,
  };
}
