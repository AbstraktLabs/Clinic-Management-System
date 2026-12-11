"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";
import Logo from "./Logo";

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const closeMenu = () => setOpenPath(null);
  const [scrollState, setScrollState] = useState({ hidden: false, overHero: true });
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let previousY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - previousY;
      const headerHeight = headerRef.current?.offsetHeight ?? 104;
      const hero = document.querySelector(".dental-hero");
      const overHero = pathname === "/" && !!hero && hero.getBoundingClientRect().bottom > headerHeight;
      setScrollState(previous => {
        const hidden = currentY < headerHeight ? false : Math.abs(delta) >= 6 ? delta > 0 : previous.hidden;
        return previous.hidden === hidden && previous.overHero === overHero ? previous : { hidden, overHero };
      });
      if (Math.abs(delta) >= 6 || currentY === 0) previousY = currentY;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const transparent = pathname === "/" && scrollState.overHero && !mobileOpen;

  return (
    <header ref={headerRef} className={`site-header${pathname.startsWith("/booking") ? " page-booking" : ""}${transparent ? " header-transparent" : " header-solid"}${scrollState.hidden && !mobileOpen ? " header-hidden" : ""}`}>
      {pathname === "/" && <a href="#main-content" className="skip-link">Skip to content</a>}
      <nav className="site-container nav-inner" aria-label="Main navigation">
        <Link href="/" className="brand" onClick={closeMenu} aria-label={`${site.name} — home`}>
          <Logo />
        </Link>
        <div className="nav-pill">{site.navLinks.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</div>
        <div className="nav-actions">
          <a href={site.phoneHref} className="nav-contact" aria-label={`Call us on ${site.phoneDisplay}`}><Phone size={20} fill="currentColor" strokeWidth={0} /></a>
          <Link href="/booking" className="btn btn-yellow nav-book">Book now</Link>
        </div>
        <button className="menu-toggle" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setOpenPath(mobileOpen ? null : pathname)}>{mobileOpen ? <X /> : <Menu />}</button>
      </nav>
      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation" onKeyDown={event => { if (event.key === "Escape") closeMenu(); }}>
          {site.navLinks.map(link => <Link key={link.href} href={link.href} onClick={closeMenu}>{link.label}<ArrowUpRight size={18} /></Link>)}
          <a href={site.phoneHref} onClick={closeMenu}>Call {site.phoneDisplay}<Phone size={18} /></a>
          <Link href="/booking" onClick={closeMenu}>Book a visit<ArrowUpRight size={18} /></Link>
        </nav>
      )}
    </header>
  );
}
