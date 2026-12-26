import type { Metadata } from "next";
import Link from "next/link";
import { Policy } from "@/components/policy";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms", description: "The agreement between you and us, in plain words.", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Policy title="Terms" intro="The agreement between you and us, in plain words.">
      <p>These terms apply when you use this website or buy a service from {site.legalName || site.name}.</p>
      <h2>What you buy</h2>
      <p>Each service includes what its page and your quote describe. Anything extra is quoted first, and we start it only after you agree.</p>
      <h2>Payment</h2>
      <p>Prices are in US dollars. Stripe processes your payment. One-page websites are paid in full at the start. Larger websites are paid half at the start and half before launch.</p>
      <h2>Monthly plans</h2>
      <p>Plans renew each month on your card until you cancel. You can cancel on the <Link href="/account">billing page</Link>. The plan then ends with the month you paid for. Unused articles, updates and emails don’t carry over. If we change a price, we tell you by email at least 30 days before you pay it.</p>
      <p>If a payment fails, we email you. We pause new work if it is still unpaid after 7 days.</p>
      <h2>What we need from you</h2>
      <ul>
        <li>True information about your business</li>
        <li>The right to use the photos, words and logos you send us</li>
        <li>Your approval, or changes, in good time</li>
      </ul>
      <h2>Who owns the work</h2>
      <p>You own your content, domain and data. Once you have paid in full, you own the website and articles we made for you. Tools and code we use for many customers stay ours, and you may keep using them as part of your site.</p>
      <h2>Results</h2>
      <p>We do the work with care. We can’t control Google, other websites or your customers, so we don’t guarantee rankings, visitors, replies or sales.</p>
      <h2>The free inspection</h2>
      <p>Inspect your own website, or a public website you want to compare with. Don’t use the tool to overload or attack a website. Results describe the pages we could read at that moment.</p>
      <h2>Email outreach</h2>
      <p>Outreach customers must follow our <Link href="/email-policy">email policy</Link>. We may pause sending to protect people or your reputation.</p>
      <h2>If something goes wrong</h2>
      <p>Tell us first and give us a fair chance to fix it. To the extent the law allows, our total responsibility for a service is limited to what you paid us for it in the three months before the problem. Nothing here removes rights that the law gives you.</p>
      <h2>Law</h2>
      <p>The laws of New Hampshire, United States, apply, along with any consumer rights you have where you live.</p>
    </Policy>
  );
}
