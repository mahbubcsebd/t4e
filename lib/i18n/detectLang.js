import { COUNTRY_LANGS } from "@/lib/i18n/countryLangs";

// Browser only. Guesses the visitor's language for the home page banner:
// country from IP (cached 24h) -> time zone region. Browser language is ignored on purpose.

// Same key as LanguageContext, so a choice made in either place counts.
const STORAGE_KEY = "think4ever_lang";
const GEO_KEY = "think4ever_geo";
const GEO_URL = "https://api.country.is/";
const GEO_TTL_MS = 24 * 60 * 60 * 1000;
const GEO_TIMEOUT_MS = 1500;
const COUNTRY_CODE = /^[A-Z]{2}$/;

// IANA time zone -> site language. Used only when the country lookup fails.
const TIMEZONE_LANGS = {
  "Asia/Kolkata": "hi",
  "Asia/Calcutta": "hi",
  "Europe/Budapest": "hu",
  "Asia/Dhaka": "bn",
  "Asia/Riyadh": "ar",
  "Asia/Dubai": "ar",
  "Asia/Muscat": "ar",
  "Asia/Kuwait": "ar",
  "Asia/Qatar": "ar",
  "Asia/Bahrain": "ar",
  "Asia/Baghdad": "ar",
  "Asia/Amman": "ar",
  "Asia/Beirut": "ar",
  "Asia/Damascus": "ar",
  "Asia/Aden": "ar",
  "Africa/Cairo": "ar",
  "Africa/Tripoli": "ar",
  "Africa/Tunis": "ar",
  "Africa/Algiers": "ar",
  "Africa/Casablanca": "ar",
  "Africa/Khartoum": "ar",
};

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // storage blocked: treat as a first visit
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage blocked: the choice lasts until the next visit
  }
}

export const readSavedLang = () => readStorage(STORAGE_KEY);
export const saveLang = (lang) => writeStorage(STORAGE_KEY, lang);

function readCachedCountry() {
  try {
    const cached = JSON.parse(readStorage(GEO_KEY));
    return cached?.c && Date.now() - cached.t < GEO_TTL_MS ? cached.c : null;
  } catch {
    return null;
  }
}

async function fetchCountry() {
  const res = await fetch(GEO_URL, {
    signal: AbortSignal.timeout(GEO_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`country lookup: ${res.status}`);
  const country = String((await res.json())?.country ?? "").toUpperCase();
  if (!COUNTRY_CODE.test(country)) throw new Error("country lookup: bad answer");
  writeStorage(GEO_KEY, JSON.stringify({ c: country, t: Date.now() }));
  return country;
}

async function lookupLang() {
  try {
    return COUNTRY_LANGS[readCachedCountry() ?? (await fetchCountry())];
  } catch {
    // Lookup failed or timed out: the time zone is good enough for a suggestion.
    return TIMEZONE_LANGS[Intl.DateTimeFormat().resolvedOptions().timeZone];
  }
}

let pendingLookup = null;

// Resolves to a language code, or undefined when the site's English fits.
// One lookup per page view, even if the banner mounts again.
export function detectLang() {
  pendingLookup ??= lookupLang();
  return pendingLookup;
}
