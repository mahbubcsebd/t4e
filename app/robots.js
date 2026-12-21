import { SITE_URL } from "@/lib/authors";

export const dynamic = "force-static";

export default function robots() {
  return {
    // /register/ and /onboarding/ use a noindex meta tag instead: a Disallow would hide it.
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
