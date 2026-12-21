// "Start free" buttons on the home page scroll to the hero idea box and focus
// it (Sunil, 21 Dec 2026). Returns false when the box is not on this page, so
// callers can fall back (e.g. open the sign-up modal).
export const HERO_SECTION_ID = "home-hero";
export const HERO_IDEA_ID = "portal-idea";
// The hero listens for this event to select a start path (detail: mode key).
export const SELECT_MODE_EVENT = "t4e:select-mode";

export function focusHeroIdea(modeKey) {
  if (typeof document === "undefined") return false;
  const section = document.getElementById(HERO_SECTION_ID);
  const idea = document.getElementById(HERO_IDEA_ID);
  if (!section || !idea) return false;
  if (modeKey) window.dispatchEvent(new CustomEvent(SELECT_MODE_EVENT, { detail: modeKey }));
  const isReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: isReducedMotion ? "auto" : "smooth", block: "start" });
  idea.focus({ preventScroll: true });
  return true;
}
