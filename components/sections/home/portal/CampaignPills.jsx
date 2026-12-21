import { readyCampaignUrl } from "@/lib/readyCampaign";

// Pill colours match the /ready campaign page badges (Sunil, 21 Dec 2026).
// Counsel review pending; fallback is neutral white pills.
const PILL_BASE =
  "inline-flex h-8 items-center whitespace-nowrap rounded-full px-3.5 text-[13.5px] font-bold transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]";

const PILLS = [
  {
    platform: "lovable",
    labelKey: "homeHero.lovable",
    className:
      "bg-[linear-gradient(90deg,#F80F22_0%,#FE0271_55%,#FE5FED_100%)] text-white shadow-[0_8px_20px_-10px_rgba(254,2,113,.7)]",
  },
  {
    platform: "emergent",
    labelKey: "homeHero.emergent",
    className:
      "border-2 border-[#4FAE5A] bg-[#0A0A0A] text-[#7FFF8C] shadow-[0_8px_20px_-12px_rgba(10,10,10,.6)]",
  },
];

// Secondary line under the hero box for Lovable / Emergent users.
// Plain-text names only: no logos, no partnership wording.
export default function CampaignPills({ t, language }) {
  return (
    <p className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-600">
      <span className="max-sm:w-full sm:me-1">{t("homeHero.campaignLine")}</span>
      {PILLS.map(({ platform, labelKey, className }) => (
        <a
          key={platform}
          href={readyCampaignUrl(platform, "home-cta", language)}
          className={`${PILL_BASE} ${className}`}
        >
          {t(labelKey)}&nbsp;
          <span className="rtl:-scale-x-100" aria-hidden="true">
            &rarr;
          </span>
        </a>
      ))}
    </p>
  );
}
