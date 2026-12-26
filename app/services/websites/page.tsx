import type { Metadata } from "next";
import Link from "next/link";
import { Faq, OfferLine } from "@/components/ui";
import { items } from "@/lib/catalog";
import { BuildScene } from "@/components/scenes";

export const metadata: Metadata = {
  title: "Websites for small businesses",
  description: "A one-page website for $299 or a six-page business site for $699. Built for phones, ready for Google and owned by you.",
  alternates: { canonical: "/services/websites" },
};

export default function Websites() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-split">
          <div className="hero-grid">
          <h1>A website that answers the customer before they call</h1>
          <p className="lede">What you sell, what it costs, where you are and how to buy. On a phone, on a slow connection, in seconds.</p>
          </div>
          <BuildScene />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head"><h2>Choose a size</h2></div>
          <ul className="lines">
            <OfferLine item={items.onepage}>Best for a new business, a caterer or a guide with one main service. {items.onepage.summary}</OfferLine>
            <OfferLine item={items.business}>Best when you have several services or places to explain. {items.business.summary}</OfferLine>
            <OfferLine item={items.booking}>Best when customers should book, order or pay online. {items.booking.summary}</OfferLine>
          </ul>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap split">
          <h2>What happens after you say yes</h2>
          <ol className="steps">
            <li><div><h3>We ask, you answer</h3><p>A short call or form about your customers, prices and what makes you different.</p></div></li>
            <li><div><h3>You approve the plan</h3><p>You see the pages and the words before we design anything.</p></div></li>
            <li><div><h3>We build it</h3><p>You get a private link and watch it take shape.</p></div></li>
            <li><div><h3>You ask for changes</h3><p>One round on a one-page site, two rounds on larger ones.</p></div></li>
            <li><div><h3>We launch and hand it over</h3><p>You get the logins and a short lesson on updating it.</p></div></li>
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="stack">
            <h2>You own all of it</h2>
            <p>The domain is in your name. The words and photos are yours. If you leave, we give you the files.</p>
            <p>We can also look after it for $19 a month: hosting, backups, updates and 30 minutes of edits.</p>
            <Link href="/work">See websites we’ve built</Link>
          </div>
          <Faq list={[
            ["What do I need to have ready?", "Your logo if you have one, your prices, and real photos. Phone photos taken in good light are fine."],
            ["Can you write the words?", "Yes. We write them from what you tell us, and you approve them."],
            ["Can you fix my current site instead?", "Often, yes. Start with the free inspection. If fixing it costs less than replacing it, we’ll say so."],
          ]} />
        </div>
      </section>
    </>
  );
}
