/** Lists what is still missing before launch:  npm run check:launch */
import { existsSync } from "node:fs";
import { site } from "../lib/site.ts";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const env = (name: string) => Boolean(process.env[name]);
const live = process.env.STRIPE_SECRET_KEY?.match(/^[sr]k_live_/);

const checks: [boolean, string, "must" | "should"][] = [
  [site.nameIsFinal, "Final company name in lib/site.ts (then set nameIsFinal to true)", "must"],
  [Boolean(site.legalName), "Legal business name in lib/site.ts", "must"],
  [Boolean(site.postalAddress), "Postal address in lib/site.ts", "must"],
  [Boolean(site.email), "Company email in lib/site.ts", "must"],
  [/^https:\/\//.test(process.env.NEXT_PUBLIC_SITE_URL ?? ""), "NEXT_PUBLIC_SITE_URL, your https domain", "must"],
  [env("STRIPE_SECRET_KEY"), "STRIPE_SECRET_KEY", "must"],
  [env("STRIPE_WEBHOOK_SECRET"), "STRIPE_WEBHOOK_SECRET", "must"],
  [Boolean(live), "A live Stripe key (test keys can't take real money)", "must"],
  [env("STRIPE_PORTAL_LOGIN_URL"), "STRIPE_PORTAL_LOGIN_URL, so customers can cancel online", "must"],
  [env("RESEND_API_KEY") && env("EMAIL_FROM") && env("OWNER_EMAIL"), "RESEND_API_KEY, EMAIL_FROM and OWNER_EMAIL", "must"],
  [env("UPSTASH_REDIS_REST_URL") && env("UPSTASH_REDIS_REST_TOKEN"), "Upstash keys, for firm limits on free inspections", "should"],
  [Boolean(site.bookingUrl), "Booking link in lib/site.ts", "should"],
  [Boolean(site.whatsapp), "WhatsApp number in lib/site.ts", "should"],
];

const missing = checks.filter(([ok]) => !ok);
for (const [ok, label, level] of checks) console.log(`${ok ? "done   " : level === "must" ? "MISSING" : "later  "}  ${label}`);
const blockers = missing.filter(([, , level]) => level === "must").length;
console.log(blockers ? `\n${blockers} left before launch.` : "\nReady to launch.");
process.exitCode = blockers ? 1 : 0;
