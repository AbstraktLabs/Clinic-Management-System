import Link from "next/link";
import { Check } from "lucide-react";

const points = ["Written estimate before treatment", "Cash, card and digital wallets", "Instalment plans available"];

export default function Pricing() {
  return (
    <section className="pricing-section" aria-labelledby="pricing-heading">
      <div className="pricing-arch">
        <h2 id="pricing-heading" className="display center">Clear prices, <span className="tick">no</span> surprises</h2>
        <p>
          You should know what you are paying for before treatment starts. We give every patient a written estimate in NPR, talk through cheaper options where they exist, and never add charges you did not agree to.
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
