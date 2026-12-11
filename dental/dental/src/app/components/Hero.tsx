import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="dental-hero" aria-labelledby="hero-heading">
      <div className="hero-media">
        <Image src="/images/before-after/after.png" alt="A bright, healthy smile" fill preload sizes="(max-width: 800px) 100vw, 62vw" className="hero-image" />
      </div>
      <div className="hero-shade" />
      <div className="site-container hero-content">
        <p className="hero-kicker">{site.name} · {site.city}, Chitwan</p>
        <h1 id="hero-heading" className="display">Gentle, modern dental care for the whole family</h1>
        <p className="hero-sub">Check-ups, whitening, braces and same-day emergency visits, all under one friendly roof.</p>
        <Link href="/booking" className="btn btn-accent">Book an appointment</Link>
      </div>
    </section>
  );
}
