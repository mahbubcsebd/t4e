"use client";

import React, { useEffect, useState } from "react";
import Link from "@/components/ui/AppLink";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionCard from "@/components/layout/SectionCard";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { useAuthModal } from "@/context/AuthModalContext";
import { LangProviderLoader } from "@/lib/i18n/providers";
import { NON_DEFAULT_LANGS, localePath } from "@/lib/i18n/config";
import { Search } from "lucide-react";

function NotFoundContent() {
  const { t, language } = useLanguage();
  const { openAuthModal } = useAuthModal();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow flex items-center justify-center py-12 px-4 md:py-24">
        <SectionCard className="max-w-4xl mx-auto">
          <div className="gemini-card rounded-2xl p-8 sm:p-12 md:p-16 border border-border/50 text-center relative overflow-hidden">
            {/* Ambient Background Effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="mb-8">
                <span className="inline-block text-xs sm:text-sm font-bold text-primary bg-primary/10 px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
                  {t("notFoundPage.eyebrow") || "Error 404"}
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground tracking-tight mb-6 leading-tight">
                {t("notFoundPage.title") || "Page not found"}
              </h1>
              
              <p className="text-base sm:text-lg text-muted-foreground mb-12 leading-relaxed max-w-lg mx-auto">
                {t("notFoundPage.description") || "The page you're looking for doesn't exist or has been moved. Let's get you back to building and understanding your codebase."}
              </p>
              
              <form
                action={localePath(language, "/blog/")}
                method="get"
                role="search"
                className="relative max-w-md mx-auto mb-10"
              >
                <input
                  type="search"
                  name="q"
                  placeholder={t("blogPage.searchPlaceholder")}
                  aria-label={t("blogPage.searchLabel")}
                  className="w-full ps-11 pe-5 py-3.5 rounded-xl border border-border/80 bg-white/50 text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-sm"
                />
                <Search className="w-5 h-5 text-foreground absolute start-4 top-3.5 pointer-events-none" />
              </form>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  onClick={() => openAuthModal("signup")}
                  className="shadow-md shadow-primary/25 min-w-[220px] h-12 text-[15px] font-semibold transition-all hover:scale-105 cursor-pointer"
                >
                  {t("notFoundPage.ctaPrimary") || "Analyze a project"}
                </Button>
                <Button asChild variant="outline" className="min-w-[220px] h-12 bg-card hover:bg-muted border-border text-[15px] font-medium transition-all hover:border-primary/30">
                  <Link href={localePath(language, "/")}>
                    {t("notFoundPage.ctaSecondary") || "Return home"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </SectionCard>
      </main>
      <Footer />
    </div>
  );
}

// 404.html is one static file for every address. The page starts in English, then
// switches to the language in the address (/es/oops/ -> Spanish).
export default function NotFound() {
  const [lang, setLang] = useState(null);

  useEffect(() => {
    const m = window.location.pathname.match(new RegExp(`^/(${NON_DEFAULT_LANGS.join("|")})(/|$)`));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- address is only readable after hydration (static export)
    if (m) setLang(m[1]);
  }, []);

  return (
    <LangProviderLoader lang={lang}>
      <NotFoundContent />
    </LangProviderLoader>
  );
}
