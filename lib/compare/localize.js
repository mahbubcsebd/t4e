// Builds a language's copy from English + a compact translation file.
// Translation file shape (see lib/compare/es.js):
//   ui: same keys as en.ui | phrases: array aligned with phraseList(en) | summaryPoints, differences,
//   fitNotes, faq: same length as English, same fields.
// Anything misaligned throws at build time, so a broken translation never ships.

import { localePath } from "../i18n/config.js";

const SITE_ORIGIN = "https://think4ever.com";

// Our own pages link to the reader's language (M27); other sites keep their URL.
function localHref(href, lang) {
  if (!href.startsWith(`${SITE_ORIGIN}/`) || href.startsWith(`${SITE_ORIGIN}/docs/`)) return href;
  return localePath(lang, href.slice(SITE_ORIGIN.length));
}

// Canonical, de-duplicated order: capability labels and cells, pricing cells, source link labels.
export function phraseList(en) {
  const seen = new Set();
  const out = [];
  const add = (s) => { if (!seen.has(s)) { seen.add(s); out.push(s); } };
  en.capabilityRows.forEach((r) => { add(r.label); r.cells.forEach(add); });
  en.pricingRows.forEach((r) => { add(r.free); add(r.entry); add(r.model); });
  en.sources.forEach((s) => s.links.forEach((l) => add(l.label)));
  return out;
}

const numbers = (s) => s.match(/[\d$%]+[MK]?/g) || [];
// Every number in the English text must survive (a translation may add one, e.g. a month number in a date).
const keepsNumbers = (en, tr) => numbers(en).every((n) => numbers(tr).includes(n));
const tokens = (s) => (s.match(/\{(?:date|link)\}/g) || []).sort().join("");

function fail(lang, msg) {
  throw new Error(`[compare:${lang}] ${msg}`);
}

function sameShape(lang, name, base, tr, fields) {
  if (!Array.isArray(tr) || tr.length !== base.length) fail(lang, `${name}: expected ${base.length} items`);
  tr.forEach((item, i) => fields.forEach((f) => {
    if (typeof item?.[f] !== "string" || !item[f].trim()) fail(lang, `${name}[${i}].${f} missing`);
  }));
}

export function localize(en, tr, lang) {
  const list = phraseList(en);
  if (!Array.isArray(tr.phrases) || tr.phrases.length !== list.length) {
    fail(lang, `phrases: expected ${list.length}, got ${tr.phrases?.length}`);
  }
  const map = new Map(list.map((p, i) => [p, tr.phrases[i]]));
  list.forEach((p, i) => {
    if (typeof tr.phrases[i] !== "string" || !tr.phrases[i].trim()) fail(lang, `phrase ${i} empty`);
    if (!keepsNumbers(p, tr.phrases[i])) fail(lang, `phrase ${i} numbers differ: "${p}" vs "${tr.phrases[i]}"`);
  });
  Object.keys(en.ui).forEach((key) => {
    const a = en.ui[key];
    const b = tr.ui?.[key];
    if (Array.isArray(a)) {
      if (!Array.isArray(b) || b.length !== a.length) fail(lang, `ui.${key} must have ${a.length} items`);
    } else if (typeof b !== "string" || !b.trim()) {
      fail(lang, `ui.${key} missing`);
    } else if (tokens(a) !== tokens(b)) {
      fail(lang, `ui.${key} placeholders differ`);
    }
  });
  if (tr.ui.metaTitle.length > 60) fail(lang, `metaTitle ${tr.ui.metaTitle.length} chars (max 60)`);
  if (tr.ui.metaDescription.length > 160) fail(lang, `metaDescription ${tr.ui.metaDescription.length} chars (max 160)`);
  sameShape(lang, "summaryPoints", en.summaryPoints, tr.summaryPoints, ["title", "text"]);
  sameShape(lang, "differences", en.differences, tr.differences, ["title", "text"]);
  sameShape(lang, "fitNotes", en.fitNotes, tr.fitNotes, ["title", "text"]);
  sameShape(lang, "faq", en.faq, tr.faq, ["q", "a"]);
  en.faq.forEach((item, i) => {
    if (!keepsNumbers(item.a, tr.faq[i].a)) fail(lang, `faq[${i}] numbers differ`);
  });

  const t = (s) => map.get(s);
  return {
    ...en,
    ui: tr.ui,
    summaryPoints: tr.summaryPoints,
    differences: en.differences.map((d, i) => ({ ...d, ...tr.differences[i] })),
    fitNotes: tr.fitNotes,
    faq: tr.faq,
    capabilityRows: en.capabilityRows.map((r) => ({ label: t(r.label), cells: r.cells.map(t) })),
    pricingRows: en.pricingRows.map((r) => ({ name: r.name, free: t(r.free), entry: t(r.entry), model: t(r.model) })),
    sources: en.sources.map((s) => ({ ...s, links: s.links.map((l) => ({ href: localHref(l.href, lang), label: t(l.label) })) })),
  };
}
