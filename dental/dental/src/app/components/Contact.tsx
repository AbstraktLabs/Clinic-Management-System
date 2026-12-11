import DentalAccents from "./DentalAccents";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

const mapQuery = encodeURIComponent("Bharatpur, Chitwan, Nepal");

export default function Contact() {
  return (
    <section id="contact" className="contact-section section-space" aria-labelledby="contact-heading">
      <DentalAccents />
      <div className="site-container">
        <div className="contact-heading"><p className="eyebrow">LET’S GET TO KNOW EACH OTHER</p><h2 id="contact-heading">Come for the care.<br />Stay for the <em>smiles.</em></h2></div>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-block"><MapPin size={25} strokeWidth={1.5} /><div><h3>Find us in Chitwan</h3><p>Bharatpur, Chitwan<br />Nepal</p><span className="location-note">Map shows the general area, not the clinic’s exact location.</span><a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">Explore the area <ArrowUpRight size={18} /></a></div></div>
            <div className="contact-block"><MessageCircle size={25} strokeWidth={1.5} /><div><h3>Let’s talk about your smile</h3><p>Ready to meet the team? Request an appointment and take the first step.</p><Link href="/booking" className="pill-button">Get in touch <ArrowUpRight size={20} /></Link></div></div>
          </div>
          <div className="contact-map"><iframe title="Map of Bharatpur, Chitwan, Nepal — general area" src={`https://www.google.com/maps?q=${mapQuery}&z=13&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><div className="map-caption"><span><MapPin size={17} /> Bharatpur, Chitwan</span><span>NEPAL</span></div></div>
        </div>
      </div>
    </section>
  );
}
