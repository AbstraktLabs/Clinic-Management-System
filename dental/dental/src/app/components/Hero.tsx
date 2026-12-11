import Image from "next/image";

export default function Hero() {
  return (
    <section className="dental-hero" aria-labelledby="hero-heading">
      <Image src="/images/before-after/after.png" alt="A healthy, confident smile" fill preload sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <div className="site-container hero-content">
        <h1 id="hero-heading" className="display">The dentist in Bharatpur you&rsquo;ll want to tell your family about</h1>
      </div>
    </section>
  );
}
