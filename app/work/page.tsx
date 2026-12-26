import type { Metadata } from "next";
import Link from "next/link";
import { DiasporaFeature } from "@/components/diaspora";
import { InspectBand } from "@/components/ui";
import { projects } from "@/lib/work";

export const metadata: Metadata = {
  title: "Our work",
  description: "Real websites, apps and ordering systems, and what each one taught us.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  const rest = projects.filter((p) => p.slug !== "diaspora-link");
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head"><h1>Things we’ve built and run</h1><p className="lede">Most of these are our founder’s own products. We learned by being the customer too.</p></div>
        </div>
      </section>
      <DiasporaFeature />
      <section className="section">
        <div className="wrap">
          <ul className="lines offers">
            {rest.map((p) => (
              <li key={p.slug}><h2 style={{ fontSize: "1.35rem" }}><Link href={`/work/${p.slug}`}>{p.name}</Link></h2><p>{p.summary}</p><p>{p.kind}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <InspectBand />
    </>
  );
}
