import DentalAccents from "./DentalAccents";
import Link from "next/link";
import { ArrowUpRight, HeartHandshake, Smile, Sparkles } from "lucide-react";

const values = [
  { icon: HeartHandshake, title: "People first. Always.", text: "A friendly face, a listening ear, and care that starts with getting to know you." },
  { icon: Smile, title: "Your smile, your pace.", text: "From a routine check-up to a new smile, explore the options that feel right for you." },
  { icon: Sparkles, title: "Care that looks ahead.", text: "Modern treatments and everyday guidance to help you look after your smile." },
];

export default function Welcome() {
  return (
    <section id="about" className="welcome-section section-space">
      <DentalAccents />
      <div className="site-container">
        <div className="welcome-intro">
          <div><p className="eyebrow">A FRESH TAKE ON DENTAL CARE</p><h2>You’re in<br /><em>good hands.</em></h2></div>
          <div className="welcome-copy"><p className="large-copy">A healthier smile starts with feeling comfortable.</p><p>At Chitwan Dental Home, we bring a personal touch to modern dentistry. Whether it’s your first check-up or the next step in your treatment, we’re here to make the experience feel a little easier.</p><Link href="/booking" className="text-link">Let’s meet <ArrowUpRight size={20} /></Link></div>
        </div>
        <div className="care-values">{values.map(({ icon: Icon, title, text }, index) => <article key={title}><div className="value-top"><Icon size={34} strokeWidth={1.3} /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>
  );
}
