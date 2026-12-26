import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { MessageForm } from "@/components/message-form";
import { findItem } from "@/lib/catalog";
import { site } from "@/lib/site";
import { paymentsReady, stripe } from "@/lib/stripe";

export const metadata: Metadata = { title: "Payment received", robots: { index: false } };

export default async function Welcome({ searchParams }: PageProps<"/welcome">) {
  const { session_id: id } = await searchParams;
  if (typeof id !== "string" || !/^cs_(test|live)_[A-Za-z0-9]{10,120}$/.test(id) || !paymentsReady()) redirect("/pricing");
  const session = await stripe().checkout.sessions.retrieve(id).catch(() => null);
  const item = findItem(session?.metadata?.item);
  if (!session || !item) redirect("/pricing");

  if (session.payment_status === "unpaid")
    return (
      <section className="section"><div className="wrap stack">
        <h1>Your payment is still being processed</h1>
        <p className="lede">We’ll email you when it clears. You don’t need to pay again.</p>
        <Link href="/contact">Contact us</Link>
      </div></section>
    );

  return (
    <section className="section">
      <div className="wrap split">
        <div className="stack">
          <h1>Payment received</h1>
          <p className="lede">Thank you. You bought: {item.name}.</p>
          <h2>What happens next</h2>
          <ol className="steps">{(item.next ?? []).map((step) => <li key={step}><div><p>{step}</p></div></li>)}</ol>
          {item.id === "report" && <p>Expect it within {site.reportTime} of sending your details.</p>}
          {item.monthly && <p>You can change or cancel your plan on the <Link href="/account">billing page</Link>.</p>}
        </div>
        <div>
          <h2 style={{ marginBottom: "1.5rem" }}>Tell us about your business</h2>
          <MessageForm kind="setup" about={item.id} order={id} replyTime={site.replyTime} />
        </div>
      </div>
    </section>
  );
}
