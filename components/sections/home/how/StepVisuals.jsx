// Drawn visuals for the three How it works cards (decorative: aria-hidden).
// Real product screenshots can replace them later; keep one per card.
const VIS_BOX =
  "mt-6 flex min-h-[200px] flex-1 flex-col justify-center gap-2 rounded-[14px] border border-[#E3E8F2] bg-[#F5F7FB] p-4 text-[13px]";
const NODE = "absolute whitespace-nowrap rounded-lg border border-[#D5DEEF] bg-white px-2.5 py-1.5 text-xs font-bold";

const MAP_NODES = [
  { key: "requirements", className: "start-[4%] top-[8%]" },
  { key: "rules", className: "end-[4%] top-[8%]" },
  { key: "workflows", className: "bottom-[8%] start-[2%]" },
  { key: "architecture", className: "bottom-[8%] end-[2%]" },
  { key: "screens", className: "bottom-0 left-1/2 -translate-x-1/2" },
];

export function MapVisual({ t }) {
  return (
    <div className={VIS_BOX} aria-hidden="true">
      <div className="relative h-[170px]">
        <svg viewBox="0 0 300 170" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path
            d="M150 85 60 30M150 85 240 30M150 85 50 140M150 85 250 140M150 85 150 150"
            fill="none"
            stroke="#B9C9EE"
            strokeWidth="1.5"
          />
        </svg>
        <span className={`${NODE} left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-[#0B1B3A] bg-[#0B1B3A] text-white`}>
          {t("homeHow.map.center")}
        </span>
        {MAP_NODES.map(({ key, className }) => (
          <span key={key} className={`${NODE} ${className}`}>
            {t(`homeHow.map.${key}`)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CheckVisual({ t }) {
  return (
    <div className={VIS_BOX} aria-hidden="true">
      <div className="rounded-[10px] border border-[#FFC9A1] border-s-4 border-s-[#FF7A1A] bg-white p-3">
        <b className="block text-xs uppercase tracking-[0.06em] text-[#C2570C]">{t("homeHow.check.label")}</b>
        <p className="mt-1 text-[13.5px] text-[#0B1B3A]">{t("homeHow.check.conflict")}</p>
      </div>
      <div className="rounded-[10px] border border-[#E3E8F2] bg-white px-3 py-2.5 text-[#51607A]">
        <b className="text-[#0B1B3A]">{t("homeHow.check.ruleLabel")}</b> {t("homeHow.check.rule")}
      </div>
      <div className="flex gap-2 text-center text-[12.5px] font-bold">
        <span className="flex-1 rounded-full border border-[#E3E8F2] bg-white p-2">{t("homeHow.check.edit")}</span>
        <span className="flex-1 rounded-full border border-[#0B1B3A] bg-[#0B1B3A] p-2 text-white">
          {t("homeHow.check.update")}
        </span>
      </div>
    </div>
  );
}

const IMPACT_ROWS = ["refund", "payments", "ui", "tests"];
const AGENTS = ["Claude Code", "Cursor", "Codex", "Windsurf"];

export function ImpactVisual({ t }) {
  return (
    <div className={VIS_BOX} aria-hidden="true">
      <div className="rounded-[10px] border border-[#E3E8F2] bg-white px-3 py-1">
        {IMPACT_ROWS.map((key) => (
          <div key={key} className="flex justify-between border-t border-[#EEF1F7] py-[7px] first:border-t-0">
            {t(`homeHow.impact.${key}`)}
            <i className="rounded-full bg-[#EEF3FC] px-2 py-px text-[11.5px] font-bold not-italic text-[#093CAD]">
              {t(`homeHow.impact.${key}Type`)}
            </i>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 text-xs font-medium">
        {[...AGENTS, t("homeHow.impact.mcpClients")].map((name) => (
          <span key={name} className="rounded-full border border-[#E3E8F2] bg-white px-2.5 py-1">
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
