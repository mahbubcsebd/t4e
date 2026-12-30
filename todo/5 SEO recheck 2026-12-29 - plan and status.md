# SEO recheck 29 Dec 2026 (Iván) — main site plan + status

Source: `todo/Think4Ever SEO recheck 2026-12-29.pdf` (68/103 pass live, 11 partly, 22 open, 2 cannot check).
Live site was uploaded 29 Dec **with the past-tense Rocket text** (too early). Everything below = this repo (think4ever.com main site) unless listed under "Not this repo".

Status: `[ ]` open · `[~]` in progress · `[x]` done (commit) · `[w]` waiting on someone · `[v]` verify live after upload

## Phase 0 — TODAY 30 Dec (then build + upload)

| | ID | What | Where | Status |
|---|---|---|---|---|
| [x] | H21 | Rocket back to future tense ("closes Dec 31") in tutorial 29 langs, compare note 29 langs, menu text, `public/llms.txt`. Guide must again tell users to **export their code** before Dec 31. `git revert a221384` re-applies 5df5932; check llms.txt + export step are in it | content/tutorials/*/move-your-rocket-app-to-think4ever.md, lib/compare/*.js, dictionaries, Header.jsx, public/llms.txt | 5f44a14 |
| [x] | M33 | Rocket FAQ "What does it cost?" add "each project uses 90 credits a month" (body already says it, FAQ answer not), 29 langs | same tutorial, FAQ ~line 552 (JSON-LD reads same HTML) | 6408914 |
| [x] | L32 | Remove `/docs/ecosystem_integration/` from sitemap (hidden page) | lib/docsRoutes.js | 6408914 |
| [~] | — | `npm run i18n:check` OK, `npm run build` OK (30 Dec). **Upload `out/` incl. `.htaccess`: you** | | built |
| [ ] | H18 | **Server:** delete `/images/blog/blog-1-img-2.jpg` (repo already uses `-v2`; file only on host) | hosting file manager | |

## Phase 1 — 1 Jan 2027 (Rocket closed)

| | ID | What | Status |
|---|---|---|---|
| [ ] | H21 | Revert Phase-0 revert → past tense ("closed on Dec 31, 2026"), keep export-saved-code wording. Build + upload | |
| [ ] | H21 | Ask docs repo: docs menu (83 pages) still says "by 2026-12-31" → past tense same day | |
| [ ] | H19 | Confirm GoDaddy auto-renew + card (domain ends 2027-02-05; HSTS 180 d) | |

## Phase 2 — this week, main repo

| | ID | What | Where / note | Status |
|---|---|---|---|---|
| [x] | M42 | 7 langs (bn, hr, hy, ko, ro, ru, uk) stored translated `category` names; now English codes, labels from dictionary, search also matches label. i18n:check fails on non-code category | content/whats-new, WhatsNewExplorer.jsx, scripts/i18n-check.mjs | 1263ec4 |
| [w] | M29 | **Ops.** Repo 404.html is complete (header, search, links). Live: every missing URL (even `/zz.png`, no rewrite) returns 13-byte `404 Not Found` from origin (Sucuri MISS) → `ErrorDocument 404 /404.html` ignored by host or replaced by Sucuri. Check: Sucuri dashboard error-page setting; bypass Sucuri (hosts file → origin IP) and curl a missing page. If origin is bare: hosting panel / support re ErrorDocument | public/.htaccess, hosting | |
| [x] | M27 | Compare page source links (absolute English URLs) via `localHref` in lib/compare/localize.js; marketplace blog `https://think4ever.com/marketplaces/` ×87 → `/{lang}/marketplaces/`; onboarding home links. Scan of out/ shows no other | lib/compare/localize.js, content/blog/*/introducing-…marketplace….md, app/onboarding/page.js | b81b053 |
| [x] | M36 | ru customers hero `titlePre` missing trailing space (only ru) | lib/i18n/customers/ru.js | 4f602de |
| [~] | M38 | es: usted slips fixed on 5 tutorials (haga clic, elija, consulte, seleccione, Inspeccione…). it: Emergent + Lovable guides mixed tu → Lei (20+19 spots), `clicca su su` typo. **ro 1 case not found: ask Iván for URL** | content/tutorials/{es,it} | f59631b |
| [x] | L33 | ja Rocket FAQ `\$0` → `$0`; it marketplace tutorial table labels (Role on your server, Projects…, Type of access, access names) + it living-blueprint blog Outcome line translated | | abfbfc3 |
| [w] | L34 | **Docs dev** agreed (30 Dec) to publish `/docs/sitemap.xml` with real lastmod per page (live server dates are all the upload date). Then: app/robots.js lists both sitemaps, remove docs loop from app/sitemap.js, delete lib/docsRoutes.js, submit in Search Console. Plan B: dev sends {path: date} list | lib/docsRoutes.js, app/sitemap.js, app/robots.js | |
| [w] | L6 | All 13 tutorials × 29 langs show `<time>` in build. **Ask Iván for the 4 URLs** | | |
| [ ] | M28/H17 | Re-measure INP/LCP after upload (231 ms / 3.9 s real users; target 200 ms / 2.5 s). Sign-up path on phones = auth modal | PageSpeed / CrUX | |

## Waiting on others (code ready to change once answer comes)

| | ID | Who | What we do after | Status |
|---|---|---|---|---|
| [x] | M43 | — | "AI app builder" → "AI platform" in home meta description (layout.metaDesc, 26 langs, all ≤160) + `llms.txt`; glossary row "AI platform" added (app builder = competitors only). Also it porta→porti (Lei), ro "dvs.." fixed | uncommitted |
| [x] | M44 | — | LiveAgent chat now loads only after "Accept" (lib/consent.js loadConsentedScripts; removed from app/layout.js); "Decline" after Accept clears La* cookies. Banner text still says analytics only: decide new copy | uncommitted |
| [w] | M38 | Marketing | Confirm forms (es tú, it Lei, ro dvs.) if they want other | |
| [w] | L31 | Marketing | One term per concept in es + pt, then replace | |
| [x] | M32 | — | 7 claims fixed, 29 langs (user approved wording): home harden "39 checks in nine areas"; vibe-coding blog drift (helps stay true), point-assistant column no "Reactive" (each tool's own scanner), security "runs inside the build loop" (card+table); One Spec blog heading "Example", MCP "keeps every agent on the same spec" (es now tú there); turn-ideas "delivered faster" | uncommitted |
| [w] | H25, M31 | Legal | es terms/privacy missing parts; 6 points in privacy/terms | |

## Not this repo (pass on, track only)

- **Docs repo:** H12 (billing/settings/workspace describe $25 subscription), H14 (ecosystem_integration "send back" ×6), M41 (Copilot steps gone from mcp_vscode), M34, L14 (8 short pages), L15 (3 of 11 proofreading), L20 (publication date 82 pages), L25 (breadcrumb on /docs/onboarding/), L29 ($50 = 1,000 credits not 1,100), Rocket "by 2026-12-31" in docs menu.
- **Ops:** H19 GoDaddy, M3 think4ever.ai (cert, www, redirects), M7 Sucuri logs, L10 firewall cache (optional), L18 portal robots.txt.
- **Play Console:** H20 data safety form.

## Log

| Date | Done | Commit |
|---|---|---|
| 2026-12-30 | Plan written from 29 Dec recheck | — |
| 2026-12-30 | Phase 2: M42, M27, M36, M38 (es+it), L33; M29 → ops, L34 → docs, L6 + ro M38 → ask Iván. i18n:check, test:scripts, build OK | 1263ec4, b81b053, 4f602de, f59631b, abfbfc3 |
| 2026-12-30 | Phase 0 code: H21 future tense back, M33 FAQ 90 credits, L32 sitemap; build OK | 5f44a14, 6408914 |
