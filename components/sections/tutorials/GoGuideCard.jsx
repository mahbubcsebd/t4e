import { getGoGuideUrl } from "@/lib/goGuides";
import { getServerT } from "@/lib/i18n/serverT";

// Server component: link from a tutorial to its quick guide on go.think4ever.com.
export default function GoGuideCard({ slug, lang = "en" }) {
  const url = getGoGuideUrl(slug, lang);
  if (!url) return null;
  const t = getServerT(lang);

  return (
    <aside className="mt-8 flex flex-col gap-4 rounded-xl border border-border/60 bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <p className="text-base font-medium text-foreground">{t("goGuide.text")}</p>
      <a
        href={url}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {t("goGuide.cta")}
        <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
      </a>
    </aside>
  );
}
