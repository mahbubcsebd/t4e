import { getServerT } from "@/lib/i18n/serverT";
import { localePath } from "@/lib/i18n/config";

// Grey wordmarks until logo permission is confirmed; each opens its story.
const CUSTOMERS = [
  { name: "EY", slug: "ey", isLarge: true },
  { name: "YogiFi", slug: "yogifi" },
  { name: "Insignian Homes", slug: "insignian-homes" },
];

export default function CustomerStrip({ lang = "en" }) {
  const t = getServerT(lang);

  return (
    <section aria-labelledby="customers-strip-title" className="bg-[#FAFBFD] px-4 pb-[clamp(56px,7vw,96px)] text-center">
      <h2
        id="customers-strip-title"
        className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#6B7891]"
      >
        {t("homeCustomers.title")}
      </h2>
      <ul className="mt-[22px] flex flex-wrap items-center justify-center gap-x-[clamp(24px,7vw,88px)] gap-y-3">
        {CUSTOMERS.map(({ name, slug, isLarge }) => (
          <li key={slug}>
            <a
              href={localePath(lang, `/customers/${slug}/`)}
              aria-label={t("homeCustomers.storyLabel").replace("{name}", name)}
              className={`font-black tracking-[-0.02em] text-[#8E99AE] transition-colors hover:text-[#0B1B3A] focus-visible:text-[#0B1B3A] ${
                isLarge ? "text-[24px] sm:text-[clamp(28px,3vw,34px)]" : "text-[19px] sm:text-[clamp(20px,2.4vw,26px)]"
              }`}
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
      <a
        href={localePath(lang, "/customers/")}
        className="mt-[22px] inline-block text-sm font-bold text-[#093CAD] hover:underline"
      >
        {t("homeCustomers.link")} <span className="inline-block rtl:-scale-x-100" aria-hidden="true">&rarr;</span>
      </a>
    </section>
  );
}
