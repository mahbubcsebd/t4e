// Pure SEO checks on fetched HTML. Network code lives in ../seo-check.mjs.

import { SEO_DESCRIPTION_MAX, SEO_TITLE_MAX } from "./i18nChecks.mjs";

const first = (html, pattern) => html.match(pattern)?.[1]?.trim() ?? "";

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', "#x27": "'", "#39": "'" };
const visibleLength = (text) =>
  [...text.replace(/&(amp|lt|gt|quot|#x27|#39);/g, (_, name) => ENTITIES[name])].length;

// Valid JSON-LD blocks; a block that does not parse counts as missing.
function countStructuredData(html) {
  const blocks = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  return blocks.filter(([, json]) => {
    try {
      return Boolean(JSON.parse(json));
    } catch {
      return false;
    }
  }).length;
}

// "h2 -> h4" for every heading that skips a level on the way down.
export function skippedHeadings(levels) {
  return levels.flatMap((level, i) =>
    i > 0 && level > levels[i - 1] + 1 ? [`h${levels[i - 1]} -> h${level}`] : [],
  );
}

export function parsePage(html) {
  const markup = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  return {
    title: first(markup, /<title[^>]*>([^<]*)<\/title>/i),
    description: first(markup, /<meta[^>]+name="description"[^>]+content="([^"]*)"/i),
    canonical: first(markup, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i),
    robots: first(markup, /<meta[^>]+name="robots"[^>]+content="([^"]*)"/i),
    h1Count: (markup.match(/<h1[\s>]/gi) ?? []).length,
    headingLevels: [...markup.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1])),
    structuredDataCount: countStructuredData(html),
    hasAnalytics: html.includes("t4e-analytics.js"),
    links: [...markup.matchAll(/<(?:a|img)\s[^>]*?(?:href|src)="([^"]+)"/gi)].map((m) => m[1]),
  };
}

// Returns the same-site path of a link (no query or hash), or null for anything else.
export function internalPath(link, pageUrl, siteOrigin) {
  if (/^(mailto:|tel:|javascript:|data:|#)/i.test(link)) return null;
  try {
    const url = new URL(link.replaceAll("&amp;", "&"), pageUrl);
    return url.origin === siteOrigin ? url.pathname : null;
  } catch {
    return null;
  }
}

export function pageIssues(url, response) {
  if (response.status !== 200) return [`status ${response.status}`];
  const { page, robotsHeader } = response;
  return [
    /noindex/i.test(`${page.robots} ${robotsHeader}`) && "noindex",
    !page.title && "missing title",
    !page.description && "missing description",
    !page.canonical && "missing canonical",
    page.canonical && page.canonical !== url && `canonical points to ${page.canonical}`,
    page.h1Count !== 1 && `${page.h1Count} h1 tags`,
    !page.hasAnalytics && "analytics script missing",
  ].filter(Boolean);
}

// Worth fixing, but the page still works: reported without failing the run.
export function pageWarnings({ status, page }) {
  if (status !== 200 || !page) return [];
  const titleLength = visibleLength(page.title);
  const descriptionLength = visibleLength(page.description);
  return [
    titleLength > SEO_TITLE_MAX && `title is ${titleLength} characters (max ${SEO_TITLE_MAX})`,
    descriptionLength > SEO_DESCRIPTION_MAX &&
      `description is ${descriptionLength} characters (max ${SEO_DESCRIPTION_MAX})`,
    page.structuredDataCount === 0 && "no structured data",
    ...skippedHeadings(page.headingLevels).map((skip) => `skipped heading level ${skip}`),
  ].filter(Boolean);
}

// Sitemap pages that no other page links to. pageLinks: [{ path, links: [path] }].
export function orphanPaths(pageLinks) {
  const linked = new Set(pageLinks.flatMap(({ path, links }) => links.filter((link) => link !== path)));
  return pageLinks.map(({ path }) => path).filter((path) => path !== "/" && !linked.has(path));
}

// Groups pages that share the same title or description.
export function duplicates(pages, field) {
  const groups = new Map();
  for (const { url, page } of pages) {
    const value = page?.[field];
    if (value) groups.set(value, [...(groups.get(value) ?? []), url]);
  }
  return [...groups].filter(([, urls]) => urls.length > 1).map(([value, urls]) => ({ value, urls }));
}

const HARDENING_TEXT = ["Structured logging", "Observability (3 checks)"];

// The production hardening docs page must show its checklist as text (H7), with 3 Observability checks.
export function hardeningPageIssues(body) {
  if (!body) return ["page not readable"];
  const missing = HARDENING_TEXT.filter((text) => !body.includes(text)).map((text) => `"${text}" not in page source`);
  return /Observability \((?!3 checks)\d+ checks\)/.test(body) ? [...missing, "Observability heading is not 3 checks"] : missing;
}
