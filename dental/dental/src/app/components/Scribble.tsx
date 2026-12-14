/*
 * File: src/app/components/Scribble.tsx
 * Purpose: a hand-drawn circle or underline around a word in a heading.
 * The stroke draws itself the first time the word scrolls into view.
 */
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Circle: one continuous hand-drawn oval, drawn anticlockwise from the top right, whose end runs past its start so it closes.
   Its viewBox is close to the shape it is stretched to, so the line keeps an even thickness. Underline: a filled brush stroke that tapers at the right. */
const SHAPES = {
  circle: { viewBox: "0 0 340 100", d: "M280 14C220 2 90 2 35 16C-5 28 0 70 50 84C120 100 250 100 300 84C338 70 336 30 292 16C260 6 220 5 180 7" },
  underline: { viewBox: "0 0 200 14", d: "M2 9.5C40 5 120 3 198 4.5C199.5 5.5 198.5 7 196 7C130 7.5 60 9.5 5 12.5C1.5 12.8 0 10.6 2 9.5Z" },
};

export default function Scribble({ children, variant = "underline" }: { children: ReactNode; variant?: "circle" | "underline" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={`scribble scribble-${variant}${drawn ? " is-drawn" : ""}`}>
      {children}
      <svg viewBox={SHAPES[variant].viewBox} preserveAspectRatio="none" aria-hidden="true">
        <path d={SHAPES[variant].d} pathLength={1} />
      </svg>
    </span>
  );
}
