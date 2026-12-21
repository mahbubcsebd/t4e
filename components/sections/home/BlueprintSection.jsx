import { Check } from "lucide-react";
import { getServerT } from "@/lib/i18n/serverT";
import { localePath } from "@/lib/i18n/config";

// "What's in a Think4Ever design" (Sunil, 21 Dec 2026), from the blog post
// "The Living Blueprint as a System of Record". No competitor names.
const GROUP_KEYS = ["intent", "behavior", "structure", "experience", "delivery"];
const ARTICLE_PATH = "/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/";

// 5 columns on desktop; 2 columns below 900px with Delivery full width.
const CELL =
  "px-3.5 py-4 sm:px-5 sm:py-[22px] border-[#E3E8F2] max-[56.25rem]:border-t max-[56.25rem]:[&:nth-child(-n+2)]:border-t-0 max-[56.25rem]:even:border-s max-[56.25rem]:last:col-span-2 min-[56.25rem]:border-s min-[56.25rem]:first:border-s-0";

export default function BlueprintSection({ lang = "en" }) {
  const t = getServerT(lang);
  const props = t("homeBlueprint.props");

  return (
    <section aria-labelledby="bp-title" className="bg-[#FAFBFD] px-4 pb-[clamp(56px,7vw,96px)] sm:px-6">
      <div className="mx-auto max-w-[1100px]">
        <div className="mx-auto max-w-[760px] text-center">
          <span className="block text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#C2570C]">
            {t("homeBlueprint.eyebrow")}
          </span>
          <h2
            id="bp-title"
            className="mt-3 text-balance text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0B1B3A]"
          >
            {t("homeBlueprint.titleA")}
            <br />
            <em className="not-italic text-[#FF7A1A]">{t("homeBlueprint.titleB")}</em>
          </h2>
          <p className="mx-auto mt-4 max-w-[38em] text-balance text-[clamp(17px,1.5vw,19px)] text-[#51607A]">
            {t("homeBlueprint.lede")}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-2 overflow-hidden rounded-[20px] border border-[#E3E8F2] bg-white sm:mt-11 min-[56.25rem]:grid-cols-5">
          {GROUP_KEYS.map((key) => (
            <div key={key} className={CELL}>
              <h3 className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#093CAD]">
                {t(`homeBlueprint.groups.${key}.title`)}
              </h3>
              <ul className="mt-2.5 grid list-none gap-1.5 p-0 text-[13.5px] text-[#51607A] sm:text-[14.5px]">
                {t(`homeBlueprint.groups.${key}.items`).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ul className="mx-auto mt-[22px] flex max-w-[320px] list-none flex-col gap-2 p-0 text-[15px] font-bold text-[#0B1B3A] sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-7 sm:gap-y-2.5">
          {props.map((text) => (
            <li key={text} className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#093CAD]" strokeWidth={2.6} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
        <a
          href={localePath(lang, ARTICLE_PATH)}
          className="mx-auto mt-[18px] block w-fit text-center text-sm font-bold text-[#093CAD] hover:underline"
        >
          {t("homeBlueprint.link")} <span className="inline-block rtl:-scale-x-100" aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}
