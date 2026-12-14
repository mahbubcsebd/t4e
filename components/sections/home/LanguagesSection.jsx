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
    // Top of the home hero. Grid: 2 cols phone, 3 tablet, 7 desktop; equal-width chips.
    <div className="mb-6 w-full max-w-[1060px] rounded-2xl border border-border/60 bg-white/80 px-3 py-4 shadow-[0_10px_30px_-12px_rgba(37,99,235,.25)] backdrop-blur-sm min-[360px]:px-4 sm:mb-8 sm:rounded-3xl sm:px-6 sm:py-6">
      <h2 className="mb-4 text-balance text-center text-lg font-extrabold leading-snug tracking-tight text-foreground min-[400px]:text-xl sm:mb-5 sm:text-2xl md:text-[28px]">
        {renderHighlight(t("languagesSection.title"))}
      </h2>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-7">
        {availableLanguages.map((locale) => {
          const isCurrent = locale.code === language;
          return (
            <li key={locale.code} className="min-w-0">
              {/* Plain anchor: a language switch is a full page load (static export). */}
              <a
                href={localePath(locale.code, "/")}
                lang={locale.htmlLang}
                hrefLang={locale.htmlLang}
                aria-current={isCurrent ? "true" : undefined}
                className={`flex min-h-10 items-center gap-2 rounded-xl border px-2 py-1.5 text-[13px] font-semibold sm:gap-2.5 sm:px-2.5 sm:py-2 sm:text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary ${
                  isCurrent
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border bg-card text-foreground"
                }`}
              >
                <span className="shrink-0 rounded-md bg-foreground px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider text-background">
                  {locale.code}
                </span>
                <span dir="auto" className="min-w-0 flex-1 truncate text-center">{locale.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
