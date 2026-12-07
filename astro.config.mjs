// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages on Grant's domain (requirements 2.9, 2.13). Every link, the sitemap and share images follow `site` and `base`.
export default defineConfig({
  site: 'https://grantrogerswellness.com',
  base: '/',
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
