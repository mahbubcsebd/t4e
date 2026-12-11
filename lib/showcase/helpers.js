// Pure showcase helpers: safe in client components (no copy or app data imported).
// Data loaders live in lib/showcase/data.js (server only).
import { dateLocale, localePath } from "@/lib/i18n/config";

export const fillTemplate = (template, values) =>
  Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  );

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
  const locale = dateLocale(lang);
  return new Date(`${iso}T12:00:00`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const showcasePath = (lang, slug = "") =>
  localePath(lang, `/showcase/${slug ? `${slug}/` : ""}`);
