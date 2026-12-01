// Pure SEO checks on fetched HTML. Network code lives in ../seo-check.mjs.

const first = (html, pattern) => html.match(pattern)?.[1]?.trim() ?? "";

export function parsePage(html) {
  const markup = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  return {
    title: first(markup, /<title[^>]*>([^<]*)<\/title>/i),
    description: first(markup, /<meta[^>]+name="description"[^>]+content="([^"]*)"/i),
    canonical: first(markup, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i),
    robots: first(markup, /<meta[^>]+name="robots"[^>]+content="([^"]*)"/i),
    h1Count: (markup.match(/<h1[\s>]/gi) ?? []).length,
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

// Groups pages that share the same title or description.
export function duplicates(pages, field) {
  const groups = new Map();
  for (const { url, page } of pages) {
    const value = page?.[field];
    if (value) groups.set(value, [...(groups.get(value) ?? []), url]);
  }
  return [...groups].filter(([, urls]) => urls.length > 1).map(([value, urls]) => ({ value, urls }));
}
