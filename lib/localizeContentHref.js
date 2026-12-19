import { NON_DEFAULT_LANGS } from "@/lib/i18n/config";

// Already in a language, or English-only (the docs app and the comparison page).
const KEEP_AS_IS = new RegExp(`^/(${NON_DEFAULT_LANGS.join("|")}|docs|compare)(/|$)`);

// Site links inside blog and tutorial markdown: adds the trailing slash and the
// reader's language, so a translated article never sends readers to English.
export function localizeContentHref(href, lang) {
  const hasFileOrQuery = /[#?.]/.test(href);
  const normalized = hasFileOrQuery || href.endsWith("/") ? href : `${href}/`;
  if (lang === "en" || KEEP_AS_IS.test(normalized)) return normalized;
  // Files such as /images/a.png are shared by every language.
  if (/\.\w{2,5}$/.test(normalized)) return normalized;
  return `/${lang}${normalized}`;
}
