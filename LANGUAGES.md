# Client language list (26) vs site status

Source: client language picker (`t4e-lp-list`). Site source of truth: `lib/i18n/config.js`.
Checked: 2026-12-14.

- [x] = enabled on site
- [ ] = not on site yet (todo)

| # | Done | Code (client) | Site code | Native | English |
|---|------|---------------|-----------|--------|---------|
| 1 | [x] | en | en | English | English |
| 2 | [x] | ar | ar | العربية | Arabic |
| 3 | [ ] | hy | - | Հայերեն | Armenian |
| 4 | [x] | bg | bg | Български | Bulgarian |
| 5 | [x] | zh-CN | zh | 简体中文 | Chinese (Simplified) |
| 6 | [x] | da | da | Dansk | Danish |
| 7 | [x] | nl | nl | Nederlands | Dutch |
| 8 | [ ] | fil | - | Filipino | Filipino |
| 9 | [x] | fi | fi | Suomi | Finnish |
| 10 | [x] | fr | fr | Français | French |
| 11 | [x] | de | de | Deutsch | German |
| 12 | [x] | hi | hi | हिन्दी | Hindi |
| 13 | [x] | hu | hu | Magyar | Hungarian |
| 14 | [x] | id | id | Bahasa Indonesia | Indonesian |
| 15 | [x] | it | it | Italiano | Italian |
| 16 | [x] | ja | ja | 日本語 | Japanese |
| 17 | [x] | ko | ko | 한국어 | Korean |
| 18 | [x] | ms | ms | Bahasa Melayu | Malay |
| 19 | [x] | pt-BR | pt | Português | Portuguese |
| 20 | [x] | ro | ro | Română | Romanian |
| 21 | [x] | ru | ru | Русский | Russian |
| 22 | [x] | es | es | Español | Spanish |
| 23 | [x] | sv | sv | Svenska | Swedish |
| 24 | [x] | tr | tr | Türkçe | Turkish |
| 25 | [x] | uk | uk | Українська | Ukrainian |
| 26 | [x] | vi | vi | Tiếng Việt | Vietnamese |

## Summary
- Client total: **26**
- Done: **24**
- Todo (2): Armenian (hy), Filipino (fil)

## Site-only (not in client list)
- [ ] el Greek (disabled)
- [ ] hr Croatian (disabled)
- [ ] bn Bangla (disabled)

Site total enabled: 24 (extras el, hr, bn are disabled for now; files kept).

## Notes
- Client code `zh-CN` = site `zh`; client `pt-BR` = site `pt` (htmlLang pt-BR).
- Adding a language: follow `.claude/skills/site-translation/SKILL.md`; set `enabled: true` in `lib/i18n/config.js`; run `npm run i18n:check -- <lang>`.
- Update this file (tick the box) after each language goes live.
