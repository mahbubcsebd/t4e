// Extra fonts for scripts DM Sans does not cover, keyed by LOCALES[].font.
// DM Sans already ships latin + latin-ext (fr de it id tr da sv fi need nothing here).
//
// Self-hosted from @fontsource-variable/* packages: no Google request at build or run time.
// Each wght.css holds unicode-range @font-face rules, so the browser only downloads the
// slices a page actually uses. Add a package + a LANG_FONTS entry when a new script ships.
import "@fontsource-variable/noto-sans/wght.css";
import "@fontsource-variable/noto-sans-jp/wght.css";
import "@fontsource-variable/noto-sans-kr/wght.css";
import "@fontsource-variable/noto-sans-sc/wght.css";
import "@fontsource-variable/noto-sans-arabic/wght.css";
import "@fontsource-variable/noto-sans-bengali/wght.css";
import "@fontsource-variable/noto-sans-devanagari/wght.css";
import "@fontsource-variable/noto-sans-armenian/wght.css";

export const LANG_FONTS = {
  noto: '"Noto Sans Variable"', // bg, vi (cyrillic, greek, vietnamese)
  jp: '"Noto Sans JP Variable"',
  kr: '"Noto Sans KR Variable"',
  sc: '"Noto Sans SC Variable"',
  arabic: '"Noto Sans Arabic Variable"',
  bengali: '"Noto Sans Bengali Variable"',
  devanagari: '"Noto Sans Devanagari Variable"',
  armenian: '"Noto Sans Armenian Variable"',
};

// CSS that puts the language's font in front of DM Sans (Tailwind font-sans reads --font-sans).
export function langFontCss(locale) {
  const family = LANG_FONTS[locale.font];
  if (!family) return "";
  return `html:lang(${locale.htmlLang}){--font-sans:${family},var(--font-dm-sans),sans-serif}`;
}
