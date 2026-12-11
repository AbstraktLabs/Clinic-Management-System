"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X, Sparkles } from "lucide-react";

const links = [
  { label: "About us", href: "/#about" },
  { label: "Treatments", href: "/#services" },
  { label: "Our dentists", href: "/#dentist" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const closeMenu = () => setOpenPath(null);
  return (
    <header className="site-header">
      {pathname === "/" && <a href="#main-content" className="skip-link">Skip to content</a>}
      <nav className="site-container nav-inner" aria-label="Main navigation">
        <Link href="/" className="brand" onClick={closeMenu} aria-label="Chitwan Dental Home — home">
          <Sparkles size={32} strokeWidth={1.4} aria-hidden="true" />
          <span>chitwan<span className="brand-subtitle">DENTAL HOME</span></span>
        </Link>
        <div className="nav-pill">{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</div>
        <Link href="/booking" className="pill-button nav-book">Book a visit <ArrowUpRight size={18} /></Link>
        <button className="menu-toggle" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setOpenPath(mobileOpen ? null : pathname)}>{mobileOpen ? <X /> : <Menu />}</button>
      </nav>
      {mobileOpen && <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation" onKeyDown={event => { if (event.key === "Escape") closeMenu(); }}>
        {links.map(link => <Link key={link.href} href={link.href} onClick={closeMenu}>{link.label}<ArrowUpRight size={18} /></Link>)}
        <Link href="/booking" onClick={closeMenu}>Book a visit<ArrowUpRight size={18} /></Link>
      </nav>}
    </header>
  );
}
