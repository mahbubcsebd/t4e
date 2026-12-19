// Showcase settings. App records live in ./apps.js, page copy in lib/i18n/showcase/{lang}.js.

// Categories shown as filters (only those that have apps appear).
export const SHOWCASE_CATEGORIES = [
  "health",
  "education",
  "business",
  "productivity",
  "developerTools",
  "socialImpact",
];

// Category -> schema.org applicationCategory.
export const CATEGORY_SCHEMA = {
  health: "HealthApplication",
  education: "EducationalApplication",
  business: "BusinessApplication",
  productivity: "BusinessApplication",
  developerTools: "DeveloperApplication",
  socialImpact: "LifestyleApplication",
};

// Event tags. Add a new event here and its copy in lib/i18n/showcase/{lang}.js events.
export const SHOWCASE_EVENTS = [{ id: "hackathon-nov-2026", date: "2026-11-28" }];

// Next hackathon. The 10 December 2026 event has passed, so nothing is scheduled (null hides the
// "Coming next" card). To announce one: set { id, date } and add its copy under events in
// lib/i18n/showcase/{lang}.js. After the 10 Dec event, tag its apps with a past event in
// SHOWCASE_EVENTS (id "hackathon-dec-2026", copy already in the language files).
export const NEXT_EVENT = null;

// CONFIRM: sign-up link for the next hackathon. While empty the "Sign up" button is hidden.
export const NEXT_EVENT_SIGNUP_URL = "";

// CONFIRM: endpoint that stores submissions for review (multipart POST). The site is a
// static export, so this must be an external service, e.g. the portal API.
export const SHOWCASE_SUBMIT_URL =
  process.env.NEXT_PUBLIC_SHOWCASE_SUBMIT_URL ||
  "https://portal.think4ever.com/api/showcase-submissions";

export const SHOWCASE_MAX_SCREENSHOTS = 3;
export const SHOWCASE_MAX_FILE_BYTES = 5 * 1024 * 1024;
