/**
 * Localiza el chrome de la 404 según el prefijo de la URL.
 *
 * @author Agu1406
 * @since 20/12/2026
 * @version 1.1.0
 */
import { contacts, localePath, navPaths, primaryCta, isLocale, switchLocalePath } from '../data/site';
import { t } from '../i18n';

const first = location.pathname.split('/').filter(Boolean)[0];
const locale = isLocale(first) ? first : 'uk';
const copy = t(locale);
const cta = primaryCta(locale);
const ctaLabel = locale === 'uk' ? copy.cta.telegram : copy.cta.whatsapp;
const ctaShort = locale === 'uk' ? copy.cta.telegramShort : copy.cta.whatsappShort;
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

const crumbCurrent = document.querySelector('.breadcrumbs [aria-current="page"]');
if (crumbCurrent) crumbCurrent.textContent = copy.notFound.h1;

const crumbHome = document.querySelector<HTMLAnchorElement>('.breadcrumbs a');
if (crumbHome) {
  crumbHome.href = localePath(locale);
  crumbHome.textContent = copy.crumbs.home;
}

const skip = document.querySelector('.skip');
if (skip) skip.textContent = copy.skip;

const brand = document.querySelector<HTMLAnchorElement>('.brand');
if (brand) brand.href = localePath(locale);

document.querySelectorAll<HTMLElement>('.nav-desktop, .nav-panel').forEach((nav) => {
  nav.setAttribute('aria-label', copy.nav.menu);
});

const langNav = document.querySelector('.lang');
if (langNav) langNav.setAttribute('aria-label', copy.langSwitch);

document.querySelectorAll<HTMLElement>('[data-lang-btn] [data-flag]').forEach((node) => {
  node.hidden = node.getAttribute('data-flag') !== locale;
});

const langCurrent = document.querySelector('[data-lang-current]');
if (langCurrent) langCurrent.textContent = `${copy.langSwitch}: ${copy.langNames[locale]}`;

const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
if (menuBtn) {
  menuBtn.setAttribute('data-open', copy.nav.menu);
  menuBtn.setAttribute('data-close', copy.nav.close);
  if (menuBtn.getAttribute('aria-expanded') !== 'true') {
    menuBtn.setAttribute('aria-label', copy.nav.menu);
  }
}

const desktopLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav-desktop a')];
const panelLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav-panel a:not(.nav-panel-cta)')];
navPaths.forEach((item, index) => {
  const href = localePath(locale, item.path);
  const label = copy.nav[item.key];
  [desktopLinks[index], panelLinks[index]].forEach((link) => {
    if (!link) return;
    link.href = href;
    link.textContent = label;
  });
});

document.querySelectorAll<HTMLAnchorElement>('.lang a[hreflang]').forEach((link) => {
  const code = link.getAttribute('hreflang') ?? undefined;
  if (!isLocale(code)) return;
  link.href = switchLocalePath(location.pathname, code);
  if (code === locale) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
  const name = link.querySelector('.lang-name');
  if (name) name.textContent = copy.langNames[code];
});

const panelCta = document.querySelector<HTMLAnchorElement>('.nav-panel-cta');
if (panelCta) {
  panelCta.href = cta.href;
  panelCta.setAttribute('aria-label', ctaLabel);
  const label = panelCta.querySelector('span');
  if (label) label.textContent = ctaShort;
  setCtaIcon(panelCta, ctaIcon);
}

document.querySelectorAll<HTMLAnchorElement>('.dock a').forEach((link, index) => {
  if (index === 0) {
    link.href = cta.href;
    link.setAttribute('aria-label', ctaLabel);
    const label = link.querySelector('span');
    if (label) label.textContent = ctaShort;
    setCtaIcon(link, ctaIcon);
  } else {
    link.href = `${localePath(locale, 'contacto/')}#calcom`;
    link.setAttribute('aria-label', copy.cta.bookPending);
    const label = link.querySelector('span');
    if (label) label.textContent = copy.cta.bookPendingShort;
  }
});

const footerCols = document.querySelectorAll('.footer-grid > *');
const footerPagesTitle = footerCols[1]?.querySelector(':scope > p');
if (footerPagesTitle) footerPagesTitle.textContent = copy.footer.pages;
const footerPageLinks = footerCols[1]?.querySelectorAll<HTMLAnchorElement>('a');
footerPageLinks?.forEach((link, index) => {
  if (index < navPaths.length) {
    const item = navPaths[index];
    if (!item) return;
    link.href = localePath(locale, item.path);
    link.textContent = copy.nav[item.key];
    return;
  }
  link.href = localePath(locale, 'recursos/');
  link.textContent = copy.resources.h1;
});

const footerChannelsTitle = footerCols[2]?.querySelector(':scope > p');
if (footerChannelsTitle) footerChannelsTitle.textContent = copy.footer.channels;

const footerCity = document.querySelector('.site-footer .icon-label span');
if (footerCity) footerCity.textContent = copy.footer.city;

const footerSite = document.querySelector<HTMLAnchorElement>('.site-footer .footer-col a[href="https://agustinmarquez.dev"]');
if (footerSite) footerSite.textContent = copy.footer.site;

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

const extraSocial = footerCols[2]?.querySelectorAll<HTMLAnchorElement>('.footer-list a')[2];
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

const legalTitle = footerCols[3]?.querySelector(':scope > p');
if (legalTitle) legalTitle.textContent = copy.footer.legalNav;
const legalLinks = footerCols[3]?.querySelectorAll<HTMLAnchorElement>('a');
const legalHrefs = ['aviso-legal/', 'privacidad/', 'cookies/'] as const;
const legalLabels = [copy.footer.legal, copy.footer.privacy, copy.footer.cookies];
legalLinks?.forEach((link, index) => {
  const path = legalHrefs[index];
  const label = legalLabels[index];
  if (!path || !label) return;
  link.href = localePath(locale, path);
  link.textContent = label;
});
