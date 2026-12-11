# Checklist: add language `<xx>`

Work on a branch `i18n/<xx>`. Tick each step in your report.

Prerequisite: Phase 0 of the i18n plan is merged.
- `lib/i18n/config.js` exists.
- No file hardcodes a language list.
- `npm run i18n:check` exists.

If it is not merged yet, stop and tell the user.

## 1. Config
- [ ] `lib/i18n/config.js`: entry for `<xx>` exists with `enabled: false`.
  - Check `htmlLang`, `dateLocale`, `dir` (`rtl` for ar only), `flag` (country code or null) and `font`.

## 1b. Wiring (one line each; `npm run i18n:check -- <xx>` reports any you miss)
- [ ] `lib/i18n/dictionaries.js`: `import <xx> from "@/dictionaries/<xx>.json"` + map entry.
- [ ] `context/lang/<xx>.jsx`: copy `context/lang/es.jsx`, change the import and `lang`.
- [ ] `lib/i18n/providers.js`: import it and add `<xx>` to `LANG_PROVIDERS`.
- [ ] `lib/i18n/customers/index.js` and `lib/i18n/showcase/index.js`: import + map entry.
- [ ] `lib/whatsNew.js`: import `content/whats-new/<xx>.json` + `CONTENT` entry.
- [ ] Font: if `font` is not `latin`, add its loader to `lib/i18n/fonts.js` (`LANG_FONTS`, template in the file).
- [ ] Redirects need nothing: `.htaccess` and `vercel.json` already list every planned code.
- [ ] ar only: check `left-`/`right-` positioning and directional icons (add `rtl:rotate-180` to arrows/chevrons). Spacing and text alignment already use logical classes (`ms-`/`me-`/`ps-`/`pe-`/`text-start`/`text-end`).

## 2. UI text
- [ ] `dictionaries/<xx>.json`: copy the key structure of `en.json`, then translate every value.
  - Work one top-level section per batch, then run `npm run i18n:check -- <xx>`.
  - Page meta (`*Page.metaTitle` / `metaDesc`, `layout.metaTitle` / `metaDesc`): metaTitle at most 60 chars, metaDesc 120-160 chars.
- [ ] `content/whats-new/<xx>.json`: same structure as `en.json`. Translate text, keep ids, dates and links.
- [ ] `lib/i18n/customers/<xx>.js`: customer stories.
- [ ] `lib/i18n/showcase/<xx>.js`: showcase copy.
- [ ] `lib/showcase/apps.js`: add the `<xx>` text entry for every app.

## 3. Long content
- [ ] `content/blog/<xx>/<slug>.md` for every file in `content/blog/en/`.
- [ ] `content/tutorials/<xx>/<slug>.md` for every file in `content/tutorials/en/`, including `unlisted` ones. Copy `unlisted: true` unchanged.
- One file per batch, then run the check.

## 4. Verify
- [ ] `npm run i18n:check -- <xx>` exits 0.
- [ ] Set `enabled: true` in config.
- [ ] `npm run build` passes.
- [ ] `out/<xx>/` has every static page, and `out/<xx>/blog/<slug>/` and `out/<xx>/tutorials/<slug>/` exist for every translated file.
- [ ] `out/<xx>/index.html` has `<html lang="<htmlLang>"` (and `dir="rtl"` for ar).
- [ ] `out/sitemap.xml` lists `/<xx>/` URLs. Pages have hreflang alternates for `<xx>`.
- [ ] `npm run dev` visual check:
  - `/<xx>/`, `/<xx>/price/`, one blog post and one tutorial
  - the header switcher shows the native name and keeps the path
  - mobile width is 375px
  - fonts render (no tofu)
- [ ] `public/llms.txt`: no change needed unless the user asks for localized entries.

## 5. Report
- Files added
- Glossary terms added
- Open questions, for example terms needing native review
