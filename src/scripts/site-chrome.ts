/**
 * Chrome del sitio: idioma, menú, dock y reveal.
 *
 * @author Agu1406
 * @since 20/12/2026
 * @version 1.0.1
 */
import { isLocale } from '../data/site';
import { saveLocalePref } from '../lib/locale-pref';
import { paintQueryStatus } from './trial-form';

const LOCALE_LINK = '.lang a[hreflang]';

const pageCache = new Map<string, Promise<string>>();
let swapToken = 0;
let revealObserver: IntersectionObserver | null = null;

function reduceMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function pageKey(url: URL): string {
  return `${url.pathname}${url.search}${url.hash}`;
}

function loadPage(url: URL): Promise<string> {
  const key = pageKey(url);
  const cached = pageCache.get(key);
  if (cached) return cached;
  const pending = fetch(url.href, { headers: { Accept: 'text/html' } }).then(async (response) => {
    if (!response.ok) throw new Error(`Locale page failed: ${response.status}`);
    return response.text();
  });
  pageCache.set(key, pending);
  pending.catch(() => pageCache.delete(key));
  return pending;
}

function prefetchAlternates(): void {
  document.querySelectorAll<HTMLAnchorElement>(LOCALE_LINK).forEach((link) => {
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    void loadPage(url).catch(() => undefined);
  });
}

function syncHead(next: Document): void {
  document.title = next.title;
  document.documentElement.lang = next.documentElement.lang;

  const nextDescription = next.querySelector('meta[name="description"]')?.getAttribute('content');
  const description = document.querySelector('meta[name="description"]');
  if (description && nextDescription) description.setAttribute('content', nextDescription);

  const nextCanonical = next.querySelector('link[rel="canonical"]')?.getAttribute('href');
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical && nextCanonical) canonical.setAttribute('href', nextCanonical);

  const metaPairs = [
    'meta[property="og:title"]',
    'meta[property="og:description"]',
    'meta[property="og:url"]',
    'meta[property="og:locale"]',
    'meta[name="twitter:title"]',
    'meta[name="twitter:description"]',
  ];
  metaPairs.forEach((selector) => {
    const nextValue = next.querySelector(selector)?.getAttribute('content');
    const current = document.querySelector(selector);
    if (current && nextValue) current.setAttribute('content', nextValue);
  });

  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
  next.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
    document.head.appendChild(document.importNode(link, true));
  });
}

function restoreScroll(top: number): void {
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  window.scrollTo({ top: Math.min(top, max), left: 0, behavior: 'instant' });
}

function menuButton(): HTMLButtonElement | null {
  const button = document.querySelector('[data-menu-btn]');
  return button instanceof HTMLButtonElement ? button : null;
}

function menuPanel(): HTMLElement | null {
  const panel = document.querySelector('[data-menu-panel]');
  return panel instanceof HTMLElement ? panel : null;
}

function langButton(): HTMLButtonElement | null {
  const button = document.querySelector('[data-lang-btn]');
  return button instanceof HTMLButtonElement ? button : null;
}

function langPanel(): HTMLElement | null {
  const panel = document.querySelector('[data-lang-panel]');
  return panel instanceof HTMLElement ? panel : null;
}

function setMenu(open: boolean, restoreFocus = false): void {
  const button = menuButton();
  const panel = menuPanel();
  if (!button || !panel) return;
  if (open) setLang(false);
  panel.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', open ? 'true' : 'false');
  button.setAttribute(
    'aria-label',
    open ? button.getAttribute('data-close') || 'Close' : button.getAttribute('data-open') || 'Menu',
  );
  if (open) {
    const first = panel.querySelector<HTMLElement>('a');
    first?.focus();
  } else if (restoreFocus) {
    button.focus();
  }
}

function setLang(open: boolean, restoreFocus = false): void {
  const button = langButton();
  const panel = langPanel();
  if (!button || !panel) return;
  if (open) setMenu(false);
  panel.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) {
    const first = panel.querySelector<HTMLElement>('a');
    first?.focus();
  } else if (restoreFocus) {
    button.focus();
  }
}

function menuFocusables(): HTMLElement[] {
  const button = menuButton();
  const panel = menuPanel();
  if (!button || !panel || !panel.classList.contains('is-open')) return [];
  return [button, ...panel.querySelectorAll<HTMLElement>('a')];
}

function langFocusables(): HTMLElement[] {
  const button = langButton();
  const panel = langPanel();
  if (!button || !panel || !panel.classList.contains('is-open')) return [];
  return [button, ...panel.querySelectorAll<HTMLElement>('a')];
}

function trapTab(event: KeyboardEvent, items: HTMLElement[]): void {
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  if (!(active instanceof HTMLElement) || !items.includes(active)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
    return;
  }
  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

function bindReveal(): void {
  revealObserver?.disconnect();
  const nodes = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  if (!nodes.length) return;
  if (reduceMotion() || !('IntersectionObserver' in window)) {
    nodes.forEach((node) => node.classList.add('is-in'));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver?.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );
  nodes.forEach((node) => {
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      node.classList.add('is-in');
      return;
    }
    revealObserver?.observe(node);
  });
}

function applyDocument(next: Document, scrollY: number, openDetails: boolean[]): void {
  syncHead(next);
  document.body.replaceChildren(...[...next.body.childNodes].map((node) => document.importNode(node, true)));
  document.querySelectorAll('details').forEach((item, index) => {
    if (openDetails[index]) item.open = true;
  });
  restoreScroll(scrollY);
  bindReveal();
  paintQueryStatus();
}

async function paint(apply: () => void): Promise<void> {
  const start = document.startViewTransition?.bind(document);
  if (!reduceMotion() && start) {
    await start(apply).finished;
    return;
  }
  apply();
}

async function showLocale(url: URL, mode: 'push' | 'replace' | 'none'): Promise<void> {
  const token = ++swapToken;
  const scrollY = window.scrollY;
  const openDetails = [...document.querySelectorAll('details')].map((item) => item.open);
  const focused = document.activeElement instanceof HTMLElement ? document.activeElement.closest(LOCALE_LINK) : null;
  const focusedLocale = focused?.getAttribute('hreflang');

  try {
    const html = await loadPage(url);
    if (token !== swapToken) return;
    const next = new DOMParser().parseFromString(html, 'text/html');
    await paint(() => applyDocument(next, scrollY, openDetails));
    if (token !== swapToken) return;
    restoreScroll(scrollY);
    if (mode === 'push') history.pushState({ localeSwap: true }, '', pageKey(url));
    if (mode === 'replace') history.replaceState({ localeSwap: true }, '', pageKey(url));
    if (focusedLocale) {
      document.querySelector<HTMLElement>(`${LOCALE_LINK}[hreflang="${focusedLocale}"]`)?.focus({ preventScroll: true });
    }
    prefetchAlternates();
  } catch {
    location.assign(url.href);
  }
}

function bindChrome(): void {
  document.documentElement.classList.add('js');
  bindReveal();

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const langBtn = target.closest('[data-lang-btn]');
    if (langBtn instanceof HTMLButtonElement) {
      const open = langBtn.getAttribute('aria-expanded') !== 'true';
      setLang(open, !open);
      return;
    }

    const menuBtn = target.closest('[data-menu-btn]');
    if (menuBtn instanceof HTMLButtonElement) {
      const open = menuBtn.getAttribute('aria-expanded') !== 'true';
      setMenu(open, !open);
      return;
    }

    const panelLink = target.closest('[data-menu-panel] a');
    if (panelLink) {
      setMenu(false);
    }

    const langRoot = target.closest('[data-lang]');
    if (!langRoot) setLang(false);

    const link = target.closest(LOCALE_LINK);
    if (!(link instanceof HTMLAnchorElement)) return;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const code = link.getAttribute('hreflang') ?? undefined;
    if (isLocale(code)) saveLocalePref(code);

    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    event.preventDefault();
    setLang(false);
    if (url.pathname === location.pathname && url.search === location.search && url.hash === location.hash) return;
    void showLocale(url, 'push');
  });

  document.addEventListener('keydown', (event) => {
    const langOpen = langPanel()?.classList.contains('is-open');
    const menuOpen = menuPanel()?.classList.contains('is-open');

    if (event.key === 'Escape') {
      if (langOpen) {
        event.preventDefault();
        setLang(false, true);
        return;
      }
      if (menuOpen) {
        event.preventDefault();
        setMenu(false, true);
      }
      return;
    }

    if (event.key !== 'Tab') return;
    if (langOpen) {
      trapTab(event, langFocusables());
      return;
    }
    if (menuOpen) trapTab(event, menuFocusables());
  });

  window.addEventListener('popstate', () => {
    const url = new URL(location.href);
    if (url.origin !== location.origin) return;
    void showLocale(url, 'none');
  });

  prefetchAlternates();
}

bindChrome();
