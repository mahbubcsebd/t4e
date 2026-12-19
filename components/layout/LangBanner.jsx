import { DEFAULT_LANG, NON_DEFAULT_LANGS } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import LangBannerClient from "./LangBannerClient";

// Offers the visitor's language on the English home page; never redirects.
// Server component: only the three short texts per language reach the browser.
export default function LangBanner({ lang }) {
  if (lang !== DEFAULT_LANG) return null;
  const texts = Object.fromEntries(
    NON_DEFAULT_LANGS.map((code) => [code, getDictionary(code).langBanner]),
  );
  return <LangBannerClient texts={texts} />;
}
