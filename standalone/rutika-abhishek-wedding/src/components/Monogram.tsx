type MonogramProps = {
  className?: string;
};

/**
 * Minimal AR monogram: two upright serif capitals divided by a single
 * hairline with a small diamond at its centre. Inherits `currentColor`.
 * Decorative by default; the surrounding link or heading carries the label.
 */
export function Monogram({ className = '' }: MonogramProps) {
  return (
    <svg viewBox="0 0 140 122" className={className} fill="none" aria-hidden="true">
      <g
        fill="currentColor"
        fontFamily="'Cormorant Garamond', 'Times New Roman', serif"
        fontWeight="500"
        fontSize="78"
        textAnchor="middle"
      >
        <text x="40" y="88">A</text>
        <text x="102" y="88">R</text>
      </g>
      <path d="M70 26v70" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      <path d="M70 55.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="currentColor" />
    </svg>
  );
}
