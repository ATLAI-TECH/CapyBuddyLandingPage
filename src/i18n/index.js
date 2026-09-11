// i18n helpers for the static build.
// The copy itself lives in ./dict.js (auto-extracted from the legacy site).
import { DICT, LANGS } from './dict.js';

export { LANGS, DICT };

export const DEFAULT_LOCALE = 'en';
export const LOCALES = LANGS.map((l) => l.code);

// Build-time constant so the footer year is baked into the HTML.
const YEAR = 2026;

function interp(s) {
  return String(s).replace('{year}', YEAR);
}

// Returns a translator bound to a locale, falling back to English per key.
export function useT(locale) {
  const code = DICT[locale] ? locale : DEFAULT_LOCALE;
  return function t(key) {
    const dict = DICT[code] || DICT.en;
    const v = dict[key] != null ? dict[key] : DICT.en[key];
    return v == null ? '' : interp(v);
  };
}

// Prefix a root-relative path with the locale (default locale stays at root).
export function localePath(locale, path = '') {
  const clean = path.replace(/^\/+/, '');
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  const tail = clean ? `/${clean}` : '';
  const url = `${prefix}${tail}`;
  return url === '' ? '/' : url;
}

// getStaticPaths helper: one route per locale.
export function localePaths() {
  return LOCALES.map((locale) => ({ params: { locale }, props: { locale } }));
}
