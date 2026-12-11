import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function ClosingCta() {
  return (
    <section className="closing-section" aria-labelledby="closing-heading">
      <div className="site-container closing-grid">
        <div>
          <h2 id="closing-heading" className="display">Did you just find your <span className="mark">new dentist</span> in {site.city}? (We hope so!)</h2>
          <Link href="/booking" className="btn btn-dark">Book now</Link>
        </div>
      </div>
      <div className="closing-image">
        <Image src="/images/hero-tooth.png" alt="" fill sizes="(max-width: 800px) 100vw, 50vw" />
      </div>
    </section>
  );
}
