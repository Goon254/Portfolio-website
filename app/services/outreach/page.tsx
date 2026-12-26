import type { Metadata } from "next";
import Link from "next/link";
import { OfferLine } from "@/components/ui";
import { items } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Email outreach for small businesses",
  description: "We find businesses that fit, write to them under your name and stop when they reply. From $49 a month for 500 emails.",
  alternates: { canonical: "/services/outreach" },
};

export default function Outreach() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-split">
          <div className="hero-grid">
            <h1>Write to the businesses that should know you</h1>
            <p className="lede">Hotels, schools, offices, travel agents. We find the ones that fit and send short, honest emails under your name.</p>
            <div className="actions"><a className="button" href="#prices">See the prices</a></div>
          </div>
          <figure className="message">
            <header>
              <p className="small quiet">Example email</p>
              <p><strong>Lunch for your training days</strong></p>
            </header>
            <p className="arrive" style={{ "--at": ".5s" } as React.CSSProperties}>Hi Grace,</p>
            <p className="arrive" style={{ "--at": "1.1s" } as React.CSSProperties}>Your website says you host training days each month. We cook Kenyan lunches for groups of 10 to 60 and deliver in your area.</p>
            <p><span className="draw" style={{ "--at": "2s" } as React.CSSProperties}>Would a sample menu with prices be useful?</span></p>
            <p className="small quiet">Your name, business and postal address. Not interested? Unsubscribe here.</p>
          </figure>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap">
          <div className="head"><h2>Two ways to run it</h2></div>
          <div className="scroll" tabIndex={0} role="region" aria-label="Comparison of the two ways">
            <table style={{ minWidth: "34rem" }}>
              <thead><tr><th scope="col"><span className="sr-only">Detail</span></th><th scope="col">We run it for you</th><th scope="col">You connect your system</th></tr></thead>
              <tbody>
                <tr><th scope="row">Sent from</th><td>A new address we set up for you</td><td>Your own mailbox or email service</td></tr>
                <tr><th scope="row">Who finds the leads</th><td>We do</td><td>You bring a list, or we do</td></tr>
                <tr><th scope="row">Where replies go</th><td>Forwarded to you</td><td>Straight to your inbox</td></tr>
                <tr><th scope="row">Setup</th><td>$99 once</td><td>Free</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="stack">
            <h2>Rules that protect your name</h2>
            <p>One careless campaign can put your emails in spam for a long time. These rules apply to every customer.</p>
            <Link href="/email-policy">Read the full email policy</Link>
          </div>
          <ul className="ticks">
            <li>You approve the list and every message before we send.</li>
            <li>No bought lists. We keep a record of where each contact came from.</li>
            <li>We start slowly and send no more than 50 a day from one address.</li>
            <li>We stop when someone replies or unsubscribes.</li>
            <li>Every email shows who you are and how to opt out.</li>
            <li>For now, we send only to businesses in the United States.</li>
          </ul>
        </div>
      </section>
      <section className="section" id="prices">
        <div className="wrap">
          <div className="head"><h2>Pay for the number of emails</h2><p>We talk before you pay, to make sure outreach suits your business.</p></div>
          <ul className="lines"><OfferLine item={items.outreach500} /><OfferLine item={items.outreach1500} /><OfferLine item={items.outreach3000} /></ul>
        </div>
      </section>
    </>
  );
}
