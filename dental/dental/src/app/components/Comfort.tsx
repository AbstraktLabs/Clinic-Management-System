import Link from "next/link";
import { Check } from "lucide-react";

const points = ["Everything explained in plain words", "Gentle, pain-aware treatment", "Breaks whenever you need one"];

export default function Comfort() {
  return (
    <section className="comfort-section" aria-labelledby="comfort-heading">
      <div className="comfort-arch">
        <h2 id="comfort-heading" className="display center">Nervous about the <span className="mark">dentist?</span></h2>
        <p>
          You are not alone, and you will never be rushed here. Tell us what worries you and we will plan the visit around it: a slower pace, a hand signal to pause, and a full walk-through of every step before we begin.
        </p>
        <ul className="comfort-points">
          {points.map(point => (
            <li key={point}><span aria-hidden="true"><Check size={16} strokeWidth={3} /></span>{point}</li>
          ))}
        </ul>
        <Link href="/booking" className="btn btn-dark">Book a relaxed visit</Link>
      </div>
    </section>
  );
}
