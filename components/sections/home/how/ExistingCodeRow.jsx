import { localePath } from "@/lib/i18n/config";

// "Already have code?" row (Sunil, 21 Dec 2026): plain links, no cards.
// Blog and tutorial links stay plain <a> (full page load).
const ITEMS = [
  { key: "legacy", path: "/tutorials/turn-existing-code-into-a-living-blueprint/" },
  // Swap for a migration guide when one exists
  { key: "migrate", path: "/blog/code-visualization-real-codebases/" },
  { key: "harden", path: "/blog/from-prototype-to-production-think4ever-hardening/" },
];

export default function ExistingCodeRow({ t, lang }) {
  return (
    <div className="mb-4 mt-8 grid sm:mt-10 items-start gap-4 border-t border-[#E3E8F2] px-1 pb-1 pt-6 min-[56.25rem]:grid-cols-[auto_repeat(3,1fr)] min-[56.25rem]:gap-7">
      <span className="pt-[3px] text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#C2570C]">
        {t("homeHow.existing.label")}
      </span>
      {ITEMS.map(({ key, path }) => (
        <a key={key} href={localePath(lang, path)} className="group block">
          <b className="block text-base text-[#0B1B3A] group-hover:text-[#093CAD]">{t(`homeHow.existing.${key}.title`)}</b>
          <span className="mt-1 block text-[14.5px] text-[#51607A]">{t(`homeHow.existing.${key}.text`)}</span>
        </a>
      ))}
    </div>
  );
}
