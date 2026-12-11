import { SITE_URL } from "@/lib/authors";
import { DOCS_ROUTES } from "@/lib/docsRoutes";
import { toIsoDate } from "@/lib/jsonLd";
import { getAllPosts } from "@/lib/markdown";
import { getAllTutorials } from "@/lib/tutorials";
import { hasTranslation } from "@/lib/contentSeo";
import { SHOWCASE_APPS } from "@/lib/showcase/apps";
import { ENABLED_LANGS, localePath } from "@/lib/i18n/config";

export const dynamic = "force-static";

const LANGS = ENABLED_LANGS;

// One folder per story under app/customers/.
const CUSTOMER_SLUGS = ["ey", "insignian-homes", "security-incident-response", "yogifi"];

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
    for (const slug of CUSTOMER_SLUGS) entries.push({ url: localizedUrl(lang, `customers/${slug}`) });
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

  // Static page served from public/compare/ (English only, hand-written HTML).
  entries.push({ url: `${SITE_URL}/compare/ai-app-builders/`, lastModified: "2026-12-09" });

  // Docs dates are unknown here, so no lastModified.
  for (const path of DOCS_ROUTES) entries.push({ url: `${SITE_URL}${path}` });

  return entries;
}
