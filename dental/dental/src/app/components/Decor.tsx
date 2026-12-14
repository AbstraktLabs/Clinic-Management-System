/*
 * File: src/app/components/Decor.tsx
 * Purpose: line drawings (tooth, toothbrush, dental mirror, sparkle, ring) used as quiet
 * background decoration on the home page and the booking page.
 * They draw in currentColor, so set the colour and opacity from CSS.
 */

type DecorProps = { className?: string };

export function ToothOutline({ className }: DecorProps) {
  return (
    <svg viewBox="0 0 200 220" fill="none" className={className} aria-hidden="true">
      <path
        d="M100 10c-28 0-46 18-46 46 0 20 6 34 10 52 5 22 8 46 14 72 4 18 12 30 22 30s16-14 20-32c3-14 4-30 8-30s5 16 8 30c4 18 10 32 20 32s18-12 22-30c6-26 9-50 14-72 4-18 10-32 10-52 0-28-18-46-46-46-14 0-22 8-30 8s-16-8-30-8"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ToothbrushOutline({ className }: DecorProps) {
  return (
    <svg viewBox="0 0 220 100" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="42" width="120" height="16" rx="8" stroke="currentColor" strokeWidth="5" />
      <path d="M130 50h30" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <rect x="160" y="20" width="50" height="60" rx="14" stroke="currentColor" strokeWidth="5" />
      <path d="M172 34v32M186 30v40M200 34v32" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function MirrorOutline({ className }: DecorProps) {
  return (
    <svg viewBox="0 0 220 100" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="44" width="112" height="12" rx="6" stroke="currentColor" strokeWidth="5" />
      <path d="M122 50h28" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="180" cy="50" r="28" stroke="currentColor" strokeWidth="5" />
      <path d="M166 42a16 16 0 0 1 14-8" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function SparkleOutline({ className }: DecorProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 2c0 8 6 16 18 18-12 2-18 10-18 18 0-8-6-16-18-18 12-2 18-10 18-18Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CircleRing({ className }: DecorProps) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
      <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
