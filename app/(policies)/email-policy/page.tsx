import type { Metadata } from "next";
import { Policy } from "@/components/policy";

export const metadata: Metadata = { title: "Email policy", description: "The rules for every outreach email we send for a customer.", alternates: { canonical: "/email-policy" } };

export default function EmailPolicy() {
  return (
    <Policy title="Email policy" intro="The rules for every outreach email we send for a customer.">
      <h2>Who we write to</h2>
      <ul>
        <li>Businesses in the United States that have a clear reason to be interested</li>
        <li>Contacts found in business directories, associations and company websites, where their terms allow it</li>
        <li>Never bought lists, personal addresses gathered in bulk, or anyone who has opted out</li>
      </ul>
      <h2>What every email includes</h2>
      <ul>
        <li>The real name of the person and business sending it</li>
        <li>A subject line that matches the message</li>
        <li>A postal address</li>
        <li>A working way to opt out</li>
      </ul>
      <h2>How we send</h2>
      <p>The customer approves the list and each message first. We begin with about 20 emails a day from an address and never go above 50. One person receives at most one email and two follow-ups.</p>
      <h2>When we stop</h2>
      <p>We stop writing to anyone who replies, opts out or can’t be reached. We pause a campaign if spam complaints reach 0.1% or failed deliveries reach 3%.</p>
      <h2>What we refuse</h2>
      <p>False claims, pretending to be someone else, misleading subjects, and offers that are illegal or likely to harm people.</p>
      <h2>Received an email you didn’t want?</h2>
      <p>Use its unsubscribe link, or forward it to us with the word “stop”. We’ll make sure that sender doesn’t write to you again through us.</p>
    </Policy>
  );
}
