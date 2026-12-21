import { SITE_URL } from "@/lib/authors";
import { localePath } from "@/lib/i18n/config";

// Titles above this length get no brand suffix appended (see seoText).
// Text is never cut: search engines shorten it themselves.
export const MAX_TITLE_LENGTH = 60;

const localizedPath = (lang, path) => `${SITE_URL}${localePath(lang, path)}`;

// hreflang map for a content page. `langs` = languages that really have it.
export function buildLanguageAlternates(path, langs) {
  const languages = Object.fromEntries(
    langs.map((lang) => [lang, localizedPath(lang, path)]),
  );
  if (languages.en) languages["x-default"] = languages.en;
  return languages;
}

// App flow pages (onboarding, register): reachable by link, kept out of search.
export const NOINDEX_ROBOTS = { index: false, follow: true };
