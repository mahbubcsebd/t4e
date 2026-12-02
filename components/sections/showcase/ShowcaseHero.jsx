"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import { useAuthModal } from "@/context/AuthModalContext";

export default function ShowcaseHero({ ui, query, onQueryChange }) {
  const { openAuthModal } = useAuthModal();
  const t = ui.hero;
  return (
    <section>
      <SectionCard>
        <Container className="bg-white border border-border/80 rounded-2xl p-6 sm:p-10 md:p-12 shadow-xs">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#F4F6FA] text-foreground border border-[#DCE3EF] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A1A]"></span>
              {t.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-foreground tracking-tight leading-[1.15] mb-5">
              {t.titlePre}
              <span className="text-[#FF7A1A] italic">{t.titleHighlight}</span>
              {t.titlePost}
            </h1>
            <p className="text-base sm:text-lg text-foreground/75 leading-relaxed max-w-2xl mx-auto">
              {t.lede}
            </p>
            <label className="mt-7 mx-auto max-w-xl flex items-center gap-2.5 rounded-full border border-border bg-white pl-5 pr-1.5 py-1.5 shadow-xs focus-within:border-[#093cad] transition-colors">
              <Search
                className="w-5 h-5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="sr-only">{t.searchLabel}</span>
              <input
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 min-w-0 h-10 bg-transparent text-base text-foreground placeholder:text-muted-foreground outline-none"
              />
              <Button asChild size="default" className="hidden sm:inline-flex">
                <a href="#submit-form">{t.submit}</a>
              </Button>
            </label>
            <p className="mt-4 text-sm text-muted-foreground">
              {t.newHere}{" "}
              <button
                type="button"
                onClick={() => openAuthModal("signup")}
                className="font-bold text-[#FF7A1A] hover:underline"
              >
                {t.startBuilding}
              </button>
              {" · "}
              <a
                href="#submit-form"
                className="font-bold text-[#FF7A1A] hover:underline"
              >
                {t.submit}
              </a>
            </p>
          </div>
        </Container>
      </SectionCard>
    </section>
  );
}
