const values = [
  {
    title: "Safe space\nfor all",
    text: "A judgement-free clinic where you will always feel right at home",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 66S12 50 12 30c0-9 7-16 15-16 6 0 10 3 13 8 3-5 7-8 13-8 8 0 15 7 15 16 0 20-28 36-28 36Z" />
        <path d="M26 34c2 3 5 4 7 2M47 36c2 2 5 1 7-2M30 42c6 6 14 6 20 0" />
      </svg>
    ),
  },
  {
    title: "Same-day emergency\nappointments",
    text: "We find the right fix today so you can sleep easy tonight",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 12 26 42h14l-6 26 20-32H40l4-24Z" />
        <path d="M14 18l6 6M20 12l4 6M60 62l6 6M66 56l4 6" />
      </svg>
    ),
  },
  {
    title: "There’s an amazing\nperson behind that smile",
    text: "And we love getting to know all about them (p.s. that’s you!)",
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
    <section className="values-section section-space" aria-labelledby="values-heading">
      <div className="site-container">
        <h2 id="values-heading" className="display center">
          Get treated like a <span className="tick">person,</span><br />not just a patient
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
