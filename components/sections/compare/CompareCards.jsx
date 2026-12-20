import { Layers, GitBranch, ShieldCheck, Plug, Tag, Users, KeyRound, Smartphone, Server } from "lucide-react";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";

const SUMMARY_ICONS = [Layers, GitBranch, ShieldCheck, Plug, Tag];
const DIFFERENCE_ICONS = [Layers, GitBranch, ShieldCheck, Plug, Users, KeyRound];
const FIT_ICONS = [Smartphone, Server];

// Same card as the Security and Resources pages: icon disc, tag pill, title, text, hover glow.
function InfoCard({ icon: Icon, tag, title, text }) {
  return (
    <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-6 sm:p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col items-center text-center group overflow-hidden translate-y-0 hover:-translate-y-1">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10 flex flex-col items-center flex-grow">
        <div className="mb-5 p-4 rounded-full bg-muted border border-border transition-all duration-500 group-hover:scale-110">
          <Icon className="w-6 h-6 text-foreground" aria-hidden="true" />
        </div>
        {tag && (
          <span className="mb-4 text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-[0.2em] border border-border">
            {tag}
          </span>
        )}
        <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/90 transition-colors duration-300">{text}</p>
      </div>
    </div>
  );
}

function CardSection({ id, title, intro, children }) {
  return (
    <section id={id} className="py-6 md:py-8 lg:py-12 bg-background border-b border-border">
      <SectionCard>
        <Container>
          <SectionHeading title={title} subtitle={intro} className="mb-10 md:mb-12 relative z-10" />
          {children}
        </Container>
      </SectionCard>
    </section>
  );
}

export function Summary({ ui, points }) {
  return (
    <CardSection id="summary" title={ui.summaryTitle} intro={ui.summaryIntro}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {points.map((point, i) => (
          <InfoCard key={point.title} icon={SUMMARY_ICONS[i % SUMMARY_ICONS.length]} title={point.title} text={point.text} />
        ))}
      </div>
    </CardSection>
  );
}

export function Differences({ ui, items }) {
  return (
    <CardSection id="differences" title={ui.differencesTitle}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {items.map((item, i) => (
          <InfoCard key={item.title} icon={DIFFERENCE_ICONS[i % DIFFERENCE_ICONS.length]} tag={String(i + 1).padStart(2, "0")} title={item.title} text={item.text} />
        ))}
      </div>
    </CardSection>
  );
}

export function FitNotes({ ui, items }) {
  return (
    <CardSection id="fit" title={ui.fitTitle}>
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto relative z-10">
        {items.map((item, i) => (
          <InfoCard key={item.title} icon={FIT_ICONS[i % FIT_ICONS.length]} title={item.title} text={item.text} />
        ))}
      </div>
    </CardSection>
  );
}
