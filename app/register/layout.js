import { NOINDEX_ROBOTS } from "@/lib/seo";

// The page is a client component, so its metadata lives here.
export const metadata = { robots: NOINDEX_ROBOTS };

export default function Layout({ children }) {
  return children;
}
