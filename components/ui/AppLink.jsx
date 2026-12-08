import NextLink from "next/link";

// Blog and tutorial pages are always opened with a plain <a> (full page load).
const PLAIN_ANCHOR_PATH = /^(\/(es|nl))?\/(blog|tutorials)(\/|\?|#|$)/;

// Static export serves RSC prefetch files at a different path than Next requests,
// so viewport prefetching only produces 404s. Navigation itself is unaffected.
export default function AppLink({ prefetch = false, ...props }) {
  if (typeof props.href === "string" && PLAIN_ANCHOR_PATH.test(props.href)) {
    return <a {...props} />;
  }
  return <NextLink prefetch={prefetch} {...props} />;
}
