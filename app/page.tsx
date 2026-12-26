import Image from "next/image";
import Link from "next/link";
import { DiasporaFeature } from "@/components/diaspora";
import { ReadingScene } from "@/components/scenes";
import { Sheet } from "@/components/sheet";
import { AddressForm, InspectBand } from "@/components/ui";
import { items, price } from "@/lib/catalog";
import { sample, sampleTitle } from "@/lib/sample";
import { site } from "@/lib/site";
import { projects } from "@/lib/work";

const offers = [
  ["/services/websites", "A better website", "Fast, clear and built for phones. You own it, including the domain and the content.", `From ${price(items.onepage)}`],
  ["/services/growth", "Steady search growth", "Useful articles, better page titles and a monthly report. You approve everything before it’s published.", `From ${price(items.starter)}`],
  ["/services/outreach", "Careful email outreach", "Short, honest emails to businesses that fit, sent under your name.", `From ${price(items.outreach500)}`],
  ["/services/booking", "Bookings and orders online", "Customers book, order and pay without calling. You manage it from one screen.", price(items.booking)],
] as const;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-split">
          <div className="hero-grid">
            <h1>Find out why customers can’t find your business.</h1>
            <p className="lede">Paste your website. Get a clear list of what to fix. We work with African-owned businesses, wherever they are.</p>
            <AddressForm />
          </div>
          <ReadingScene />
        </div>
      </section>

      <section className="made" aria-label="Products we have built">
        <div className="wrap">
          <p>From the maker of</p>
          <ul>{projects.filter((p) => p.links).map((p) => <li key={p.slug}><Link href={`/work/${p.slug}`}>{p.name}</Link></li>)}</ul>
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
          <div className="head"><h2>Then choose what to fix</h2></div>
          <ul className="lines offers">
            {offers.map(([href, name, text, cost]) => (
              <li key={href}><h3><Link href={href}>{name}</Link></h3><p>{text}</p><p className="amount">{cost}</p></li>
            ))}
          </ul>
          <p style={{ marginTop: "1.75rem" }}><Link href="/pricing">See every price</Link></p>
        </div>
      </section>

      <DiasporaFeature />

      <section className="section">
        <div className="wrap split wide-right founder">
          <Image className="portrait unveil" src="/founder.jpg" alt={`${site.founder} holding grilled meat and roasted maize`} width={900} height={1200} sizes="(min-width: 860px) 26rem, 90vw" />
          <div className="stack">
            <h2>Built by someone who has run the kitchen</h2>
            <p className="lede">I’m {site.founder}, a software engineer. I ran a food business online before I built websites for other owners, so I know what a missed order costs.</p>
            <p><Link href="/about">How we work</Link></p>
          </div>
        </div>
      </section>

      <InspectBand title="Start with your website address" />
    </>
  );
}
