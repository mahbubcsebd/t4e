import { makerInitials } from "@/lib/showcase/helpers";

const TAG_BASE =
  "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold border";

export function MakerLine({ app, by, className = "" }) {
  return (
    <div
      className={`flex items-center gap-2 text-sm text-muted-foreground ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid place-items-center w-6 h-6 rounded-full text-[10px] font-extrabold text-white shrink-0"
        style={{ background: app.gradient[0] }}
      >
        {makerInitials(app.maker)}
      </span>
      <span>
        {by} {app.makerLabel}
      </span>
    </div>
  );
}

export function AppTags({ app }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <span className={`${TAG_BASE} bg-[#F4F6FA] text-foreground border-[#DCE3EF]`}>
        {app.categoryLabel}
      </span>
      {app.eventLabels.map((label) => (
        <span
          key={label}
          className={`${TAG_BASE} bg-[#F1EAFE] text-[#5B2BB5] border-[#E3D6FA]`}
        >
          {label}
        </span>
      ))}
      {app.prototypeLabel && (
        <span
          className={`${TAG_BASE} bg-[#FFF1E6] text-[#8A3D07] border-[#FFD9BD]`}
        >
          {app.prototypeLabel}
        </span>
      )}
    </div>
  );
}
