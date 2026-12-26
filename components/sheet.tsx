import { areas, problems, type Finding, type Report } from "@/lib/inspect/types";

const levels = { 1: "Low", 2: "Medium", 3: "High" } as const;

function Entry({ finding, detail }: { finding: Finding; detail: boolean }) {
  return (
    <li>
      <h3>{finding.title}</h3>
      <p><mark>{finding.evidence}</mark></p>
      {detail && <p>{finding.why}</p>}
      <p><strong>Fix:</strong> {finding.fix}</p>
      {detail && <p className="where">Page: {finding.page}. Effect: {levels[finding.effect].toLowerCase()}. Work: {levels[finding.effort].toLowerCase()}.</p>}
    </li>
  );
}

/** One inspection, drawn like a marked-up paper sheet. */
export function Sheet({ report, limit, detail = true, title, children }: {
  report: Report; limit?: number; detail?: boolean; title?: string; children?: React.ReactNode;
}) {
  const list = problems(report);
  const shown = limit ? list.slice(0, limit) : list;
  return (
    <article className={`sheet${detail ? " full" : ""}`}>
      <header className="sheet-top">
        <strong>{title ?? report.address}</strong>
        {report.limited
          ? <p>Not scored. This site builds its pages in the browser, and our automatic check can’t read them. Google often can.</p>
          : <p className="sheet-score"><b>{report.score}</b> out of 100</p>}
        <p className="small quiet">
          {report.pages.length} {report.pages.length === 1 ? "page" : "pages"} checked on {new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "America/New_York" }).format(new Date(report.checkedAt))}
        </p>
      </header>
      {detail && !report.limited && (
        <ul className="areas" aria-label="Score by area">
          {report.areaScores.map((a) => <li key={a.id}><span>{areas[a.id].name}</span><span>{a.score} of {a.outOf}</span></li>)}
        </ul>
      )}
      {detail && <h2 className="sr-only">Problems found</h2>}
      {shown.length
        ? <ol className="findings">{shown.map((f) => <Entry key={f.id} finding={f} detail={detail} />)}</ol>
        : <p className="sheet-foot">We found no problems in the checks we could run.</p>}
      {children && <div className="sheet-foot">{children}</div>}
    </article>
  );
}
