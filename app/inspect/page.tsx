import type { Metadata } from "next";
import Link from "next/link";
import { Inspection } from "@/components/inspection";
import { AddressForm, BuyButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free website inspection",
  description: "Paste your website address and see the three problems worth fixing first. Free, with no account.",
  alternates: { canonical: "/inspect" },
};

export default async function InspectPage({ searchParams }: PageProps<"/inspect">) {
  const { url } = await searchParams;
  const address = typeof url === "string" ? url.trim().slice(0, 300) : "";

  if (address)
    return (
      <section className="section">
        <div className="wrap">
          <h1 className="sr-only">Inspection of {address}</h1>
          <Inspection key={address} url={address} buy={<BuyButton id="report" label="Get the full report for $19" />} />
          <div style={{ marginTop: "4rem" }}><AddressForm id="another" note={false} /></div>
        </div>
      </section>
    );

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <h1>Free website inspection</h1>
          <p className="lede">We open your website the way a customer and Google would, then tell you what gets in the way.</p>
          <AddressForm />
        </div>
      </section>
      <section className="section mist">
        <div className="wrap split">
          <div className="stack">
            <h2>What we check</h2>
            <p>Every score comes from fixed rules, so the same page always gets the same result.</p>
            <Link href="/sample-report">See a sample report</Link>
          </div>
          <ul className="ticks">
            <li><strong>Google:</strong> whether it can read your pages, titles and links</li>
            <li><strong>Phones:</strong> layout, page weight and what slows it down</li>
            <li><strong>Content:</strong> headings, thin pages and image descriptions</li>
            <li><strong>Customers:</strong> how easily someone can call, book or write</li>
            <li><strong>Trust:</strong> security, location, reviews and business details</li>
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="stack">
            <h2>Need every page checked?</h2>
            <p>The full report covers up to 50 pages and compares three competitors. We review it, then send you a PDF.</p>
            <BuyButton id="report" label="Get the full report for $19" />
          </div>
          <div className="stack">
            <h2>What we can’t see</h2>
            <p>We read public pages only, and we can’t score sites that build their pages in the browser. We don’t see your visitor numbers, private pages or how your site looks to every person. No score can promise a place on Google.</p>
          </div>
        </div>
      </section>
    </>
  );
}
