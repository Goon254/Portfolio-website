/**
 * Company details. Change them here and every page, email and receipt follows.
 */
export const site = {
  /** Working name. Replace with the final company name. */
  name: "Kibet Studio",
  nameIsFinal: false,

  description:
    "Websites, search growth and booking systems for African-owned businesses. Start with a free website inspection.",

  founder: "Collins Kibet",
  city: "Manchester, New Hampshire",

  /** Leave a field empty to hide it from the site. */
  email: "",
  whatsapp: "", // digits only, with country code
  bookingUrl: "", // for example a Calendly or Google Calendar booking page

  /** Shown in the policies and required in marketing emails. */
  legalName: "",
  postalAddress: "",

  /** Promises made on the site. Change them if you need more time. */
  replyTime: "one business day",
  reportTime: "two business days",
} as const;

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  if (explicit) return explicit;
  if (process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

/** Search engines are kept out until a real domain is set. */
export const isLaunched = () => Boolean(process.env.NEXT_PUBLIC_SITE_URL);
