import { SITE_URL } from "@/lib/authors";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/config";

// Section that lists each kind of content: label comes from dictionary nav.<key>.
const HUBS = {
  blog: { path: "/blog/", navKey: "blog" },
  tutorials: { path: "/resources/", navKey: "resources" },
  compare: { path: "/resources/", navKey: "resources" },
};

/**
 * BreadcrumbList for an article-like page: Home > section > page.
 * hub = "blog" | "tutorials" | "compare"; url = the page's canonical address.
 */
export function buildContentBreadcrumbLd({ lang = "en", hub, name, url }) {
  const dict = getDictionary(lang);
  const en = getDictionary("en");
  const { path, navKey } = HUBS[hub];
  const trail = [
    { name: dict.layout?.breadcrumbHome || en.layout.breadcrumbHome, item: `${SITE_URL}${localePath(lang, "/")}` },
    { name: dict.nav?.[navKey] || en.nav[navKey], item: `${SITE_URL}${localePath(lang, path)}` },
    { name, item: url },
  ];
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: trail.map((entry, index) => ({ "@type": "ListItem", position: index + 1, ...entry })),
  };
}

/** Same list wrapped as a stand-alone JSON-LD document. */
export function buildContentBreadcrumbDoc(args) {
  return { "@context": "https://schema.org", ...buildContentBreadcrumbLd(args) };
}
