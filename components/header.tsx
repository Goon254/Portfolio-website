"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";

const links = [
  ["/services", "Services"],
  ["/pricing", "Pricing"],
  ["/work", "Work"],
  ["/about", "About"],
  ["/blog", "Advice"],
  ["/contact", "Contact"],
] as const;

export function Header() {
  const path = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path; // moving to another page closes the menu
  const current = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined);
  const items = links.map(([href, label]) => (
    <Link key={href} href={href} aria-current={current(href)} onClick={() => setOpenAt(null)}>{label}</Link>
  ));
  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && setOpenAt(null)}>
      <div className="wrap header-row">
        <Link className="brand" href="/"><span>{site.name}</span></Link>
        <nav className="nav" aria-label="Main">{items}</nav>
        <Link className="button top" href="/inspect">Inspect my website</Link>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpenAt(open ? null : path)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="menu" className="menu-panel" aria-label="Main" hidden={!open}>
        <div className="wrap">
          {items}
          <Link className="button" href="/inspect" onClick={() => setOpenAt(null)}>Inspect my website</Link>
        </div>
      </nav>
    </header>
  );
}
