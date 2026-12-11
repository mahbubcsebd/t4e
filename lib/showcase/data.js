// Showcase data per language. Server only: it imports every language's copy.
import { SHOWCASE_APPS } from "@/lib/showcase/apps";
import { SHOWCASE_COPY as showcaseTranslations } from "@/lib/i18n/showcase";
import { resolveLang } from "@/lib/i18n/config";

// Languages without showcase copy yet fall back to English.
export const showcaseLang = (lang) => {
  const l = resolveLang(lang);
  return showcaseTranslations[l] ? l : "en";
};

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
