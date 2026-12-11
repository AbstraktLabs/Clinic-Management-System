"use client";

import DentalAccents from "./DentalAccents";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeftRight, Sparkles } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  eyebrow?: string;
  heading?: string;
  subtext?: string;
  showBadges?: boolean;
  tenantSlug?: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage, beforeLabel = "Before", afterLabel = "After", className = "", eyebrow = "A CLOSER LOOK", heading = "Small changes. Big smiles.", subtext = "Slide to explore a before-and-after comparison. Talk to our team about what’s possible for your smile.", showBadges = true }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  return (
    <section id="results" className="results-section section-space">
      <DentalAccents />
      <div className="site-container results-grid">
        <div className="results-copy"><span className="section-symbol" aria-hidden="true"><Sparkles size={48} strokeWidth={1} /></span><p className="eyebrow">{eyebrow}</p><h2>{heading}</h2><p>{subtext}</p><div className="comparison-hint"><ArrowLeftRight size={21} /><span>A little slide. A different smile.</span></div><p className="results-note">Every smile is different. Individual results vary.</p></div>
        <div className="results-visual">
          <span className="results-sticker" aria-hidden="true">A reason<br />to smile <Sparkles size={20} /></span>
          <div className={`comparison ${className}`}>
            <Image src={afterImage} alt={`${afterLabel} dental treatment`} fill sizes="(max-width: 800px) 90vw, 550px" className="comparison-image" />
            <div className="comparison-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}><Image src={beforeImage} alt={`${beforeLabel} dental treatment`} fill sizes="(max-width: 800px) 90vw, 550px" className="comparison-image" /></div>
            {showBadges && <div className="comparison-labels"><span>{beforeLabel}</span><span>{afterLabel}</span></div>}
            <div className="comparison-divider" style={{ left: `${position}%` }}><span><ArrowLeftRight size={22} /></span></div>
            <input className="comparison-input" type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} aria-label="Before and after comparison" aria-valuetext={`${position}% before, ${100 - position}% after`} />
          </div>
          <p className="comparison-caption"><span>BEFORE</span><span>Drag or use arrow keys to compare</span><span>AFTER</span></p>
        </div>
      </div>
    </section>
  );
}
