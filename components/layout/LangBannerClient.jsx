"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { DEFAULT_LANG, getLocale, localePath } from "@/lib/i18n/config";
import { detectLang, readSavedLang, saveLang } from "@/lib/i18n/detectLang";

export default function LangBannerClient({ texts }) {
  const [lang, setLang] = useState(null);

  useEffect(() => {
    if (readSavedLang()) return undefined;
    let isMounted = true;
    detectLang().then((detected) => {
      if (isMounted && texts[detected]) setLang(detected);
    });
    return () => {
      isMounted = false;
    };
  }, [texts]);

  if (!lang) return null;

  const { text, action, dismiss } = texts[lang];
  const { htmlLang, dir } = getLocale(lang);
  const keepEnglish = () => {
    saveLang(DEFAULT_LANG);
    setLang(null);
  };

  // Fixed, so it never moves the page. On phones it sits above the sticky
  // "Start free" bar and the chat button.
  return (
    <div
      role="region"
      aria-label={text}
      lang={htmlLang}
      dir={dir}
      className="fixed inset-x-3 bottom-24 z-30 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 ps-4 text-start shadow-[0_12px_32px_rgba(11,27,58,0.18)] md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md"
    >
      <p className="flex-1 text-sm leading-snug text-slate-700">{text}</p>
      <a
        href={localePath(lang, "/")}
        onClick={() => saveLang(lang)}
        className="inline-flex min-h-11 items-center rounded-xl bg-[#093cad] px-4 text-sm font-bold text-white transition-colors hover:bg-[#0b1b3a]"
      >
        {action}
      </a>
      <button
        type="button"
        onClick={keepEnglish}
        aria-label={dismiss}
        className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
