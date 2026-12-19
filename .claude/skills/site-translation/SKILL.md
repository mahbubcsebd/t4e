---
name: site-translation
description: Translate the Think4Ever website (dictionaries, What's New, customers, showcase, blog and tutorial markdown) into a site language, add a new language, or sync translations after English copy changes. Use for ANY task that adds or edits user-visible text, adds a language, or touches i18n files (dictionaries/, content/blog/<lang>/, content/tutorials/<lang>/, content/whats-new/, lib/i18n/).
---

# Site translation (Claude and Gemini share these rules)

Every agent follows this file exactly, so all languages read as one product. Read it fully before any translation or i18n edit. Also read:

- `references/glossary.md`: terms you keep in English, and fixed translations. Always use it.
- `references/style.md`: the section for your target language (register, punctuation, formats).
- `references/checklist.md`: every file a language needs, in order.

## Languages

The single source of truth is `lib/i18n/config.js` (`LOCALES`). Never hardcode a language list or an `=== "es"` check anywhere else.

| code | language | script | dir | status |
|---|---|---|---|---|
| en | English | Latin | ltr | source |
| es | Spanish | Latin | ltr | live |
| fr de it id tr vi pt da sv fi | French, German, Italian, Indonesian, Turkish, Vietnamese, Portuguese (Brazil), Danish, Swedish, Finnish | Latin | ltr | planned |
| bg | Bulgarian | Cyrillic | ltr | planned |
| uk | Ukrainian | Cyrillic | ltr | live |
| ro | Romanian | Latin | ltr | live |
| ja ko | Japanese, Korean | CJK | ltr | planned |
| ar | Arabic | Arabic | **rtl** | planned (last) |
| nl | Dutch | Latin | ltr | live |
| hi | Hindi | Devanagari | ltr | live |
| hu | Hungarian | Latin | ltr | live |
| ms | Malay | Latin | ltr | live |
| fil | Filipino | Latin | ltr | live |
| hy | Armenian | Armenian | ltr | live |

## Hard rules

1. **Source is always English** (`dictionaries/en.json`, `content/*/en/`). Never translate from Spanish or from another translation.
2. **Change values only.** Keep these byte-identical:
   - JSON keys
   - `{placeholders}` and `{{placeholders}}`
   - `**bold**` markers (the bold word must still be the matching word)
   - HTML tags and attributes, `class="..."` values
   - URLs, emails, file paths, code, inline `code`
   - markdown structure, frontmatter keys
3. **Write for a native B2B reader.** Translate meaning, not word by word. Natural sentences. Never leave any English except glossary keep-terms.
4. **Use the register set in style.md** for each language (es = informal tú). Be consistent inside a file.
5. **Glossary terms are fixed.** Never invent a new translation for a glossary term. If a term is missing, add it to the glossary for ALL planned languages in the same task, then use it.
6. **Keep UI strings short.** Buttons, menu items, badges and tabs: at most about 130% of the English length. Shorten wording, never truncate.
7. **Never machine-dump.** Re-read every batch as a native editor would before saving: grammar, gender/agreement, consistent terms, no literal calques.
8. **One language per task/branch**, and work in batches: one dictionary top-level section or one markdown file at a time. Run the check after each batch.
9. **Do not touch other languages' files**, except when syncing an English change (see workflow C).
10. **Never commit or push** unless the user asks.

## Markdown (blog and tutorials)

Files: `content/blog/<lang>/<slug>.md` and `content/tutorials/<lang>/<slug>.md`. Use the same file name (slug) as English. Never translate slugs.

Frontmatter:

| field | rule |
|---|---|
| title, description | translate (shown on pages and cards, any length) |
| seoTitle, seoDescription | search results only. Needed when title is over 60 or description over 160 characters in that language, so keys may differ per language. i18n:check enforces both limits, also for dictionary metaTitle/metaDesc. Showcase: lib/showcase/seoDescriptions.js |
| date | blog: the English date written in the target language's long format ("March 28, 2026" → "28 mars 2026"); the check accepts only that same day. tutorials: copy the ISO value unchanged |
| readTime | translate the unit only ("5 min read" → "5 min de lecture") |
| category | translate if English is a plain word; keep product names |
| author, image, hideThumbnail, unlisted | copy unchanged |

Body:
- Keep every HTML tag, class and attribute exactly. Translate the text between tags only.
- Image `alt`/`title` attributes: translate.
- Internal links:
  - If the target page exists in the language, point to `/<lang>/...`.
  - Otherwise use the English path.
  - Never link to `/en/`.
- UI labels the reader must click in the Think4Ever app (for example **Upload a ZIP**, **Connect a repository**) stay in English when the app UI is English. Add the translation in parentheses once if that helps: `**Upload a ZIP** (subir un ZIP)`.
- Japanese/Korean: no extra spaces between words; use full-width punctuation per style.md.

## Workflows

### A. Add a new language
Follow `references/checklist.md` top to bottom. Order:
1. config entry with `enabled: false`
2. dictionary
3. What's New
4. customers and showcase files
5. blog
6. tutorials
7. check
8. build
9. visual check
10. `enabled: true`

### B. Translate or finish part of a language
Run `npm run i18n:check -- <lang>` first. Translate exactly what it lists (missing keys, missing files), batch by batch, then run it again.

### C. English copy changed (any task that edits English text)
Update the same keys/sections in **every enabled language** in the same task, following these rules. If you cannot translate one language well, report which keys are pending. Never silently leave English in another language.

## Done means verified

1. `npm run i18n:check -- <lang>` exits 0. That means:
   - no missing, extra or empty keys
   - placeholders and HTML match
   - every md file exists
2. `npm run build` passes. `out/<lang>/` has the pages, and `<html lang dir>` is correct.
3. Visual check (`npm run dev`): `/<lang>/`, `/<lang>/price/`, one blog post, one tutorial. Look for:
   - no tofu boxes, no overflowing buttons, no layout breaks
   - the language switcher keeps the path
   - Arabic: layout mirrored, arrows flipped, numbers readable
4. Report to the user:
   - what was translated
   - any glossary additions
   - anything pending, as a list
