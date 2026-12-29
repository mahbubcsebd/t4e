import { SITE_URL } from "@/lib/authors";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/config";
import { CUSTOMER_STORIES } from "@/lib/customerStories";
import { buildArticleLd } from "@/lib/jsonLd";
import { toCamelCase } from "@/lib/metadata";

const homeName = (dict) => dict.layout?.breadcrumbHome || getDictionary("en").layout.breadcrumbHome;

function breadcrumb(url, trail) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: trail.map(({ name, item }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item,
    })),
  };
}

// The page shows the link's text where an answer has {link} (SEO task L23).
function stripLinkToken(text, linkText = "") {
  return String(text).replace(/\{link\}/g, linkText).replace(/\s+/g, " ").trim();
}

function toQuestions(items, linkText) {
  return items
    .map((item) => ({ question: item.q || item.question, answer: item.a || item.answer }))
    .filter((item) => typeof item.question === "string" && typeof item.answer === "string")
    .map((item) => ({
      "@type": "Question",
      name: stripLinkToken(item.question, linkText),
      acceptedAnswer: { "@type": "Answer", text: stripLinkToken(item.answer, linkText) },
    }));
}

/**
 * JSON-LD for a static marketing page: WebPage + BreadcrumbList,
 * plus FAQPage when the page shows a list of questions.
 */
export function buildPageLd({ lang = "en", dictKey, path, faqPath, faqLinkTextPath }) {
  const dict = getDictionary(lang);
  const page = dict[dictKey] || {};
  const url = `${SITE_URL}${localePath(lang, path)}`;
  const name = page.metaTitle;
  const getPath = (keyPath) => (keyPath ? keyPath.split(".").reduce((node, key) => node?.[key], dict) : null);
  const faqItems = getPath(faqPath);
  const faqLinkText = getPath(faqLinkTextPath);

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description: page.metaDesc,
      inLanguage: lang,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    breadcrumb(url, [
      { name: homeName(dict), item: `${SITE_URL}${localePath(lang, "/")}` },
      { name, item: url },
    ]),
  ];

  if (Array.isArray(faqItems) && faqItems.length > 0) {
    graph.push({ "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: toQuestions(faqItems, typeof faqLinkText === "string" ? faqLinkText : "") });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/** JSON-LD for /customers/<slug>/: Article + BreadcrumbList. */
export function buildCustomerStoryLd({ lang = "en", slug }) {
  const dict = getDictionary(lang);
  const { metaTitle, metaDesc } = dict.customersPage.stories[toCamelCase(slug)];
  const { published } = CUSTOMER_STORIES.find((story) => story.slug === slug);
  const url = `${SITE_URL}${localePath(lang, `/customers/${slug}/`)}`;
  const { "@context": context, ...article } = buildArticleLd({
    post: { title: metaTitle, description: metaDesc, lang },
    url,
    datePublished: published,
    image: `${SITE_URL}/images/opengraph-image.jpg`,
    type: "Article",
  });
  return {
    "@context": context,
    "@graph": [
      article,
      breadcrumb(url, [
        { name: homeName(dict), item: `${SITE_URL}${localePath(lang, "/")}` },
        { name: dict.customersPage.metaTitle, item: `${SITE_URL}${localePath(lang, "/customers/")}` },
        { name: metaTitle, item: url },
      ]),
    ],
  };
}
