import { getServerT } from "@/lib/i18n/serverT";
import { spaceBefore } from "@/lib/i18n/spaceBefore";

const ROW_KEYS = ["start", "spec", "architecture", "transparency", "agents", "changes"];

// Positioning (Sunil, 21 Dec 2026): the design-first, spec-driven AI app
// builder. No competitor names here. Phones stack each row with labels.
export default function WhySection({ lang = "en" }) {
  const t = getServerT(lang);
  const typicalLabel = t("homeWhy.typical");
  const oursLabel = t("homeWhy.ours");

  return (
    <section aria-labelledby="why-title" className="bg-[#FAFBFD] px-4 pb-[clamp(56px,7vw,96px)] sm:px-6">
      <div className="mx-auto max-w-[1100px]">
        <div className="mx-auto max-w-[760px] text-center">
          <span className="block text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#C2570C]">
            {t("homeWhy.eyebrow")}
          </span>
          <h2
            id="why-title"
            className="mt-3 text-balance text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0B1B3A]"
          >
            {t("homeWhy.titleA")} <em className="not-italic text-[#FF7A1A]">{t("homeWhy.titleB")}</em>
            {spaceBefore(t("homeWhy.titleC"))}
            {t("homeWhy.titleC")}
          </h2>
          <p className="mx-auto mt-[18px] max-w-[38em] text-balance text-[clamp(17px,1.5vw,19px)] text-[#51607A]">
            {t("homeWhy.lede")}
          </p>
        </div>

        <table className="mt-8 sm:mt-11 w-full overflow-hidden rounded-[20px] border border-[#E3E8F2] bg-white text-start text-[#0B1B3A] [border-collapse:separate] [border-spacing:0] max-sm:block">
          <caption className="sr-only">{t("homeWhy.caption")}</caption>
          <thead className="max-sm:hidden">
            <tr className="text-[12.5px] font-bold uppercase tracking-[0.08em]">
              <th scope="col" className="px-6 py-5">
                <span className="sr-only">{t("homeWhy.area")}</span>
              </th>
              <th scope="col" className="px-6 py-5 text-start text-[#6B7891]">
                {typicalLabel}
              </th>
              <th scope="col" className="px-6 py-5 text-start text-[#093CAD]">
                {oursLabel}
              </th>
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {ROW_KEYS.map((key) => (
              <tr key={key} className="max-sm:block max-sm:border-t max-sm:border-[#E3E8F2] max-sm:first:border-t-0">
                <th
                  scope="row"
                  className="border-t border-[#E3E8F2] px-6 py-5 text-start align-top text-base font-bold max-sm:block max-sm:border-0 max-sm:px-[18px] max-sm:pb-1.5 max-sm:pt-[18px] sm:w-[16%]"
                >
                  {t(`homeWhy.rows.${key}.label`)}
                </th>
                <td className="border-t border-[#E3E8F2] px-6 py-5 align-top text-base text-[#51607A] max-sm:block max-sm:border-0 max-sm:px-[18px] max-sm:py-1.5">
                  <b className="font-bold text-[#9A3D00] sm:hidden">{typicalLabel}: </b>
                  {t(`homeWhy.rows.${key}.typical`)}
                </td>
                <td className="border-t border-[#E3E8F2] bg-[#F7F9FF] px-6 py-5 align-top text-base font-medium max-sm:mx-3 max-sm:mb-4 max-sm:mt-1 max-sm:block max-sm:rounded-xl max-sm:border-0 max-sm:p-3">
                  <b className="font-bold text-[#093CAD] sm:hidden">{oursLabel}: </b>
                  {t(`homeWhy.rows.${key}.ours`)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
