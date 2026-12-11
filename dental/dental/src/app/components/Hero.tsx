import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="dental-hero" aria-labelledby="hero-heading">
      <Image src="/images/hero-tooth.png" alt="A carefully crafted crown on a tooth model" fill preload sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <div className="site-container hero-content">
        <p className="eyebrow"><span className="status-dot" /> CHITWAN DENTAL HOME</p>
        <h1 id="hero-heading">A little care.<br />A lot to <em>smile</em><br />about.</h1>
        <div className="hero-bottom">
          <div>
            <p>Modern dentistry. A personal touch.<br />Feel at home, from your very first visit.</p>
            <Link href="/booking" className="pill-button button-white">Book an appointment <ArrowUpRight size={20} /></Link>
          </div>
          <a href="#about" className="hero-discover"><span>GOOD CARE STARTS HERE</span><ArrowDown size={22} /></a>
        </div>
      </div>
      <span className="hero-sparkle" aria-hidden="true"><Sparkles strokeWidth={1} /></span>
    </section>
  );
}
