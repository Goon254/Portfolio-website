import type { Metadata } from "next";
import Link from "next/link";
import { Policy } from "@/components/policy";

export const metadata: Metadata = { title: "Refunds", description: "When you can get your money back, for each service.", alternates: { canonical: "/refunds" } };

export default function Refunds() {
  return (
    <Policy title="Refunds" intro="When you can get your money back, for each service.">
      <table>
        <thead><tr><th scope="col">Service</th><th scope="col">Refund</th></tr></thead>
        <tbody>
          <tr><td>Full report</td><td>All of it, within 7 days of delivery, if the report failed or was wrong in an important way</td></tr>
          <tr><td>Monthly plans</td><td>All of your first month, within 7 days of paying, if nothing has been published or sent</td></tr>
          <tr><td>Websites</td><td>All of your first payment, until design work starts</td></tr>
          <tr><td>Setup and one-time extras</td><td>All of it, until work starts</td></tr>
        </tbody>
      </table>
      <h2>After that</h2>
      <p>If we didn’t deliver what we agreed, tell us. We’ll fix it or refund the part we didn’t deliver.</p>
      <h2>How to ask</h2>
      <p><Link href="/contact">Send us a message</Link> with the email you paid with. We return the money to the same card. Your bank may take several days to show it.</p>
      <h2>Cancelling a plan</h2>
      <p>Cancel on the <Link href="/account">billing page</Link>. You won’t be charged again, and the plan runs to the end of the month you paid for.</p>
    </Policy>
  );
}
