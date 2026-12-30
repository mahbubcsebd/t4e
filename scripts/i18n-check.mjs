// npm run i18n:check -- [lang ...]
// Checks a translation against English: dictionary, What's New, customers,
// showcase, blog and tutorial markdown, and the per-language registries.
// No lang = every language in lib/i18n/config.js except en. Exits 1 on any issue.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { LOCALES, DEFAULT_LANG, isEnabledLang } from "../lib/i18n/config.js";
import { WHATS_NEW_CATEGORIES } from "../lib/whatsNewCategories.js";
import {
  compareMarkdown,
  compareTree,
  markdownSeoLengthIssues,
  missingFromGroups,
  redirectLangGroups,
  seoLengthIssues,
  showcaseSeoLengthIssues,
} from "./lib/i18nChecks.mjs";

const ROOT = process.cwd();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));
const readJson = (rel) => JSON.parse(read(rel));
const importDefault = async (rel) => (await import(pathToFileURL(path.join(ROOT, rel)).href)).default;

const NON_DEFAULT_CODES = LOCALES.map((l) => l.code).filter((c) => c !== DEFAULT_LANG);

function checkJsonFile(dir, lang) {
  const rel = `${dir}/${lang}.json`;
  if (!exists(rel)) return [`missing file ${rel}`];
  return compareTree(readJson(`${dir}/en.json`), readJson(rel)).map((i) => `${rel}: ${i}`);
}

async function checkCopyModule(dir, lang) {
  const rel = `${dir}/${lang}.js`;
  if (!exists(rel)) return [`missing file ${rel}`];
  const [en, other] = await Promise.all([importDefault(`${dir}/en.js`), importDefault(rel)]);
  return compareTree(en, other).map((i) => `${rel}: ${i}`);
}

async function checkShowcaseApps(lang) {
  const { SHOWCASE_APPS } = await import(pathToFileURL(path.join(ROOT, "lib/showcase/apps.js")).href);
  return SHOWCASE_APPS.flatMap((app) => {
    if (!app.text[lang]) return [`lib/showcase/apps.js: ${app.slug} has no text.${lang}`];
    return compareTree(app.text.en, app.text[lang]).map((i) => `lib/showcase/apps.js ${app.slug}: ${i}`);
  });
}

function checkMarkdown(kind, lang) {
  const enDir = `content/${kind}/en`;
  const { dateLocale } = LOCALES.find((l) => l.code === lang);
  return fs.readdirSync(path.join(ROOT, enDir)).filter((f) => f.endsWith(".md")).flatMap((file) => {
    const rel = `content/${kind}/${lang}/${file}`;
    if (!exists(rel)) return [`missing file ${rel}`];
    return compareMarkdown(read(`${enDir}/${file}`), read(rel), { lang, dateLocale }).map((i) => `${rel}: ${i}`);
  });
}

// Every language must be wired into these server/client maps.
function checkRegistries(lang) {
  const importLine = new RegExp(`import \\w+ from ["'][^"']*/${lang}(\\.json|\\.js)?["']`);
  const registries = [
    "lib/i18n/dictionaries.js",
    "lib/i18n/customers/index.js",
    "lib/i18n/showcase/index.js",
    "lib/whatsNew.js",
  ];
  const issues = registries
    .filter((rel) => !importLine.test(read(rel)))
    .map((rel) => `${rel}: no import for ${lang}`);
  if (!exists(`context/lang/${lang}.jsx`)) issues.push(`missing file context/lang/${lang}.jsx`);
  if (!new RegExp(`\\b${lang}:`).test(read("lib/i18n/providers.jsx"))) {
    issues.push(`lib/i18n/providers.jsx: ${lang} not in LANG_PROVIDER_LOADERS`);
  }
  return issues;
}

// Redirect rules list every planned language, so they never need a per-language edit.
function checkRedirects() {
  return ["public/.htaccess", "vercel.json"].flatMap((rel) => {
    const groups = redirectLangGroups(read(rel));
    if (!groups.length) return [`${rel}: no language group found`];
    return [...new Set(missingFromGroups(groups, NON_DEFAULT_CODES))].map((c) => `${rel}: redirect group lacks ${c}`);
  });
}

// Titles and descriptions search engines show. Too long = cut off in results.
async function checkSeoLengths(lang) {
  const [{ SHOWCASE_APPS }, { SHOWCASE_SEO_DESCRIPTIONS }] = await Promise.all(
    ["lib/showcase/apps.js", "lib/showcase/seoDescriptions.js"].map(
      (rel) => import(pathToFileURL(path.join(ROOT, rel)).href),
    ),
  );
  const markdown = ["blog", "tutorials"].flatMap((kind) => {
    const dir = `content/${kind}/${lang}`;
    if (!exists(dir)) return [];
    return fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".md"))
      .flatMap((file) => markdownSeoLengthIssues(read(`${dir}/${file}`)).map((i) => `${dir}/${file}: ${i}`));
  });
  const dictionary = `dictionaries/${lang}.json`;
  return [
    ...(exists(dictionary) ? seoLengthIssues(readJson(dictionary)).map((i) => `${dictionary}: ${i}`) : []),
    ...markdown,
    ...SHOWCASE_APPS.flatMap((app) => showcaseSeoLengthIssues(app, lang, SHOWCASE_SEO_DESCRIPTIONS))
      .map((i) => `showcase ${lang}: ${i}`),
  ];
}

// Filters match on the English category code, so a translated code empties the filter (M42).
function checkWhatsNewCategories(lang) {
  const rel = `content/whats-new/${lang}.json`;
  if (!exists(rel)) return [];
  return (readJson(rel).months || []).flatMap((month) =>
    (month.features || [])
      .filter((feature) => !WHATS_NEW_CATEGORIES.includes(feature.category))
      .map((feature) => `${rel}: category "${feature.category}" is not a code from lib/whatsNewCategories.js (keep it English)`),
  );
}

async function checkLanguage(lang) {
  return [
    ...checkJsonFile("dictionaries", lang),
    ...checkJsonFile("content/whats-new", lang),
    ...checkWhatsNewCategories(lang),
    ...(await checkCopyModule("lib/i18n/customers", lang)),
    ...(await checkCopyModule("lib/i18n/showcase", lang)),
    ...(await checkShowcaseApps(lang)),
    ...checkMarkdown("blog", lang),
    ...checkMarkdown("tutorials", lang),
    ...checkRegistries(lang),
    ...(await checkSeoLengths(lang)),
  ];
}

async function main() {
  const args = process.argv.slice(2);
  const unknown = args.filter((a) => !NON_DEFAULT_CODES.includes(a));
  if (unknown.length) {
    console.error(`Unknown language(s): ${unknown.join(", ")}. Known: ${NON_DEFAULT_CODES.join(", ")}`);
    process.exit(2);
  }
  // Default: languages that are live (enabled), since planned ones have no files yet.
  const langs = args.length ? args : NON_DEFAULT_CODES.filter(isEnabledLang);
  let failed = false;
  const report = (label, issues) => {
    console.log(`\n${label}: ${issues.length ? `${issues.length} issue(s)` : "OK"}`);
    issues.forEach((i) => console.log(`  - ${i}`));
    if (issues.length) failed = true;
  };
  report("redirects", checkRedirects());
  report("en (search lengths)", await checkSeoLengths(DEFAULT_LANG));
  for (const lang of langs) report(lang, await checkLanguage(lang));
  process.exit(failed ? 1 : 0);
}

main().catch((error) => {
  console.error("i18n-check failed to run:", error);
  process.exit(2);
});
