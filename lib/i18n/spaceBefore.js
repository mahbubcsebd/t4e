// Space to put between two parts of a split heading (titleA / titleB / titleC).
// English ends a heading with "?" or ".", but translations may move a word
// there ("gì?") or keep only the mark ("?", "。", "\u00a0?"). A space goes in
// only when the next part starts with a letter or digit (SEO task M36).
// Japanese, Chinese and Korean endings ("です。", "입니다.") attach without one.
const STARTS_WITH_WORD = /^[\p{L}\p{N}]/u;
const ATTACHES = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;

export function spaceBefore(nextPart) {
  if (typeof nextPart !== "string") return "";
  return STARTS_WITH_WORD.test(nextPart) && !ATTACHES.test(nextPart) ? " " : "";
}
