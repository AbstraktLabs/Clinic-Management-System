import Image from "next/image";
import Link from "next/link";

export default function ClosingCta() {
  return (
    <section className="closing-section" aria-labelledby="closing-heading">
      <div className="site-container closing-grid">
        <div>
          <h2 id="closing-heading" className="display">Ready for a <span className="mark">healthier</span>, brighter smile?</h2>
          <Link href="/booking" className="btn btn-dark">Book your visit</Link>
        </div>
      </div>
      <div className="closing-image">
        <Image src="/images/before-after/after.png" alt="" fill sizes="(max-width: 800px) 100vw, 50vw" />
      </div>
    </section>
  );
}
