import React from 'react';
import { ASSET_MANIFEST } from '../../assets/manifest';
import { WEDDING_CONTENT } from '../../content/wedding';

/**
 * Farman (royal scroll) parts: teak roller with gold finials, parchment sheet,
 * and a red-and-gold mauli thread with a bow knot and tassels.
 */

const ROLLER = {
  lg: { rod: 22, over: 18, finial: 22 },
  sm: { rod: 12, over: 10, finial: 13 },
} as const;

const Finial: React.FC<{ size: number; flip?: boolean }> = ({ size, flip }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden="true"
    className="absolute top-1/2 -translate-y-1/2"
    style={{ [flip ? 'right' : 'left']: -size + 2, transform: `translateY(-50%) ${flip ? 'scaleX(-1)' : ''}` }}
  >
    <defs>
      <radialGradient id="fin-g" cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#FFF0B8" />
        <stop offset="0.45" stopColor="#D9A441" />
        <stop offset="1" stopColor="#7A4C12" />
      </radialGradient>
    </defs>
    {/* collar, bulb, point — pointing outward (left) */}
    <rect x="18" y="7" width="6" height="10" rx="1.5" fill="url(#fin-g)" />
    <circle cx="12" cy="12" r="6.5" fill="url(#fin-g)" stroke="#6B4210" strokeWidth="0.6" />
    <path d="M6 12 L0.5 10.2 L0.5 13.8 Z" fill="url(#fin-g)" />
    <circle cx="10" cy="9.5" r="1.6" fill="#FFF6D2" opacity="0.8" />
  </svg>
);

export const Roller: React.FC<{ size?: 'lg' | 'sm' }> = ({ size = 'lg' }) => {
  const r = ROLLER[size];
  return (
    <div aria-hidden="true" className="relative z-10" style={{ height: r.rod, marginInline: -r.over }}>
      <div
        className="absolute inset-0 rounded-full shadow-[0_4px_10px_rgba(35,20,12,0.45)]"
        style={{
          background:
            'linear-gradient(180deg,#2E1606 0%,#7A4219 18%,#C88A4E 38%,#8E5124 58%,#552B0F 82%,#2A1405 100%)',
        }}
      />
      {/* gold bands near each end */}
      {[0, 1].map((i) => (
        <div
          key={i}
          className="absolute top-0 h-full"
          style={{
            [i ? 'right' : 'left']: r.rod * 0.4,
            width: Math.max(4, r.rod * 0.35),
            background: 'linear-gradient(180deg,#7A4C12,#F3D27E 40%,#B8893A 70%,#5E3A0C)',
          }}
        />
      ))}
      <Finial size={r.finial} />
      <Finial size={r.finial} flip />
    </div>
  );
};

/** Parchment sheet: aged paper, inner double-gold rule, Paithani bands top & bottom. */
export const Parchment: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ className = '', style, children }) => (
  <div className={`farman-paper relative overflow-hidden ${className}`} style={style}>
    <div aria-hidden="true" className="paithani-band absolute inset-x-0 top-0 h-3" />
    <div aria-hidden="true" className="paithani-band absolute inset-x-0 bottom-0 h-3 rotate-180" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-2.5 inset-y-5 rounded-[3px] border-[3px] border-double border-[#B8893A]/70"
    />
    {children}
  </div>
);

/**
 * Mauli thread wrapped around the rolled scroll, tied in a bow with two tasselled tails.
 * `untied` loosens the wraps, shrinks the knot and drops the tails.
 */
export const MauliKnot: React.FC<{ untied: boolean; className?: string }> = ({ untied, className = '' }) => {
  const t = (ms: number, delay = 0) => `all ${ms}ms cubic-bezier(.55,0,.75,.4) ${delay}ms`;
  const Twist: React.FC<{ d: string; w?: number }> = ({ d, w = 3.4 }) => (
    <>
      <path d={d} stroke="#9E1117" strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#F2B630" strokeWidth={w * 0.45} strokeDasharray="2.6 3.2" fill="none" strokeLinecap="round" />
    </>
  );
  const Tassel: React.FC<{ x: number; y: number }> = ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <circle cy="-1" r="2.4" fill="#E2B452" stroke="#7A4C12" strokeWidth="0.5" />
      <path d="M-3.4 1 Q0 -1 3.4 1 L2.6 4 H-2.6 Z" fill="#D9A441" />
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          d={`M${-2.4 + i * 0.8} 4 L${-3.4 + i * 1.13} 17`}
          stroke={i % 2 ? '#F2B630' : '#B3141B'}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      ))}
    </g>
  );

  return (
    <svg viewBox="0 -4 120 124" className={`pointer-events-none overflow-visible ${className}`} aria-hidden="true">
      {/* wraps around the bundle */}
      <g
        style={{
          transformOrigin: '60px 20px',
          transform: untied ? 'scaleX(1.5) scaleY(1.08)' : 'none',
          opacity: untied ? 0 : 1,
          transition: t(650, 250),
        }}
      >
        <Twist d="M46 0 C44 14 46 28 48 40" />
        <Twist d="M58 -1 C57 14 58 28 59 40" />
        <Twist d="M70 0 C71 14 70 28 69 40" />
      </g>
      {/* bow + knot */}
      <g
        style={{
          transformOrigin: '60px 44px',
          transform: untied ? 'scale(0.2)' : 'none',
          opacity: untied ? 0 : 1,
          transition: t(450),
        }}
      >
        <Twist d="M60 44 C44 30 34 48 47 54 C54 57 58 50 60 44" w={3} />
        <Twist d="M60 44 C76 30 86 48 73 54 C66 57 62 50 60 44" w={3} />
        <circle cx="60" cy="44" r="4.6" fill="#B3141B" stroke="#6E0B0F" strokeWidth="0.8" />
        <path d="M57.5 42.5 Q60 41 62.5 42.5" stroke="#F2B630" strokeWidth="1.2" fill="none" />
      </g>
      {/* tails with tassels: idle sway, fall when untied */}
      <g
        style={{
          transformOrigin: '60px 46px',
          transform: untied ? 'translateY(70px) rotate(8deg)' : 'none',
          opacity: untied ? 0 : 1,
          transition: t(800, 120),
        }}
      >
        <g className={untied ? '' : 'animate-tassel-sway'} style={{ transformOrigin: '60px 46px' }}>
          <Twist d="M58.5 47 C54 64 50 78 47 92" w={2.8} />
          <Twist d="M61.5 47 C66 66 70 78 73 94" w={2.8} />
          <Tassel x={47} y={93} />
          <Tassel x={73} y={95} />
        </g>
      </g>
    </svg>
  );
};

export const OPEN_H = 'min(70svh, 34rem)';

/**
 * The one farman on screen: rollers + parchment. `height` animates the unroll;
 * children sit in a full-open-height box centred in the sheet, so they reveal
 * from the middle outward instead of squashing.
 */
export const FarmanSheet: React.FC<{
  height?: string | number;
  transition?: string;
  overlay?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ height = OPEN_H, transition, overlay, children }) => (
  <div className="relative w-[min(84vw,28rem)] max-sm:scale-[0.82] drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)]">
    <Roller size="lg" />
    <div className="-my-1.5" style={{ height, transition }}>
      <Parchment className="h-full">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2" style={{ height: OPEN_H }}>
          {children}
        </div>
      </Parchment>
    </div>
    <Roller size="lg" />
    {overlay}
  </div>
);

/** First face of the farman — shared by the opening and the walk's first section. */
export const InvitationFace: React.FC<{
  reveal?: (i: number) => React.CSSProperties;
  footer: React.ReactNode;
}> = ({ reveal = () => ({}), footer }) => (
  <>
    <img
      src={ASSET_MANIFEST['ganesh-emblem'].src ?? ''}
      alt={WEDDING_CONTENT.ui.ganeshaAlt}
      className="h-14 w-14 object-contain"
      style={reveal(0)}
    />
    <p className="mt-2 font-serif-royal text-xl font-semibold text-[#8B1A1E]" style={reveal(1)}>
      {WEDDING_CONTENT.invocation.english}
    </p>
    <p className="font-label mt-3 text-[11px] font-semibold tracking-[0.32em] text-[#7A2E14]" style={reveal(2)}>
      {WEDDING_CONTENT.arrival.eyebrowEn}
    </p>
    <div style={reveal(3)}>
      <h1 className="mt-2 font-serif-royal text-[2.7rem] font-semibold leading-[1.05] text-[#23140C] sm:text-5xl">
        {WEDDING_CONTENT.couple.groomEn}
      </h1>
      <p className="font-script -my-2 text-5xl leading-none text-[#8B1A1E]">&amp;</p>
      <h2 className="font-serif-royal text-[2.7rem] font-semibold leading-[1.05] text-[#23140C] sm:text-5xl">
        {WEDDING_CONTENT.couple.brideEn}
      </h2>
    </div>
    <p className="font-label mt-4 text-xs font-semibold tracking-[0.22em] text-[#7A2E14]" style={reveal(4)}>
      {WEDDING_CONTENT.couple.datesSummaryEn}
    </p>
    <p className="mt-1 font-serif-royal text-lg italic text-[#3D2416]" style={reveal(4)}>
      {WEDDING_CONTENT.venue.nameEn}
    </p>
    <div className="mt-5" style={reveal(5)}>
      {footer}
    </div>
  </>
);
