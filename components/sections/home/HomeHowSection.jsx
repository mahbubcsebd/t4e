import { getServerT } from "@/lib/i18n/serverT";
import { CheckVisual, ImpactVisual, MapVisual } from "@/components/sections/home/how/StepVisuals";
import ExistingCodeRow from "@/components/sections/home/how/ExistingCodeRow";
import LivingContextPanel from "@/components/sections/home/how/LivingContextPanel";
import VideoPills from "@/components/sections/home/how/VideoPills";

// One "How it works" replaces the five old product sections (Sunil, 21 Dec
// 2026). Phones keep only the step 2 visual.
const STEPS = [
  { key: "design", Visual: MapVisual, isPhoneVisual: false },
  { key: "review", Visual: CheckVisual, isPhoneVisual: true },
  { key: "build", Visual: ImpactVisual, isPhoneVisual: false },
];
const VIDEO_KEYS = ["label", "codeToDesign", "designToCode", "hardening", "more"];

export default function HomeHowSection({ lang = "en" }) {
  const t = getServerT(lang);
  const videoLabels = Object.fromEntries(VIDEO_KEYS.map((k) => [k, t(`homeHow.videos.${k}`)]));

  return (
    <section id="how" aria-labelledby="how-title" className="bg-[#FAFBFD] px-4 pb-[clamp(56px,7vw,96px)] sm:px-6">
      <div className="mx-auto max-w-[1100px]">
        <div className="mx-auto max-w-[720px] text-center">
          <span className="block text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#C2570C]">
            {t("homeHow.eyebrow")}
          </span>
          <h2
            id="how-title"
            className="mt-3 text-balance text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0B1B3A]"
          >
            {t("homeHow.titleA")} <em className="not-italic text-[#FF7A1A]">{t("homeHow.titleB")}</em>
          </h2>
          <p className="mt-4 text-balance text-[clamp(16px,1.5vw,19px)] text-[#51607A]">{t("homeHow.lede")}</p>
        </div>

        <div className="mx-auto mt-9 grid max-w-[520px] gap-4 sm:mt-14 sm:gap-6 min-[56.25rem]:max-w-none min-[56.25rem]:grid-cols-3">
          {STEPS.map(({ key, Visual, isPhoneVisual }, i) => (
            <article key={key} className="flex flex-col rounded-[20px] border border-[#E3E8F2] bg-white p-5 sm:p-7">
              <span className="text-[13px] font-bold tracking-[0.06em] text-[#C2570C]">0{i + 1}</span>
              <h3 className="mt-2 text-[22px] font-bold tracking-[-0.02em] text-[#0B1B3A]">
                {t(`homeHow.steps.${key}.title`)}
              </h3>
              <p className="mt-2 text-[15.5px] text-[#51607A]">{t(`homeHow.steps.${key}.text`)}</p>
              <div className={isPhoneVisual ? "flex flex-1 flex-col" : "flex flex-1 flex-col max-sm:hidden"}>
                <Visual t={t} />
              </div>
            </article>
          ))}
        </div>

        <ExistingCodeRow t={t} lang={lang} />
        <LivingContextPanel t={t} />
        <VideoPills labels={videoLabels} />
      </div>
    </section>
  );
}
