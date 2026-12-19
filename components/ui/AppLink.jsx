import NextLink from "next/link";
import { NON_DEFAULT_LANGS } from "@/lib/i18n/config";

// Blog, tutorial and comparison pages are always opened with a plain <a> (full page load).
// /compare/ is hand-written HTML, so client navigation cannot open it.
const PLAIN_ANCHOR_PATH = new RegExp(
  String.raw`^(/(${NON_DEFAULT_LANGS.join("|")}))?/(blog|tutorials|compare)(/|\?|#|$)`,
);

// Static export serves RSC prefetch files at a different path than Next requests,
// so viewport prefetching only produces 404s. Navigation itself is unaffected.
export default function AppLink({ prefetch = false, ...props }) {
  if (typeof props.href === "string" && PLAIN_ANCHOR_PATH.test(props.href)) {
    return <a {...props} />;
  }
  return <NextLink prefetch={prefetch} {...props} />;
}
