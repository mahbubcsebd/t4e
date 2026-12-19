// Runs after every build, on the HTML in out/:
// 1. Static export has one root layout, so every page is emitted with <html lang="en">.
//    Rewrite lang (and dir for RTL) of each language folder to match.
// 2. Static export has no font preload. Add it, so text does not wrap again
//    (and move the page) when the font arrives late.
import fs from "node:fs";
import path from "node:path";
import { ENABLED_LOCALES, DEFAULT_LANG } from "../lib/i18n/config.js";

const OUT_DIR = "out";
const FONT_URL = "/_next/static/media";
const PRELOADED_FONT = /^dm-sans-latin-wght-normal\..*\.woff2$/; // DM Sans latin file from app/fonts.css
const LOCALES = new Map(
  ENABLED_LOCALES.filter((l) => l.code !== DEFAULT_LANG).map((l) => [l.code, l]),
);

function* htmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith(".html")) yield full;
  }
}

const htmlAttrs = ({ htmlLang, dir }) =>
  dir === "rtl" ? `<html lang="${htmlLang}" dir="rtl"` : `<html lang="${htmlLang}"`;

function fontPreloadTags() {
  const fonts = fs.readdirSync(path.join(OUT_DIR, FONT_URL)).filter((f) => PRELOADED_FONT.test(f));
  if (!fonts.length) throw new Error(`no preloadable font in ${OUT_DIR}${FONT_URL}`);
  return fonts
    .map((f) => `<link rel="preload" href="${FONT_URL}/${f}" as="font" type="font/woff2" crossorigin="">`)
    .join("");
}

const preloadTags = fontPreloadTags();

function transform(html, locale) {
  const withLang = locale ? html.replace(/<html lang="en"/, htmlAttrs(locale)) : html;
  // Only pages Next built use this font; hand-written pages (public/compare) do not.
  if (!html.includes("/_next/static/") || html.includes('as="font"')) return withLang;
  return withLang.replace(/<head>/, `<head>${preloadTags}`);
}

let changed = 0;
for (const file of htmlFiles(OUT_DIR)) {
  const locale = LOCALES.get(path.relative(OUT_DIR, file).split(path.sep)[0]);
  const html = fs.readFileSync(file, "utf8");
  const next = transform(html, locale);
  if (next === html) continue;
  fs.writeFileSync(file, next);
  changed += 1;
}
console.log(`set-html-lang: updated ${changed} files`);
