import en from "@/content/whats-new/en.json";
import es from "@/content/whats-new/es.json";
import fr from "@/content/whats-new/fr.json";
import de from "@/content/whats-new/de.json";
import it from "@/content/whats-new/it.json";
import id from "@/content/whats-new/id.json";
import tr from "@/content/whats-new/tr.json";
import vi from "@/content/whats-new/vi.json";
import pt from "@/content/whats-new/pt.json";
import da from "@/content/whats-new/da.json";
import sv from "@/content/whats-new/sv.json";
import fi from "@/content/whats-new/fi.json";
import bg from "@/content/whats-new/bg.json";
import ru from "@/content/whats-new/ru.json";
import uk from "@/content/whats-new/uk.json";
import ro from "@/content/whats-new/ro.json";
import hu from "@/content/whats-new/hu.json";
import ms from "@/content/whats-new/ms.json";
import fil from "@/content/whats-new/fil.json";
import hy from "@/content/whats-new/hy.json";
import hr from "@/content/whats-new/hr.json";
import el from "@/content/whats-new/el.json";
import bn from "@/content/whats-new/bn.json";
import ja from "@/content/whats-new/ja.json";
import zh from "@/content/whats-new/zh.json";
import ko from "@/content/whats-new/ko.json";
import ar from "@/content/whats-new/ar.json";
import nl from "@/content/whats-new/nl.json";
import hi from "@/content/whats-new/hi.json";
import linkHrefs from "@/content/whats-new/links.json";
import { localePath } from "@/lib/i18n/config";

// Server only. Adding a language: import its content/whats-new/{lang}.json here.
const CONTENT = { en, es, fr, de, it, id, tr, vi, pt, da, sv, fi, bg, ru, hr, el, ja, zh, ko, ar, bn, nl, uk, ro, hi, hu, ms, fil, hy };
const LABEL_SEPARATOR = ": ";
const DOCS_PREFIX = "/docs/";

// Docs live outside the Next.js app, so they are never language-prefixed.
function localizeHref(href, lang) {
  return href.startsWith(DOCS_PREFIX) ? href : localePath(lang, href);
}

function resolveLink(key, labels, lang) {
  const label = labels[key] ?? "";
  const href = localizeHref(linkHrefs[key], lang);
  const splitAt = label.indexOf(LABEL_SEPARATOR);
  if (splitAt < 0) return { prefix: "", title: label, href };
  return {
    prefix: label.slice(0, splitAt),
    title: label.slice(splitAt + LABEL_SEPARATOR.length),
    href,
  };
}

/**
 * Month data for the What's new page, with links resolved for the language.
 * Falls back to English when the language has no content file.
 */
export function getWhatsNew(lang) {
  const content = CONTENT[lang] || CONTENT.en;

  const months = content.months.map((month) => ({
    ...month,
    features: month.features.map((feature) => ({
      ...feature,
      links: feature.links.map((key) => resolveLink(key, content.links, lang)),
    })),
    also: month.also.map((item) => ({
      text: item.text,
      link: item.link ? resolveLink(item.link, content.links, lang) : null,
    })),
  }));

  const total = months.reduce((sum, month) => sum + month.count, 0);
  return { months, total, monthCount: months.length };
}
