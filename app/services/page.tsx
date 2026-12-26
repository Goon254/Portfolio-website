import type { Metadata } from "next";
import Link from "next/link";
import { InspectBand } from "@/components/ui";
import { items, price } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, search growth, email outreach and booking systems. Find the one that fits your problem.",
  alternates: { canonical: "/services" },
};

const list = [
  ["“I don’t have a website, or I’m embarrassed by it.”", "/services/websites", "Websites", "One page or many, built for phones and easy to update.", `From ${price(items.onepage)}`],
  ["“I have a website, but nobody finds it.”", "/services/growth", "Search growth", "Monthly articles and page improvements that answer what customers search for.", `From ${price(items.starter)}`],
  ["“I need to reach companies directly.”", "/services/outreach", "Email outreach", "Careful emails to businesses that fit, sent under your name.", `From ${price(items.outreach500)}`],
  ["“I’m losing orders in calls and messages.”", "/services/booking", "Booking systems", "Bookings, orders and payments in one place.", price(items.booking)],
] as const;

export default function Services() {
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head"><h1>Which one sounds like you?</h1><p className="lede">Start with the problem. Each page explains the work, the price and what you do next.</p></div>
          <ul className="lines">
            {list.map(([problem, href, name, summary, cost]) => (
              <li key={href}>
                <h2 style={{ fontSize: "1.35rem" }}>{problem}</h2>
                <div className="stack" style={{ gap: ".4rem" }}><h3><Link href={href}>{name}</Link></h3><p>{summary}</p></div>
                <p className="amount">{cost}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <InspectBand title="Not sure? Let us look first" />
    </>
  );
}
