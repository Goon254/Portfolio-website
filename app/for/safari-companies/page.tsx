import type { Metadata } from "next";
import Link from "next/link";
import { AddressForm } from "@/components/ui";
import { EnquiryScene } from "@/components/scenes";

export const metadata: Metadata = {
  title: "Websites and search for safari companies",
  description: "Turn searches into safari enquiries with clear trip pages, honest prices and forms that ask the right questions.",
  alternates: { canonical: "/for/safari-companies" },
};

export default function Safari() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-split">
          <div className="hero-grid">
          <h1>Get the enquiry before the big booking sites do</h1>
          <p className="lede">Travelers compare trips for weeks. Your website has to answer their questions while you’re out on a drive.</p>
          <AddressForm />
          </div>
          <EnquiryScene />
        </div>
      </section>
      <section className="section mist">
        <div className="wrap split wide-right">
          <div className="stack"><h2>What a traveler wants to know</h2><p>If a trip page leaves one of these out, the traveler has a reason to open another tab.</p></div>
          <table>
            <thead><tr><th scope="col">They ask</th><th scope="col">Your page should show</th></tr></thead>
            <tbody>
              <tr><td>What will it cost us?</td><td>A starting price per person, by season and group size</td></tr>
              <tr><td>What is included?</td><td>Park fees, meals, transport, and what they pay for themselves</td></tr>
              <tr><td>When should we come?</td><td>A month-by-month guide written by someone who guides there</td></tr>
              <tr><td>Who will take us?</td><td>Your guides, their names and their experience</td></tr>
              <tr><td>Can we trust you?</td><td>Licenses, real reviews and how deposits are protected</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="stack"><h2>An enquiry you can quote from</h2><p>“How much is a safari?” starts a long email chain. A good form collects travel month, group size, days, budget and must-see places, so your first reply can be a real quote.</p></div>
          <div className="stack"><h2>Articles only you can write</h2><p>You know which gate is quiet in the morning and what June nights feel like in the Mara. We turn that knowledge into pages that travelers find.</p></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head"><h2>Where most safari companies should start</h2></div>
          <ol className="steps">
            <li><div><h3>Inspect the site</h3><p>Free. You see what is stopping travelers and Google.</p></div></li>
            <li><div><h3>Fix one trip page properly</h3><p>Your best trip, with price, dates, photos and the right form.</p></div></li>
            <li><div><h3>Add two articles a week</h3><p>The <Link href="/services/growth">Growth plan</Link> covers eight a month for $99.</p></div></li>
          </ol>
        </div>
      </section>
    </>
  );
}
