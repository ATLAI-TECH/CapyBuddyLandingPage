// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static multilingual landing page for CapyBuddy.
// English is the default locale served at the root (no prefix);
// every other locale is served under its own prefix (/zh/, /fr/, ...).
export default defineConfig({
  site: 'https://capybuddy.atlai.co.uk',
  // 'always' so canonical/hreflang emit /zh/ rather than /zh — nginx 301s the
  // slashless form, and a canonical pointing at a redirect is sloppy for SEO.
  trailingSlash: 'always',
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
