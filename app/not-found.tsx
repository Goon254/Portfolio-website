import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section"><div className="wrap stack">
      <h1>We can’t find that page</h1>
      <p className="lede">The address may have changed or been typed wrong.</p>
      <div className="actions"><Link className="button" href="/">Go to the homepage</Link><Link href="/services">See our services</Link></div>
    </div></section>
  );
}
