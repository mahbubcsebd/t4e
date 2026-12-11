// Static export has one root layout, so every page is emitted with <html lang="en">.
// After build, rewrite lang (and dir for RTL) of each language folder to match.
import fs from "node:fs";
import path from "node:path";
import { ENABLED_LOCALES, DEFAULT_LANG } from "../lib/i18n/config.js";

const OUT_DIR = "out";
const LOCALES = ENABLED_LOCALES.filter((l) => l.code !== DEFAULT_LANG);

function* htmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith(".html")) yield full;
  }
}

const htmlAttrs = ({ htmlLang, dir }) =>
  dir === "rtl" ? `<html lang="${htmlLang}" dir="rtl"` : `<html lang="${htmlLang}"`;

let changed = 0;
for (const locale of LOCALES) {
  const dir = path.join(OUT_DIR, locale.code);
  if (!fs.existsSync(dir)) continue;
  for (const file of htmlFiles(dir)) {
    const html = fs.readFileSync(file, "utf8");
    const next = html.replace(/<html lang="en"/, htmlAttrs(locale));
    if (next === html) continue;
    fs.writeFileSync(file, next);
    changed += 1;
  }
}
console.log(`set-html-lang: updated ${changed} files`);
