import { contacts, localePath, navPaths, primaryCta, isLocale, switchLocalePath } from '../data/site';
import { t } from '../i18n';

const first = location.pathname.split('/').filter(Boolean)[0];
const locale = isLocale(first) ? first : 'uk';
const copy = t(locale);
const cta = primaryCta(locale);
const ctaLabel = locale === 'uk' ? copy.cta.telegram : copy.cta.whatsapp;
const ctaIcon = locale === 'uk' ? 'telegram' : 'whatsapp';

const ICON_PATHS = {
  telegram: [
    'M21.5 3.5 2.8 11.2c-.7.3-.7 1.3.1 1.5l4.6 1.4 1.7 5.3c.2.7 1.1.8 1.5.2l2.3-3.1 4.6 3.4c.6.4 1.4.1 1.6-.6L22.4 4.4c.2-.7-.4-1.2-.9-.9Z',
    'm9.1 14.2 9.4-7.4',
  ],
  whatsapp: [
    'M12 3.4a8.4 8.4 0 0 0-7.3 12.5L3.5 20.5l4.8-1.2A8.4 8.4 0 1 0 12 3.4Z',
    'M9.1 8.6c.2-.5.4-.5.7-.5h.6c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .5-.2.7l-.5.5c-.2.2-.2.4 0 .7.4.7 1.1 1.4 1.8 1.8.3.2.5.2.7 0l.5-.5c.2-.2.5-.3.7-.2l1.7.7c.3.1.4.3.4.5v.6c0 .3 0 .5-.5.7-.5.3-1.2.4-1.8.2-2.3-.6-4.2-2.5-4.8-4.8-.2-.6-.1-1.3.2-1.8Z',
  ],
} as const;

function setCtaIcon(root: ParentNode, name: 'telegram' | 'whatsapp'): void {
  const svg = root.querySelector('svg.icon');
  if (!(svg instanceof SVGElement)) return;
  svg.setAttribute('data-icon', name);
  svg.replaceChildren(
    ...ICON_PATHS[name].map((d) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      return path;
    }),
  );
}

document.documentElement.lang = copy.htmlLang;
document.title = copy.notFound.title;

const description = document.querySelector('meta[name="description"]');
if (description) description.setAttribute('content', copy.notFound.lead);

document.querySelectorAll<HTMLElement>('[data-not-found-locale]').forEach((block) => {
  const match = block.getAttribute('data-not-found-locale') === locale;
  block.hidden = !match;
  const heading = block.querySelector('h1, h2');
  if (!heading || !match) return;
  if (heading.tagName !== 'H1') {
    const h1 = document.createElement('h1');
    h1.textContent = heading.textContent;
    heading.replaceWith(h1);
  }
});

const skip = document.querySelector('.skip');
if (skip) skip.textContent = copy.skip;

const brand = document.querySelector<HTMLAnchorElement>('.brand');
if (brand) brand.href = localePath(locale);

document.querySelectorAll<HTMLElement>('.nav-desktop, .nav-panel').forEach((nav) => {
  nav.setAttribute('aria-label', copy.nav.menu);
});

const langNav = document.querySelector('.lang');
if (langNav) langNav.setAttribute('aria-label', copy.langSwitch);

const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
if (menuBtn) {
  menuBtn.setAttribute('data-open', copy.nav.menu);
  menuBtn.setAttribute('data-close', copy.nav.close);
  if (menuBtn.getAttribute('aria-expanded') !== 'true') menuBtn.textContent = copy.nav.menu;
}

navPaths.forEach((item) => {
  const href = localePath(locale, item.path);
  document.querySelectorAll<HTMLAnchorElement>(`.nav-desktop a[href$="/${item.path}"], .nav-panel a[href$="/${item.path}"]`).forEach((link) => {
    link.href = href;
    link.textContent = copy.nav[item.key];
  });
});

document.querySelectorAll<HTMLAnchorElement>('.lang a[hreflang]').forEach((link) => {
  const code = link.getAttribute('hreflang') ?? undefined;
  if (!isLocale(code)) return;
  link.href = switchLocalePath(location.pathname, code);
  if (code === locale) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
});

const panelCta = document.querySelector<HTMLAnchorElement>('.nav-panel-cta');
if (panelCta) {
  panelCta.href = cta.href;
  const label = panelCta.querySelector('span');
  if (label) label.textContent = ctaLabel;
  setCtaIcon(panelCta, ctaIcon);
}

document.querySelectorAll<HTMLAnchorElement>('.dock a').forEach((link, index) => {
  if (index === 0) {
    link.href = cta.href;
    const label = link.querySelector('span');
    if (label) label.textContent = ctaLabel;
    setCtaIcon(link, ctaIcon);
  } else {
    link.href = `${localePath(locale, 'contacto/')}#calcom`;
    const label = link.querySelector('span');
    if (label) label.textContent = copy.cta.bookPending;
  }
});

const footerCol = document.querySelector('.footer-grid > div:last-child');
const footerParas = footerCol?.querySelectorAll(':scope > p');
if (footerParas?.[0]) footerParas[0].textContent = copy.footer.primary;
if (footerParas?.[1]) footerParas[1].textContent = copy.footer.follow;

const footerCity = document.querySelector('.site-footer .icon-label span');
if (footerCity) footerCity.textContent = copy.footer.city;

const footerPrimary = document.querySelector<HTMLAnchorElement>('.footer-primary');
if (footerPrimary) {
  footerPrimary.href = cta.href;
  const label = footerPrimary.querySelector('span');
  if (label) {
    label.textContent =
      locale === 'uk' ? `Telegram ${contacts.telegramHandle}` : `WhatsApp ${contacts.whatsappDisplay}`;
  }
  setCtaIcon(footerPrimary, ctaIcon);
}

const socialLinks = document.querySelectorAll<HTMLAnchorElement>('.site-footer div.footer-links a');
const extraSocial = socialLinks[2];
if (extraSocial) {
  const extraLabel = extraSocial.querySelector('span');
  if (locale === 'uk') {
    extraSocial.href = contacts.whatsappUrl;
    if (extraLabel) extraLabel.textContent = `WhatsApp ${contacts.whatsappDisplay}`;
    setCtaIcon(extraSocial, 'whatsapp');
  } else {
    extraSocial.href = contacts.telegramUrl;
    if (extraLabel) extraLabel.textContent = `Telegram ${contacts.telegramHandle}`;
    setCtaIcon(extraSocial, 'telegram');
  }
}

const legalLinks = document.querySelectorAll<HTMLAnchorElement>('.site-footer p.footer-links a');
const legalHrefs = ['aviso-legal/', 'privacidad/', 'cookies/', 'recursos/'] as const;
const legalLabels = [copy.footer.legal, copy.footer.privacy, copy.footer.cookies, copy.resources.h1];
legalLinks.forEach((link, index) => {
  const path = legalHrefs[index];
  const label = legalLabels[index];
  if (!path || !label) return;
  link.href = localePath(locale, path);
  link.textContent = label;
});
