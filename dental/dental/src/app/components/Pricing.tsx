import Link from "next/link";
import { Check } from "lucide-react";

const points = ["Written estimate before treatment", "Cash, card and digital wallets", "Instalment plans available"];

export default function Pricing() {
  return (
    <section className="pricing-section" aria-labelledby="pricing-heading">
      <div className="pricing-arch">
        <h2 id="pricing-heading" className="display center">Say goodbye to <span className="tick">surprise</span> costs</h2>
        <p>
          We&rsquo;re always up for a laugh with our patients, but we know dental fees are no joke. Hidden charges and surprise bills? Not on our watch. Our transparent pricing means you know exactly what your treatment costs, in NPR, before we begin any work.
        </p>
        <ul className="pricing-points">
          {points.map(point => (
            <li key={point}><span aria-hidden="true"><Check size={16} strokeWidth={3} /></span>{point}</li>
          ))}
        </ul>
        <Link href="/#faq" className="btn btn-dark">Learn more</Link>
      </div>
    </section>
  );
}
