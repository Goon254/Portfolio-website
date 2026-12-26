import type { Metadata } from "next";
import Link from "next/link";
import { BuyButton } from "@/components/ui";
import { items, price } from "@/lib/catalog";
import { BookingScene } from "@/components/scenes";

export const metadata: Metadata = {
  title: "Booking and ordering systems",
  description: "Let customers book, order and pay online, and manage it from one screen. From $1,299.",
  alternates: { canonical: "/services/booking" },
};

export default function Booking() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-split">
          <div className="hero-grid">
          <h1>Take the booking while you’re busy with another customer</h1>
          <p className="lede">Customers pick a date, a table or a dish, and pay. You see it all on one screen.</p>
          <div className="actions"><BuyButton id="booking" /><span className="amount">{price(items.booking)}</span></div>
          </div>
          <BookingScene />
        </div>
      </section>
      <section className="section mist">
        <div className="wrap split">
          <div className="stack">
            <h2>We learned this by selling chapati</h2>
            <p>Our founder built an ordering system for his own kitchen. On the first weekend, orders ran past what the kitchen could make. The limit we added that day is now one of the first things we plan.</p>
            <Link href="/work/east-african-bites">Read the full story</Link>
          </div>
          <ul className="ticks">
            <li><strong>Limits:</strong> stop taking orders when you’re full</li>
            <li><strong>Areas:</strong> set delivery zones and fees</li>
            <li><strong>Updates:</strong> text customers when an order is confirmed or ready</li>
            <li><strong>Payments:</strong> take a deposit or the full amount</li>
            <li><strong>Your screen:</strong> today’s orders, customers and money</li>
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="stack"><h2>Safari and tours</h2><p>Trip dates, group sizes, deposits and enquiries that arrive with the details you need to quote.</p><Link href="/for/safari-companies">For safari companies</Link></div>
          <div className="stack"><h2>Restaurants and catering</h2><p>Menus people can read on a phone, orders for pickup or delivery, and event requests.</p><Link href="/for/restaurants">For restaurants</Link></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="stack">
            <h2>What changes the price</h2>
            <p>We give you a fixed quote before work starts. It depends on how many things you sell, how payments work and what the system connects to.</p>
            <BuyButton id="booking" />
          </div>
          <div className="stack">
            <h2>Costs you pay directly</h2>
            <p>Card processing and text messages are charged by the companies that provide them. The accounts are in your name, so you see every charge.</p>
          </div>
        </div>
      </section>
    </>
  );
}
