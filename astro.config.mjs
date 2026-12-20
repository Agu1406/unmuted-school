// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** Dominio aún no comprado. Canonical y hreflang usan este marcador hasta que exista el dominio real. */
const SITE_URL = process.env.SITE_URL ?? 'https://unmuted.invalid';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap()],
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'es', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
});
