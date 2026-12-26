import Image from "next/image";
import Link from "next/link";
import { AddressForm, InspectBand } from "@/components/ui";
import { Sheet } from "@/components/sheet";
import { items, price } from "@/lib/catalog";
import { sample, sampleTitle } from "@/lib/sample";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <h1>Find out why customers can’t find your business.</h1>
          <p className="lede">Paste your website. Get a clear list of what to fix. We work with African-owned businesses, wherever they are.</p>
          <AddressForm />
        </div>
      </section>

      <section className="section mist">
        <div className="wrap split wide-right">
          <div className="stack">
            <h2>You see the problem, the proof and the fix</h2>
            <p>Every finding points to something on your page. The highlighted line is what we found there.</p>
            <p>This sample is real. We ran it on our founder’s old portfolio, before this website replaced it.</p>
            <Link href="/sample-report">Read the whole sample</Link>
          </div>
          <Sheet report={sample} title={sampleTitle} limit={2} detail={false} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2>Then choose what to fix</h2>
          </div>
          <ul className="lines">
            <li>
              <h3><Link href="/services/websites">A better website</Link></h3>
              <p>Fast, clear and built for phones. You own it, including the domain and the content.</p>
              <p className="amount">From {price(items.onepage)}</p>
            </li>
            <li>
              <h3><Link href="/services/growth">Steady search growth</Link></h3>
              <p>Useful articles, better page titles and a monthly report. You approve everything before it’s published.</p>
              <p className="amount">From {price(items.starter)}</p>
            </li>
            <li>
              <h3><Link href="/services/booking">Bookings and orders online</Link></h3>
              <p>Customers book, order and pay without calling. You manage it from one screen.</p>
              <p className="amount">{price(items.booking)}</p>
            </li>
          </ul>
          <p style={{ marginTop: "1.75rem" }}><Link href="/pricing">See every price</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split wide-right">
          <Image className="portrait" src="/founder.jpg" alt={`${site.founder} holding grilled meat and roasted maize`} width={900} height={1200} sizes="(min-width: 860px) 26rem, 90vw" />
          <div className="stack">
            <h2>Built by someone who has run the kitchen</h2>
            <p className="lede">I’m {site.founder}, a software engineer. I ran a food business online before I built websites for other owners, so I know what a missed order costs.</p>
            <p><Link href="/about">How we work</Link></p>
            <p><Link href="/work">See what we’ve built</Link></p>
          </div>
        </div>
      </section>

      <InspectBand title="Start with your website address" />
    </>
  );
}
