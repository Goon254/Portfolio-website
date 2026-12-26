import type { Metadata } from "next";
import { Policy } from "@/components/policy";

export const metadata: Metadata = { title: "Privacy", description: "What we collect, why, and how to have it removed.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Policy title="Privacy" intro="We collect what we need to do the work. We don’t sell it.">
      <h2>What we collect</h2>
      <ul>
        <li><strong>Inspections:</strong> the website address you enter and the public pages we read. We may keep a result for a day so it loads quickly.</li>
        <li><strong>Messages:</strong> your name, email, business and what you write.</li>
        <li><strong>Payments:</strong> Stripe collects your card details. We see your name, email, what you bought and whether it was paid. We never see the full card number.</li>
        <li><strong>Protection against abuse:</strong> your internet address, used to count requests for up to a day.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To answer you, deliver what you bought, keep records the law requires and stop misuse. We don’t use advertising trackers on this website.</p>
      <h2>Who helps us</h2>
      <p>We use companies for hosting, payments and email. They handle your information only to provide that service. If we use an AI service to help with your work, we send only what the task needs.</p>
      <h2>How long we keep it</h2>
      <p>We keep messages and project files while we work together and for up to two years after. Payment records stay as long as tax law requires.</p>
      <h2>Your choices</h2>
      <p>Ask us to show, correct, send or delete your information. We reply within 30 days. We may need to keep some records by law, and we’ll tell you if so.</p>
      <h2>If we emailed you for a customer</h2>
      <p>Use the unsubscribe link in the email, or write to us. We’ll stop, and tell you where we found your address.</p>
      <h2>Children</h2>
      <p>Our services are for businesses. They aren’t meant for anyone under 18.</p>
    </Policy>
  );
}
