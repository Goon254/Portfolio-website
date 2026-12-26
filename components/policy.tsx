import { site } from "@/lib/site";

export function Policy({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <article className="section">
      <div className="wrap">
        <div className="head"><h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.2rem)" }}>{title}</h1><p className="lede">{intro}</p><p className="quiet">Last updated December 26, 2026</p></div>
        <div className="prose">
          {children}
          <h2>Contact</h2>
          <p>
            {site.legalName || site.name}{site.postalAddress ? `, ${site.postalAddress}` : `, ${site.city}`}.{" "}
            {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <a href="/contact">Write to us</a>}
          </p>
        </div>
      </div>
    </article>
  );
}
