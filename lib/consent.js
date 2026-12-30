// Consent. PostHog (public/t4e-analytics.js) and the LiveAgent chat load only after "granted".
// Legal has not yet said which regions can skip the question, so everyone is asked.
export const CONSENT_KEY = "t4e-consent";
export const CONSENT_OPEN_EVENT = "t4e-consent-open";
const ANALYTICS_SRC = "/t4e-analytics.js?v=2";
const ANALYTICS_ID = "t4e-analytics-script";
const ANALYTICS_PREFIXES = ["ph_", "__ph_"];
// LiveAgent chat button (button 43). Its track.js also runs visitor tracking and chat invitations.
const LIVEAGENT_SRC = "https://think4everinc.ladesk.com/scripts/track.js";
const LIVEAGENT_ID = "la_x2s6df8d";
const LIVEAGENT_BUTTON = "tww4jn6g";
const LIVEAGENT_COOKIE_PREFIXES = ["LaVisitor", "LaSID", "LaUser"];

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

function loadAnalytics() {
  if (document.getElementById(ANALYTICS_ID)) return;
  const script = document.createElement("script");
  script.id = ANALYTICS_ID;
  script.src = ANALYTICS_SRC;
  script.async = true;
  document.body.appendChild(script);
}

function loadLiveAgent() {
  if (document.getElementById(LIVEAGENT_ID)) return;
  const script = document.createElement("script");
  script.id = LIVEAGENT_ID;
  script.src = LIVEAGENT_SRC;
  script.defer = true;
  script.onload = () => window.LiveAgent?.createButton(LIVEAGENT_BUTTON, script);
  script.onerror = () => console.warn("LiveAgent chat failed to load");
  document.body.appendChild(script);
}

// Everything that waits for "Accept".
export function loadConsentedScripts() {
  loadAnalytics();
  loadLiveAgent();
}

const hasPrefix = (name, prefixes) => prefixes.some((prefix) => name.startsWith(prefix));

// Removes PostHog and LiveAgent cookies and PostHog storage so a withdrawn choice leaves nothing behind.
export function clearConsentedData() {
  const host = location.hostname.split(".").slice(-2).join(".");
  const cookiePrefixes = [...ANALYTICS_PREFIXES, ...LIVEAGENT_COOKIE_PREFIXES];
  document.cookie.split(";").forEach((entry) => {
    const name = entry.split("=")[0].trim();
    if (!hasPrefix(name, cookiePrefixes)) return;
    const expired = "=; Max-Age=0; path=/";
    document.cookie = name + expired;
    document.cookie = `${name}${expired}; domain=.${host}`;
  });
  try {
    Object.keys(localStorage)
      .filter((key) => hasPrefix(key, ANALYTICS_PREFIXES))
      .forEach((key) => localStorage.removeItem(key));
  } catch {
    // Nothing to clear.
  }
}
