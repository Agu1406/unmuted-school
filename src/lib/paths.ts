import { courses, isLocale, locales, type CourseSlug, type Locale } from '../data/site';

export function localeStaticPaths() {
  return locales.map((locale) => ({ params: { locale } }));
}

export function courseStaticPaths() {
  return locales.flatMap((locale) =>
    courses.map((course) => ({ params: { locale, slug: course.slug } })),
  );
}

export function requireLocale(value: string | undefined): Locale {
  if (!isLocale(value)) {
    throw new Error(`Unknown locale: ${value}`);
  }
  return value;
}

export function requireCourse(value: string | undefined): CourseSlug {
  const course = courses.find((item) => item.slug === value);
  if (!course) {
    throw new Error(`Unknown course: ${value}`);
  }
  return course.slug;
}
