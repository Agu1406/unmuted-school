const LOCALE_LINK = '.lang a[hreflang]';

const pageCache = new Map<string, Promise<string>>();
let swapToken = 0;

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

  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
  next.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
    document.head.appendChild(document.importNode(link, true));
  });
}

function restoreScroll(top: number): void {
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  window.scrollTo({ top: Math.min(top, max), left: 0, behavior: 'instant' });
}

function applyDocument(next: Document, scrollY: number, openDetails: boolean[]): void {
  syncHead(next);
  document.body.replaceChildren(...[...next.body.childNodes].map((node) => document.importNode(node, true)));
  document.querySelectorAll('details').forEach((item, index) => {
    if (openDetails[index]) item.open = true;
  });
  restoreScroll(scrollY);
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
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const menuButton = target.closest('[data-menu-btn]');
    if (menuButton instanceof HTMLButtonElement) {
      const panel = document.querySelector('[data-menu-panel]');
      const open = panel?.classList.toggle('is-open');
      if (panel instanceof HTMLElement) panel.hidden = !open;
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuButton.textContent = open
        ? menuButton.getAttribute('data-close') || 'Close'
        : menuButton.getAttribute('data-open') || 'Menu';
      return;
    }

    const link = target.closest(LOCALE_LINK);
    if (!(link instanceof HTMLAnchorElement)) return;
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    event.preventDefault();
    if (url.pathname === location.pathname && url.search === location.search && url.hash === location.hash) return;
    void showLocale(url, 'push');
  });

  window.addEventListener('popstate', () => {
    const url = new URL(location.href);
    if (url.origin !== location.origin) return;
    void showLocale(url, 'none');
  });

  prefetchAlternates();
}

bindChrome();
