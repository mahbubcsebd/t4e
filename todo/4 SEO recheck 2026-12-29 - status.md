# SEO recheck (Iván, 28 Dec 2026) — status on 29 Dec 2026

Short answer: **not everything is fixed.** All work that can be done in this repo *now* is done and committed
(branch `production`, last commit `64b613d`). The rest is blocked by upload, a date, another repo, ops, or an approval.

## Summary

| Group | Count | Items |
|---|---|---|
| Done in repo (committed) | 28 | H18, H20, H21*, H22*, H23, H24, H26, M17, M19, M21, M23, M24, M25, M27, M29, M30, M33, M36, M37, M38, M39, M40, L16, L21–L25, L27, L28, L30, L1, L17, L20 |
| Done in repo, **not on think4ever.com yet** | all of the above | Live site is still the old build. Upload `out/` first |
| Partly done | 2 | M28 (INP: memoized, needs re-measure after upload), M20 (page text done, wording waits for Product) |
| Needs a date | 1 | H21 rest: Anything tutorial dates (hosting 2027-01-04, data 2027-03-04) and menu "by 2027-01-04" (M11). Rocket part is done |
| Waiting for Legal | 4 | H25, M26, M31, M9 |
| Waiting for Marketing / Product | 5 | M32, M35, L31, H16, M20 details |
| Other repos / ops | ~25 | docs repo (H12, H14, H22 docs part, M16, M18, M22, M34, L14–L29), ops (H17, H19, M3, M7, L10, L18) |

\* H21: Rocket part done, **upload only on/after 2027-01-01** (text says Rocket closed). H22: repo part done; docs part (mcp_claude_code, think_mcp) is in the docs repo.

## Done 29 Dec (this session)

| ID | What | Commit |
|---|---|---|
| H24 | Spanish Rocket guide wording (+ usted→tú slips in same file) | 6bf81a2 |
| H23, M23, M30, L28 | `.htaccess`: old docs `.html` and no-`/docs/` redirects, HSTS 180 d, Referrer-Policy | 26da006 |
| M39 | 7 wrong es/pt translations | 87e71b3 |
| L30 | pt design-to-code title, unique marketplace titles (pt, ja) | 0731372 |
| M36 | Joined words in ru + vi headings (`lib/i18n/spaceBefore.js`) | 8fdc2f9 |
| M37 | "More customer stories" translated on 4 story pages (`RelatedStories.jsx`) | 97ff123 |
| L24 | "Customer stories" menu/footer, removed English aria-label, hu/hy image alts | 98904e1 |
| L22 | Blog search `aria-label` in page language | 0e08202 |
| L23 | /price/ FAQ JSON-LD "See ." fixed | e0f732a |
| L27 | Aria-labels on 9 numbered source links | a178517 |
| M27 | Localized hrefs on /customers/ and /contact-us/ | 67d0c4c |
| M29 | 404 page: search, language-aware | 80d5d33 |
| M33 | "Publish the app" step (Lovable, Emergent), 90 credits (Rocket), 29 langs | f117b4e |
| M40 | Leftover English in 2 es blog articles | b0e2d66 |
| H26 | LGPD removed from pt hardening blog + tutorial (matches English) | 28e5ecc |
| H21 | Rocket "closed" (past tense): tutorial 29 langs, menu description 29 dictionaries + Header.jsx, compare note 29 langs | 1ae6a2e |
| M38 | One form of address: es tú (4 slips), it Lei, ro dvs.; quoted AI prompts stay tú | 51bb4a1, 2e578a8, 81e9ce8 |
| L25 | BreadcrumbList on blog, tutorials, compare | e14760e |
| L21 | Featured story button wraps at 360 px | 12c6b8d |
| H22 (repo) | Token from env variable, not committed `.mcp.json` | 5b243e4 |
| M28 (partly) | Auth modal context memoized, modal opens in transition | 91d7a2e |
| L6, L7 | No change needed (dates shown; no skipped headings) | — |

Earlier (23–24 Dec, also not live yet): H18, H20, M17, M19, M20 (page part), M21, M24, M25, L1, L16, L17, L20.

## Still open

### Needs a date
- **H21 rest:** Anything tutorial dates (2027-01-04 hosting, 2027-03-04 data) and menu "by 2027-01-04" (M11). Rocket part is done (compare page keeps the Rocket column, note says closed).

### Waiting for approval
- **Legal:** H25 (es terms/privacy missing parts), M26 (consent before PostHog), M31 (privacy/terms wording), M9
- **Marketing:** M32 (contradictions, "10× velocity"), M35 ("Grok Build (formerly Cursor)"), L31 (one term per concept in es/pt), H16
- **Product:** M20 ("in transit + at rest", provider sentence), M34, server address
- Note: es price page/compare/white paper still write "1,000 créditos" (not in M39, no style rule).

### Not this repo
- **Docs repo:** H12, H14, H22 (docs part), M16, M18, M22, M34, L1 (partly), L14, L15, L16 (docs part), L17, L19, L20, L21, L26, L29
- **Ops:** H17 (sign-up speed on phones), H19 (GoDaddy auto-renew + certificate before 2027-02-05), M3 (think4ever.ai), M7 (Sucuri logs), L10, L18

## Next steps (in order)
1. Wait until 2027-01-01 (H21 text). Confirm H19 (domain + certificate renewal) — HSTS is now 180 days.
2. Build + upload `out/` incl. hidden `.htaccess`; delete old `/images/blog/blog-1-img-2.jpg` on the server.
3. After upload check: ru/vi/ja/ko home + Why headings, customer story pages, /price/ FAQ JSON-LD, redirects (`curl -I` on old docs `.html` URLs), 404 page.
4. Re-measure INP (M28) in PageSpeed/CrUX.
5. After 2027-01-04 / 2027-03-04: Anything dates (+ M11).
6. Send waiting items to Legal / Marketing / Product; hand docs list to docs repo owner.
7. Ask Iván for a new recheck after upload (live score was 35 of 96 pass, based on old site).

Full task list with owners: `todo/3 SEO recheck 2026-12-28 - what to do.md`.
