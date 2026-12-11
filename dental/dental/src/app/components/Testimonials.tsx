"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

// TODO: placeholder reviews for layout only. Replace with real patient reviews
// (with their consent, e.g. from Google Business) before the site goes live.
const reviews = [
  { name: "Sita R", text: "I used to dread check-ups. The team talked me through everything before they started and I barely noticed the cleaning. I actually booked my next visit on the way out." },
  { name: "Ramesh K", text: "Cracked a tooth on a Saturday morning. They squeezed me in before lunch and fixed it the same day. Quick, calm and very kind." },
  { name: "Anjali T", text: "Clean clinic, modern equipment and a dentist who actually listens. Every question I had was answered properly." },
  { name: "Bikram G", text: "Got the full cost in writing before my braces started. No pressure, no hidden extras, and the result is exactly what they showed me." },
  { name: "Maya S", text: "Both my children see the team here. They are patient with little ones and make the visit feel like fun, not a chore." },
];

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".review-card");
    const step = card ? card.offsetWidth + 16 : 480;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section className="reviews-section section-space" aria-labelledby="reviews-heading">
      <div className="site-container">
        <h2 id="reviews-heading" className="display center">
          What our patients <span className="mark">tell us</span>
        </h2>
      </div>
      <div ref={trackRef} className="reviews-track" tabIndex={0} aria-label="Patient reviews">
        {reviews.map(review => (
          <figure key={review.name} className="review-card">
            <blockquote>{review.text}</blockquote>
            <figcaption>
              <span className="stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => <Star key={i} size={22} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}
              </span>
              <span>{review.name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="site-container slider-footer">
        <Link href="/booking" className="btn btn-dark">Book now</Link>
        <div className="arrow-group">
          <button type="button" className="arrow-btn" onClick={() => scroll(-1)} aria-label="Previous reviews"><ArrowLeft size={20} strokeWidth={1.5} /></button>
          <button type="button" className="arrow-btn" onClick={() => scroll(1)} aria-label="Next reviews"><ArrowRight size={20} strokeWidth={1.5} /></button>
        </div>
      </div>
    </section>
  );
}
