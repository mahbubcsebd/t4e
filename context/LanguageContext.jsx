"use client";

import React, { createContext, useContext, useEffect, useMemo } from "react";
import en from "@/dictionaries/en.json";
import { DEFAULT_LANG, ENABLED_LOCALES, getLocale, langPrefix } from "@/lib/i18n/config";

export const LanguageContext = createContext();

// Lets a nested language provider hand its value to the auth modal, which is
// mounted once in the root layout (under the English provider).
export const LanguageRegistryContext = createContext(null);
const LANG_STORAGE_KEY = "think4ever_lang";
const IS_DEV = process.env.NODE_ENV === "development";

export const availableLanguages = ENABLED_LOCALES;

export function getLocalizedPathname(targetLang, currentPath, currentLang) {
  let p = currentPath || "/";

  // Strip the current language prefix (the default language has none).
  if (currentLang && currentLang !== DEFAULT_LANG) {
    p = p.replace(new RegExp(`^/${currentLang}(/|$)`), "/");
  }

  if (!p.startsWith("/")) {
    p = "/" + p;
  }

  if (targetLang && targetLang !== DEFAULT_LANG) {
    p = `${langPrefix(targetLang)}${p}`;
  }

  // Trailing slash for static export compatibility (trailingSlash: true).
  if (!p.endsWith("/") && !p.includes(".")) {
    p += "/";
  }

  return p;
}

function lookup(dict, keys) {
  let current = dict;
  for (const key of keys) {
    if (current == null || current[key] === undefined) return undefined;
    current = current[key];
  }
  return current;
}

// Not every page exists in every language (blog/tutorial translations):
// fall back to the language's home page when the target is missing.
async function resolveTargetPath(targetPath, targetLang) {
  try {
    const res = await fetch(targetPath, { method: "HEAD" });
    if (res.ok) return targetPath;
  } catch (error) {
    console.warn("Language switch: could not check", targetPath, error);
    return targetPath;
  }
  return `${langPrefix(targetLang)}/`;
}

// Root layout: English. app/[lang]/layout.js wraps other languages with
// their own dictionary (see context/lang/), English stays the fallback.
export function LanguageProvider({ children, lang = DEFAULT_LANG, dictionary = en }) {
  const language = lang;
  const locale = getLocale(language);

  // The root (English) provider must not write here: parent effects run after
  // child effects, so it would undo the lang/dir of the nested [lang] provider.
  useEffect(() => {
    if (language === DEFAULT_LANG) return undefined;
    const root = document.documentElement;
    root.lang = locale.htmlLang;
    root.dir = locale.dir;
    return () => {
      const fallback = getLocale(DEFAULT_LANG);
      root.lang = fallback.htmlLang;
      root.dir = fallback.dir;
    };
  }, [language, locale]);

  const value = useMemo(() => {
    const setLanguage = async (target) => {
      if (!availableLanguages.some((l) => l.code === target)) return;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, target);
      } catch (error) {
        console.warn("Language switch: localStorage unavailable", error);
      }
      if (target === language) return;

      const { pathname, search, hash } = window.location;
      const targetPath = await resolveTargetPath(
        getLocalizedPathname(target, pathname, language),
        target,
      );
      // Full page load: fresh static HTML, avoids Flight (.txt) routing issues on cPanel/WAF.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = `${targetPath}${search}${hash}`;
    };

    // Nested key lookup, e.g. t('nav.product'). Missing keys fall back to English.
    const t = (path, defaultValue) => {
      const keys = path.split(".");
      const own = lookup(dictionary, keys);
      if (own !== undefined) return own;
      const fallback = lookup(en, keys);
      if (IS_DEV && language !== DEFAULT_LANG) {
        console.warn(`[i18n] missing "${path}" in ${language}`);
      }
      if (fallback !== undefined) return fallback;
      return defaultValue !== undefined ? defaultValue : path;
    };

    return { language, setLanguage, t, availableLanguages, getLocalizedPathname };
  }, [language, dictionary]);

  const registerLanguage = useContext(LanguageRegistryContext);
  useEffect(() => {
    if (!registerLanguage) return undefined;
    registerLanguage(value);
    return () => registerLanguage(null);
  }, [registerLanguage, value]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
