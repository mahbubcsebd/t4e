import { Check } from "lucide-react";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";
import { VERIFIED_ISO } from "@/lib/compare";
import { fillDate } from "./fill";

const TECHCRUNCH_URL =
  "https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/";
const CELL = "px-4 py-3 align-top text-sm leading-snug border-t border-border/60";
const HEAD = "px-4 py-3 text-start text-xs font-bold uppercase tracking-wider";

function Cell({ value, isBrand, ui }) {
  const tone = isBrand ? "bg-primary/5 text-foreground font-medium" : "text-muted-foreground";
  if (value === ui.yes) {
    return (
      <td className={`${CELL} ${tone}`}>
        <span className="inline-flex items-center gap-1.5">
          <Check className="w-4 h-4 text-primary" aria-hidden="true" />
          {value}
        </span>
      </td>
    );
  }
  const muted = value === ui.notStated ? "italic text-muted-foreground/70" : "";
  return <td className={`${CELL} ${tone} ${muted}`}>{value}</td>;
}

function TableSection({ id, title, intro, children, note }) {
  return (
    <section id={id} className="py-6 md:py-8 lg:py-12 bg-background border-b border-border">
      <SectionCard>
        <Container>
          <SectionHeading title={title} subtitle={intro} className="mb-8 md:mb-10 relative z-10" />
          <div className="relative z-10 overflow-x-auto rounded-xl border border-border/60 bg-card shadow-sm">{children}</div>
          {note && <p className="relative z-10 text-xs text-muted-foreground mt-4 leading-relaxed">{note}</p>}
        </Container>
      </SectionCard>
    </section>
  );
}

export function CapabilityTable({ ui, products, rows }) {
  const link = (
    <a className="text-primary font-semibold underline underline-offset-2" href={TECHCRUNCH_URL}>{ui.rocketLinkLabel}</a>
  );
  return (
    <TableSection
      id="comparison"
      title={ui.capabilityTitle}
      intro={fillDate(ui.capabilityIntro, ui.dateLabel, VERIFIED_ISO)}
      note={fillDate(ui.rocketNote, ui.dateLabel, VERIFIED_ISO, link)}
    >
      <table className="w-full min-w-[980px] border-collapse text-start">
        <caption className="sr-only">{ui.capabilityCaption.replace("{date}", ui.dateLabel)}</caption>
        <thead>
          <tr>
            <th scope="col" className={`${HEAD} sticky start-0 z-10 bg-muted text-foreground`}>{ui.capabilityColumn}</th>
            {products.map((name, i) => (
              <th key={name} scope="col" className={`${HEAD} ${i === 0 ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className={`${CELL} sticky start-0 z-10 bg-card min-w-[190px] text-start font-bold text-foreground`}>{row.label}</th>
              {row.cells.map((value, i) => (
                <Cell key={products[i]} value={value} isBrand={i === 0} ui={ui} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </TableSection>
  );
}

export function PricingTable({ ui, rows }) {
  return (
    <TableSection id="pricing" title={ui.pricingTitle} intro={ui.pricingIntro}>
      <table className="w-full min-w-[720px] border-collapse text-start">
        <caption className="sr-only">{ui.pricingCaption.replace("{date}", ui.dateLabel)}</caption>
        <thead>
          <tr>
            {ui.pricingColumns.map((h) => (
              <th key={h} scope="col" className={`${HEAD} bg-muted text-foreground`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const tone = i === 0 ? "bg-primary/5 text-foreground font-medium" : "text-muted-foreground";
            return (
              <tr key={row.name}>
                <th scope="row" className={`${CELL} text-start font-bold text-foreground ${i === 0 ? "bg-primary/5" : ""}`}>{row.name}</th>
                <td className={`${CELL} ${tone}`}>{row.free}</td>
                <td className={`${CELL} ${tone}`}>{row.entry}</td>
                <td className={`${CELL} ${tone}`}>{row.model}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </TableSection>
  );
}
