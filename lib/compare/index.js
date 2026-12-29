// Server-side only. Add a language: create lib/compare/{lang}.js (same shape as en.js) and map it here.
// Languages without a file show the English copy (see hasCompareTranslation).
import en, { PAGE_LD, VERIFIED_ISO } from "./en";
import { localize } from "./localize";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildContentBreadcrumbLd } from "@/lib/breadcrumbLd";
import ar from "./ar";
import ko from "./ko";
import zh from "./zh";
import ja from "./ja";
import bn from "./bn";
import hi from "./hi";
import hy from "./hy";
import vi from "./vi";
import fil from "./fil";
import ms from "./ms";
import id from "./id";
import tr from "./tr";
import el from "./el";
import hr from "./hr";
import uk from "./uk";
import ru from "./ru";
import bg from "./bg";
import hu from "./hu";
import ro from "./ro";
import fi from "./fi";
import sv from "./sv";
import da from "./da";
import nl from "./nl";
import pt from "./pt";
import it from "./it";
import es from "./es";
import fr from "./fr";
import de from "./de";

const COPY = { en, es: localize(en, es, "es"), fr: localize(en, fr, "fr"), de: localize(en, de, "de"),
  it: localize(en, it, "it"),
  pt: localize(en, pt, "pt"),
  nl: localize(en, nl, "nl"),
  da: localize(en, da, "da"),
  sv: localize(en, sv, "sv"),
  fi: localize(en, fi, "fi"),
  ro: localize(en, ro, "ro"),
  hu: localize(en, hu, "hu"),
  bg: localize(en, bg, "bg"),
  ru: localize(en, ru, "ru"),
  uk: localize(en, uk, "uk"),
  hr: localize(en, hr, "hr"),
  el: localize(en, el, "el"),
  tr: localize(en, tr, "tr"),
  id: localize(en, id, "id"),
  ms: localize(en, ms, "ms"),
  fil: localize(en, fil, "fil"),
  vi: localize(en, vi, "vi"),
  hy: localize(en, hy, "hy"),
  hi: localize(en, hi, "hi"),
  bn: localize(en, bn, "bn"),
  ja: localize(en, ja, "ja"),
  zh: localize(en, zh, "zh"),
  ko: localize(en, ko, "ko"),
  ar: localize(en, ar, "ar"),
};

export { PAGE_LD, VERIFIED_ISO };
export const hasCompareTranslation = (lang) => Object.hasOwn(COPY, lang);
export const getCompareCopy = (lang) => COPY[lang] ?? en;

export const COMPARE_PATH = "/resources/compare-ai-app-builders/";

// JSON-LD: the English graph, with the FAQ rebuilt from the page's own language.
export function buildCompareLd(copy, lang) {
  const graph = PAGE_LD["@graph"].map((node) => {
    if (node["@type"] === "FAQPage") {
      return {
        ...node,
        inLanguage: lang,
        mainEntity: copy.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      };
    }
    if (node["@type"] !== "Article") return node;
    const translated = hasCompareTranslation(lang);
    return {
      ...node,
      inLanguage: lang,
      headline: translated ? copy.ui.ogTitle : node.headline,
      description: translated ? copy.ui.metaDescription : node.description,
      mainEntityOfPage: `https://think4ever.com${localePath(lang, COMPARE_PATH)}`,
    };
  });
  const url = `https://think4ever.com${localePath(lang, COMPARE_PATH)}`;
  const name = getDictionary(lang).nav?.compare || getDictionary("en").nav.compare;
  graph.push(buildContentBreadcrumbLd({ lang, hub: "compare", name, url }));
  return { ...PAGE_LD, "@graph": graph };
}
