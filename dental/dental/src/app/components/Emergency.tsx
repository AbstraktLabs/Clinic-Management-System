import Link from "next/link";
import { site } from "@/lib/site";

export default function Emergency() {
  return (
    <section className="emergency-section" aria-labelledby="emergency-heading">
      <div className="site-container emergency-grid">
        <h2 id="emergency-heading" className="display">Tooth pain?<br />Let&rsquo;s fix it today</h2>
        <div>
          <p>
            An emergency dentist in {site.city} you can see today? Believe it. We keep time aside every day for emergency appointments, so we can treat you straight away and get you out of pain for good.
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
