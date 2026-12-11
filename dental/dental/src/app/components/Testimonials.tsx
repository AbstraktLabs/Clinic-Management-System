"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

// TODO: placeholder reviews for layout only. Replace with real patient reviews
// (with their consent, e.g. from Google Business) before the site goes live.
const reviews = [
  { name: "Sita R", text: "From the moment you walk in, the front desk makes you feel at home. When it was time to sit in the chair, the team took the edge off my nerves and kept me comfortable. I walked out with a healthy, beaming smile!" },
  { name: "Ramesh K", text: "I was in agony and they went out of their way to fit me in the same morning. Friendly, calm and quick. Within the hour I was finally out of pain. Five stars, no complaints." },
  { name: "Anjali T", text: "A safe, friendly and supportive clinic where every question is answered with patience. It changed how I feel about visiting the dentist." },
  { name: "Bikram G", text: "They explained my treatment plan and the cost up front, with no pressure. No surprises on the bill, and the result looks great." },
  { name: "Maya S", text: "My kids actually look forward to their check-ups now. The team is gentle, fun and patient with every little question." },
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
          Caring, gentle, fast fixes for sore smiles <span className="soft">(a few of our patients&rsquo; favourite things)</span>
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
