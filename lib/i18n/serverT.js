// Server-side twin of the client t() in context/LanguageContext.jsx: nested
// key lookup, missing keys fall back to English. Lets text-only sections render
// on the server so their code never ships to the browser.
// Never import from a client component (see lib/i18n/dictionaries.js).
import en from "@/dictionaries/en.json";
import { getDictionary } from "@/lib/i18n/dictionaries";

function lookup(dictionary, keys) {
  let value = dictionary;
  for (const key of keys) {
    if (value === null || typeof value !== "object") return undefined;
    value = value[key];
  }
  return value;
}

export function getServerT(lang) {
  const dictionary = getDictionary(lang);
  return (path, defaultValue) => {
    const keys = path.split(".");
    const own = lookup(dictionary, keys);
    if (own !== undefined) return own;
    const fallback = lookup(en, keys);
    if (fallback !== undefined) return fallback;
    return defaultValue !== undefined ? defaultValue : path;
  };
}
