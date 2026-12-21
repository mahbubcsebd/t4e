import { getServerT } from "@/lib/i18n/serverT";
import StartFreeButton from "@/components/sections/home/StartFreeButton";

// Closing panel: one line, one button (Sunil, 21 Dec 2026). Copy as approved;
// heading scale matches the sections above, on the brand blue panel.
export default function HomeClosingSection({ lang = "en" }) {
  const t = getServerT(lang);

  return (
    <section aria-labelledby="close-title" className="bg-[#FAFBFD] px-4 pb-[clamp(56px,7vw,96px)] sm:px-6">
      <div className="relative isolate mx-auto max-w-[1100px] overflow-hidden rounded-3xl bg-[#093CAD] px-5 py-12 sm:rounded-[28px] sm:py-[clamp(56px,6vw,80px)] text-center text-white shadow-[0_30px_60px_-30px_rgba(9,60,173,.55)]">
        {/* Dot grid (blueprint paper) + soft blue / orange light */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,.14)_1px,transparent_1px)] bg-size-[22px_22px] [mask-image:radial-gradient(70%_80%_at_50%_45%,#000,transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(45%_70%_at_12%_0%,rgba(96,140,255,.45),transparent_70%),radial-gradient(40%_60%_at_92%_100%,rgba(255,122,26,.35),transparent_70%)]"
        />

        <h2
          id="close-title"
          className="mx-auto max-w-[14em] text-balance text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.1] tracking-[-0.02em]"
        >
          {t("homeClosing.title")}
        </h2>
        <p className="mx-auto mt-4 max-w-[34em] text-balance text-[clamp(17px,1.5vw,19px)] text-[#D6E3FF]">
          {t("homeClosing.text")}
        </p>

        <StartFreeButton
          label={t("homeClosing.button")}
          className="mt-8 bg-white text-[#093CAD] shadow-[0_8px_20px_-8px_rgba(0,0,0,.35)] hover:bg-[#EEF3FC] focus-visible:outline-white max-sm:w-full"
        />
      </div>
    </section>
  );
}
