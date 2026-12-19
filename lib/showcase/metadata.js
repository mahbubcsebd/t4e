import en from "@/dictionaries/en.json";
import { SITE_URL } from "@/lib/authors";
import { buildLanguageAlternates } from "@/lib/seo";
import { ENABLED_LANGS } from "@/lib/i18n/config";
import { fillTemplate, showcasePath } from "@/lib/showcase/helpers";
import { getShowcaseApp, getShowcaseUi } from "@/lib/showcase/data";
import { SHOWCASE_SEO_DESCRIPTIONS } from "@/lib/showcase/seoDescriptions";

const SHOWCASE_LANGS = ENABLED_LANGS;

// English /showcase/ metadata. The /es/ page gets its text from getLocalizedMetadata.
export const showcaseIndexMetadata = {
  title: en.showcasePage.metaTitle,
  description: en.showcasePage.metaDesc,
  alternates: {
    canonical: "/showcase/",
    languages: buildLanguageAlternates("/showcase/", SHOWCASE_LANGS),
  },
  openGraph: {
    title: en.showcasePage.metaTitle,
    description: en.showcasePage.metaDesc,
    url: `${SITE_URL}/showcase/`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/opengraph-image.jpg`,
        width: 1080,
        height: 1081,
        alt: "Built with Think4Ever",
      },
    ],
  },
};

// Title, description, canonical, hreflang and social card for one app page.
export function buildShowcaseAppMetadata(slug, lang) {
  const app = getShowcaseApp(slug, lang);
  if (!app) return {};
  const ui = getShowcaseUi(lang);
  const title = fillTemplate(ui.detail.titleSuffix, { name: app.name });
  const description = SHOWCASE_SEO_DESCRIPTIONS[slug]?.[lang] || app.summary;
  const image = `${SITE_URL}${app.image}`;
  return {
    title,
    description,
    alternates: {
      canonical: showcasePath(lang, slug),
      languages: buildLanguageAlternates(`/showcase/${slug}/`, SHOWCASE_LANGS),
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${showcasePath(lang, slug)}`,
      type: "website",
      images: [{ url: image, width: 1280, height: 800, alt: app.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
