import type { Metadata } from "next";
import Link from "next/link";
import { AddressForm } from "@/components/ui";
import { OrderScene } from "@/components/scenes";

export const metadata: Metadata = {
  title: "Websites and ordering for African restaurants",
  description: "A menu people can read on a phone, correct hours on Google and orders that come straight to you.",
  alternates: { canonical: "/for/restaurants" },
};

export default function Restaurants() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-split">
          <div className="hero-grid">
          <h1>Hungry people decide fast. Show them the menu.</h1>
          <p className="lede">Prices, photos, hours and a way to order, without a PDF to pinch and zoom.</p>
          <AddressForm />
          </div>
          <OrderScene />
        </div>
      </section>
      <section className="section mist">
        <div className="wrap">
          <div className="head"><h2>Explain the dish and more people order it</h2><p>Regular customers know what nyama choma is. A first-time guest needs one more line.</p></div>
          <div className="menu-compare">
            <div>
              <h3>What many menus say</h3>
              <p className="menu-line"><span>Nyama choma</span><span>$18</span></p>
              <p className="menu-line"><span>Sukuma wiki</span><span>$5</span></p>
            </div>
            <div>
              <h3>What a new guest needs</h3>
              <p className="menu-line"><strong>Nyama choma</strong><span>$18</span></p>
              <p>Goat grilled slowly over charcoal, served with ugali and fresh kachumbari. Feeds one.</p>
              <p className="menu-line"><strong>Sukuma wiki</strong><span>$5</span></p>
              <p>Collard greens cooked with onion and tomato. Vegan.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="stack"><h2>More than one location?</h2><p>Each one needs its own page and its own Google profile, with the right hours, phone number, parking and menu. One shared page makes it harder for people nearby to find you.</p></div>
          <div className="stack"><h2>Catering is a separate customer</h2><p>Someone planning a wedding needs headcounts, sample menus and a date request. Give them their own page and form.</p></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="head"><h2>Good places to start</h2></div>
          <ul className="lines">
            <li><h3>Google Business Profile</h3><p>Hours, menu, photos and location set up properly.</p><p className="amount">$79 once</p></li>
            <li><h3><Link href="/services/websites">One-page website</Link></h3><p>Menu, hours, map and a call button.</p><p className="amount">$299</p></li>
            <li><h3><Link href="/services/booking">Online ordering</Link></h3><p>Orders, delivery areas, payments and kitchen limits.</p><p className="amount">From $1,299</p></li>
          </ul>
        </div>
      </section>
    </>
  );
}
