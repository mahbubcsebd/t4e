// ISO 3166-1 alpha-2 country -> site language, for first-visit geo detection.
// English-speaking countries are omitted on purpose (default is English).
// Only enabled languages are used at runtime (see components/layout/LangBanner.jsx).
const GROUPS = {
  es: "ES MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY PR GQ",
  fr: "FR BE LU MC SN CI ML BF NE TG BJ GA CG CD MG CM HT DJ",
  de: "DE AT LI",
  it: "IT SM VA",
  id: "ID",
  tr: "TR",
  vi: "VN",
  pt: "BR PT AO MZ CV GW ST",
  da: "DK GL FO NO",
  sv: "SE",
  fi: "FI",
  bg: "BG",
  ru: "RU BY KZ KG",
  hr: "HR",
  el: "GR CY",
  ja: "JP",
  zh: "CN TW HK MO",
  ko: "KR KP",
  bn: "BD",
  nl: "NL SR AW CW SX",
  uk: "UA",
  ro: "RO MD",
  hi: "IN",
  hu: "HU",
  ms: "MY",
  fil: "PH",
  hy: "AM",
  ar: "SA AE OM KW QA BH IQ JO LB SY YE EG LY TN DZ MA SD PS MR",
};

export const COUNTRY_LANGS = Object.fromEntries(
  Object.entries(GROUPS).flatMap(([lang, countries]) =>
    countries.split(" ").map((country) => [country, lang]),
  ),
);
