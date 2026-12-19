import assert from "node:assert/strict";
import { test } from "node:test";
import {
  compareMarkdown,
  compareTree,
  dateMatches,
  markdownSeoLengthIssues,
  missingFromGroups,
  redirectLangGroups,
  seoLengthIssues,
  showcaseSeoLengthIssues,
} from "./lib/i18nChecks.mjs";
import { localePath, resolveLang, NON_DEFAULT_LANGS } from "../lib/i18n/config.js";

test("a faithful translation has no dictionary issues", () => {
  const en = { a: "Hi {name}", list: [{ t: "**One** two" }], url: "/images/x.png", unit: "/month" };
  const es = { a: "Hola {name}", list: [{ t: "**Uno** dos" }], url: "/images/x.png", unit: "/mes" };
  assert.deepEqual(compareTree(en, es), []);
});

test("reports missing, stale, empty, placeholder and locked-value problems", () => {
  const en = { a: "Hi {name}", b: "x", c: "**bold**", d: "https://think4ever.com/", list: [1, 2] };
  const other = { a: "Hola", c: "negrita", d: "https://example.com/", list: [1], extra: "z", b: " " };
  const issues = compareTree(en, other).join("\n");
  for (const expected of ["placeholders differ: a", "empty value: b", "bold** markers differ: c",
    "must not change: d", "array length differs", "stale key (not in en): extra"]) {
    assert.ok(issues.includes(expected), `expected "${expected}" in:\n${issues}`);
  }
  assert.ok(compareTree({ a: "x" }, {}).includes("missing key: a"));
});

const EN_MD = `---
title: "Hello"
description: "Desc"
date: "April 05, 2026"
image: "/images/a.jpg"
---
<p class="x">Read <a href="/blog/a/">this</a>.</p>
[docs](/docs/x/)
\`\`\`js
code()
\`\`\`
`;

test("markdown: localized links and translated date are accepted", () => {
  const es = EN_MD.replace('"Hello"', '"Hola"').replace('"April 05, 2026"', '"05 de abril de 2026"')
    .replace("Read", "Lea").replace('href="/blog/a/"', 'href="/es/blog/a/"');
  assert.deepEqual(compareMarkdown(EN_MD, es, { lang: "es", dateLocale: "es-ES" }), []);
});

test("markdown: changed tags, image, date and code are reported", () => {
  const bad = EN_MD.replace('class="x"', 'class="y"').replace("/images/a.jpg", "/images/b.jpg")
    .replace('"April 05, 2026"', '"10 de agosto de 2026"').replace("code()", "codigo()");
  const issues = compareMarkdown(EN_MD, bad, { lang: "es", dateLocale: "es-ES" }).join("\n");
  for (const expected of ["HTML tags", "image must match", "date", "code blocks differ"]) {
    assert.ok(issues.includes(expected), `expected "${expected}" in:\n${issues}`);
  }
});

test("dateMatches accepts the same date in the target locale only", () => {
  assert.ok(dateMatches("2026-10-08", "2026-10-08", "fr-FR"));
  assert.ok(dateMatches("March 28, 2026", "28 de marzo de 2026", "es-ES"));
  assert.ok(!dateMatches("March 28, 2026", "29 de marzo de 2026", "es-ES"));
});

test("redirect groups must list every language", () => {
  const groups = redirectLangGroups("RewriteRule ^((?:es|fr)/)?blog/x$ /$1y\nRewriteRule ^(es|fr)/pricing/?$");
  assert.deepEqual(groups, [["es", "fr"], ["es", "fr"]]);
  assert.deepEqual(missingFromGroups(groups, ["es", "de"]), ["de", "de"]);
});

test("config helpers: prefixes only enabled non-default languages", () => {
  assert.equal(localePath("en", "/blog/"), "/blog/");
  assert.equal(localePath(NON_DEFAULT_LANGS[0], "/blog/"), `/${NON_DEFAULT_LANGS[0]}/blog/`);
  assert.equal(localePath("xx", "/blog/"), "/blog/");
  assert.equal(resolveLang("xx"), "en");
});

test("search lengths: dictionary titles and descriptions over the limit are reported", () => {
  const dict = { page: { metaTitle: "t".repeat(60), metaDesc: "d".repeat(161) }, stories: { a: { metaTitle: "t".repeat(61) } } };
  assert.deepEqual(seoLengthIssues(dict), [
    "page.metaDesc is 161 characters (max 160)",
    "stories.a.metaTitle is 61 characters (max 60)",
  ]);
});

test("search lengths: seoTitle/seoDescription win over the visible text and stay optional", () => {
  const long = EN_MD.replace('"Hello"', `"${"t".repeat(80)}"`);
  const short = long.replace("description:", 'seoTitle: "Short"\ndescription:');
  assert.equal(markdownSeoLengthIssues(long).length, 1);
  assert.deepEqual(markdownSeoLengthIssues(short), []);
  assert.deepEqual(compareMarkdown(long, short, { lang: "es", dateLocale: "es-ES" }), []);
});

test("search lengths: a showcase override replaces a long summary", () => {
  const app = { slug: "x", text: { en: { summary: "s".repeat(170) } } };
  assert.equal(showcaseSeoLengthIssues(app, "en", {}).length, 1);
  assert.deepEqual(showcaseSeoLengthIssues(app, "en", { x: { en: "short" } }), []);
});
