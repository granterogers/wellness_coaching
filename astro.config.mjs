// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

// Coming-soon mode (2.14): the domain shows only a holding page; the full site is built under /preview/.
const { comingSoon } = JSON.parse(readFileSync('./content/shared/site.json', 'utf8')).flags;

// GitHub Pages on Grant's domain (requirements 2.9, 2.13). Every link, the sitemap and share images follow `site` and `base`.
export default defineConfig({
  site: 'https://grantrogerswellness.com',
  base: comingSoon ? '/preview' : '/',
  trailingSlash: 'always',
  output: 'static',
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [sitemap({ filter: (page) => /\/(en|es)\//.test(page), i18n: { defaultLocale: 'en', locales: { en: 'en-GB', es: 'es-ES' } } })],
  vite: { plugins: [tailwindcss()] },
});
