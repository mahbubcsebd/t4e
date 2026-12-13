import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import JsonLd from "@/components/JsonLd";
import Link from "@/components/ui/AppLink";
import { Button } from "@/components/ui/button";
import { fillTemplate, formatShowcaseDate, showcasePath } from "@/lib/showcase/helpers";
import { getShowcaseApps, getShowcaseUi } from "@/lib/showcase/data";
import { localePath } from "@/lib/i18n/config";
import { buildShowcaseAppLd } from "@/lib/showcase/jsonLd";
import AppCard from "./AppCard";
import AppShot from "./AppShot";
import { AppTags, MakerLine } from "./AppBits";

const HEADING = "text-xs font-bold uppercase tracking-wider text-[#FF7A1A] mt-7 mb-2";

function Fact({ label, children }) {
  return (
    <>
      <dt className="font-bold text-foreground mt-3">{label}</dt>
      <dd className="text-foreground/75">{children}</dd>
    </>
  );
}

function AppSidebar({ app, ui, lang }) {
  const t = ui.detail;
  return (
    <aside className="flex flex-col gap-3 lg:border-s lg:border-border lg:ps-6 pt-6 lg:pt-0 border-t lg:border-t-0 border-border">
      <Button asChild size="lg">
        <a href={app.url} target="_blank" rel="noopener noreferrer">
          {t.tryLive}
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </Button>
      <Button asChild variant="outline" size="lg">
        <a href={localePath(lang, "/")}>{t.buildYours}</a>
      </Button>
      <dl className="text-sm mt-1">
        <Fact label={t.madeBy}>{app.makerLabel}</Fact>
        <Fact label={t.for}>{app.audience}</Fact>
        <Fact label={t.category}>{app.categoryLabel}</Fact>
        {app.eventLabels.length > 0 && (
          <Fact label={t.event}>{app.eventLabels.join(", ")}</Fact>
        )}
        <Fact label={t.language}>{app.languageLabel}</Fact>
        {app.region && <Fact label={t.region}>{app.region}</Fact>}
        <Fact label={t.added}>{formatShowcaseDate(app.added, lang)}</Fact>
      </dl>
    </aside>
  );
}

export default function ShowcaseAppDetail({ app, lang }) {
  const ui = getShowcaseUi(lang);
  const t = ui.detail;
  const others = getShowcaseApps(lang)
    .filter((item) => item.slug !== app.slug)
    .slice(0, 3);

  return (
    <div className="py-6 md:py-10 space-y-8 sm:space-y-12">
      <JsonLd data={buildShowcaseAppLd({ app, lang, ui })} />
      <section>
        <SectionCard>
          <Container className="bg-white border border-border/80 rounded-2xl p-4 sm:p-8 shadow-xs">
            <Link
              href={showcasePath(lang)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF7A1A] hover:underline mb-4"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              {t.back}
            </Link>
            <div className="overflow-hidden rounded-2xl border border-border">
              <AppShot
                app={app}
                alt={fillTemplate(ui.gallery.screenshotAlt, { name: app.name })}
                sizes="(min-width: 1024px) 1100px, 100vw"
                priority
                className="h-[220px] sm:h-[340px]"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 mt-8">
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                  {app.name}
                </h1>
                <MakerLine app={app} by={ui.gallery.by} className="mt-2" />
                <p
                  lang={app.language}
                  className="mt-4 border-s-[3px] border-border ps-3 italic text-foreground/75"
                >
                  “{app.tagline}”
                </p>
                <div className="mt-4">
                  <AppTags app={app} />
                </div>

                <h2 className={HEADING}>{t.problem}</h2>
                <p className="text-foreground/85 leading-relaxed">{app.problem}</p>

                <h2 className={HEADING}>{t.built}</h2>
                <ul className="list-disc ps-5 space-y-1.5 text-foreground/85 leading-relaxed">
                  {app.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {app.howBuilt && (
                  <>
                    <h2 className={HEADING}>{t.howBuilt}</h2>
                    <p className="text-foreground/85 leading-relaxed">
                      {app.howBuilt}
                    </p>
                  </>
                )}
                {app.disclaimer && (
                  <p className="mt-6 rounded-xl bg-[#F8FAFD] border border-border px-4 py-3 text-sm text-foreground/75">
                    {app.disclaimer}
                  </p>
                )}
              </div>
              <AppSidebar app={app} ui={ui} lang={lang} />
            </div>
          </Container>
        </SectionCard>
      </section>

      {others.length > 0 && (
        <section>
          <SectionCard>
            <Container className="bg-white border border-border/80 rounded-2xl p-6 sm:p-10 shadow-xs">
              <h2 className="text-2xl font-extrabold text-foreground tracking-tight mb-6">
                {t.moreApps}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {others.map((item) => (
                  <AppCard key={item.slug} app={item} lang={lang} ui={ui} />
                ))}
              </div>
            </Container>
          </SectionCard>
        </section>
      )}
      <p className="max-w-3xl mx-auto px-6 pb-4 text-center text-sm text-muted-foreground">
        {ui.fine}
      </p>
    </div>
  );
}
