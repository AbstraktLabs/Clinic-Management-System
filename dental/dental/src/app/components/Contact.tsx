import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

const mapQuery = encodeURIComponent("Bharatpur, Chitwan, Nepal");

export default function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="site-container contact-row">
        <div><p className="eyebrow">MAKE YOURSELF AT HOME</p><h2 id="contact-heading">Come on in.</h2></div>
        <div className="contact-address"><MapPin size={24} strokeWidth={1.5} /><div><h3>Bharatpur, Chitwan</h3><p>Nepal</p><a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">Explore the area <ArrowUpRight size={18} /></a></div></div>
        <div className="contact-invitation"><h3>Let’s talk smiles.</h3><p>Meet the team. Find your care.<br />Take the first step.</p><Link href="/booking" className="pill-button">Book a visit <ArrowUpRight size={18} /></Link></div>
      </div>
      <div className="contact-map">
        <iframe title="Map of Bharatpur, Chitwan, Nepal — general area" src={`https://www.google.com/maps?q=${mapQuery}&z=13&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      <div className="site-container map-caption"><span><MapPin size={17} /> Bharatpur, Chitwan · Nepal</span><span>General area shown; exact clinic location to be confirmed.</span></div>
    </section>
  );
}
