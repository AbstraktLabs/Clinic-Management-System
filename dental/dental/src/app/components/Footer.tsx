import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Footer({ tenantSlug = "chitwan-dental-home" }: { tenantSlug?: string }) {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top"><div><p className="eyebrow">YOUR NEXT CHAPTER STARTS WITH A SMILE</p><h2>See you <em>soon.</em></h2></div><Link href="/booking" className="pill-button button-white">Book an appointment <ArrowUpRight size={20} /></Link></div>
        <div className="footer-bottom"><Link href="/" className="brand"><Sparkles size={30} strokeWidth={1.4} /><span>chitwan<span className="brand-subtitle">DENTAL HOME</span></span></Link><nav aria-label="Footer navigation"><Link href="/#about">About us</Link><Link href="/#services">Treatments</Link><Link href="/#dentist">Our dentists</Link><Link href="/#contact">Contact</Link><Link href={`/login?tenant=${tenantSlug}`}>Staff portal</Link></nav><p>© {new Date().getFullYear()} Chitwan Dental Home</p></div>
      </div>
    </footer>
  );
}
