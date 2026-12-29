import Image from "next/image";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import { localePath } from "@/lib/i18n/config";
import { Building2, Rocket, Factory, ShieldAlert } from "lucide-react";

// "More customer stories" at the end of each story page (SEO task M37).
// Cards come from the translated /customers/ copy (index.cards), so they are
// in the page's language; the current story is left out.
const TAG_ICONS = {
  "/customers/ey/": Building2,
  "/customers/yogifi/": Rocket,
  "/customers/insignian-homes/": Factory,
  "/customers/security-incident-response/": ShieldAlert,
};

// The YogiFi logo is white, so it needs a dark background.
const DARK_LOGO_HREF = "/customers/yogifi/";

function StoryLogo({ card }) {
  if (!card.logo) return null;
  const image = (
    <Image
      src={card.logo}
      alt={`${card.who} logo`}
      width={100}
      height={24}
      className="max-h-6 max-w-[100px] object-contain w-auto h-auto"
    />
  );
  return (
    <div className="h-8 mb-2 flex items-center">
      {card.href === DARK_LOGO_HREF ? (
        <div className="bg-[#0B1B3A] px-2 py-1 rounded inline-flex items-center">{image}</div>
      ) : (
        image
      )}
    </div>
  );
}

export default function RelatedStories({ cards, currentHref, title, readStory, language }) {
  const others = (cards || []).filter((card) => card.href !== currentHref);
  if (others.length === 0) return null;

  return (
    <section>
      <SectionCard>
        <Container className="bg-white border border-border/80 rounded-2xl p-6 sm:p-10 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-extrabold text-foreground mb-6">{title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {others.map((card) => {
              const Icon = TAG_ICONS[card.href];
              return (
                <a
                  key={card.href}
                  href={localePath(language, card.href)}
                  className="group bg-muted/20 border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20 mb-3">
                      {Icon ? <Icon className="w-3 h-3" /> : null}
                      {card.tag}
                    </span>
                    <StoryLogo card={card} />
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {card.who}
                    </h3>
                    <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed mb-4">{card.desc}</p>
                  </div>
                  <span className="text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {readStory}
                  </span>
                </a>
              );
            })}
          </div>
        </Container>
      </SectionCard>
    </section>
  );
}
