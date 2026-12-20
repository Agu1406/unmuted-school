// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

const PRODUCTION_HOST = 'https://unmuted-school.vercel.app';
const PLACEHOLDER_HOST = 'https://unmuted.invalid';

function resolveSiteUrl() {
  const fromEnv = process.env.SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  if (process.env.VERCEL_ENV === 'production') return PRODUCTION_HOST;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return PLACEHOLDER_HOST;
}

export default defineConfig({
  site: resolveSiteUrl(),
  adapter: vercel(),
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'es', 'en'],
    routing: {
      prefixDefaultLocale: true,
      // La raíz la cubre src/pages/index.astro: preferencia en localStorage o /uk/.
      redirectToDefaultLocale: false,
    },
  },
});
