import { SITE_URL } from "@/lib/authors";
import { CUSTOMER_STORIES } from "@/lib/customerStories";
import { DOCS_LASTMOD, DOCS_ROUTES } from "@/lib/docsRoutes";
import { toIsoDate } from "@/lib/jsonLd";
import { getAllPosts } from "@/lib/markdown";
import { getAllTutorials } from "@/lib/tutorials";
import { COMPARE_PATH, VERIFIED_ISO, hasCompareTranslation } from "@/lib/compare";
import { hasTranslation } from "@/lib/contentSeo";
import { SHOWCASE_APPS } from "@/lib/showcase/apps";
import { ENABLED_LANGS, localePath } from "@/lib/i18n/config";

export const dynamic = "force-static";

const LANGS = ENABLED_LANGS;

// Public pages. register and onboarding are app flows, so they stay out.
const STATIC_ROUTES = [
  "",
  "blog",
  "price",
  "customers",
  "showcase",
  "how-it-works",
  "integrations",
  "marketplaces",
  "resources",
  "whats-new",
  "security",
  "faq",
  "contact-us",
  "apps",
  "code-to-design",
  "design-to-code",
  "privacy-policy",
  "terms-and-conditions",
];

const localizedUrl = (lang, path) =>
  `${SITE_URL}${localePath(lang, path ? `/${path}/` : "/")}`;

// Pages without their own date share the build date.
const BUILD_DATE = toIsoDate(new Date());

const entry = (lang, path, lastModified = BUILD_DATE) => ({
  url: localizedUrl(lang, path),
  lastModified,
});

export default function sitemap() {
  const enPosts = getAllPosts("en");
  const entries = [];

  for (const lang of LANGS) {
    for (const route of STATIC_ROUTES) entries.push(entry(lang, route));
    for (const story of CUSTOMER_STORIES) {
      entries.push(entry(lang, `customers/${story.slug}`, story.published));
    }
    for (const app of SHOWCASE_APPS) {
      entries.push(entry(lang, `showcase/${app.slug}`, app.added));
    }

    for (const post of enPosts) {
      const realSlug = post.canonicalSlug || post.slug;
      if (!hasTranslation("blog", realSlug, lang)) continue;
      entries.push(entry(lang, `blog/${post.canonicalSlug || post.slug}`, toIsoDate(post.date)));
    }
    for (const tutorial of getAllTutorials("en")) {
      if (!hasTranslation("tutorials", tutorial.slug, lang)) continue;
      entries.push(entry(lang, `tutorials/${tutorial.slug}`, toIsoDate(tutorial.date)));
    }
  }

  // Next page app/resources/compare-ai-app-builders/; copy in lib/compare/{lang}.js (untranslated langs are noindex, so skipped).
  for (const lang of LANGS) {
    if (!hasCompareTranslation(lang)) continue;
    entries.push({ url: `${SITE_URL}${localePath(lang, COMPARE_PATH)}`, lastModified: VERIFIED_ISO });
  }

  // Docs are built from another repo: they share the date of its last release (lib/docsRoutes.js).
  for (const path of DOCS_ROUTES) entries.push({ url: `${SITE_URL}${path}`, lastModified: DOCS_LASTMOD });

  return entries;
}
