import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InspectBand } from "@/components/ui";
import { projects } from "@/lib/work";

export const metadata: Metadata = {
  title: "Our work",
  description: "Real websites, apps and ordering systems, and what each one taught us.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  const [first, ...rest] = projects;
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head"><h1>Things we’ve built and run</h1><p className="lede">Most of these are our founder’s own products. We learned by being the customer too.</p></div>
          <div className="split">
            <div className="stack">
              <h2><Link href={`/work/${first.slug}`}>{first.name}</Link></h2>
              <p className="lede">{first.summary}</p>
              <p>{first.need}</p>
            </div>
            <div className="shots" tabIndex={0} role="region" aria-label="Diaspora Link screens">
              {first.shots!.slice(0, 3).map(([file, alt]) => <Image key={file} src={`/work/diaspora-${file}.jpg`} alt={alt} width={640} height={1360} sizes="15rem" />)}
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ul className="lines">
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
