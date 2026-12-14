"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { site } from "@/lib/site";
import { ToothbrushOutline, ToothOutline } from "./Decor";
import Scribble from "./Scribble";

const faqs = [
  {
    q: "Are you accepting new patients?",
    a: "Yes! We welcome new patients of all ages. Book online or give us a call and we will find a time that suits you.",
  },
  {
    q: "How much does a dental appointment cost?",
    a: "Every mouth is different, so we give you a written estimate in NPR before any treatment starts. A routine check-up and clean is our most affordable visit, and there are never hidden charges.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes. For larger treatments such as implants or braces, we can split the cost into instalments. Ask our front desk for the options.",
  },
  {
    q: "Is there parking near the clinic?",
    a: "Yes, there is parking for two-wheelers and cars close by. Call us if you need directions on the day.",
  },
  {
    q: `Help! I need an emergency dentist in ${site.city}. Can you see me today?`,
    a: `We keep time aside every day for emergencies. Call us on ${site.phoneDisplay} as early as you can and we will do everything we can to see you the same day.`,
  },
  {
    q: "How often should I go to the dentist?",
    a: "For most people, a check-up and clean every six months keeps problems small and treatment simple. We may suggest a different schedule based on your oral health.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="faq-section section-space" aria-labelledby="faq-heading">
      <div className="deco" aria-hidden="true">
        <ToothbrushOutline className="deco-svg" />
        <ToothOutline className="deco-svg deco-small" />
      </div>
      <div className="site-container faq-grid">
        <h2 id="faq-heading" className="display">Questions?<br />We&rsquo;ve got <Scribble variant="circle">answers</Scribble></h2>
        <div className="faq-list">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`faq-item${isOpen ? " is-open" : ""}`}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-panel-${i}`} id={`faq-button-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true"><Plus size={16} strokeWidth={2.5} /></span>
                  </button>
                </h3>
                <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} className="faq-panel">
                  <div><p>{item.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
