import { localePath, primaryCta, type Locale } from '../data/site';
import { t } from '../i18n';

export function ctaLinks(locale: Locale) {
  const copy = t(locale);
  const primary = primaryCta(locale);
  const isTelegram = primary.kind === 'telegram';
  return {
    primaryHref: primary.href,
    primaryLabel: isTelegram ? copy.cta.telegram : copy.cta.whatsapp,
    primaryShort: isTelegram ? copy.cta.telegramShort : copy.cta.whatsappShort,
    primaryKind: primary.kind,
    secondaryHref: `${localePath(locale, 'contacto/')}#calcom`,
    secondaryLabel: copy.cta.bookPendingAria,
    secondaryShort: copy.cta.bookPendingShort,
  };
}
