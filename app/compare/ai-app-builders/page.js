import { redirect } from "next/navigation";

// Old URL. Apache sends a 301 (public/.htaccess); this covers dev and static hosts
// and replaces the old static file when out/ is uploaded over it.
export const metadata = { robots: { index: false, follow: true } };

export default function OldCompareRedirect() {
  redirect("/resources/compare-ai-app-builders/");
}
