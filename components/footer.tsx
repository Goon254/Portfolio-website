import Link from "next/link";
import { site } from "@/lib/site";

const groups: [string, [string, string][]][] = [
  ["Services", [
    ["/inspect", "Website inspection"],
    ["/services/websites", "Websites"],
    ["/services/growth", "Search growth"],
    ["/services/outreach", "Email outreach"],
    ["/services/booking", "Booking systems"],
  ]],
  ["Who we help", [
    ["/for/safari-companies", "Safari companies"],
    ["/for/restaurants", "Restaurants"],
    ["/work", "Our work"],
    ["/work/diaspora-link", "Diaspora Link"],
    ["/blog", "Advice"],
  ]],
  ["Customers", [
    ["/pricing", "Pricing"],
    ["/account", "Manage billing"],
    ["/refunds", "Refunds"],
    ["/contact", "Contact"],
  ]],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/"><span>{site.name}</span></Link>
            <p>Websites, search growth and booking systems for African-owned businesses.</p>
            <p>{site.city}</p>
          </div>
          {groups.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>{links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="footer-end">
          <span>© {new Date().getFullYear()} {site.legalName || site.name}</span>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/email-policy">Email policy</Link>
        </div>
      </div>
    </footer>
  );
}
