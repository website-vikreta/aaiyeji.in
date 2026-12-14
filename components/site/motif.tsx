import type { Motif as MotifName } from "@/lib/invites";

const paths: Record<MotifName, React.ReactNode> = {
  arch: (
    <>
      <path d="M10 58V30C10 16 22 6 32 4c10 2 22 12 22 26v28" />
      <path d="M17 58V31c0-10 8-17 15-19 7 2 15 9 15 19v27" opacity=".6" />
      <path d="M4 58h56" />
      <circle cx="32" cy="24" r="3" />
    </>
  ),
  sun: (
    <>
      <circle cx="32" cy="32" r="11" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M32 6v8" transform={`rotate(${i * 30} 32 32)`} />
      ))}
    </>
  ),
  paisley: (
    <>
      <path d="M38 8c12 6 16 22 8 34-6 9-20 14-26 6-5-7 2-16 10-14 6 1 7 9 2 10" />
      <path d="M34 20c6 3 8 11 4 17" opacity=".6" />
      <circle cx="31" cy="44" r="2" />
    </>
  ),
  floral: (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx="32" cy="19" rx="6" ry="12" transform={`rotate(${i * 60} 32 32)`} />
      ))}
      <circle cx="32" cy="32" r="4" />
    </>
  ),
  mandala: (
    <>
      <circle cx="32" cy="32" r="24" />
      <circle cx="32" cy="32" r="15" opacity=".7" />
      <circle cx="32" cy="32" r="5" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M32 8c4 4 4 10 0 13-4-3-4-9 0-13Z" transform={`rotate(${i * 45} 32 32)`} />
      ))}
    </>
  ),
  rings: (
    <>
      <circle cx="25" cy="36" r="13" />
      <circle cx="39" cy="36" r="13" />
      <path d="M36 18l3-6 3 6-3 3Z" />
    </>
  ),
  kalash: (
    <>
      <path d="M20 30c0 14 6 24 12 24s12-10 12-24Z" />
      <path d="M18 30h28M26 30v-6h12v6" />
      <path d="M32 24c-6-4-10-10-8-16 4 2 8 8 8 16 0-8 4-14 8-16 2 6-2 12-8 16" />
    </>
  ),
  moon: (
    <>
      <path d="M40 10a22 22 0 1 0 14 34A18 18 0 0 1 40 10Z" />
      <path d="M48 14l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5Z" />
    </>
  ),
  notes: (
    <>
      <path d="M24 46V16l24-6v30" />
      <circle cx="19" cy="46" r="5" />
      <circle cx="43" cy="40" r="5" />
      <path d="M24 24l24-6" />
    </>
  ),
};

export function Motif({ name, className }: { name: MotifName; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
