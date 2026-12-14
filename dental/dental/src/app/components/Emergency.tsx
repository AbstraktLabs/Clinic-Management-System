import Link from "next/link";
import { site } from "@/lib/site";

export default function Emergency() {
  return (
    <section className="emergency-section" aria-labelledby="emergency-heading">
      <div className="site-container emergency-grid">
        <h2 id="emergency-heading" className="display">Toothache?<br />We&rsquo;ll see you today</h2>
        <div>
          <p>
            Broken tooth, swelling or pain that won&rsquo;t settle? We hold emergency slots open every day in {site.city}. Call us first thing and we&rsquo;ll find the cause, ease the pain and plan the fix.
          </p>
          <div className="button-row">
            <Link href="/booking?service=Emergency" className="btn btn-dark">Book now</Link>
            <a href={site.phoneHref} className="btn btn-outline-light">Call {site.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
