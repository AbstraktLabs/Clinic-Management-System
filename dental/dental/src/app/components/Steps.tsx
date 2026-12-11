import Link from "next/link";
import { site } from "@/lib/site";

export default function Steps() {
  return (
    <section className="steps-section section-space" aria-labelledby="steps-heading">
      <div className="site-container">
        <div className="section-head">
          <h2 id="steps-heading" className="display">Your visit in <span className="mark">three simple</span> steps</h2>
          <Link href="/booking" className="btn btn-dark">Book now</Link>
        </div>
        <ol className="steps-grid">
          <li>
            <strong>Step 1</strong>
            <p><Link href="/booking" className="inline-link">Pick a time online</Link> in under a minute. In pain? Call {site.phoneDisplay} and we&rsquo;ll fit you in today.</p>
          </li>
          <li>
            <strong>Step 2</strong>
            <p>Meet your dentist, get a full check and see your teeth on screen. We explain what we find before anything else happens.</p>
          </li>
          <li>
            <strong>Step 3</strong>
            <p>Take home a written plan with costs in NPR. Decide in your own time and book the next step when you are ready.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
