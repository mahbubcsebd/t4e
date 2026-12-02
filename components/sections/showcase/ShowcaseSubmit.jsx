import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import SubmitForm from "./SubmitForm";

export default function ShowcaseSubmit({ ui }) {
  const t = ui.how;
  return (
    <section id="submit" className="scroll-mt-24">
      <SectionCard>
        <Container className="bg-white border border-border/80 rounded-2xl p-6 sm:p-10 shadow-xs">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                {t.title}
              </h2>
              <p className="text-foreground/75 mt-2">{t.lead}</p>
            </div>
            <Button asChild size="lg">
              <a href="#submit-form">{t.fillForm}</a>
            </Button>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {t.steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-[#F8FAFD] p-6"
              >
                <span className="grid place-items-center w-9 h-9 rounded-full bg-[#093cad] text-white font-extrabold mb-3">
                  {index + 1}
                </span>
                <h3 className="text-lg font-extrabold text-foreground mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>

          <SubmitForm ui={ui} />
        </Container>
      </SectionCard>
    </section>
  );
}
