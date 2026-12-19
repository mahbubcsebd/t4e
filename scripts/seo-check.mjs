// Audits the live site and writes reports/seo-report.md.
// Usage: npm run seo:check [-- --base https://think4ever.com]
// Exits 1 when a marketing page, redirect or internal link is broken.
import { mkdir, writeFile } from "node:fs/promises";
import { duplicates, hardeningPageIssues, internalPath, orphanPaths, pageIssues, pageWarnings, parsePage } from "./lib/seoChecks.mjs";

const SITE = "https://think4ever.com";
const baseIndex = process.argv.indexOf("--base");
const BASE = (baseIndex > -1 ? process.argv[baseIndex + 1] : SITE).replace(/\/$/, "");
const CONCURRENCY = 5;
const TIMEOUT_MS = 20000;
const REDIRECTS = [
  "http://think4ever.com/",
  "http://www.think4ever.com/",
  "https://www.think4ever.com/",
  `${SITE}/index.html`,
  `${SITE}/en/`,
  `${SITE}/en/price/`,
  `${SITE}/pricing/`,
  `${SITE}/marketplace/`,
  `${SITE}/es/marketplace/`,
  `${SITE}/nl/marketplace/`,
  `${SITE}/docs/onboarding.html`,
  `${SITE}/docs/production_hardening.html`,
];

const toBase = (url) => url.replace(SITE, BASE);

async function request(url) {
  try {
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(TIMEOUT_MS) });
    const isHtml = res.headers.get("content-type")?.includes("html");
    const body = isHtml || /\.(xml|txt)$/.test(url) ? await res.text() : "";
    if (!body) await res.body?.cancel();
    return {
      status: res.status,
      body,
      page: isHtml ? parsePage(body) : null,
      robotsHeader: res.headers.get("x-robots-tag") ?? "",
    };
  } catch (error) {
    return { status: `failed (${error.cause?.code ?? error.name})`, body: "", page: null, robotsHeader: "" };
  }
}

async function mapLimit(items, task) {
  const results = [];
  for (let i = 0; i < items.length; i += CONCURRENCY) {
    results.push(...(await Promise.all(items.slice(i, i + CONCURRENCY).map(task))));
  }
  return results;
}

const section = (title, lines) => `## ${title} (${lines.length})\n\n${lines.map((l) => `- ${l}`).join("\n") || "None"}\n`;

const sitemap = await request(`${BASE}/sitemap.xml`);
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) {
  console.error(`No URLs in ${BASE}/sitemap.xml (status ${sitemap.status}).`);
  process.exit(1);
}

const pages = await mapLimit(urls, async (url) => ({ url, ...(await request(toBase(url))) }));
const isDocs = (url) => new URL(url).pathname.startsWith("/docs/");
const marketing = pages.filter((p) => !isDocs(p.url));

const marketingIssues = marketing.flatMap((p) => pageIssues(p.url, p).map((issue) => `${p.url}: ${issue}`));
const warnings = marketing.flatMap((p) => pageWarnings(p).map((w) => `${p.url}: ${w}`));
const orphans = orphanPaths(
  marketing.map((p) => ({
    path: new URL(p.url).pathname,
    links: (p.page?.links ?? []).map((link) => internalPath(link, p.url, SITE)),
  })),
);

const redirectIssues = BASE !== SITE ? [] : (
  await mapLimit(REDIRECTS, async (url) => ({ url, status: (await request(url)).status }))
).filter((r) => r.status !== 301).map((r) => `${r.url}: expected 301, got ${r.status}`);

const [robots, llms] = await Promise.all([request(`${BASE}/robots.txt`), request(`${BASE}/llms.txt`)]);
const fileIssues = [
  robots.status !== 200 && `robots.txt status ${robots.status}`,
  robots.status === 200 && !robots.body.includes("Sitemap:") && "robots.txt has no Sitemap line",
  llms.status !== 200 && `llms.txt status ${llms.status}`,
].filter(Boolean);

// Every internal link and image, with the first page that uses it.
const linkSources = new Map();
for (const p of pages) {
  for (const link of p.page?.links ?? []) {
    const path = internalPath(link, p.url, SITE);
    if (path && !linkSources.has(path)) linkSources.set(path, p.url);
  }
}
const linkResults = await mapLimit([...linkSources], async ([path, source]) => ({
  path,
  source,
  status: (await request(`${BASE}${path}`)).status,
}));
const brokenLinks = linkResults
  .filter((r) => r.status !== 200 && r.status !== 301 && r.status !== 308)
  .map((r) => `${r.path}: ${r.status} (on ${r.source})`);

const inSitemap = new Set(urls.map((u) => new URL(u).pathname));
const missingFromSitemap = [...linkSources.keys()].filter(
  (path) => path.startsWith("/docs/") && path.endsWith("/") && !inSitemap.has(path),
);

const duplicateLines = (field) =>
  duplicates(marketing, field).map((d) => `"${d.value}": ${d.urls.join(", ")}`);

const docs = pages.filter((p) => isDocs(p.url));
const docsCount = (test) => docs.filter(test).length;
const docsSummary = docs.length
  ? [
      `${docs.length} pages in sitemap`,
      `${docsCount((p) => p.status !== 200)} not returning 200`,
      `${docsCount((p) => p.page && !p.page.canonical)} without canonical`,
      `${new Set(docs.map((p) => p.page?.title)).size} unique titles`,
      `${new Set(docs.map((p) => p.page?.description)).size} unique descriptions`,
      `${docsCount((p) => p.page && !p.page.hasAnalytics)} without analytics script`,
    ]
  : [];

const hardeningPage = docs.find((p) => new URL(p.url).pathname === "/docs/production_hardening/");
const docsContentIssues = hardeningPage
  ? hardeningPageIssues(hardeningPage.body).map((issue) => `${hardeningPage.url}: ${issue}`)
  : [];

const errorCount = marketingIssues.length + redirectIssues.length + fileIssues.length + brokenLinks.length;
const report = [
  `# SEO report: ${BASE}`,
  `Date: ${new Date().toISOString().slice(0, 10)}. Checked ${pages.length} pages and ${linkResults.length} internal links. Errors: ${errorCount}.\n`,
  section("Marketing page issues", marketingIssues),
  section("Redirect issues", redirectIssues),
  section("Search result warnings", warnings),
  section("Pages no other page links to", orphans),
  section("robots.txt and llms.txt", fileIssues),
  section("Broken internal links and images", brokenLinks),
  section("Duplicate titles", duplicateLines("title")),
  section("Duplicate descriptions", duplicateLines("description")),
  section("Docs pages linked but not in sitemap", missingFromSitemap),
  section("Docs summary (fix in the docs repo)", docsSummary),
  section("Docs content checks (fix in the docs repo)", docsContentIssues),
].join("\n");

await mkdir("reports", { recursive: true });
await writeFile("reports/seo-report.md", report);
console.log(report);
process.exitCode = errorCount ? 1 : 0;
