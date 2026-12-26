"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { problems, type Report } from "@/lib/inspect/types";
import { Sheet } from "./sheet";

async function check(url: string, competitor: boolean): Promise<Report> {
  let reply: Response;
  try {
    reply = await fetch("/api/inspect", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url, competitor }),
    });
  } catch {
    throw new Error("The connection dropped. Check your internet and try again.");
  }
  const data = (await reply.json().catch(() => ({}))) as { report?: Report; error?: string };
  if (!data.report) throw new Error(data.error ?? "The inspection stopped before it finished. Try again in a minute.");
  return data.report;
}

// Shares one request when React starts the effect twice in development.
const running = new Map<string, Promise<Report>>();

export function Inspection({ url, buy }: { url: string; buy: React.ReactNode }) {
  const [report, setReport] = useState<Report>();
  const [error, setError] = useState("");
  useEffect(() => {
    let current = true;
    if (!running.has(url)) running.set(url, check(url, false));
    running.get(url)!
      .then((r) => current && setReport(r))
      .catch((e: Error) => { running.delete(url); if (current) setError(e.message); });
    return () => { current = false; };
  }, [url]);

  if (error)
    return <div className="notice bad" role="alert"><p><strong>We couldn’t inspect this website.</strong> {error}</p><p><Link href="/contact?about=report">Ask us to look at it by hand</Link></p></div>;
  if (!report)
    return <div className="waiting" role="status"><h2>Reading {url}</h2><p>We’re opening your pages and checking each one. This can take up to 30 seconds.</p><div className="bar" /></div>;

  const count = problems(report).length;
  return (
    <div className="split wide-left">
      <Sheet report={report} limit={3}>
        {report.limited ? "These checks cover the basics only, not your content." : count > 3 ? `We found ${count - 3} more ${count - 3 === 1 ? "problem" : "problems"} on these pages.` : "These are all the problems we found on these pages."}
      </Sheet>
      <div className="stack" style={{ gap: "2.5rem" }}>
        {report.limited ? <section className="stack">
          <h2>Let a person look</h2>
          <p>Our full report uses the same reader, so we won’t sell it to you for this site. Send us the address and we’ll tell you what we can check by hand.</p>
          <Link className="button" href="/contact">Ask for a check by hand</Link>
        </section> : <><section className="stack">
          <h2>Get the full list</h2>
          <p>The full report checks up to 50 pages, compares three competitors and ranks every fix. We review it before you receive it.</p>
          {buy}
          <p className="small quiet">Start a growth plan within 14 days and we take the report price off your first month.</p>
        </section>
        <Compare own={report} /></>}
        <section className="stack">
          <h2>Want us to fix it?</h2>
          <p><Link href="/services/growth">Search growth plans</Link> improve the site you have. <Link href="/services/websites">New websites</Link> start fresh.</p>
        </section>
      </div>
    </div>
  );
}

function Compare({ own }: { own: Report }) {
  const [other, setOther] = useState<Report>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function run(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = String(new FormData(event.currentTarget).get("competitor"));
    setBusy(true);
    setError("");
    try {
      setOther(await check(url, true));
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  }
  return (
    <section className="stack">
      <h2>Compare a competitor</h2>
      {other ? (
        <table>
          <caption>Your score covers {own.pages.length} pages. Theirs covers their homepage only.</caption>
          <thead><tr><th scope="col">Website</th><th scope="col">Score</th></tr></thead>
          <tbody>
            {[own, other].map((r) => <tr key={r.address}><th scope="row">{new URL(r.address).hostname}</th><td>{r.limited ? "Not scored" : r.score}</td></tr>)}
          </tbody>
        </table>
      ) : (
        <form className="form" onSubmit={run}>
          <div className="field"><label htmlFor="competitor">Their website address</label><input id="competitor" name="competitor" inputMode="url" autoCapitalize="none" required maxLength={300} /></div>
          {error && <p className="notice bad" role="alert">{error}</p>}
          <div><button className="button line" disabled={busy}>{busy ? "Comparing" : "Compare"}</button></div>
        </form>
      )}
    </section>
  );
}
