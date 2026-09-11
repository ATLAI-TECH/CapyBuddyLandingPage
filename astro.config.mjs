// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static multilingual landing page for CapyBuddy.
// English is the default locale served at the root (no prefix);
// every other locale is served under its own prefix (/zh/, /fr/, ...).
export default defineConfig({
  site: 'https://capybuddy.atlai.co.uk',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'de', 'zh', 'es', 'ru'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', fr: 'fr', de: 'de', zh: 'zh', es: 'es', ru: 'ru' },
      },
    }),
  ],
  build: {
    // Keep clean URLs: /support -> /support/index.html
    format: 'directory',
  },
});
