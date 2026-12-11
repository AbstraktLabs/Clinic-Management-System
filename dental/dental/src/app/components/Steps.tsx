import Link from "next/link";
import { site } from "@/lib/site";

export default function Steps() {
  return (
    <section className="steps-section section-space" aria-labelledby="steps-heading">
      <div className="site-container">
        <div className="section-head">
          <h2 id="steps-heading" className="display">Putting a <span className="mark">healthy smile</span> on your face in 3 easy steps</h2>
          <Link href="/booking" className="btn btn-dark">Book now</Link>
        </div>
        <ol className="steps-grid">
          <li>
            <strong>Step 1</strong>
            <p><Link href="/booking" className="inline-link">Book your appointment online</Link> in a flash. Or if it&rsquo;s an emergency, call us on {site.phoneDisplay} and we&rsquo;ll do everything we can to see you today.</p>
          </li>
          <li>
            <strong>Step 2</strong>
            <p>Come on in and be welcomed by our friendly team of familiar faces, who make sure your visit is calm, comfy and uncomplicated.</p>
          </li>
          <li>
            <strong>Step 3</strong>
            <p>Need more treatment? No rush! Look through your treatment plan in your own time and ask us all the questions you need.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
