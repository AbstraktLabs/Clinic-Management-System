import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Welcome() {
  return (
    <section id="about" className="welcome-section" aria-labelledby="welcome-heading">
      <div className="site-container welcome-intro">
        <h2 id="welcome-heading" className="display">
          Welcome to a <span className="mark">calmer</span> kind of dental visit
        </h2>
        <p>No rushing, no lectures, no surprises. Just honest advice and gentle treatment from a team that takes its time with you.</p>
      </div>
      <div className="welcome-split">
        <div className="welcome-photo">
          <Image src="/images/services/aesthetic-dentistry.png" alt="Illustration of a healthy tooth" fill sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
        <div className="welcome-card">
          <p>
            {site.name} started with a simple idea: a dental visit should feel like coming home. We explain every option in plain words, show you what we see, and plan treatment around your health, your schedule and your budget.
          </p>
          <Link href="/booking" className="btn btn-dark">Book your first visit</Link>
        </div>
      </div>
    </section>
  );
}
