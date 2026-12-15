// Single source of truth for site languages. No other file may hardcode a
// language list or an `=== "es"` check: import from here instead.
// Turning a language on = set `enabled: true` (after its files exist, see
// .claude/skills/site-translation/references/checklist.md).
//
// flag: flagcdn.com country code; null = show the native name only.
// Order = client language picker order (same as portal): English first, then A-Z by English name.
// font: key of the font class in app/layout.js ("latin" uses DM Sans).

export const DEFAULT_LANG = "en";

export const LOCALES = [
  { code: "en", name: "English", englishName: "English", htmlLang: "en", dateLocale: "en-GB", dir: "ltr", flag: "us", font: "latin", enabled: true },
  { code: "ar", name: "العربية", englishName: "Arabic", htmlLang: "ar", dateLocale: "ar", dir: "rtl", flag: "sa", font: "arabic", enabled: true },
  { code: "hy", name: "Հայերեն", englishName: "Armenian", htmlLang: "hy", dateLocale: "hy-AM", dir: "ltr", flag: "am", font: "armenian", enabled: true },
  { code: "bg", name: "Български", englishName: "Bulgarian", htmlLang: "bg", dateLocale: "bg-BG", dir: "ltr", flag: "bg", font: "noto", enabled: true },
  { code: "zh", name: "简体中文", englishName: "Chinese", htmlLang: "zh-CN", dateLocale: "zh-CN", dir: "ltr", flag: "cn", font: "sc", enabled: true },
  { code: "da", name: "Dansk", englishName: "Danish", htmlLang: "da", dateLocale: "da-DK", dir: "ltr", flag: "dk", font: "latin", enabled: true },
  { code: "nl", name: "Nederlands", englishName: "Dutch", htmlLang: "nl", dateLocale: "nl-NL", dir: "ltr", flag: "nl", font: "latin", enabled: true },
  { code: "fil", name: "Filipino", englishName: "Filipino", htmlLang: "fil", dateLocale: "fil-PH", dir: "ltr", flag: "ph", font: "latin", enabled: true },
  { code: "fi", name: "Suomi", englishName: "Finnish", htmlLang: "fi", dateLocale: "fi-FI", dir: "ltr", flag: "fi", font: "latin", enabled: true },
  { code: "fr", name: "Français", englishName: "French", htmlLang: "fr", dateLocale: "fr-FR", dir: "ltr", flag: "fr", font: "latin", enabled: true },
  { code: "de", name: "Deutsch", englishName: "German", htmlLang: "de", dateLocale: "de-DE", dir: "ltr", flag: "de", font: "latin", enabled: true },
  { code: "hi", name: "हिंदी", englishName: "Hindi", htmlLang: "hi", dateLocale: "hi-IN", dir: "ltr", flag: "in", font: "devanagari", enabled: true },
  { code: "hu", name: "Magyar", englishName: "Hungarian", htmlLang: "hu", dateLocale: "hu-HU", dir: "ltr", flag: "hu", font: "latin", enabled: true },
  { code: "id", name: "Bahasa Indonesia", englishName: "Indonesian", htmlLang: "id", dateLocale: "id-ID", dir: "ltr", flag: "id", font: "latin", enabled: true },
  { code: "it", name: "Italiano", englishName: "Italian", htmlLang: "it", dateLocale: "it-IT", dir: "ltr", flag: "it", font: "latin", enabled: true },
  { code: "ja", name: "日本語", englishName: "Japanese", htmlLang: "ja", dateLocale: "ja-JP", dir: "ltr", flag: "jp", font: "jp", enabled: true },
  { code: "ko", name: "한국어", englishName: "Korean", htmlLang: "ko", dateLocale: "ko-KR", dir: "ltr", flag: "kr", font: "kr", enabled: true },
  { code: "ms", name: "Bahasa Melayu", englishName: "Malay", htmlLang: "ms", dateLocale: "ms-MY", dir: "ltr", flag: "my", font: "latin", enabled: true },
  { code: "pt", name: "Português", englishName: "Portuguese", htmlLang: "pt-BR", dateLocale: "pt-BR", dir: "ltr", flag: "br", font: "latin", enabled: true },
  { code: "ro", name: "Română", englishName: "Romanian", htmlLang: "ro", dateLocale: "ro-RO", dir: "ltr", flag: "ro", font: "latin", enabled: true },
  { code: "ru", name: "Русский", englishName: "Russian", htmlLang: "ru", dateLocale: "ru-RU", dir: "ltr", flag: "ru", font: "noto", enabled: true },
  { code: "es", name: "Español", englishName: "Spanish", htmlLang: "es", dateLocale: "es-ES", dir: "ltr", flag: "es", font: "latin", enabled: true },
  { code: "sv", name: "Svenska", englishName: "Swedish", htmlLang: "sv", dateLocale: "sv-SE", dir: "ltr", flag: "se", font: "latin", enabled: true },
  { code: "tr", name: "Türkçe", englishName: "Turkish", htmlLang: "tr", dateLocale: "tr-TR", dir: "ltr", flag: "tr", font: "latin", enabled: true },
  { code: "uk", name: "Українська", englishName: "Ukrainian", htmlLang: "uk", dateLocale: "uk-UA", dir: "ltr", flag: "ua", font: "noto", enabled: true },
  { code: "vi", name: "Tiếng Việt", englishName: "Vietnamese", htmlLang: "vi", dateLocale: "vi-VN", dir: "ltr", flag: "vn", font: "noto", enabled: true },
  { code: "el", name: "Ελληνικά", englishName: "Greek", htmlLang: "el", dateLocale: "el-GR", dir: "ltr", flag: "gr", font: "noto", enabled: false },
  { code: "hr", name: "Hrvatski", englishName: "Croatian", htmlLang: "hr", dateLocale: "hr-HR", dir: "ltr", flag: "hr", font: "latin", enabled: false },
  { code: "bn", name: "বাংলা", englishName: "Bangla", htmlLang: "bn", dateLocale: "bn-BD-u-nu-latn", dir: "ltr", flag: "bd", font: "bengali", enabled: false },
];

export const ENABLED_LOCALES = LOCALES.filter((l) => l.enabled);
export const ENABLED_LANGS = ENABLED_LOCALES.map((l) => l.code);
export const NON_DEFAULT_LANGS = ENABLED_LANGS.filter((code) => code !== DEFAULT_LANG);

export const getLocale = (lang) =>
  ENABLED_LOCALES.find((l) => l.code === lang) ||
  LOCALES.find((l) => l.code === DEFAULT_LANG);

export const isEnabledLang = (lang) => ENABLED_LANGS.includes(lang);

// Unknown languages resolve to the default, so callers never index by a bad code.
export const resolveLang = (lang) => (isEnabledLang(lang) ? lang : DEFAULT_LANG);

export const isRtl = (lang) => getLocale(lang).dir === "rtl";

export const dateLocale = (lang) => getLocale(lang).dateLocale;

// URL prefix for a language: "" for the default, "/es" for the others.
export const langPrefix = (lang) =>
  isEnabledLang(lang) && lang !== DEFAULT_LANG ? `/${lang}` : "";

// "/blog/" -> "/es/blog/" for es, unchanged for en.
export const localePath = (lang, path = "/") => {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${langPrefix(lang)}${clean}`;
};
