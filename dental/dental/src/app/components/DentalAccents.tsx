/** Decorative dental line art, kept outside the reading and interaction order. */
export default function DentalAccents() {
  return (
    <div className="dental-accents" aria-hidden="true">
      <svg className="accent-tooth" viewBox="0 0 120 140" fill="none">
        <path d="M60 22C45 8 19 10 16 34c-3 19 7 34 11 51 4 18 7 39 17 39 9 0 6-38 16-38s7 38 16 38c10 0 13-21 17-39 4-17 14-32 11-51C101 10 75 8 60 22Z" stroke="currentColor" strokeWidth="2" />
        <path d="M44 21c9 9 18 13 29 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <svg className="accent-brush" viewBox="0 0 220 100" fill="none">
        <rect x="10" y="45" width="135" height="14" rx="7" stroke="currentColor" strokeWidth="2" />
        <path d="m145 52 20-12h38a8 8 0 0 0 8-8V18h-48v22M171 18V5m9 13V5m9 13V5m9 13V5m9 13V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg className="accent-sparkles" viewBox="0 0 100 100" fill="none">
        <path d="M42 10c0 20 12 32 32 32-20 0-32 12-32 32 0-20-12-32-32-32 20 0 32-12 32-32ZM80 62c0 10 6 16 16 16-10 0-16 6-16 16 0-10-6-16-16-16 10 0 16-6 16-16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span className="accent-orbit" />
    </div>
  );
}
