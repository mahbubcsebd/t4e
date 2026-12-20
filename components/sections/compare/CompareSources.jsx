import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { VERIFIED_ISO } from "@/lib/compare";
import { fillDate } from "./fill";

export default function CompareSources({ ui, sources }) {
  return (
    <section id="sources" className="py-6 md:py-8 lg:py-12 bg-background border-b border-border">
      <SectionCard>
        <Container>
          <SectionHeading
            title={ui.sourcesTitle}
            subtitle={fillDate(ui.sourcesIntro, ui.dateLabel, VERIFIED_ISO)}
            className="mb-10 md:mb-12 relative z-10"
          />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
            {sources.map((source) => (
              <li key={source.name} className="shadow-sm bg-card/80 border border-border/60 rounded-xl p-5 hover:border-primary/50 transition-colors">
                <h3 className="text-sm font-bold text-foreground mb-2">{source.name}</h3>
                <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                  {source.links.map((link) => (
                    <a key={link.href} href={link.href} className="text-primary underline underline-offset-2 hover:text-primary/80">{link.label}</a>
                  ))}
                </p>
              </li>
            ))}
          </ul>
          <p className="relative z-10 text-xs text-muted-foreground mt-8 max-w-3xl mx-auto text-center leading-relaxed">
            {fillDate(ui.disclaimer, ui.dateLabel, VERIFIED_ISO)}
          </p>
        </Container>
      </SectionCard>
    </section>
  );
}
