// Design as living context for coding agents (Sunil, 21 Dec 2026). Facts from
// the "Design in Think, Code in Claude" tutorial; agent names as plain text.
import { spaceBefore } from "@/lib/i18n/spaceBefore";

const STEP = "flex items-baseline gap-2.5 rounded-xl border border-[#E3E8F2] bg-[#F5F7FB] px-3.5 py-2.5";
const NUM = "shrink-0 text-xs font-bold text-[#C2570C]";

export default function LivingContextPanel({ t }) {
  return (
    <div className="mt-6 grid items-center gap-7 rounded-[20px] border border-[#E3E8F2] bg-white p-[22px] min-[56.25rem]:grid-cols-[1.3fr_1fr] min-[56.25rem]:px-8 min-[56.25rem]:py-7">
      <div>
        <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#0B1B3A]">
          {t("homeHow.context.titleA")}{" "}
          <em className="not-italic text-[#FF7A1A]">{t("homeHow.context.titleB")}</em>
          {spaceBefore(t("homeHow.context.titleC"))}
          {t("homeHow.context.titleC")}
        </h3>
        <p className="mt-2 text-[15.5px] text-[#51607A]">{t("homeHow.context.text")}</p>
      </div>
      <ol className="m-0 grid list-none gap-2 p-0 text-sm text-[#51607A]">
        <li className={STEP}>
          <b className={NUM}>01</b>
          <span>
            {t("homeHow.context.step1A")} <b className="text-[#0B1B3A]">{t("homeHow.context.step1Menu")}</b>
            {t("homeHow.context.step1B")}{" "}
            <code className="rounded-md border border-[#E3E8F2] bg-white px-1.5 py-px text-[12.5px]">think4ever</code>{" "}
            {t("homeHow.context.step1C")}
          </span>
        </li>
        {["step2", "step3"].map((key, i) => (
          <li key={key} className={STEP}>
            <b className={NUM}>0{i + 2}</b>
            <span>{t(`homeHow.context.${key}`)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
