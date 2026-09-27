export function BallLogo({ full = false }: { full?: boolean }) {
  return (
    <span className="la-brand">
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#E23B2E" />
        <path d="M20 3.5C13 8 13 32 20 36.5" stroke="#ffd9c9" strokeWidth="1.6" strokeDasharray="2.6 3.4" strokeLinecap="round" />
        <path d="M20 3.5C27 8 27 32 20 36.5" stroke="#ffd9c9" strokeWidth="1.6" strokeDasharray="2.6 3.4" strokeLinecap="round" />
      </svg>
      {full ? "Limitless Cricket Academy" : "Limitless"}
    </span>
  );
}

export function Seam() {
  return <div className="la-seam-wrap"><div className="la-seam" /></div>;
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}
