import { NextResponse } from "next/server";
import { findItem } from "@/lib/catalog";
import { use, visitor } from "@/lib/limits";
import { site, siteUrl } from "@/lib/site";
import { paymentsReady, priceId, stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const item = findItem(form?.get("item"));
  const go = (path: string) => NextResponse.redirect(new URL(path, siteUrl()), 303);

  if (!item) return go("/pricing");
  if (item.buy !== "checkout") return go(`/contact?about=${item.id}`);
  if (!paymentsReady()) return go(`/contact?about=${item.id}&payment=closed`);
  if ((await use(`checkout:${visitor(request)}`, 3600)) > 20) return go(`/contact?about=${item.id}&payment=failed`);

  try {
    const metadata = { item: item.id };
    const session = await stripe().checkout.sessions.create({
      mode: item.monthly ? "subscription" : "payment",
      line_items: [{ price: await priceId(item), quantity: 1 }],
      success_url: `${siteUrl()}/welcome?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl()}/pricing?payment=cancelled`,
      allow_promotion_codes: true,
      custom_fields: [
        { key: "business", label: { type: "custom", custom: "Business name" }, type: "text", text: { maximum_length: 100 } },
        { key: "website", label: { type: "custom", custom: "Website, if you have one" }, type: "text", optional: true, text: { maximum_length: 200 } },
      ],
      custom_text: { submit: { message: `By paying, you agree to the [terms](${siteUrl()}/terms) and [refund policy](${siteUrl()}/refunds) of ${site.name}.` } },
      metadata,
      ...(item.monthly ? { subscription_data: { metadata } } : { customer_creation: "always" as const, payment_intent_data: { metadata } }),
    });
    return NextResponse.redirect(session.url!, 303);
  } catch (error) {
    console.error("Checkout failed", error);
    return go(`/contact?about=${item.id}&payment=failed`);
  }
}
