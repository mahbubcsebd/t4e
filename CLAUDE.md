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
- images: WebP copies of images over 200 KB + lib/imageVariants.json; run after adding a large image. Render via webpOf/imgVariantProps (lib/optimizedImage.js); originals stay for og:image
- seo:check: audits live site -> reports/ (also checks /docs/production_hardening/ shows the 39-check text; weekly via .github/workflows/site-health.yml)
- stats: PostHog page view report -> reports/ (needs POSTHOG_PERSONAL_API_KEY in .env.local)
- public/t4e-analytics.js is a copy of the portal's /public/js/t4e-analytics.js; keep identical and bump ?v in lib/consent.js. It and the LiveAgent chat (lib/consent.js) load only after "Accept" in components/layout/ConsentBanner.jsx (state in localStorage t4e-consent, copy in dictionaries cookieConsent.*, footer "Cookie settings" reopens). Everyone is asked until Legal names regions that may skip it (M26)
- lib/docsRoutes.js lists /docs/ pages (separate repo) for the sitemap

## Structure
- app/ — routes ([lang] i18n, blog, pricing, customers, marketplace...)
- components/ — layout, sections, auth, marketplace, ui
- content/ — blog + tutorials markdown
- dictionaries/ — i18n strings
- lib/, context/ — helpers, providers

## Conventions
- Read node_modules/next/dist/docs before using Next APIs.
- i18n: follow the `site-translation` skill (.claude/skills/site-translation/) for any copy change or new language. Language list = lib/i18n/config.js (never hardcode "es"; use localePath/ENABLED_LANGS). Copy: dictionaries/, lib/i18n/{customers,showcase}/{lang}.js (server only, passed to client as props). `npm run i18n:check -- <lang>` must pass. Use logical Tailwind classes (ms/me/ps/pe/text-start) for RTL. nl is enabled.
- What's new page content lives in content/whats-new/{lang}.json (add new month at top of `months` in every enabled language).

@AGENTS.md

<!-- claude-kit:setup v1 -->
- Home hero news ticker: copy in dictionaries (newsTicker.items, **bold** = orange word), variant/storage key in lib/newsTicker.js, component in components/layout/NewsTicker.jsx.
- Showcase (/showcase/, en+es): apps in lib/showcase/apps.js (add a record + screenshot in public/images/showcase/), copy in lib/i18n/showcaseTranslations.js, settings in lib/showcase/config.js. Sitemap picks new apps up automatically; add to public/llms.txt by hand.
- /resources/compare-ai-app-builders/ = Next page app/resources/compare-ai-app-builders/ (+ [lang] re-export) + components/sections/compare/. Copy: lib/compare/en.js (source); translations lib/compare/{lang}.js (ui, 96 aligned `phrases`, summaryPoints, differences, fitNotes, faq) merged + validated by lib/compare/localize.js, registered in lib/compare/index.js COPY. Untranslated langs show English + noindex (lib/compare/metadata.js). Sitemap lists translated langs automatically; add to public/llms.txt by hand. public/.htaccess has www->apex, /tutorials/ -> /resources/ and old /compare/ai-app-builders/ -> new URL redirects.
- First-visit language banner (no redirect): components/layout/LangBanner.jsx + LangBannerClient.jsx on "/" only, copy in dictionaries langBanner.*, detection in lib/i18n/detectLang.js (saved choice > IP country via api.country.is (cached 24h, 1.5s timeout) > time zone map > English; browser language ignored). Country -> lang map in lib/i18n/countryLangs.js, time zone map in detectLang.js; only enabled langs are used.
- Header language picker: components/layout/LanguageCombobox.jsx (searchable popover; order = LOCALES order in lib/i18n/config.js = portal order; keys uiLabels.searchLanguage/noLanguageFound).
- SEO limits: titles <= 60, descriptions <= 160 characters in every enabled language (i18n:check fails otherwise); blog/tutorials use seoTitle/seoDescription front matter.
- Fonts are self-hosted (no next/font/google: it downloaded from Google at build and failed randomly). DM Sans: @font-face in app/fonts.css from @fontsource-variable/dm-sans, display "optional" + Arial size-matched fallback; latin file preloaded by postbuild (scripts/set-html-lang.mjs), because static export has no preload. Language fonts (Noto): lib/i18n/fonts.js imports @fontsource-variable/noto-sans-* wght.css (unicode-range slices); add a package + LANG_FONTS entry for a new script.
- Auth modal loads on first input (context/AuthModalContext.jsx), not with the page.
- Auth modal copy: dictionaries `authModal.*` (components/auth/AuthModal.jsx uses t()); keep all langs in sync via i18n:check.
- Text-only home sections (Value, ProductModel, Coherence, PersistentContext, HowItWorks, Problem) are server components: take `lang` prop, use getServerT from lib/i18n/serverT.js (no useLanguage). Keeps their JS out of the browser; new text-only sections should do the same.
- Home hero paragraph = dictionaries hero.intro (hero.subtitle is the footer blurb). FAQ items (faqPage.items) may carry href + linkText to show a link. Menu deadline dates are ISO (2026-12-31). Showcase NEXT_EVENT null = no "Coming next" card.
