import type { Metadata } from "next";
import Link from "next/link";
import { Faq, GrowthPlans, OfferLine } from "@/components/ui";
import { addOns, items } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Every price, in US dollars. Website inspections, growth plans from $49 a month, websites from $299 and email outreach.",
  alternates: { canonical: "/pricing" },
};

export default async function Pricing({ searchParams }: PageProps<"/pricing">) {
  const { payment } = await searchParams;
  return (
    <>
      <section className="section">
        <div className="wrap">
          {payment === "cancelled" && <p className="notice" role="status" style={{ marginBottom: "2rem" }}>Checkout was cancelled. You haven’t been charged.</p>}
          <div className="head">
            <h1>Every price, up front</h1>
            <p className="lede">US dollars. No contracts. If you leave, you keep your website, articles and domain.</p>
          </div>
          <nav aria-label="Prices on this page" className="actions">
            <a href="#inspection">Inspection</a><a href="#growth">Monthly growth</a><a href="#websites">Websites</a><a href="#outreach">Email outreach</a><a href="#extras">Extras</a>
          </nav>
        </div>
      </section>

      <section className="section" id="inspection">
        <div className="wrap">
          <div className="head"><h2>Website inspection</h2></div>
          <ul className="lines">
            <li>
              <div className="stack" style={{ gap: ".35rem" }}><h3>Snapshot</h3><p className="amount">Free</p></div>
              <p>Up to five pages checked, your score, the three problems to fix first, and one competitor compared.</p>
              <Link className="button" href="/inspect">Inspect my website</Link>
            </li>
            <OfferLine item={items.report}>{items.report.summary} Start a growth plan within 14 days and we take $19 off your first month.</OfferLine>
          </ul>
        </div>
      </section>

      <section className="section mist" id="growth">
        <div className="wrap">
          <div className="head"><h2>Monthly growth plans</h2><p>For a website you already have. <Link href="/services/growth">How the work gets done</Link></p></div>
          <GrowthPlans />
        </div>
      </section>

      <section className="section" id="websites">
        <div className="wrap">
          <div className="head"><h2>Websites</h2><p>Larger sites are paid half at the start and half before launch.</p></div>
          <ul className="lines">
            <OfferLine item={items.onepage} /><OfferLine item={items.business} /><OfferLine item={items.booking} /><OfferLine item={items.care} />
          </ul>
        </div>
      </section>

      <section className="section" id="outreach">
        <div className="wrap">
          <div className="head">
            <h2>Email outreach</h2>
            <p>Follow-ups count toward the total. Sending stops at your limit, so there are no surprise charges. <Link href="/services/outreach">How outreach works</Link></p>
          </div>
          <ul className="lines">
            <OfferLine item={items.outreach500} /><OfferLine item={items.outreach1500} /><OfferLine item={items.outreach3000} />
          </ul>
        </div>
      </section>

      <section className="section" id="extras">
        <div className="wrap split">
          <div>
            <h2 style={{ marginBottom: "1.5rem" }}>Extras</h2>
            <table><tbody>{addOns.map(([name, cost]) => <tr key={name}><th scope="row">{name}</th><td>{cost}</td></tr>)}</tbody></table>
          </div>
          <div>
            <h2 style={{ marginBottom: "1.5rem" }}>Before you pay</h2>
            <Faq list={[
              ["Can I cancel?", "Yes. Cancel online whenever you like. Your plan runs to the end of the month you paid for."],
              ["Will I be number one on Google?", "Nobody can promise that, and we won’t. We promise the work listed in your plan and a report showing what changed."],
              ["Do you use AI?", "Yes, for research and first drafts. A person checks every piece, and you approve it before it’s published."],
              ["Do unused articles or emails carry over?", "No. Each month starts fresh."],
              ["Which businesses do you work with?", "We focus on African-owned businesses. We don’t ask anyone to prove who they are."],
              ["What if it isn’t right for me?", "You can get your first month back within 7 days if nothing has been published or sent. The refund policy covers reports and websites too."],
            ]} />
          </div>
        </div>
      </section>
    </>
  );
}
