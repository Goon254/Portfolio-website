/**
 * Makes the full report a customer paid for.
 *   npm run report -- customer.com competitor1.com competitor2.com
 * Opens as a web page in reports/. Review it, then print it to PDF.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { inspect, type Report } from "../lib/inspect/index.ts";
import { areas, problems } from "../lib/inspect/types.ts";
import { site } from "../lib/site.ts";

const args = process.argv.slice(2);
const json = args.includes("--json"); // used to make the public sample
const allowLocal = args.includes("--local");
const [target, ...competitors] = args.filter((a) => !a.startsWith("--"));
if (!target) {
  console.error("Usage: npm run report -- customer.com [competitor.com ...]");
  process.exit(1);
}

const report = await inspect(target, { maxPages: 50, budget: 180_000, allowLocal });
if (json) {
  process.stdout.write(JSON.stringify(report, null, 2));
  process.exit();
}

const others: Report[] = [];
for (const address of competitors.slice(0, 3)) {
  try {
    others.push(await inspect(address, { maxPages: 10, budget: 60_000 }));
  } catch (error) {
    console.error(`Skipped ${address}: ${(error as Error).message}`);
  }
}

const esc = (s: string | number) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const level = ["", "Low", "Medium", "High"];
const list = problems(report);
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Website report: ${esc(new URL(report.address).hostname)}</title>
<style>
body{font:16px/1.55 system-ui,sans-serif;color:#25332c;max-width:46rem;margin:3rem auto;padding:0 1.5rem}
h1,h2,h3{color:#0b3b2c;line-height:1.2}h2{margin-top:2.5rem;border-top:2px solid #0b3b2c;padding-top:1rem}
table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:.5rem .75rem .5rem 0;border-bottom:1px solid #c9d6ce}
article{break-inside:avoid;margin:1.75rem 0}mark{background:#ffe27a}article p{margin:.35rem 0}
@media print{body{margin:0;max-width:none}}
</style>
<p>${esc(site.name)}</p><h1>Website report for ${esc(new URL(report.address).hostname)}</h1>
<p>${report.limited ? "Not scored: this site builds its pages in the browser. Check it by hand." : `${report.score} out of 100.`} ${report.pages.length} pages checked on ${esc(report.checkedAt.slice(0, 10))}.</p>
<table><tr><th>Area</th><th>Score</th></tr>${report.areaScores.map((a) => `<tr><td>${esc(areas[a.id].name)}</td><td>${a.score} of ${a.outOf}</td></tr>`).join("")}</table>
${others.length ? `<h2>Competitors</h2><table><tr><th>Website</th><th>Score</th><th>Pages checked</th></tr>${[report, ...others].map((r) => `<tr><td>${esc(new URL(r.address).hostname)}</td><td>${r.limited ? "Not scored" : r.score}</td><td>${r.pages.length}</td></tr>`).join("")}</table>` : ""}
<h2>What to fix, in order</h2>
${list.map((f, i) => `<article><h3>${i + 1}. ${esc(f.title)}</h3><p><mark>${esc(f.evidence)}</mark></p><p>${esc(f.why)}</p><p><b>Fix:</b> ${esc(f.fix)}</p><p>Page: ${esc(f.page)}. Effect: ${level[f.effect]}. Work: ${level[f.effort]}.</p></article>`).join("")}
<h2>What already works</h2><ul>${report.findings.filter((f) => f.status === "pass").map((f) => `<li>${esc(f.title)}</li>`).join("")}</ul>
<h2>Pages checked</h2><ul>${report.pages.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></html>`;

await mkdir("reports", { recursive: true });
const file = `reports/${new URL(report.address).hostname}.html`;
await writeFile(file, html);
if (report.limited) console.warn("This site is built in the browser. The automatic report is incomplete, so inspect it by hand.");
console.log(`Saved ${file}. Score ${report.score}, ${list.length} problems, ${report.pages.length} pages.`);
