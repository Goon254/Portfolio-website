import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Manage billing",
  description: "Change your card, download invoices, or cancel your plan.",
  robots: { index: false },
};

export default function Account() {
  const portal = process.env.STRIPE_PORTAL_LOGIN_URL;
  return (
    <section className="section">
      <div className="wrap split">
        <div className="stack">
          <h1>Manage billing</h1>
          <p className="lede">Change your card, download invoices or cancel your plan.</p>
          {portal?.startsWith("https://billing.stripe.com/") ? (
            <>
              <a className="button" href={portal}>Open billing</a>
              <p className="quiet">Enter the email you paid with. Stripe, our payment provider, sends you a sign-in link.</p>
            </>
          ) : (
            <Link className="button" href="/contact">Ask us to change your plan</Link>
          )}
        </div>
        <ul className="ticks">
          <li><strong>Cancel:</strong> your plan runs to the end of the month you paid for</li>
          <li><strong>Change plan:</strong> <Link href="/contact">write to us</Link> and we’ll switch it</li>
          <li><strong>Refunds:</strong> read the <Link href="/refunds">refund policy</Link></li>
          <li><strong>Your files:</strong> ask any time and we’ll send you everything</li>
        </ul>
      </div>
    </section>
  );
}
