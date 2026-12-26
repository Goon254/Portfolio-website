/**
 * Small animated examples, one for each page's opening.
 * They play once, use CSS only, and show their finished state when motion is turned off.
 */
import type { CSSProperties } from "react";

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

function Scene({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <figure className="scene" role="img" aria-label={label}>
      <div className="scene-top"><span>{title}</span><span>Example</span></div>
      <div className="scene-body">{children}</div>
    </figure>
  );
}

/** Home: a website is read, and problems are highlighted one by one. */
export function ReadingScene() {
  const rows = [
    ["Welcome to our website!", "Doesn’t say what you sell or where", 0.7],
    ["Download menu_final2.pdf", "Hard to read on a phone", 1.7],
    ["Call us: 617 555 0142", "Can’t be tapped to call", 2.7],
  ] as const;
  return (
    <Scene title="yourrestaurant.com" label="Example inspection of a restaurant website. Three problems are highlighted: the welcome text doesn’t say what the business sells, the menu is a PDF, and the phone number can’t be tapped.">
      {rows.map(([text, note, start]) => (
        <div className="read-row" key={text}>
          <p className="read-text"><span className="draw" style={at(start)}>{text}</span></p>
          <p className="arrive note" style={at(start + 0.55)}>{note}</p>
        </div>
      ))}
      <p className="arrive scene-end" style={at(3.9)}>3 things to fix first</p>
    </Scene>
  );
}

/** Websites: a page comes together. */
export function BuildScene() {
  return (
    <Scene title="Your new website" label="A web page being put together: a headline, a photo, a price and a booking button.">
      <p className="arrive build-title" style={at(0.4)}>Kenyan catering for weddings in Boston</p>
      <p className="arrive" style={at(0.8)}>Feeds 30 to 300 guests. From $24 a person.</p>
      <div className="build-photo" style={at(1.2)} />
      <div className="arrive build-actions" style={at(2)}><span className="fake-button">Check a date</span><span>Call us</span></div>
    </Scene>
  );
}

/** Growth: customers' questions each get an article. */
export function QuestionsScene() {
  const rows = [
    ["how much does a safari cost", "What a 6-day Mara safari costs, line by line"],
    ["best month for the migration", "The migration, month by month"],
    ["is safari safe with kids", "Safari with children: ages, parks and pace"],
  ] as const;
  return (
    <Scene title="One month of topics" label="Three questions customers search for, each matched with an article that answers it.">
      {rows.map(([question, article], i) => (
        <div className="question" key={question}>
          <p className="quiet">{question}</p>
          <p className="article"><span className="draw" style={at(0.7 + i)}>{article}</span></p>
        </div>
      ))}
      <p className="arrive scene-end" style={at(3.9)}>Ready for your approval</p>
    </Scene>
  );
}

/** Booking: a date is chosen and the booking arrives. */
export function BookingScene() {
  const full = new Set([4, 6, 12, 20]);
  return (
    <Scene title="Pick a date" label="A calendar where some days are full. A free Saturday is chosen, and the owner sees a new booking with the deposit paid.">
      <div className="calendar">
        {Array.from({ length: 21 }, (_, i) => i + 1).map((day) => (
          <span key={day} className={full.has(day) ? "full" : day === 13 ? "chosen" : undefined} style={day === 13 ? at(0.9) : undefined}>{day}</span>
        ))}
      </div>
      <div className="arrive ticket" style={at(1.8)}>
        <p><strong>New booking</strong></p>
        <p>Saturday 13, 40 guests</p>
        <p>Deposit paid: $200</p>
      </div>
    </Scene>
  );
}

/** Safari: an enquiry with everything needed to quote. */
export function EnquiryScene() {
  const rows = [["Travel month", "July"], ["Days on safari", "6"], ["Group", "2 adults, 2 children"], ["Must see", "The river crossings"], ["Reply by", "WhatsApp"]];
  return (
    <Scene title="New enquiry" label="An example safari enquiry with month, days, group, wishes and how to reply, ready to quote.">
      <dl className="enquiry">
        {rows.map(([k, v], i) => <div key={k}><dt>{k}</dt><dd className="arrive" style={at(0.6 + i * 0.45)}>{v}</dd></div>)}
      </dl>
      <p className="arrive scene-end" style={at(3.2)}>Enough to send a real quote</p>
    </Scene>
  );
}

/** Restaurants: an order builds up, then reaches the kitchen. */
export function OrderScene() {
  const rows = [["Nyama choma", "$18"], ["Pilau", "$14"], ["Mandazi, 4 pieces", "$6"]];
  return (
    <Scene title="Tonight’s order" label="An example order of nyama choma, pilau and mandazi, totalling 38 dollars, sent to the kitchen.">
      {rows.map(([dish, cost], i) => <p className="arrive menu-line" key={dish} style={at(0.6 + i * 0.55)}><span>{dish}</span><span>{cost}</span></p>)}
      <p className="arrive menu-line total" style={at(2.4)}><strong>Total</strong><strong>$38</strong></p>
      <p className="scene-end"><span className="draw" style={at(3)}>Sent to the kitchen. Ready at 7:15.</span></p>
    </Scene>
  );
}
