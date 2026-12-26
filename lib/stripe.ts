import Stripe from "stripe";
import type { Item } from "./catalog";

export const paymentsReady = () => Boolean(process.env.STRIPE_SECRET_KEY);

let client: Stripe | undefined;
export function stripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error("STRIPE_SECRET_KEY is not set");
  return (client ??= new Stripe(process.env.STRIPE_SECRET_KEY));
}

const missing = (error: unknown) => error instanceof Stripe.errors.StripeError && error.code === "resource_missing";
const exists = (error: unknown) => error instanceof Stripe.errors.StripeError && error.code === "resource_already_exists";

/**
 * Finds the Stripe price for an item, creating it the first time.
 * The amount is part of the key, so a new price in catalog.ts makes a new
 * Stripe price and existing subscribers keep the one they agreed to.
 */
export async function priceId(item: Item): Promise<string> {
  const lookupKey = `${item.id}_${item.amount}${item.monthly ? "_month" : ""}`;
  const find = async () => (await stripe().prices.list({ lookup_keys: [lookupKey], active: true, limit: 1 })).data[0]?.id;
  const found = await find();
  if (found) return found;

  const product = `site_${item.id}`;
  try {
    await stripe().products.retrieve(product);
  } catch (error) {
    if (!missing(error)) throw error;
    await stripe().products.create({ id: product, name: item.name, description: item.summary }).catch((e) => {
      if (!exists(e)) throw e;
    });
  }
  try {
    const created = await stripe().prices.create({
      product,
      currency: "usd",
      unit_amount: item.amount,
      lookup_key: lookupKey,
      ...(item.monthly ? { recurring: { interval: "month" as const } } : {}),
    });
    return created.id;
  } catch (error) {
    // Two first-time buyers at once: the other request made it.
    const other = await find();
    if (other) return other;
    throw error;
  }
}
