import type { Metadata } from "next";
import { MessageForm } from "@/components/message-form";
import { findItem, items, price } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Tell us about your business. We reply within ${site.replyTime}.`,
  alternates: { canonical: "/contact" },
};

export default async function Contact({ searchParams }: PageProps<"/contact">) {
  const { about, payment } = await searchParams;
  const item = findItem(about);
  return (
    <section className="section">
      <div className="wrap split wide-left">
        <div>
          <div className="head">
            <h1>{item ? `Ask about ${item.name}` : "Tell us what you need"}</h1>
            <p className="lede">{item ? `${price(item)}. ${item.summary}` : `Write a few lines about your business. We reply within ${site.replyTime}.`}</p>
          </div>
          {payment === "closed" && <p className="notice" role="status" style={{ marginBottom: "2rem" }}>Online payment isn’t open yet, and you haven’t been charged. Send us your details and we’ll help you start.</p>}
          {payment === "failed" && <p className="notice bad" role="alert" style={{ marginBottom: "2rem" }}><strong>Checkout didn’t open.</strong> You haven’t been charged. Try again, or send us a message.</p>}
          <MessageForm key={item?.id} kind="contact" about={item?.id} topics={Object.values(items).map((i) => [i.id, i.name])} replyTime={site.replyTime} />
        </div>
        <div className="stack" style={{ justifyItems: "stretch" }}>
          <h2>What happens next</h2>
          <ol className="steps">
            <li><div><p>A person reads your message and looks at your website.</p></div></li>
            <li><div><p>We reply with an answer, or a few questions.</p></div></li>
            <li><div><p>You get a fixed price before any work starts.</p></div></li>
          </ol>
          {(site.email || site.whatsapp || site.bookingUrl) && (
            <dl className="facts">
              {site.email && <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>}
              {site.whatsapp && <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${site.whatsapp}`}>Message us</a></dd></div>}
              {site.bookingUrl && <div><dt>Call</dt><dd><a href={site.bookingUrl}>Book a time</a></dd></div>}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
