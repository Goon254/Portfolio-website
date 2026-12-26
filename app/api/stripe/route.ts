/** Stripe tells us about payments here. This, not the thank-you page, is the proof of payment. */
import type Stripe from "stripe";
import { findItem, money } from "@/lib/catalog";
import { emailOwner, emailReady } from "@/lib/email";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  if (!secret || !signature) return new Response("Not configured", { status: 400 });

  let event: Stripe.Event;
  try {
    event = await stripe().webhooks.constructEventAsync(await request.text(), signature, secret);
  } catch {
    return new Response("Signature check failed", { status: 400 });
  }

  const mail = describe(event);
  if (!mail) return new Response("Ignored");
  if (!emailReady()) {
    console.warn(`Stripe event ${event.id} (${event.type}) arrived, but email is not set up`);
    return new Response("Email is not set up", { status: 503 }); // Stripe tries again later
  }
  try {
    await emailOwner({ ...mail, key: `stripe-${event.id}` });
  } catch (error) {
    console.error("Payment email failed", error);
    return new Response("Try again", { status: 500 });
  }
  return new Response("OK");
}

function describe(event: Stripe.Event): { subject: string; text: string; replyTo?: string } | null {
  const test = event.livemode ? "" : "[TEST] ";
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const s = event.data.object;
      if (s.payment_status === "unpaid") return null;
      const item = findItem(s.metadata?.item);
      if (!item) return null;
      const field = (key: string) => s.custom_fields.find((f) => f.key === key)?.text?.value || "Not given";
      return {
        subject: `${test}New sale: ${item.name}, ${money(s.amount_total ?? 0)}`,
        replyTo: s.customer_details?.email ?? undefined,
        text: [
          `${item.name}${item.monthly ? " (monthly)" : ""}`,
          `Paid: ${money(s.amount_total ?? 0)}`,
          `Business: ${field("business")}`,
          `Website: ${field("website")}`,
          `Name: ${s.customer_details?.name ?? "Not given"}`,
          `Email: ${s.customer_details?.email ?? "Not given"}`,
          "",
          "What the customer was told happens next:",
          ...(item.next ?? []).map((step, i) => `${i + 1}. ${step}`),
        ].join("\n"),
      };
    }
    case "checkout.session.async_payment_failed":
      return { subject: `${test}Payment failed at checkout`, text: `Session ${event.data.object.id}\nEmail: ${event.data.object.customer_details?.email ?? "Not given"}` };
    case "invoice.payment_failed": {
      const invoice = event.data.object;
      return {
        subject: `${test}Monthly payment failed: ${invoice.customer_email ?? invoice.id}`,
        text: `Amount due: ${money(invoice.amount_due)}\nCustomer: ${invoice.customer_email ?? "Not given"}\nPause new work if it is still unpaid after 7 days.`,
      };
    }
    case "customer.subscription.deleted": {
      const s = event.data.object;
      return {
        subject: `${test}Plan ended: ${findItem(s.metadata.item)?.name ?? "subscription"}`,
        text: `Subscription ${s.id} has ended. Send the customer their files and stop new work.`,
      };
    }
    default:
      return null;
  }
}
