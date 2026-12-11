# think4ever-new
Think4Ever marketing/landing site (blog, tutorials, customers, pricing, marketplace, auth modal, i18n en/es).

## Stack
Next.js 16.3.1 (App Router), React 19, JavaScript (jsconfig), Tailwind v4, shadcn/radix, framer-motion, npm

## Commands
- dev: npm run dev
- build: npm run build (static export to out/; upload out/ incl. hidden .htaccess)
- lint: npx eslint <files>
- test: app has none; scripts: npm run test:scripts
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
- Copy lives in dictionaries (EN/ES/NL) — update all.
- What's new page content lives in content/whats-new/{en,es,nl}.json (add new month at top of `months` in all three).

@AGENTS.md

<!-- claude-kit:setup v1 -->
- Home hero news ticker: copy in dictionaries (newsTicker.items, **bold** = orange word), variant/storage key in lib/newsTicker.js, component in components/layout/NewsTicker.jsx.
- Showcase (/showcase/, en+es): apps in lib/showcase/apps.js (add a record + screenshot in public/images/showcase/), copy in lib/i18n/showcaseTranslations.js, settings in lib/showcase/config.js. Sitemap picks new apps up automatically; add to public/llms.txt by hand.
- /compare/ai-app-builders/ = hand-written static HTML in public/compare/ (EN only; listed in app/sitemap.js + public/llms.txt by hand). public/.htaccess has www->apex and /tutorials/ -> /resources/ redirects.
