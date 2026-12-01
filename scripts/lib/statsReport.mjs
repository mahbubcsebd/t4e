const DEFAULT_DAYS = 30;
const MAX_DAYS = 365;

export function parseDays(value) {
  if (value === undefined) return DEFAULT_DAYS;
  const days = Number(value);
  if (!Number.isInteger(days) || days < 1 || days > MAX_DAYS) {
    throw new Error(`--days must be a whole number from 1 to ${MAX_DAYS}.`);
  }
  return days;
}

// Visitor-supplied values (UTM, referrer, company) must not break the table.
const cell = (value) => String(value ?? "-").replace(/[\r\n]+/g, " ").replaceAll("|", "\\|").replaceAll("<", "&lt;");

export function toTable({ columns, results }) {
  if (!results?.length) return "No data.";
  const row = (values) => `| ${values.map(cell).join(" | ")} |`;
  return [row(columns), row(columns.map(() => "---")), ...results.map(row)].join("\n");
}
