import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { fillTemplate } from "@/lib/i18n/showcaseTranslations";
import {
  NEXT_EVENT,
  NEXT_EVENT_SIGNUP_URL,
  SHOWCASE_EVENTS,
} from "@/lib/showcase/config";

export default function ShowcaseEvents({ ui, counts, onPick }) {
  const next = NEXT_EVENT ? ui.events[NEXT_EVENT.id] : null;

  return (
    <section id="events">
      <SectionCard>
        <Container className="bg-white border border-border/80 rounded-2xl p-6 sm:p-10 shadow-xs">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {ui.eventsSection.title}
          </h2>
          <p className="text-foreground/75 mt-2">{ui.eventsSection.lead}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-7">
            {SHOWCASE_EVENTS.map(({ id }) => {
              const event = ui.events[id];
              return (
                <div
                  key={id}
                  className="flex flex-col items-start gap-2 rounded-2xl bg-foreground p-6 sm:p-7 text-white"
                >
                  <small className="text-xs font-bold uppercase tracking-wider text-[#FF7A1A]">
                    {event.date}
                  </small>
                  <h3 className="text-2xl font-extrabold">{event.title}</h3>
                  <p className="text-white/75">{event.blurb}</p>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => onPick(id)}
                    className="mt-2 bg-white text-foreground hover:bg-white/90 shadow-none"
                  >
                    {fillTemplate(ui.eventsSection.seeApps, { n: counts[id] || 0 })}
                  </Button>
                </div>
              );
            })}
            {next && (
              <div className="flex flex-col items-start gap-2 rounded-2xl border-2 border-dashed border-border p-6 sm:p-7 text-muted-foreground">
                <small className="text-xs font-bold uppercase tracking-wider text-[#FF7A1A]">
                  {ui.eventsSection.comingNext} · {next.date}
                </small>
                <h3 className="text-2xl font-extrabold text-foreground">
                  {next.title}
                </h3>
                <p>{next.blurb}</p>
                {NEXT_EVENT_SIGNUP_URL && (
                  <Button asChild variant="outline" size="sm" className="mt-2">
                    <a href={NEXT_EVENT_SIGNUP_URL}>{ui.eventsSection.signUp}</a>
                  </Button>
                )}
              </div>
            )}
          </div>
        </Container>
      </SectionCard>
    </section>
  );
}
