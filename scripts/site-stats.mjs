// Page view report from PostHog, written to reports/ (git-ignored: contains emails).
// Usage: put POSTHOG_PERSONAL_API_KEY in .env.local, then npm run stats [-- --days 7]
// The key needs only the "Query: Read" scope.
import { mkdir, writeFile } from "node:fs/promises";
import { REPORTS, withDays } from "./lib/statsQueries.mjs";
import { parseDays, toTable } from "./lib/statsReport.mjs";

const API = "https://us.posthog.com/api/projects/347860/query/";
const TIMEOUT_MS = 60000;

async function runQuery(sql, key) {
  const res = await fetch(API, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: { kind: "HogQLQuery", query: sql } }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`PostHog returned ${res.status}: ${data.detail ?? res.statusText}`);
  return data;
}

async function main() {
  const key = process.env.POSTHOG_PERSONAL_API_KEY;
  if (!key) throw new Error("POSTHOG_PERSONAL_API_KEY is not set. Add it to .env.local.");
  const daysIndex = process.argv.indexOf("--days");
  const days = parseDays(daysIndex > -1 ? process.argv[daysIndex + 1] : undefined);

  const sections = [];
  for (const report of REPORTS) {
    const data = await runQuery(withDays(report.sql, days), key);
    const note = report.personal ? "Contains personal data. Do not forward outside the team.\n\n" : "";
    sections.push(`## ${report.title}\n\n${note}${toTable(data)}\n`);
  }

  const today = new Date().toISOString().slice(0, 10);
  const file = `reports/site-stats-${today}.md`;
  await mkdir("reports", { recursive: true });
  await writeFile(file, `# think4ever.com, last ${days} days (${today})\n\n${sections.join("\n")}`);
  console.log(`Saved ${file}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
