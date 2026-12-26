import Link from "next/link";

export type Post = { slug: string; title: string; summary: string; date: string; body: React.ReactNode };

export const posts: Post[] = [
  {
    slug: "check-your-own-website",
    title: "Seven things to check on your own website today",
    summary: "You need a phone and ten minutes. No tools and no technical knowledge.",
    date: "2026-12-26",
    body: (
      <>
        <p>Open your website on your phone. Turn off Wi-Fi, so you see what a customer sees on the road. Then go through this list.</p>
        <h2>1. Can you tell what the business does?</h2>
        <p>Look only at the first screen. It should say what you sell and where. “Welcome to our website” says neither. “Kenyan catering in Boston” says both.</p>
        <h2>2. Can you call with one tap?</h2>
        <p>Tap your own phone number. If nothing happens, it’s plain text. Ask whoever manages the site to make it a link. Add WhatsApp if your customers use it.</p>
        <h2>3. Is there a price?</h2>
        <p>A starting price is enough. Without one, some people assume they can’t afford you, and others call just to ask.</p>
        <h2>4. Are the hours right?</h2>
        <p>Check your website, your Google profile and your front door. All three should match, including holidays.</p>
        <h2>5. Do the forms work?</h2>
        <p>Send yourself a message. Note how long it takes to arrive, and check your spam folder.</p>
        <h2>6. Does Google show the right title?</h2>
        <p>Search for your business name. If the blue line says “Home” or shows an old name, your page title needs work.</p>
        <h2>7. Would you trust it?</h2>
        <p>Look for real photos, a location, a person’s name and a few genuine reviews. Remove anything out of date, such as an event from two years ago.</p>
        <h2>What to fix first</h2>
        <p>Start with anything that stops a customer reaching you: the phone number, the form, then the hours. Appearance can wait.</p>
        <p>If you’d like a second opinion, our <Link href="/inspect">free inspection</Link> checks many of these for you.</p>
      </>
    ),
  },
  {
    slug: "safari-enquiry-form",
    title: "What to ask on a safari enquiry form",
    summary: "Seven questions that let you send a real quote in your first reply.",
    date: "2026-12-26",
    body: (
      <>
        <p>Many safari websites ask for a name, an email and “your message”. The traveler writes “How much is a safari?” and the questions go back and forth for days.</p>
        <p>A better form gives you enough to quote. It also shows the traveler that you know what matters.</p>
        <h2>Ask these seven</h2>
        <ol>
          <li><strong>When would you like to travel?</strong> Offer months, plus “I’m flexible”.</li>
          <li><strong>How many days on safari?</strong> Leave out flights and beach time.</li>
          <li><strong>How many adults and children?</strong> Ask children’s ages, since park fees and vehicles depend on them.</li>
          <li><strong>What do you most want to see?</strong> Give choices, such as the migration, gorillas, big cats or birds.</li>
          <li><strong>Where do you like to stay?</strong> Use plain levels: simple, comfortable or luxury.</li>
          <li><strong>What is your budget per person?</strong> Offer ranges, and make it optional.</li>
          <li><strong>How should we reply?</strong> Email, phone or WhatsApp, with their time zone.</li>
        </ol>
        <h2>What to leave out</h2>
        <p>Don’t ask for passport numbers, a full address or flight details. You don’t need them for a quote, and each extra question gives someone a reason to stop.</p>
        <h2>After they press send</h2>
        <p>Say exactly when you’ll reply and who will write. “James will send you a sample trip and price by tomorrow evening” is far better than “Thank you for your submission”.</p>
        <p>We build these forms into <Link href="/for/safari-companies">websites for safari companies</Link>.</p>
      </>
    ),
  },
  {
    slug: "restaurant-menu-not-pdf",
    title: "Why your restaurant menu shouldn’t be a PDF",
    summary: "PDFs are made for paper. Your customers are holding phones.",
    date: "2026-12-26",
    body: (
      <>
        <p>A PDF menu is easy to upload, which is why so many restaurants use one. The work moves to the customer, who has to download it, pinch, zoom and scroll sideways.</p>
        <h2>What goes wrong</h2>
        <ul>
          <li><strong>It’s hard to read.</strong> A page designed for paper shrinks to fit a small screen.</li>
          <li><strong>It goes out of date.</strong> Changing one price means finding the design file and exporting it again.</li>
          <li><strong>It can’t take an order.</strong> There’s no button beside the dish.</li>
          <li><strong>It hides your dishes.</strong> A web page for your menu is easier for people to land on from a search and explore.</li>
        </ul>
        <h2>What to use instead</h2>
        <p>Make the menu a normal page on your website. Give each dish a name, a short description and a price. Mark what is vegan, spicy or contains nuts.</p>
        <p>Describe dishes for someone who has never tried them. “Mandazi” is a good name. “Soft fried dough with cardamom and coconut, good with tea” sells it.</p>
        <h2>Keep the PDF for printing</h2>
        <p>Some customers want one for an office lunch. Offer it as a small link under the real menu, and update both together.</p>
        <p>See how we approach <Link href="/for/restaurants">websites for restaurants</Link>.</p>
      </>
    ),
  },
];

export const postDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
