import { SHOWCASE_APPS } from "@/lib/showcase/apps";
import { showcaseTranslations } from "@/lib/i18n/showcaseTranslations";

export const showcaseLang = (lang) => (lang === "es" ? "es" : "en");

export const getShowcaseUi = (lang) => showcaseTranslations[showcaseLang(lang)];

// App record with its text for one language merged in. Does not change the source record.
export function localizeApp(app, lang) {
  const l = showcaseLang(lang);
  const ui = showcaseTranslations[l];
  const text = app.text[l] || app.text.en;
  return {
    ...app,
    ...text,
    categoryLabel: ui.categories[app.category] || app.category,
    eventLabels: app.events.map((id) => ui.events[id]?.tag || id),
    prototypeLabel: app.prototype ? ui.prototypes[app.prototype] : "",
    languageLabel: ui.languages[app.language] || app.language,
    makerLabel: `${app.makerType === "team" ? ui.team + " " : ""}${app.maker}`,
  };
}

export const getShowcaseApps = (lang) =>
  SHOWCASE_APPS.map((app) => localizeApp(app, lang));

export function getShowcaseApp(slug, lang) {
  const app = SHOWCASE_APPS.find((item) => item.slug === slug);
  return app ? localizeApp(app, lang) : null;
}

export const getShowcaseSlugs = () => SHOWCASE_APPS.map((app) => app.slug);

export const getFeaturedApp = (apps) =>
  [...apps].sort((a, b) => a.featured - b.featured)[0];

export function sortApps(apps, sort) {
  const list = [...apps];
  if (sort === "new") return list.sort((a, b) => b.added.localeCompare(a.added));
  if (sort === "az") return list.sort((a, b) => a.name.localeCompare(b.name));
  return list.sort((a, b) => a.featured - b.featured);
}

// A filter is "all", a category id or an event id.
export function matchesApp(app, { filter, query }) {
  const inFilter =
    filter === "all" || app.category === filter || app.events.includes(filter);
  if (!inFilter) return false;
  if (!query) return true;
  const haystack = [
    app.name,
    app.maker,
    app.summary,
    app.tagline,
    app.categoryLabel,
    app.audience,
    ...app.eventLabels,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

export const makerInitials = (name) =>
  name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export const gradientBackground = ([from, to]) =>
  `linear-gradient(135deg, ${from}, ${to})`;

export function formatShowcaseDate(iso, lang) {
  const locale = showcaseLang(lang) === "es" ? "es-ES" : "en-GB";
  return new Date(`${iso}T12:00:00`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const showcasePath = (lang, slug = "") =>
  `${lang === "es" ? "/es" : ""}/showcase/${slug ? `${slug}/` : ""}`;
