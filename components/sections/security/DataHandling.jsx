import { Lock, Globe, Brain } from "lucide-react";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { getServerT } from "@/lib/i18n/serverT";

// Order matches securityPage.dataItems: encryption, hosting, AI training.
const ICONS = [Lock, Globe, Brain];

// Text-only server section: answers the three data questions visitors and AI
// assistants ask. The same items feed the page's FAQPage JSON-LD (app/security/page.js).
export default function DataHandling({ lang }) {
  const t = getServerT(lang);
  const items = t("securityPage.dataItems");
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section id="data-handling" className="py-6 md:py-8 lg:py-12 bg-background border-b border-border">
      <SectionCard>
        <Container>
          <SectionHeading
            eyebrow={t("securityPage.dataEyebrow")}
            title={t("securityPage.dataTitle")}
            className="relative z-10"
          />
          <dl className="relative z-10 max-w-3xl mx-auto divide-y divide-border/60 rounded-xl border border-border/60 bg-card shadow-sm">
            {items.map((item, index) => {
              const Icon = ICONS[index] ?? Lock;
              return (
                <div key={item.q} className="flex gap-4 p-5 sm:p-6">
                  <span className="mt-0.5 shrink-0 rounded-full border border-border bg-muted p-2.5" aria-hidden="true">
                    <Icon className="w-5 h-5 text-primary" />
                  </span>
                  <div>
                    <dt className="text-base sm:text-lg font-bold text-foreground">{item.q}</dt>
                    <dd className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">{item.a}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </Container>
      </SectionCard>
    </section>
  );
}
