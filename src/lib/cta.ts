import { localePath, primaryCta, type Locale } from '../data/site';
import { t } from '../i18n';

export function ctaLinks(locale: Locale) {
  const copy = t(locale);
  const primary = primaryCta(locale);
  return {
    primaryHref: primary.href,
    primaryLabel: primary.kind === 'telegram' ? copy.cta.telegram : copy.cta.whatsapp,
    primaryKind: primary.kind,
    secondaryHref: `${localePath(locale, 'contacto/')}#calcom`,
    secondaryLabel: copy.cta.bookPending,
  };
}
