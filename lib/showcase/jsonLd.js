import { SITE_URL } from "@/lib/authors";
import { CATEGORY_SCHEMA } from "@/lib/showcase/config";
import { showcasePath } from "@/lib/showcase/helpers";
import { localePath } from "@/lib/i18n/config";

const ORGANIZATION_REF = { "@id": `${SITE_URL}/#organization` };

const homeUrl = (lang) => `${SITE_URL}${localePath(lang, "/")}`;
const absolute = (path) => `${SITE_URL}${path}`;

function breadcrumb({ lang, ui, url, name, appName, appUrl }) {
  const items = [
    { name: ui.breadcrumbHome, item: homeUrl(lang) },
    { name: ui.breadcrumbShowcase, item: absolute(showcasePath(lang)) },
    ...(appName ? [{ name: appName, item: appUrl }] : []),
  ];
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      ...entry,
    })),
  };
}

// /showcase/: a collection page listing every approved app.
export function buildShowcaseIndexLd({ apps, lang, ui }) {
  const url = absolute(showcasePath(lang));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: ui.hero.eyebrow,
        description: ui.hero.lede,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: ORGANIZATION_REF,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: apps.map((app, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absolute(showcasePath(lang, app.slug)),
          })),
        },
      },
      breadcrumb({ lang, ui, url }),
    ],
  };
}

// /showcase/<slug>/: the app as a web application, with its maker and screenshot.
export function buildShowcaseAppLd({ app, lang, ui }) {
  const url = absolute(showcasePath(lang, app.slug));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: app.name,
        description: app.summary,
        url,
        sameAs: app.url,
        applicationCategory: CATEGORY_SCHEMA[app.category] || "WebApplication",
        operatingSystem: "Web",
        inLanguage: app.language,
        image: absolute(app.image),
        screenshot: absolute(app.image),
        datePublished: app.added,
        author: {
          "@type": app.makerType === "team" ? "Organization" : "Person",
          name: app.maker,
        },
        publisher: ORGANIZATION_REF,
        isPartOf: { "@id": `${absolute(showcasePath(lang))}#webpage` },
      },
      breadcrumb({
        lang,
        ui,
        url,
        appName: app.name,
        appUrl: url,
      }),
    ],
  };
}
