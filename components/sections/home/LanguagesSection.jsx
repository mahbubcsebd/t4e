"use client";

import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/lib/i18n/config";

// "text with **bold** words" -> plain + highlighted parts (same convention as the news ticker).
function renderHighlight(text) {
  return String(text)
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) =>
      i % 2 === 1 ? (
        <span key={i} className="text-primary">
          {part}
        </span>
      ) : (
        part
      ),
    );
}

export default function LanguagesSection() {
  const { t, language, availableLanguages } = useLanguage();

  return (
    // Sits at the top of the home hero; phones skip it to keep the prompt box above the fold.
    <div className="mb-8 w-full max-w-[1060px] rounded-3xl border border-border/60 bg-white/80 px-4 py-5 shadow-[0_10px_30px_-12px_rgba(37,99,235,.25)] backdrop-blur-sm max-md:hidden sm:px-6 sm:py-6">
      <h2 className="mb-5 text-center text-2xl font-extrabold tracking-tight text-foreground sm:text-[28px]">
        {renderHighlight(t("languagesSection.title"))}
      </h2>
      <ul className="grid grid-cols-3 gap-2.5 lg:grid-cols-7">
        {availableLanguages.map((locale) => {
          const isCurrent = locale.code === language;
          return (
            <li key={locale.code}>
              {/* Plain anchor: a language switch is a full page load (static export). */}
              <a
                href={localePath(locale.code, "/")}
                lang={locale.htmlLang}
                hrefLang={locale.htmlLang}
                aria-current={isCurrent ? "true" : undefined}
                className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary ${
                  isCurrent
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border bg-card text-foreground"
                }`}
              >
                <span className="shrink-0 rounded-md bg-foreground px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider text-background">
                  {locale.code}
                </span>
                <span className="min-w-0 flex-1 truncate text-center">{locale.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
