"use client";

// Client dictionary provider per non-default language, used by app/[lang]/layout.js.
// Each language is its own lazy chunk, so a page ships only its own dictionary (a static map
// of providers in the server layout would bundle all of them into every page).
// Adding a language: create context/lang/{code}.jsx and add it to LANG_PROVIDER_LOADERS.

import dynamic from "next/dynamic";

const LANG_PROVIDER_LOADERS = {
  es: dynamic(() => import("@/context/lang/es")),
  fr: dynamic(() => import("@/context/lang/fr")),
  de: dynamic(() => import("@/context/lang/de")),
  it: dynamic(() => import("@/context/lang/it")),
  id: dynamic(() => import("@/context/lang/id")),
  tr: dynamic(() => import("@/context/lang/tr")),
  vi: dynamic(() => import("@/context/lang/vi")),
  pt: dynamic(() => import("@/context/lang/pt")),
  da: dynamic(() => import("@/context/lang/da")),
  sv: dynamic(() => import("@/context/lang/sv")),
  fi: dynamic(() => import("@/context/lang/fi")),
  bg: dynamic(() => import("@/context/lang/bg")),
  ru: dynamic(() => import("@/context/lang/ru")),
  uk: dynamic(() => import("@/context/lang/uk")),
  ro: dynamic(() => import("@/context/lang/ro")),
  hu: dynamic(() => import("@/context/lang/hu")),
  ms: dynamic(() => import("@/context/lang/ms")),
  fil: dynamic(() => import("@/context/lang/fil")),
  hy: dynamic(() => import("@/context/lang/hy")),
  hr: dynamic(() => import("@/context/lang/hr")),
  el: dynamic(() => import("@/context/lang/el")),
  bn: dynamic(() => import("@/context/lang/bn")),
  ja: dynamic(() => import("@/context/lang/ja")),
  zh: dynamic(() => import("@/context/lang/zh")),
  ko: dynamic(() => import("@/context/lang/ko")),
  ar: dynamic(() => import("@/context/lang/ar")),
  nl: dynamic(() => import("@/context/lang/nl")),
  hi: dynamic(() => import("@/context/lang/hi")),
};

export function LangProviderLoader({ lang, children }) {
  const Provider = LANG_PROVIDER_LOADERS[lang];
  return Provider ? <Provider>{children}</Provider> : children;
}
