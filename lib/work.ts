export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  need: string;
  built: string[];
  lesson: string;
  facts: [string, string][];
  links?: [string, string][];
  shots?: [string, string][];
  related: [string, string];
};

/** Real projects only. Get written permission before naming a client. */
export const projects: Project[] = [
  {
    slug: "diaspora-link",
    name: "Diaspora Link",
    kind: "Community app",
    summary: "One app where people living abroad find housing, work, rides and each other.",
    need: "When you move to a new country, finding a room, a job or a ride means searching through many separate chat groups. Our founder lived that when he arrived in New Hampshire, so he built one place for it.",
    built: [
      "A community feed, private messages and group calls",
      "Housing, jobs and shared rides",
      "A marketplace with card payments and a dashboard for sellers",
      "Savings groups, with contributions and records in one place",
      "The whole app in English, Swahili, Spanish, French and Lingala",
    ],
    lesson: "People trust an app that feels like their community. The app is organized around national communities first, and everything else follows from that.",
    facts: [["Type", "iPhone and Android app"], ["Role", "Founder, design and engineering"], ["Languages", "Five"], ["Status", "Live on both app stores"]],
    links: [
      ["https://apps.apple.com/us/app/diaspora-link/id6753998480", "Get it on the App Store"],
      ["https://play.google.com/store/apps/details?id=com.diasporalink", "Get it on Google Play"],
      ["https://www.diaspora-link.com", "Visit diaspora-link.com"],
    ],
    shots: [
      ["community", "Community feed for Kenyans in the United States"],
      ["housing", "Apartment listing with price and photos"],
      ["jobs", "Job listing with location and pay"],
      ["rides", "Shared rides between cities"],
      ["welcome", "Diaspora Link sign-in screen"],
    ],
    related: ["/services/booking", "Booking systems"],
  },
  {
    slug: "east-african-bites",
    name: "East African Bites",
    kind: "Online ordering",
    summary: "An ordering system for a home kitchen selling chapati and mandazi.",
    need: "Our founder’s own kitchen was taking orders by word of mouth. Customers needed a simple way to order, and the kitchen needed to know when to stop.",
    built: [
      "A menu, cart and checkout",
      "Daily limits and fees for each delivery area",
      "Text messages when an order is confirmed, being made and ready",
      "An owner’s screen for orders and money",
    ],
    lesson: "The first weekend sold more than the kitchen limit should have allowed. We fixed it quickly, and we now plan limits before launch on every ordering system.",
    facts: [["Type", "Online ordering website"], ["Role", "Owner, design and engineering"], ["Status", "Built and used for real orders"]],
    links: [["https://east-african-bites.vercel.app", "Visit East African Bites"]],
    related: ["/for/restaurants", "For restaurants"],
  },
  {
    slug: "ministry-website",
    name: "A ministry in Kenya",
    kind: "Client website",
    summary: "A website for a church organization, delivered in six weeks from another continent.",
    need: "The ministry needed one place for its services, mission and community news. Its staff had to update the site without a developer.",
    built: [
      "A written plan and page sketches, approved before design",
      "A fast website designed for phones",
      "Forms for questions and prayer requests",
      "Training so staff could edit the content",
    ],
    lesson: "Written summaries after every call kept the project clear across time zones. We still send them.",
    facts: [["Type", "Client website"], ["Role", "Design and engineering"], ["Time", "Six weeks"], ["Status", "Delivered"]],
    related: ["/services/websites", "Websites"],
  },
  {
    slug: "tripwire",
    name: "Tripwire",
    kind: "Paid data service",
    summary: "A service that watches digital token launches and warns users about risky ones.",
    need: "Risky launches can collapse in minutes. People needed a warning while there was still time to act.",
    built: [
      "A system that watches more than 1,300 launches an hour",
      "Warnings with a typical detection time near 8 seconds",
      "Free and paid plans, each with its own limits",
      "Alerts sent straight to customers’ own systems",
    ],
    lesson: "A paid service has to keep its promises when it’s busy. Usage limits, access checks and activity records took as much work as the warnings.",
    facts: [["Type", "Subscription data service"], ["Role", "Design and engineering"], ["Status", "Live, with free and paid plans"]],
    links: [["https://tripware.info", "Visit tripware.info"]],
    related: ["/services/booking", "Custom systems"],
  },
  {
    slug: "thletiq",
    name: "ThletIQ",
    kind: "Web app",
    summary: "A free app that builds a gym plan around your goals, schedule and equipment.",
    need: "A friend asked for a workout plan. A spreadsheet would have worked for one person, so our founder built something that works for anyone.",
    built: [
      "Training plans from 4 to 12 weeks",
      "More than 200 exercises, with swaps for missing equipment",
      "Workout records and personal bests",
      "Charts that show progress over time",
    ],
    lesson: "Ask a few good questions at the start and the rest can feel personal. We use the same approach when we set up a new customer.",
    facts: [["Type", "Web app with accounts"], ["Role", "Design and engineering"], ["Status", "Live and free to use"]],
    links: [["https://thletiq.com", "Visit thletiq.com"]],
    related: ["/services/websites", "Websites"],
  },
];
