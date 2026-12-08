/** Hero backdrop: faint gold jaali lattice + two burgundy mandalas half-cut at the edges. Pure SVG, no assets. */

const WINE = "var(--color-coral)";
const CREAM = "var(--color-cream)";
const ring = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n);

function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" focusable="false">
      {/* outer flame petals + dots */}
      {ring(24).map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0-98C6-88 8-78 0-66-8-78-6-88 0-98Z" fill={WINE} />
          <path d="M0-90C2.5-85 3-80 0-74-3-80-2.5-85 0-90Z" fill={CREAM} />
          <circle cy={-93} r={1.8} fill={WINE} transform="rotate(7.5)" />
        </g>
      ))}
      {/* scalloped lace ring */}
      {ring(24).map((a) => (
        <path key={a} d="M-8.6-64A8.6 8.6 0 0 1 8.6-64" fill="none" stroke={WINE} strokeWidth={2.2} transform={`rotate(${a})`} />
      ))}
      <circle r={63} fill="none" stroke={WINE} strokeWidth={1.4} />
      {/* lotus petals with cut-outs */}
      {ring(16).map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0-60C12-50 12-36 0-28-12-36-12-50 0-60Z" fill={WINE} />
          <path d="M0-53C5.5-46 5.5-39 0-34-5.5-39-5.5-46 0-53Z" fill={CREAM} />
          <circle cy={-46} r={1.6} fill={WINE} />
        </g>
      ))}
      {ring(32).map((a) => (
        <circle key={a} cy={-25} r={1.5} fill={WINE} transform={`rotate(${a})`} />
      ))}
      {/* inner flower */}
      {ring(8).map((a) => (
        <path key={a} d="M0-21C6.5-15 6.5-8 0-4-6.5-8-6.5-15 0-21Z" fill={WINE} transform={`rotate(${a})`} />
      ))}
      <circle r={4.5} fill={WINE} />
      <circle r={1.8} fill={CREAM} />
    </svg>
  );
}

export function HeroBg() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg className="absolute inset-0 size-full opacity-70 sm:opacity-100 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]">
        <defs>
          <pattern id="jaali" width="88" height="88" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="var(--color-marigold)" strokeWidth="1.1" opacity="0.2">
              <path d="M44 4 84 44 44 84 4 44Z" />
              <path d="M22 22H66V66H22Z" />
              <path d="M44 28 60 44 44 60 28 44Z" />
              <circle cx="44" cy="22" r="9" />
              <circle cx="66" cy="44" r="9" />
              <circle cx="44" cy="66" r="9" />
              <circle cx="22" cy="44" r="9" />
              <path d="M0 0 10 10M88 0 78 10M0 88 10 78M88 88 78 78" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#jaali)" />
      </svg>
      <Mandala className="hero-mandala absolute -left-[7rem] top-24 w-[14rem] opacity-25 sm:-left-[10rem] sm:top-28 sm:w-[20rem] sm:opacity-90" />
      <Mandala className="hero-mandala hero-mandala--rev absolute -right-[6rem] top-[44%] w-[12rem] opacity-25 sm:-right-[9rem] sm:top-[38%] sm:w-[18rem] sm:opacity-90" />
    </div>
  );
}
