import { site } from "@/lib/site";

/** Wordmark: a row of tooth-like bars over a baseline, echoing the reference's barcode logo. */
export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 80 36" aria-hidden="true" className="logo-mark">
        {[0, 8, 16, 24, 32, 40, 48, 56, 64, 72].map((x, i) => (
          <rect key={x} x={x} y={i % 3 === 1 ? 6 : 0} width="4" height={i % 3 === 1 ? 22 : 28} rx="1" fill="currentColor" />
        ))}
        <rect x="0" y="31" width="80" height="5" rx="1" fill="currentColor" />
      </svg>
      <span className="logo-text">{site.shortName.toUpperCase()}<small>{site.subtitle.toLowerCase()}</small></span>
    </span>
  );
}
