// Analytics consent. PostHog (public/t4e-analytics.js) loads only after "granted".
// Legal has not yet said which regions can skip the question, so everyone is asked.
export const CONSENT_KEY = "t4e-consent";
export const CONSENT_OPEN_EVENT = "t4e-consent-open";
const ANALYTICS_SRC = "/t4e-analytics.js?v=2";
const ANALYTICS_ID = "t4e-analytics-script";

export function readConsent() {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked: the choice lasts until the page closes.
  }
}

export function loadAnalytics() {
  if (document.getElementById(ANALYTICS_ID)) return;
  const script = document.createElement("script");
  script.id = ANALYTICS_ID;
  script.src = ANALYTICS_SRC;
  script.async = true;
  document.body.appendChild(script);
}

// Removes PostHog cookies and storage so a withdrawn choice leaves nothing behind.
export function clearAnalyticsData() {
  const host = location.hostname.split(".").slice(-2).join(".");
  document.cookie.split(";").forEach((entry) => {
    const name = entry.split("=")[0].trim();
    if (!name.startsWith("ph_") && !name.startsWith("__ph_")) return;
    const expired = "=; Max-Age=0; path=/";
    document.cookie = name + expired;
    document.cookie = `${name}${expired}; domain=.${host}`;
  });
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith("ph_") || key.startsWith("__ph_"))
      .forEach((key) => localStorage.removeItem(key));
  } catch {
    // Nothing to clear.
  }
}
