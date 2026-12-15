// Extra fonts for scripts DM Sans does not cover, keyed by LOCALES[].font.
// DM Sans already ships latin + latin-ext @font-face (fr de it id tr da sv fi need nothing here).
//
// Add the loader when the first language using it ships, not before: every
// loader here adds its @font-face CSS to all /[lang]/ pages. preload: false
// keeps the files themselves from downloading unless the page uses the glyphs.
//
//   import { Noto_Sans, Noto_Sans_JP, Noto_Sans_KR, Noto_Sans_SC, Noto_Sans_Arabic, Noto_Sans_Bengali, Noto_Sans_Devanagari, Noto_Sans_Armenian } from "next/font/google";
//   noto:   Noto_Sans({ subsets: ["cyrillic", "greek", "vietnamese"], weight: ["300","400","500","700","900"], preload: false, display: "swap" })  // bg, vi
//   jp:     Noto_Sans_JP({ weight: ["400","500","700","900"], preload: false, display: "swap" })
//   kr:     Noto_Sans_KR({ weight: ["400","500","700","900"], preload: false, display: "swap" })
//   arabic: Noto_Sans_Arabic({ subsets: ["arabic"], weight: ["400","500","700","900"], preload: false, display: "swap" })
import { Noto_Sans, Noto_Sans_JP, Noto_Sans_KR, Noto_Sans_SC, Noto_Sans_Arabic, Noto_Sans_Bengali, Noto_Sans_Devanagari, Noto_Sans_Armenian } from "next/font/google";

const noto = Noto_Sans({
  subsets: ["cyrillic", "greek", "vietnamese"],
  weight: ["300", "400", "500", "700", "900"],
  preload: false,
  display: "swap",
});

const jp = Noto_Sans_JP({
  // variable font: one request set instead of 4 weights (CJK has ~100 unicode-range files each)
  preload: false,
  display: "swap",
});

const kr = Noto_Sans_KR({
  // variable font: one request set instead of 4 weights (CJK has ~100 unicode-range files each)
  preload: false,
  display: "swap",
});

const sc = Noto_Sans_SC({
  // variable font: one request set instead of 4 weights (CJK has ~100 unicode-range files each)
  preload: false,
  display: "swap",
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "900"],
  preload: false,
  display: "swap",
});

const bengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "700", "900"],
  preload: false,
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "700", "900"],
  preload: false,
  display: "swap",
});

const armenian = Noto_Sans_Armenian({
  subsets: ["armenian"],
  weight: ["400", "500", "700", "900"],
  preload: false,
  display: "swap",
});

export const LANG_FONTS = { noto, jp, kr, sc, arabic, bengali, devanagari, armenian };

// CSS that puts the language's font in front of DM Sans (Tailwind font-sans reads --font-sans).
export function langFontCss(locale) {
  const font = LANG_FONTS[locale.font];
  if (!font) return "";
  return `html:lang(${locale.htmlLang}){--font-sans:${font.style.fontFamily},var(--font-dm-sans),sans-serif}`;
}
