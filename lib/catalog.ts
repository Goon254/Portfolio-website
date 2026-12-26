/**
 * Every price on the site and in Stripe comes from this file.
 * Amounts are in US cents.
 */
export type Item = {
  id: string;
  name: string;
  amount: number;
  /** Monthly items become Stripe subscriptions. */
  monthly?: boolean;
  /** "from" prices are quoted, never charged automatically. */
  from?: boolean;
  /** checkout: pay online now. enquire: we talk first. */
  buy: "checkout" | "enquire";
  summary: string;
  action: string;
  /** Shown on the page after payment. */
  next?: string[];
};

const growthNext = [
  "Tell us about your business in the form below.",
  "We inspect your website and propose this month’s topics.",
  "You approve the topics, then the first article, before anything is published.",
];

export const items = {
  report: {
    id: "report",
    name: "Full website report",
    amount: 1900,
    buy: "checkout",
    summary: "Up to 50 pages checked, three competitors compared, and a ranked list of fixes in a PDF.",
    action: "Get the full report",
    next: [
      "Confirm your website and up to three competitors in the form below.",
      "We check up to 50 pages and a person reviews the findings.",
      "Your PDF arrives by email.",
    ],
  },
  starter: {
    id: "starter",
    name: "Starter growth plan",
    amount: 4900,
    monthly: true,
    buy: "checkout",
    summary: "For a business that needs steady, useful content.",
    action: "Start Starter",
    next: growthNext,
  },
  growth: {
    id: "growth",
    name: "Growth plan",
    amount: 9900,
    monthly: true,
    buy: "checkout",
    summary: "For a business that also wants to be found locally.",
    action: "Start Growth",
    next: growthNext,
  },
  pro: {
    id: "pro",
    name: "Pro growth plan",
    amount: 19900,
    monthly: true,
    buy: "checkout",
    summary: "For a business competing across several places or services.",
    action: "Start Pro",
    next: [...growthNext, "We email you to book the first strategy call."],
  },
  onepage: {
    id: "onepage",
    name: "One-page website",
    amount: 29900,
    buy: "checkout",
    summary: "One page, a contact form, basic search setup and one round of changes.",
    action: "Start a one-page site",
    next: [
      "Send us your business details in the form below.",
      "We agree the content and launch date with you.",
      "You review the page and ask for changes before it goes live.",
    ],
  },
  business: {
    id: "business",
    name: "Business website",
    amount: 69900,
    buy: "enquire",
    summary: "Up to six pages, a blog, visitor statistics and two rounds of changes.",
    action: "Ask for a business site",
  },
  booking: {
    id: "booking",
    name: "Booking website",
    amount: 129900,
    from: true,
    buy: "enquire",
    summary: "A business website plus bookings or orders, online payment and an owner dashboard.",
    action: "Ask for a booking site",
  },
  care: {
    id: "care",
    name: "Site care",
    amount: 1900,
    monthly: true,
    buy: "enquire",
    summary: "Hosting, backups, security updates and 30 minutes of edits.",
    action: "Ask about site care",
  },
  outreach500: {
    id: "outreach500",
    name: "Outreach 500",
    amount: 4900,
    monthly: true,
    buy: "enquire",
    summary: "500 emails a month",
    action: "Ask for Outreach 500",
  },
  outreach1500: {
    id: "outreach1500",
    name: "Outreach 1,500",
    amount: 9900,
    monthly: true,
    buy: "enquire",
    summary: "1,500 emails a month",
    action: "Ask for Outreach 1,500",
  },
  outreach3000: {
    id: "outreach3000",
    name: "Outreach 3,000",
    amount: 17900,
    monthly: true,
    buy: "enquire",
    summary: "3,000 emails a month",
    action: "Ask for Outreach 3,000",
  },
} as const satisfies Record<string, Item>;

export type ItemId = keyof typeof items;

export function findItem(id: unknown): Item | undefined {
  return typeof id === "string" && Object.hasOwn(items, id) ? items[id as ItemId] : undefined;
}

export function money(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 ? 2 : 0,
  }).format(cents / 100);
}

export function price(item: Item): string {
  return `${item.from ? "From " : ""}${money(item.amount)}${item.monthly ? " a month" : ""}`;
}

/** Rows of the growth plan comparison: label, Starter, Growth, Pro. */
export const growthRows: [string, string, string, string][] = [
  ["Articles you approve", "4", "8", "12"],
  ["Website inspection and report", "Yes", "Yes", "Yes"],
  ["Pages with improved titles and descriptions", "5", "15", "30"],
  ["Google Business Profile updates", "None", "4", "8"],
  ["Social posts made from your articles", "None", "8", "12"],
  ["Competitors tracked", "1", "3", "5"],
  ["Strategy call", "None", "None", "30 minutes"],
];

export const addOns: [string, string][] = [
  ["Outreach setup, when we run it for you", "$99 once"],
  ["Google Business Profile setup", "$79 once"],
  ["Customer email setup: welcome, follow-up and win-back", "$249 once"],
  ["Short video in Swahili or English", "$49 each"],
  ["Extra website work", "$60 an hour, quoted first"],
  ["Mobile app", "Custom quote"],
];
