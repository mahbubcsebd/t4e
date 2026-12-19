import assert from "node:assert/strict";
import { test } from "node:test";
import {
  duplicates,
  hardeningPageIssues,
  internalPath,
  orphanPaths,
  pageIssues,
  pageWarnings,
  parsePage,
  skippedHeadings,
} from "./lib/seoChecks.mjs";
import { REPORTS, withDays } from "./lib/statsQueries.mjs";
import { parseDays, toTable } from "./lib/statsReport.mjs";

const URL_A = "https://think4ever.com/a/";
const HTML = `<title>A</title><meta name="description" content="d">
<link rel="canonical" href="${URL_A}"><h1>A</h1><a href="/b/?x=1#y">b</a>
<script src="/t4e-analytics.js?v=2"></script>`;

test("a complete page has no issues", () => {
  assert.deepEqual(pageIssues(URL_A, { status: 200, page: parsePage(HTML), robotsHeader: "" }), []);
});

test("reports noindex header, empty page and bad status", () => {
  const issues = pageIssues(URL_A, { status: 200, page: parsePage(""), robotsHeader: "noindex" });
  assert.ok(issues.includes("noindex") && issues.includes("missing title"));
  assert.deepEqual(pageIssues(URL_A, { status: 404 }), ["status 404"]);
});

test("keeps only same-site paths", () => {
  const origin = "https://think4ever.com";
  assert.equal(internalPath("/b/?x=1#y", URL_A, origin), "/b/");
  assert.equal(internalPath("https://example.com/", URL_A, origin), null);
  assert.equal(internalPath("mailto:a@b.co", URL_A, origin), null);
});

test("groups duplicate titles", () => {
  const page = parsePage(HTML);
  assert.equal(duplicates([{ url: "x", page }, { url: "y", page }], "title")[0].urls.length, 2);
});

test("warns about long text, skipped headings and missing or broken structured data", () => {
  const ld = '<script type="application/ld+json">{"@type":"WebPage"}</script>';
  const ok = `<title>${"a".repeat(59)}&amp;</title><h1>A</h1><h2>B</h2>${ld}`;
  assert.deepEqual(pageWarnings({ status: 200, page: parsePage(ok) }), []);
  const bad = `<title>${"a".repeat(61)}</title><h1>A</h1><h3>B</h3>${ld.replace("}", "")}`;
  assert.deepEqual(pageWarnings({ status: 200, page: parsePage(bad) }), [
    "title is 61 characters (max 60)",
    "no structured data",
    "skipped heading level h1 -> h3",
  ]);
  assert.deepEqual(skippedHeadings([1, 2, 3, 2, 3]), []);
});

test("finds pages nothing links to; a self link does not count", () => {
  const pages = [
    { path: "/", links: ["/a/"] },
    { path: "/a/", links: ["/"] },
    { path: "/b/", links: ["/b/"] },
  ];
  assert.deepEqual(orphanPaths(pages), ["/b/"]);
});

test("hardening page needs crawlable checklist text with 3 Observability checks", () => {
  assert.deepEqual(hardeningPageIssues("<h3>Observability (3 checks)</h3><td>Structured logging with levels</td>"), []);
  assert.equal(hardeningPageIssues("<h3>Observability (5 checks)</h3><img>").length, 3);
  assert.deepEqual(hardeningPageIssues(""), ["page not readable"]);
});

test("validates the day range", () => {
  assert.equal(parseDays(undefined), 30);
  assert.equal(parseDays("7"), 7);
  assert.throws(() => parseDays("7; DROP"));
});

test("escapes table cells and fills every day placeholder", () => {
  assert.match(toTable({ columns: ["a"], results: [["x|<y>\nz"]] }), /x\\\|&lt;y> z/);
  assert.equal(toTable({ columns: ["a"], results: [] }), "No data.");
  for (const report of REPORTS) assert.ok(!withDays(report.sql, 7).includes("{days}"));
});
