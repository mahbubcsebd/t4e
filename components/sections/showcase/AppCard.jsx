import Link from "@/components/ui/AppLink";
import { fillTemplate } from "@/lib/i18n/showcaseTranslations";
import { showcasePath } from "@/lib/showcase/helpers";
import AppShot from "./AppShot";
import { AppTags, MakerLine } from "./AppBits";

const CARD_SIZES = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw";

export default function AppCard({ app, lang, ui }) {
  return (
    <Link
      href={showcasePath(lang, app.slug)}
      className="group flex flex-col overflow-hidden bg-card border border-border rounded-2xl hover:border-primary/50 hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <AppShot
        app={app}
        alt={fillTemplate(ui.gallery.screenshotAlt, { name: app.name })}
        sizes={CARD_SIZES}
      />
      <div className="flex flex-col gap-2.5 flex-1 p-5">
        <h3 className="text-xl font-extrabold text-foreground tracking-tight group-hover:text-[#FF7A1A] transition-colors">
          {app.name}
        </h3>
        <MakerLine app={app} by={ui.gallery.by} />
        <p className="text-sm text-foreground/75 leading-relaxed">
          {app.summary}
        </p>
        <div className="mt-auto pt-1">
          <AppTags app={app} />
        </div>
      </div>
    </Link>
  );
}
