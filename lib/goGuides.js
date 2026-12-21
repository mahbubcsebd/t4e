// Tutorials that have a matching landing page on go.think4ever.com (HubSpot).
// Linking them tells search engines both sites belong together (SEO task H16).
// `langs`: translated versions that exist on go.think4ever.com; other languages get `path`.
const GO_SITE = "https://go.think4ever.com";

const GO_GUIDES = {
  "move-your-anything-app-to-think4ever": { path: "/anything", langs: {} },
  "move-your-rocket-app-to-think4ever": { path: "/rocket", langs: { es: "/rocket/es" } },
  "make-vibe-coded-applications-production-ready": {
    path: "/ready/checklist",
    langs: { es: "/ready/checklist/es", pt: "/ready/checklist/pt" },
  },
};

export function getGoGuideUrl(slug, lang) {
  const guide = GO_GUIDES[slug];
  if (!guide) return null;
  return `${GO_SITE}${guide.langs[lang] ?? guide.path}`;
}
