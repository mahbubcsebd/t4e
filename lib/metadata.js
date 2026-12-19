import { getDictionary } from "@/lib/i18n/dictionaries";
import { ENABLED_LANGS, localePath } from "@/lib/i18n/config";
import { buildLanguageAlternates } from "@/lib/seo";

const DEFAULT_OG_IMAGES = [
  {
    url: 'https://think4ever.com/images/opengraph-image.jpg',
    width: 1080,
    height: 1081,
    alt: 'Think4Ever',
  },
];

const DICT_KEY_ALIASES = {
  termsAndConditionsPage: "termsPage",
  contactUsPage: "contactPage",
};

export function toCamelCase(str) {
  return str.replace(/-([a-z])/g, function (g) { return g[1].toUpperCase(); });
}

export function getLocalizedMetadata(lang, routeKey, fallbackMetadata, urlSlug = routeKey) {
  const dict = getDictionary(lang);

  let dictKey = null;
  if (routeKey === "home") {
    // handled explicitly later
  } else {
    dictKey = toCamelCase(routeKey) + "Page";
    // Some routes keep their copy under a shorter key.
    dictKey = DICT_KEY_ALIASES[dictKey] || dictKey;
  }

  let title = fallbackMetadata?.title;
  let description = fallbackMetadata?.description;

  if (routeKey === "home") {
    title = dict.layout?.metaTitle || dict.metaTitle || title;
    description = dict.layout?.metaDesc || dict.metaDesc || description;
  } else if (dictKey && dict[dictKey]) {
    title = dict[dictKey].metaTitle || title;
    description = dict[dictKey].metaDesc || description;
  }

  const BASE_URL = "https://think4ever.com";
  // Trailing slash everywhere: it is the served URL and the one in the sitemap.
  const routePath = routeKey === 'home' ? '/' : `/${urlSlug}/`;
  const currentPath = localePath(lang, routePath);
  const languages = buildLanguageAlternates(routePath, ENABLED_LANGS);

  const result = { 
    ...fallbackMetadata,
    alternates: {
      canonical: `${BASE_URL}${currentPath}`,
      languages: languages
    }
  };
  
  const defaultImage = DEFAULT_OG_IMAGES;

  if (title) {
    result.title = title;
    result.openGraph = { ...(result.openGraph || {}), title, images: defaultImage };
    result.twitter = { ...(result.twitter || {}), title, images: defaultImage };
  }
  
  if (description) {
    result.description = description;
    result.openGraph = { ...(result.openGraph || {}), description };
    result.twitter = { ...(result.twitter || {}), description };
  }
  
  // The fallback carries the English og:url; every language needs its own.
  result.openGraph = { ...(result.openGraph || {}), url: `${BASE_URL}${currentPath}` };

  return result;
}

const SITE ="https://think4ever.com";

// /customers/<slug>/: copy from customersPage.stories.<camelSlug> in the dictionary.
export function getCustomerStoryMetadata(lang, slug) {
  const key = toCamelCase(slug);
  const story = getDictionary(lang).customersPage?.stories?.[key]
    || getDictionary("en").customersPage.stories[key];
  const routePath = `/customers/${slug}/`;
  const url = localePath(lang, routePath);
  return {
    title: story.metaTitle,
    description: story.metaDesc,
    alternates: { canonical: url, languages: buildLanguageAlternates(routePath, ENABLED_LANGS) },
    openGraph: {
      title: story.metaTitle,
      description: story.metaDesc,
      url: `${SITE}${url}`,
      type: "article",
      siteName: "Think4Ever",
      images: DEFAULT_OG_IMAGES,
    },
  };
}

// /blog/ index: copy from blogPage in the dictionary.
export function getBlogIndexMetadata(lang) {
  const page = getDictionary(lang).blogPage;
  const url = localePath(lang, "/blog/");
  return {
    title: page.metaTitle,
    description: page.metaDesc,
    openGraph: {
      title: page.metaTitle,
      description: page.metaDesc,
      url: `${SITE}${url}`,
      type: "website",
      siteName: "Think4Ever",
      images: DEFAULT_OG_IMAGES,
    },
    alternates: { canonical: url, languages: buildLanguageAlternates("/blog/", ENABLED_LANGS) },
  };
}
