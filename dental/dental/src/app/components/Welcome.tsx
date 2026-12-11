import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Welcome() {
  return (
    <section id="about" className="welcome-section" aria-labelledby="welcome-heading">
      <div className="site-container welcome-intro">
        <h2 id="welcome-heading" className="display">
          You&rsquo;ve found <span className="tick">it!</span> And your teeth are <span className="mark">going</span> to love you for it
        </h2>
        <p>A {site.city} dental clinic where you can feel at ease and supported every step of the way? Yep, you&rsquo;re in the right place.</p>
      </div>
      <div className="welcome-split">
        <div className="welcome-photo">
          <Image src="/images/hero-tooth1.png" alt="A dentist polishing a tooth model" fill sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
        <div className="welcome-card">
          <p>
            At {site.name}, we know nobody wants to feel judged, rushed or overlooked, least of all when it comes to their oral health. We built every detail of our clinic so you get the time you deserve, care tailored to you and a team that remembers your name.
          </p>
          <Link href="/booking" className="btn btn-dark">Book now</Link>
        </div>
      </div>
    </section>
  );
}
