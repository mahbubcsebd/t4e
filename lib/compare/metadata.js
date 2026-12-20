import { COMPARE_PATH, VERIFIED_ISO, getCompareCopy, hasCompareTranslation } from "@/lib/compare";
import { localePath } from "@/lib/i18n/config";

const OG_IMAGE = { url: "/images/opengraph-image.jpg", width: 1080, height: 1081, alt: "Think4Ever" };

// A language without its own copy shows English: point search engines at the English page.
export function buildCompareMetadata(lang = "en") {
  const { ui } = getCompareCopy(lang);
  const translated = hasCompareTranslation(lang);
  const path = translated ? localePath(lang, COMPARE_PATH) : COMPARE_PATH;
  return {
    title: { absolute: ui.metaTitle },
    description: ui.metaDescription,
    alternates: { canonical: path },
    robots: translated ? { index: true, follow: true, "max-snippet": -1 } : { index: false, follow: true },
    openGraph: {
      type: "article",
      title: ui.ogTitle,
      description: ui.ogDescription.replace("{date}", ui.dateLabel),
      url: path,
      siteName: "Think4Ever",
      modifiedTime: VERIFIED_ISO,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: ui.metaTitle, description: ui.metaDescription, images: [OG_IMAGE.url] },
  };
}
