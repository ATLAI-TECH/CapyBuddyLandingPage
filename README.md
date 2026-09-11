# CapyBuddy Landing Page

Static, multilingual marketing site for **CapyBuddy**, built with [Astro](https://astro.build).
Every language is pre-rendered to its own HTML page (real SEO for all 6 locales).

## Stack

- **Astro** (static output) — no runtime server.
- **i18n**: English at the root (`/`, `/support`), other locales prefixed (`/zh/`, `/fr/`, `/de/`, `/es/`, `/ru/`). Language switcher = real links, not client-side text swap.
- All UI copy lives in `src/i18n/dict.js` (6 locales × 167 keys). It was auto-extracted from the old client-side dictionary — edit copy there.
- The Cloudflare Worker under `worker/` (feedback → GitHub issues) is unchanged and still used by the Support form.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run preview    # serve the production build
```

## Project layout

```
src/
  i18n/dict.js         all translated copy (source of truth)
  i18n/index.js        t() helper, locale paths, hreflang logic
  layouts/Base.astro   <head>, canonical + hreflang, OG tags
  components/          Header, Footer, LangSwitcher
  components/pages/    Home.astro, Support.astro (locale-driven)
  pages/               route files (index / support per locale; privacy + terms EN-only)
  styles/global.css    the whole stylesheet
public/                img/, robots.txt, _headers  → copied verbatim to the site root
```

## Deploy — Cloudflare Pages

1. Push this repo to GitHub (already `ATLAI-TECH`).
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick this repo.
3. Build settings:
   - **Framework preset**: Astro
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Add the custom domain `capybuddy.atlai.co.uk` under the Pages project (Cloudflare manages the cert).
5. Once verified, point DNS at Pages and retire the old VPS `git pull` deploy.

The Worker (`worker/`) deploys separately with `wrangler deploy` — it is not part of the Pages build.

## Notes

- Legacy files (`index.html`, `css/`, `js/`, `support.html`, `privacy.html`, `terms.html`) are the **old VPS site**. They are kept until the Cloudflare Pages cutover so the live site keeps working; delete them once Pages is serving the domain.
