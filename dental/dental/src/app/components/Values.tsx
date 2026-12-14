import { ToothbrushOutline, ToothOutline } from "./Decor";
import Scribble from "./Scribble";

const values = [
  {
    title: "Comfort\ncomes first",
    text: "Nervous about the dentist? We go at your pace and explain every step",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 66S12 50 12 30c0-9 7-16 15-16 6 0 10 3 13 8 3-5 7-8 13-8 8 0 15 7 15 16 0 20-28 36-28 36Z" />
        <path d="M26 34c2 3 5 4 7 2M47 36c2 2 5 1 7-2M30 42c6 6 14 6 20 0" />
      </svg>
    ),
  },
  {
    title: "Help when\nit hurts",
    text: "Same-day emergency slots so toothache never has to wait",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 12 26 42h14l-6 26 20-32H40l4-24Z" />
        <path d="M14 18l6 6M20 12l4 6M60 62l6 6M66 56l4 6" />
      </svg>
    ),
  },
  {
    title: "Care for the\nwhole family",
    text: "From first baby teeth to dentures, every age is welcome here",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m40 28 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1 5-11Z" />
        <path d="M40 10v8M24 16l5 5M56 16l-5 5" />
      </svg>
    ),
  },
];

export default function Values() {
  return (
    <section id="about" className="values-section section-space" aria-labelledby="values-heading">
      <div className="deco" aria-hidden="true">
        <ToothbrushOutline className="deco-svg" />
        <ToothOutline className="deco-svg deco-small" />
      </div>
      <div className="site-container">
        <h2 id="values-heading" className="display center">
          Care that starts with <Scribble variant="circle">listening</Scribble>
        </h2>
        <div className="values-grid">
          {values.map(value => (
            <article key={value.title} className="value-card">
              <span className="value-icon" aria-hidden="true">{value.icon}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
