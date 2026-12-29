# SEO recheck 2026-12-28 — what we still have to do

Source: `todo/1 Developer task list (1).pdf` + `todo/Think4Ever SEO recheck 2026-12-28.pdf` (Iván, 28 Dec 2026).
Live score: 35 of 96 pass, 9 partly done, 51 open, 1 cannot check.

**Key point:** the recheck says *"No page of the site changed between 2026-12-27 and 2026-12-28"*.
Our work from 23–24 Dec is committed (and on Vercel) but **not uploaded to think4ever.com**, so the
report still counts it as open. Step 1 = build + upload `out/` (incl. `.htaccess`).

Legend: **[repo]** this Next.js repo · **[docs]** separate docs repo · **[ops]** hosting/DNS/portal/accounts · **[wait]** needs someone's approval first

---

## 0. Deadlines

| When | Task |
|---|---|
| Now | Build + upload to think4ever.com (closes H18, H20 page, M17, M19, M20, M21, M24, M25, L16 …) |
| Before 2026-12-31 | **H24** Spanish Rocket guide wording |
| On 2027-01-01 | **H21** Rocket text to past tense (menu, tutorial, compare page) |
| After 2027-01-04 / 2027-03-04 | **H21** Anything tutorial: hosting date / data date |
| Before 2027-02-05 | **H19** domain + certificate renewal (GoDaddy) |

## 1. Done in repo, waiting for upload to .com

Recheck still shows these open only because the live site is old. After upload, check each "Done when".

- [ ] H18 blog picture with Sunil's email → new `blog-1-img-2-v2.jpg`, old file deleted. Also delete old file **on the server** (upload does not remove it).
- [ ] H20 /apps/ Android data line matches privacy policy (Play Store form = by hand, [ops])
- [ ] M17 two Spanish articles translated
- [ ] M19 risky claims rewritten (29 langs)
- [ ] M20 security page "Data handling" section ([wait] Product: "in transit + at rest", provider sentence)
- [ ] M21 "bring your own AI key" on home + /price/
- [ ] M24 Rocket facts same on compare page + tutorial
- [ ] M25 "Think4Ever is…" sentence on home + FAQ
- [ ] L16 Think4Ever spelling (site part)
- [ ] L1 sitemap lastmod for docs (DOCS_LASTMOD), L17 blog JPGs, L20 image on blog + compare page

## 2. High — open, in this repo

- [x] **H24** [repo] DONE 29 Dec (commit 6bf81a2, + usted slips fixed in same file) — `content/tutorials/es/move-your-rocket-app-to-think4ever.md` — wrong sentences still in file:
  - "No espera a la última semana… aunque lo mueve" → "No esperes a la última semana. Exporta ahora tu código de Rocket, aunque lo muevas más adelante"
  - "necesitas un nuevo hogar" → "necesita un nuevo hogar"
  - "mantener/trasladar tus aplicaciones" → "sus aplicaciones"
  - "Tu dirección y tu clave … en tu sitio" → "Su dirección y su clave … en su sitio"
- [x] **H21** [repo] DONE 29 Dec (commit 1ae6a2e; Rocket part, 29 langs: tutorial, menu, compare note, llms.txt). **Upload only on/after 2027-01-01** (text says Rocket closed). Still open below: Anything dates (after 2027-01-04 / 2027-03-04), M11 menu date:
  - menu desc "publish it by 2026-12-31" (`dictionaries/*.json`, all langs) → remove date / say closed
  - Rocket tutorial (all langs): "Rocket closed on December 31, 2026"; remove "Until Dec 31 you can still export" + "Export now"; say: use saved ZIP/GitHub repo, else Path 3
  - /resources/compare-ai-app-builders/: mark Rocket closed or remove column (then fix "seven products" / "six app builders")
  - Anything tutorial: hosting date after 2027-01-04, data date after 2027-03-04; menu "by 2027-01-04" too (M11)
- [x] **H23** [repo `public/.htaccess`] DONE 29 Dec (commit 26da006; generic rule) — 71 old `/docs/*.html` copies still open (6 show revoked token). Generic 301 `docs/X.html → /docs/X/` (today only onboarding + production_hardening). Ask hosting to delete the old .html files.
- [x] **H22** [repo DONE 29 Dec, commit 5b243e4; docs part open] stop telling teams to commit `.mcp.json` with token. Ours: `/tutorials/how-to-design-in-think/` (all langs) — say token comes from env variable, each person makes own. Docs: mcp_claude_code, think_mcp.
- [ ] **H25** [repo][wait Legal] /es/terms-and-conditions/ and /es/privacy-policy/ miss parts of English (list in PDF p.3).
- [x] **H26** DONE 29 Dec (LGPD removed, matches English; Legal can re-add) [repo] remove LGPD from `content/blog/pt/from-prototype-to-production-think4ever-hardening.md` and `content/tutorials/pt/make-vibe-coded-applications-production-ready.md` (or Legal confirms).
- [ ] H12 (partly) [docs] /docs/portal/settings/ + /docs/portal/workspace/ still describe subscriptions.
- [ ] H14 [docs] /docs/ecosystem_integration/ "send back" Client Secret.
- [ ] H17 [ops/portal] sign-up page speed on phones.
- [ ] H19 [ops] GoDaddy auto-renew + card; certificate renew.

## 3. Medium — open

### This repo
- [x] **M23** [.htaccess] DONE 29 Dec (commit 26da006) — 301 `/docs/manual_X.html → /docs/X/` (6 URLs: analyze_code, ecosystem_integration, introduction, production_hardening, think_api, think_mcp)
- [x] **M30** [.htaccess] DONE 29 Dec (commit 26da006; generic: redirect when docs/X/index.html exists, covers all 76) — ~20 (report says 76) old addresses without `/docs/` → `/docs/X/` (gap_analysis, business_rules, concept_summary, mcp_code_quality, portal/*, integration_maps, project_plan, introduction, technical_diagrams, production_hardening, dev/generating_concepts, requirements, concept, requirements_gap_analysis, screen_look_check); `/es/portal/support/` → docs support page
- [~] **M26** PARTLY 29 Dec (uncommitted, build OK): consent banner in 29 langs; `t4e-analytics.js` loads only after Accept, everyone asked, footer "Cookie settings" reopens. Still waiting: Legal (which regions may skip, privacy policy cookie text), PostHog owner (session recording?), portal copy needs same gate
- [x] **M27** DONE 29 Dec (uncommitted, build OK; the other ~100 links were already fixed earlier) 150 links in 25 translations open English page: /security/→/contact-us/, /design-to-code/→/customers/, marketplace blog→/marketplaces/, compare page→home, /price/, hardening blog. Use `localePath`.
- [~] **M28** PARTLY (91d7a2e) 29 Dec (no Chrome recording possible here): AuthModalContext value was a new object every render, so Header + hero re-rendered on every provider update; now memoized, and modal mount runs in startTransition so the tap paints first. Re-measure INP in PageSpeed/CrUX after upload; if still >200 ms, record menu tap in Chrome Performance.
- [ ] **M29** 404 page (all langs): logo, menu, search, home link; keep 404 status. (Docs 404 = [docs])
- [ ] **M31** [wait Legal] privacy policy: retention, customer code, AI providers, ad partners; terms: credits, Marketplace, "exclusively"
- [ ] **M32** [wait Marketing] contradictions: home "Nine checks beyond security"; vibe-coding blog ("drift", "mandatory gate", Lovable "Reactive"); One Spec blog ("guarantees", "simulated session logs" under "Real-World"); turn-ideas blog "10× velocity" — all langs
- [ ] **M33** Lovable + Emergent tutorials: add "publish the app" step; Rocket tutorial: add 90 credits/month per project
- [ ] **M35** [wait Product+Marketing] "Grok Build (formerly Cursor)" — start with home, /integrations/, /design-to-code/ (+ docs mcp_cursor) in all langs; 96 titles/descriptions mention Cursor
- [x] **M36** DONE 29 Dec (commit 8fdc2f9) joined words in headings: 13 Russian pages + Vietnamese home (e.g. "проекта,к которому", "Как этоработает", "xây dựnggì?"). Not in dictionary text → likely heading title + highlight span rendered without a space. Check heading component.
- [x] **M37** DONE 29 Dec (commit 97ff123) "More customer stories" cards English on all 4 customer pages in 25 langs → use translated text from `lib/i18n/customers/{lang}.js`
- [x] **M38** DONE 29 Dec (es tú 51bb4a1, it Lei 2e578a8, ro dvs. 81e9ce8; native review wanted; quoted AI prompts left in tú). Old note: one address form per lang (es tú/usted on 20 of 53 pages, it, ro). Start /es/price/ title "paga por lo que usas" + H1 "que teme tocar"
- [x] **M39** DONE 29 Dec (uncommitted) seven wrong translations (exact fixes in PDF p.11):
  - pt anything tutorial "continuam acessíveis…" → "não são movidos: ficam onde seus links apontam hoje"
  - pt compare "3,000 créditos" → "3.000 créditos" (`lib/compare/pt.js`)
  - pt whats-new "e vire um conceito" → "e transforme-a em um conceito"
  - es add-co-developers "Sus créditos" → "Tus créditos"
  - es hardening blog "codificación vibratoria" → "vibe coding"
  - es /marketplaces/ "Control de acceso, eliminado…" → "Acceso bajo tu control, que se elimina automáticamente cuando termina el contrato"
  - es /code-to-design/ "Acceso al repositorio de revisión" → "Revisa el acceso al repositorio"
- [ ] **M40** finish Spanish: `es/blog/think4ever-turn-ideas-into-integrated-systems-instantly` + `es/blog/architecture-first-agentic-development-with-think4ever` (English titles, sentences, table cells)

### Not this repo
- [ ] M3 [ops] think4ever.ai: one server, cert, www DNS, redirect every path
- [ ] M7 [ops] Sucuri logs for search/AI bots
- [ ] M16 [docs] "Production Hardening" menu link → /docs/production_hardening/
- [ ] M18 [docs] analyze_code, ecosystem_integration, think_api scroll sideways at 390 px
- [ ] M22 [docs] `inert` on closed phone menu
- [ ] M34 [docs][wait Product] six descriptions vs product (also /apps/ "Run Think4Ever locally" / "paid plans" = **[repo]**)

## 4. Low — open / partly done

### This repo
- [x] L6 (no change: dates already shown) show publication date visibly on 4 tutorials
- [x] L7 (no change: no skipped levels in out/ English pages) 26 of 136 English pages skip a heading level
- [x] DONE 29 Dec (12c6b8d) L21 /customers/ 367 px at 360 px screen — link "Read the EY Caribbean story" must wrap
- [x] L22 DONE 29 Dec (commit 0e08202) blog search box `aria-label` in page language (26 langs)
- [x] L23 DONE 29 Dec (commit e0f732a) /price/ FAQPage JSON-LD answer "Can I use my own coding tools?" ends "See ." → include link text
- [x] L24 DONE 29 Dec (commit 98904e1) "Customer stories" in menu/footer (25 langs), "Expand question" aria label, tutorial image alts in hu + hy
- [x] DONE 29 Dec (e14760e) L25 BreadcrumbList on 13 blog articles, 13 tutorials, compare page (+ getting-started = docs)
- [x] L27 DONE 29 Dec (commit a178517) nine number-only source links in Living Blueprint blog → `aria-label` with source name, all langs
- [x] L28 [.htaccess] DONE 29 Dec (commit 26da006) — HSTS `max-age` ≥ 15552000 (180 d); add `Referrer-Policy: strict-origin-when-cross-origin`
- [x] L30 DONE 29 Dec (commit 0731372) pt /design-to-code/ title ends "T4E" → Think4Ever (`dictionaries/pt.json`); pt + ja /marketplaces/ and marketplace blog share one title → make unique
- [ ] L31 [wait Marketing] one translation per term (living blueprint, production hardening, build, roles) in es + pt

### Not this repo
- [ ] L1 (partly) [docs] 83 sitemap entries without lastmod (check after upload)
- [ ] L10 [ops] optional short cache at firewall
- [ ] L14 [docs] 8 short docs pages
- [ ] L15 (partly) [docs] 5 of 11 proofreading fixes
- [ ] L16 (partly) [docs] 18 misspellings on 5 docs pages
- [ ] L17 [docs] 24 docs images > 500 KB → WebP
- [ ] L18 [ops/portal] real robots.txt on portal
- [ ] L19 [docs] three writer's notes
- [ ] L20 [docs] datePublished on 82 docs pages
- [ ] L21 [docs] /docs/mcp_overview/ 362 px
- [ ] L26 [docs] duplicate heading ids on 4 pages
- [ ] L29 [docs] five small docs fixes

## 5. Waiting on other people

- Legal: H25, H26, M26, M31, M9
- Marketing: H21 (confirm closure), M32, M35, M38, L31, H16; get other sites to write about Think4Ever
- Product: M20 details, M34, M35, server address
- PostHog owner: is session recording on? (M26)
- GoDaddy / hosting: H19 domain + certificate
- Sucuri: logs (M7)

## 6. Suggested order for us

1. Build + upload current `production` → .com (and delete old `blog-1-img-2.jpg` on server).
2. H24 (Spanish Rocket) — today/tomorrow.
3. .htaccess batch: H23 + M23 + M30 + L28.
4. Quick translation fixes: M39, L30, H26 (if Legal OK), M36, M37, L24, L22, L23, L27.
5. 2027-01-01: H21 (+ M11 menu dates).
6. Bigger: M27, M29, M33, M40, L25, L6, L7, L21, M28.
7. Waiting items when answers come.
