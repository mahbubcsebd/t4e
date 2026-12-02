"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import JsonLd from "@/components/JsonLd";
import { SHOWCASE_CATEGORIES, SHOWCASE_EVENTS } from "@/lib/showcase/config";
import {
  getFeaturedApp,
  getShowcaseApps,
  getShowcaseUi,
  matchesApp,
  showcaseLang,
  sortApps,
} from "@/lib/showcase/helpers";
import { buildShowcaseIndexLd } from "@/lib/showcase/jsonLd";
import ShowcaseEvents from "./ShowcaseEvents";
import ShowcaseGallery from "./ShowcaseGallery";
import ShowcaseHero from "./ShowcaseHero";
import ShowcaseSubmit from "./ShowcaseSubmit";

// Filter ids that have apps: "all", then categories, then event tags.
function buildFilters(apps) {
  const categories = SHOWCASE_CATEGORIES.filter((id) =>
    apps.some((app) => app.category === id),
  );
  const events = SHOWCASE_EVENTS.map((event) => event.id).filter((id) =>
    apps.some((app) => app.events.includes(id)),
  );
  const options = ["all", ...categories, ...events];
  const counts = Object.fromEntries(
    options.map((id) => [
      id,
      id === "all"
        ? apps.length
        : apps.filter((app) => app.category === id || app.events.includes(id))
            .length,
    ]),
  );
  return { options, counts };
}

export default function ShowcaseIndexContent() {
  const { language } = useLanguage();
  const lang = showcaseLang(language);
  const ui = getShowcaseUi(lang);
  const apps = getShowcaseApps(lang);
  const featured = getFeaturedApp(apps);
  const { options, counts } = buildFilters(apps);

  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const normalizedQuery = query.trim().toLowerCase();
  const visible = sortApps(
    apps.filter((app) => matchesApp(app, { filter, query: normalizedQuery })),
    sort,
  );

  const pickEvent = (id) => {
    setQuery("");
    setFilter(id);
    document.getElementById("apps")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="py-6 md:py-10 space-y-8 sm:space-y-12">
      <JsonLd data={buildShowcaseIndexLd({ apps, lang, ui })} />
      <ShowcaseHero ui={ui} query={query} onQueryChange={setQuery} />
      <ShowcaseGallery
        apps={apps}
        visible={visible}
        featured={featured}
        options={options}
        counts={counts}
        filter={filter}
        query={normalizedQuery}
        sort={sort}
        onFilter={setFilter}
        onSort={setSort}
        lang={lang}
        ui={ui}
      />
      <ShowcaseEvents ui={ui} counts={counts} onPick={pickEvent} />
      <ShowcaseSubmit ui={ui} />
      <p className="max-w-3xl mx-auto px-6 pb-4 text-center text-sm text-muted-foreground">
        {ui.fine}
      </p>
    </div>
  );
}
