import Link from "next/link";
import { SiFacebook, SiGoogle, SiInstagram } from "@icons-pack/react-simple-icons";
import { site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer({ tenantSlug = "chitwan-dental-home" }: { tenantSlug?: string }) {
  const mapQuery = encodeURIComponent(site.mapQuery);
  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <div className="footer-left">
          <Link href="/" className="brand" aria-label={`${site.name} — home`}><Logo /></Link>
          <div>
            <p>Get in touch</p>
            <div className="social-row">
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><SiFacebook size={20} /></a>
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" aria-label="Google Maps"><SiGoogle size={18} /></a>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><SiInstagram size={18} /></a>
            </div>
          </div>
          <div>
            <p>Give us a call</p>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </div>
        </div>
        <div className="footer-right">
          <p className="footer-tagline">A friendly, judgement-free dental clinic in {site.city}, where every smile gets care made for it.</p>
          <div className="footer-cols">
            <nav aria-label="Footer navigation">
              {site.navLinks.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
              <Link href="/booking">Book now</Link>
            </nav>
            <address>{site.addressLines.map(line => <span key={line}>{line}</span>)}</address>
            <div>{site.hours.map(line => <span key={line}>{line}</span>)}</div>
          </div>
          <p className="footer-disclaimer">Disclaimer: any surgical or invasive procedure carries risks. Before proceeding, you should seek a second opinion from an appropriately qualified dental surgeon.</p>
        </div>
      </div>
      <div className="site-container footer-legal">
        <nav aria-label="Legal">
          <Link href={`/login?tenant=${tenantSlug}`}>Staff portal</Link>
        </nav>
      </div>
      <div className="site-container footer-bottom">
        <span>{site.name} © {new Date().getFullYear()}</span>
        <span>All rights reserved</span>
      </div>
    </footer>
  );
}
