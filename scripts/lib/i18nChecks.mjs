// Pure checks used by ../i18n-check.mjs. Each returns a list of issue strings.

const PLACEHOLDER = /\{\{?\s*[\w.]+\s*\}?\}/g;
// Values that must stay byte-identical: URLs, site paths with 2+ segments or a file
// extension (/images/a.png, /customers/ey/), and think4ever email addresses.
// Short unit strings like "/month" are translatable.
const LOCKED_VALUE = /^(https?:\/\/|mailto:)|^\/[\w.-]+\/|^\/[\w/.-]+\.\w{2,4}$|^[\w.-]+@think4ever\.com$/;

const sortedMatches = (text, re) => (text.match(re) || []).sort().join(" ");
const countOf = (text, token) => text.split(token).length - 1;
const typeOf = (v) => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);

function compareString(en, other, path) {
  const issues = [];
  if (en.trim() && !other.trim()) issues.push(`empty value: ${path}`);
  if (sortedMatches(en, PLACEHOLDER) !== sortedMatches(other, PLACEHOLDER)) {
    issues.push(`placeholders differ: ${path}`);
  }
  if (countOf(en, "**") !== countOf(other, "**")) issues.push(`**bold** markers differ: ${path}`);
  if (LOCKED_VALUE.test(en.trim()) && en !== other) {
    issues.push(`URL/path/email must not change: ${path}`);
  }
  return issues;
}

// Same keys, same shapes, same placeholders as English. Extra keys are stale.
export function compareTree(en, other, path = "") {
  const label = path || "(root)";
  if (typeOf(en) !== typeOf(other)) return [`type differs (${typeOf(en)} vs ${typeOf(other)}): ${label}`];
  if (typeof en === "string") return compareString(en, other, label);
  if (Array.isArray(en)) {
    if (en.length !== other.length) return [`array length differs (${en.length} vs ${other.length}): ${label}`];
    return en.flatMap((item, i) => compareTree(item, other[i], `${path}[${i}]`));
  }
  if (typeOf(en) !== "object") return [];
  const join = (key) => (path ? `${path}.${key}` : key);
  const missing = Object.keys(en).filter((k) => !(k in other)).map((k) => `missing key: ${join(k)}`);
  const extra = Object.keys(other).filter((k) => !(k in en)).map((k) => `stale key (not in en): ${join(k)}`);
  const nested = Object.keys(en)
    .filter((k) => k in other)
    .flatMap((k) => compareTree(en[k], other[k], join(k)));
  return [...missing, ...extra, ...nested];
}

// ---- markdown ----

export function splitFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: text };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].trim().replace(/^(["'])(.*)\1$/, "$2");
  }
  return { data, body: match[2] };
}

const COPY_FIELDS = ["author", "image", "hideThumbnail", "unlisted"];
const LOCALIZED_LINK = (lang) => new RegExp(`^/${lang}(?=/)`);

// Internal links may point to /<lang>/...; compare them as English paths.
const normalizeUrl = (url, lang) => url.replace(LOCALIZED_LINK(lang), "");

const KEPT_ATTRS = /\b(class|href|src|id)="([^"]*)"/g;
function tagSequence(body, lang) {
  return [...body.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*)>/g)].map(([, close, name, attrs]) => {
    const kept = [...attrs.matchAll(KEPT_ATTRS)]
      .map(([, key, value]) => `${key}=${key === "href" ? normalizeUrl(value, lang) : value}`)
      .join(" ");
    return `<${close}${name.toLowerCase()} ${kept}>`;
  });
}

const markdownUrls = (body, lang) =>
  [...body.matchAll(/\]\(([^)\s]+)/g)].map(([, url]) => normalizeUrl(url, lang));
const codeBlocks = (body) => body.match(/```[\s\S]*?```/g) || [];

function firstDifference(a, b) {
  const i = a.findIndex((item, idx) => item !== b[idx]);
  const at = i === -1 ? Math.min(a.length, b.length) : i;
  return `#${at}: en ${a[at] ?? "(end)"} | got ${b[at] ?? "(end)"}`;
}

// date: identical, or the English date written in the target language (blog display dates).
export function dateMatches(enDate, otherDate, dateLocale) {
  if (enDate === otherDate) return true;
  const parsed = new Date(enDate);
  if (Number.isNaN(parsed.getTime())) return false;
  return ["numeric", "2-digit"].some(
    (day) => parsed.toLocaleDateString(dateLocale, { day, month: "long", year: "numeric" }) === otherDate,
  );
}

export function compareMarkdown(enText, otherText, { lang, dateLocale }) {
  const en = splitFrontmatter(enText);
  const other = splitFrontmatter(otherText);
  const issues = [];
  const enKeys = Object.keys(en.data).sort().join(",");
  const otherKeys = Object.keys(other.data).sort().join(",");
  if (enKeys !== otherKeys) issues.push(`frontmatter keys differ: en [${enKeys}] vs [${otherKeys}]`);
  for (const field of COPY_FIELDS) {
    if (en.data[field] !== other.data[field]) issues.push(`frontmatter ${field} must match en`);
  }
  if (en.data.date !== undefined && !dateMatches(en.data.date, other.data.date, dateLocale)) {
    issues.push(`date "${other.data.date}" is not en date "${en.data.date}"`);
  }
  for (const field of ["title", "description"]) {
    if (en.data[field] && !other.data[field]) issues.push(`frontmatter ${field} is empty`);
  }
  const enTags = tagSequence(en.body, lang);
  const otherTags = tagSequence(other.body, lang);
  if (enTags.join("\n") !== otherTags.join("\n")) {
    issues.push(`HTML tags/classes/links differ ${firstDifference(enTags, otherTags)}`);
  }
  const enUrls = markdownUrls(en.body, lang);
  if (enUrls.join(" ") !== markdownUrls(other.body, lang).join(" ")) issues.push("markdown link URLs differ");
  if (codeBlocks(en.body).join("") !== codeBlocks(other.body).join("")) issues.push("code blocks differ");
  return issues;
}

// ---- registries ----

// The language group in a redirect rule, e.g. (es|fr|de) -> ["es","fr","de"].
export function redirectLangGroups(text) {
  const asset = new Set(["js", "css"]); // (js|css) is a file-type group, not a language group
  return [...text.matchAll(/\((?:\?:)?((?:[a-z]{2,3}\|)+[a-z]{2,3})\)/g)]
    .map(([, group]) => group.split("|"))
    .filter((group) => !group.every((code) => asset.has(code)));
}

export function missingFromGroups(groups, codes) {
  return groups.flatMap((group) => codes.filter((code) => !group.includes(code)));
}
