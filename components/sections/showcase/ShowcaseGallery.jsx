"use client";

import { Plus } from "lucide-react";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import Link from "@/components/ui/AppLink";
import { Button } from "@/components/ui/button";
import { fillTemplate } from "@/lib/i18n/showcaseTranslations";
import { showcasePath } from "@/lib/showcase/helpers";
import AppCard from "./AppCard";
import AppShot from "./AppShot";
import { AppTags, MakerLine } from "./AppBits";

const SORTS = [
  ["featured", "sortFeatured"],
  ["new", "sortNew"],
  ["az", "sortAz"],
];

function filterLabel(ui, id) {
  if (id === "all") return ui.gallery.all;
  return ui.categories[id] || ui.events[id]?.tag || id;
}

function FilterChips({ ui, options, counts, active, onChange }) {
  return (
    <div
      role="group"
      aria-label={ui.gallery.filterLabel}
      className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {options.map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={active === id}
          onClick={() => onChange(id)}
          className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
            active === id
              ? "bg-foreground border-foreground text-white"
              : "bg-white border-border text-foreground hover:border-[#093cad]"
          }`}
        >
          {filterLabel(ui, id)}
          <span className="ml-1.5 font-medium opacity-60">{counts[id]}</span>
        </button>
      ))}
    </div>
  );
}

function FeaturedApp({ app, lang, ui }) {
  return (
    <div className="mb-8">
      <p className="text-xs font-bold uppercase tracking-wider text-[#FF7A1A] mb-3">
        {ui.gallery.featuredLabel}
      </p>
      <Link
        href={showcasePath(lang, app.slug)}
        className="group grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] overflow-hidden bg-card border border-border rounded-2xl hover:border-primary/50 hover:shadow-md transition-all"
      >
        <AppShot
          app={app}
          alt={fillTemplate(ui.gallery.screenshotAlt, { name: app.name })}
          sizes="(min-width: 1024px) 640px, 100vw"
          priority
          className="h-[220px] sm:h-[300px] lg:h-full lg:min-h-[320px]"
        />
        <div className="flex flex-col justify-center gap-3.5 p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {app.name}
          </h2>
          <MakerLine app={app} by={ui.gallery.by} />
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
            {app.summary}
          </p>
          <AppTags app={app} />
          <span className="inline-flex self-start items-center rounded-full bg-[#093cad] group-hover:bg-[#093cad]/90 px-6 py-2.5 text-sm font-bold text-white shadow-sm">
            {ui.gallery.seeApp}
          </span>
        </div>
      </Link>
    </div>
  );
}

function SubmitCard({ ui }) {
  return (
    <a
      href="#submit-form"
      className="flex flex-col items-center justify-center gap-3 min-h-[320px] p-8 text-center rounded-2xl border-2 border-dashed border-border text-muted-foreground hover:border-[#093cad] transition-colors"
    >
      <span className="grid place-items-center w-12 h-12 rounded-full bg-[#F4F6FA] text-[#093cad]">
        <Plus className="w-6 h-6" aria-hidden="true" />
      </span>
      <b className="text-lg text-foreground">{ui.gallery.yourAppHere}</b>
      <span className="text-sm">{ui.gallery.yourAppHereDesc}</span>
    </a>
  );
}

export default function ShowcaseGallery({
  apps,
  visible,
  featured,
  options,
  counts,
  filter,
  query,
  sort,
  onFilter,
  onSort,
  lang,
  ui,
}) {
  const showFeatured = filter === "all" && !query;
  const grid = showFeatured
    ? visible.filter((app) => app.slug !== featured.slug)
    : visible;
  const total = showFeatured ? grid.length + 1 : grid.length;
  const countText =
    fillTemplate(ui.gallery.count, { n: total }) +
    (filter !== "all"
      ? fillTemplate(ui.gallery.countIn, { filter: filterLabel(ui, filter) })
      : "") +
    (query ? fillTemplate(ui.gallery.countMatching, { q: query }) : "");

  return (
    <section id="apps" className="scroll-mt-24">
      <SectionCard>
        <Container className="bg-white border border-border/80 rounded-2xl p-6 sm:p-10 shadow-xs">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
            <div className="min-w-0 md:flex-1">
              <FilterChips
                ui={ui}
                options={options}
                counts={counts}
                active={filter}
                onChange={onFilter}
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
              {ui.gallery.sortLabel}
              <select
                value={sort}
                onChange={(event) => onSort(event.target.value)}
                className="rounded-full border border-border bg-white px-3.5 py-2 text-sm font-bold text-foreground"
              >
                {SORTS.map(([value, key]) => (
                  <option key={value} value={value}>
                    {ui.gallery[key]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {showFeatured && <FeaturedApp app={featured} lang={lang} ui={ui} />}

          <p className="text-sm text-muted-foreground mb-4" aria-live="polite">
            {countText}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {grid.map((app) => (
              <AppCard key={app.slug} app={app} lang={lang} ui={ui} />
            ))}
            {filter === "all" && !query && <SubmitCard ui={ui} />}
          </div>
          {total === 0 && (
            <p className="text-center py-10 text-muted-foreground">
              {ui.gallery.empty}{" "}
              <Button asChild variant="link" size="sm">
                <a href="#submit">{ui.gallery.emptyLink}</a>
              </Button>
            </p>
          )}
        </Container>
      </SectionCard>
    </section>
  );
}
