# think4ever-new
Think4Ever marketing/landing site (blog, tutorials, customers, pricing, marketplace, auth modal, i18n en/es + 13 planned).

## Stack
Next.js 16.3.1 (App Router), React 19, JavaScript (jsconfig), Tailwind v4, shadcn/radix, framer-motion, npm

## Commands
- dev: npm run dev
- build: npm run build (static export to out/; upload out/ incl. hidden .htaccess; keep --webpack: Turbopack randomly fails on Google Fonts URLs)
- lint: npx eslint <files>
- test: app has none; scripts: npm run test:scripts
- i18n:check: translation parity vs en (keys, placeholders, md tags, wiring)
- seo:check: audits live site -> reports/ (weekly via .github/workflows/site-health.yml)
- stats: PostHog page view report -> reports/ (needs POSTHOG_PERSONAL_API_KEY in .env.local)
- public/t4e-analytics.js is a copy of the portal's /public/js/t4e-analytics.js; keep identical and bump ?v in app/layout.js
- lib/docsRoutes.js lists /docs/ pages (separate repo) for the sitemap

## Structure
- app/ — routes ([lang] i18n, blog, pricing, customers, marketplace...)
- components/ — layout, sections, auth, marketplace, ui
- content/ — blog + tutorials markdown
- dictionaries/ — i18n strings
- lib/, context/ — helpers, providers

## Conventions
- Read node_modules/next/dist/docs before using Next APIs.
- i18n: follow the `site-translation` skill (.claude/skills/site-translation/) for any copy change or new language. Language list = lib/i18n/config.js (never hardcode "es"; use localePath/ENABLED_LANGS). Copy: dictionaries/, lib/i18n/{customers,showcase}/{lang}.js (server only, passed to client as props). `npm run i18n:check -- <lang>` must pass. Use logical Tailwind classes (ms/me/ps/pe/text-start) for RTL. nl is retired.
- What's new page content lives in content/whats-new/{lang}.json (add new month at top of `months` in every enabled language).

@AGENTS.md

<!-- claude-kit:setup v1 -->
- Home hero news ticker: copy in dictionaries (newsTicker.items, **bold** = orange word), variant/storage key in lib/newsTicker.js, component in components/layout/NewsTicker.jsx.
- Showcase (/showcase/, en+es): apps in lib/showcase/apps.js (add a record + screenshot in public/images/showcase/), copy in lib/i18n/showcaseTranslations.js, settings in lib/showcase/config.js. Sitemap picks new apps up automatically; add to public/llms.txt by hand.
- /compare/ai-app-builders/ = hand-written static HTML in public/compare/ (EN only; listed in app/sitemap.js + public/llms.txt by hand). public/.htaccess has www->apex and /tutorials/ -> /resources/ redirects.
- First-visit language detection: components/layout/LangAutoRedirect.jsx (inline script on "/" only; saved choice > IP country via api.country.is (cached 24h, 1.5s timeout) > time zone map > English; browser language ignored). Country -> lang map in lib/i18n/countryLangs.js, time zone map in that file; only enabled langs are used.
- Header language picker: components/layout/LanguageCombobox.jsx (searchable popover; order = LOCALES order in lib/i18n/config.js = portal order; keys uiLabels.searchLanguage/noLanguageFound).
- Auth modal copy: dictionaries `authModal.*` (components/auth/AuthModal.jsx uses t()); keep all langs in sync via i18n:check.
