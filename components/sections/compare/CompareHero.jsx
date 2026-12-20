import Eyebrow from "@/components/ui/Eyebrow";
import { VERIFIED_ISO } from "@/lib/compare";
import { fillDate } from "./fill";

export default function CompareHero({ ui }) {
  return (
    <section className="pt-8 lg:pt-12 pb-8 lg:pb-10 bg-background border-b border-border text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow className="mb-4">{ui.eyebrow}</Eyebrow>
        <h1 className="max-w-[820px] mx-auto text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-[1.15] mb-6">
          {ui.h1Prefix}
          <span className="text-primary">{ui.h1Highlight}</span>
        </h1>
        <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {fillDate(ui.verifiedIntro, ui.dateLabel, VERIFIED_ISO)}
        </p>
      </div>
    </section>
  );
}
