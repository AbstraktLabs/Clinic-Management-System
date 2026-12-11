import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="dental-hero" aria-labelledby="hero-heading">
      <Image src="/images/hero-tooth.png" alt="A carefully crafted crown on a tooth model" fill preload sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <div className="site-container hero-content">
        <p className="hero-kicker">{site.name} · {site.city}, Chitwan</p>
        <h1 id="hero-heading" className="display">Gentle, modern dental care for the whole family</h1>
        <p className="hero-sub">Check-ups, whitening, braces and same-day emergency visits, all under one friendly roof.</p>
        <Link href="/booking" className="btn btn-yellow">Book an appointment</Link>
      </div>
    </section>
  );
}
