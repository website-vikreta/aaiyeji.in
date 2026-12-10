import React from 'react';
import { WEDDING_CONTENT } from '../../content/wedding';
import { GaneshIcon } from '../illustrations/CeremonyIcons';
import sealUrl from '../../assets/ceremony/seal.webp';
import elephantUrl from '../../assets/farman/elephant.webp';

/**
 * Farman (royal scroll) parts: teak roller with gold finials, parchment sheet,
 * and a red-and-gold mauli thread with a bow knot and tassels.
 */

const ROLLER = {
  lg: { rod: 30, over: 14, finial: 25 },
  sm: { rod: 12, over: 10, finial: 13 },
} as const;

const Finial: React.FC<{ size: number; flip?: boolean }> = ({ size, flip }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    aria-hidden="true"
    className="absolute top-1/2"
    style={{
      [flip ? 'right' : 'left']: -size + 2,
      transform: `translateY(-50%) ${flip ? 'scaleX(-1)' : ''}`,
    }}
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
          background: 'linear-gradient(180deg,#2E1606 0%,#7A4219 18%,#C88A4E 38%,#8E5124 58%,#552B0F 82%,#2A1405 100%)',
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

/** Parchment sheet: aged paper, inner double-gold rule, Paithani bands top & bottom,
 */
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
 * Rassi + Ganesh seal tying the rolled farman (lg rollers; they meet SEAM px below the top). The rope is split at that seam: the top strands ride the top roller,
 * the bow + tassels ride the bottom one, so opening stretches them apart; each side then slides
 * off outward. `state`: idle → untie (seal bursts) → open (ropes fly away).
 */
export const SealTie: React.FC<{
  state: 'idle' | 'untie' | 'open';
  onOpen: () => void;
  label: string;
}> = ({ state, onOpen, label }) => {
  const rod = ROLLER.lg.rod;
  const SEAM = rod + 1; // rolled bundle = 2 rods + 2px of sheet
  const Twist: React.FC<{ d: string; w?: number }> = ({ d, w = 3.6 }) => (
    <>
      <path d={d} stroke="#7E1015" strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#C23A2A" strokeWidth={w * 0.55} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#F2B630" strokeWidth={w * 0.3} strokeDasharray="2.4 3.4" fill="none" strokeLinecap="round" />
    </>
  );
  const Tassel: React.FC<{ x: number; y: number }> = ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <circle cy="-1" r="2.6" fill="#E2B452" stroke="#7A4C12" strokeWidth="0.5" />
      <path d="M-3.6 1 Q0 -1 3.6 1 L2.8 4 H-2.8 Z" fill="#D9A441" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M${-2.6 + i * 0.75} 4 L${-3.8 + i * 1.08} 19`}
          stroke={i % 2 ? '#9E1117' : '#7E1015'}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
  const open = state === 'open';
  // side: -1 left, 1 right
  const fly = (side: -1 | 1, dy: number, delay = 0): React.CSSProperties => ({
    transformBox: 'fill-box',
    transformOrigin: 'center',
    transform: open ? `translate(${side * 220}px, ${dy}px) rotate(${side * 35}deg)` : 'none',
    opacity: open ? 0 : 1,
    transition: `transform 1100ms cubic-bezier(.5,.05,.6,.6) ${delay}ms, opacity 700ms ease-in ${delay + 400}ms`,
  });
  const loosen = (side: -1 | 1): React.CSSProperties =>
    state === 'untie'
      ? {
          transform: `translateX(${side * 6}px)`,
          transition: 'transform 500ms ease-out 200ms',
        }
      : {};

  return (
    <>
      {/* top strands over the top roller */}
      <svg
        aria-hidden="true"
        width="140"
        height={SEAM + 6}
        className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 overflow-visible"
        style={{ top: -6 }}
      >
        <g style={fly(-1, -40)}>
          <Twist d={`M30 0 C29 ${SEAM / 2} 29 ${SEAM} 30 ${SEAM + 6}`} />
        </g>
        <g style={fly(1, -40)}>
          <Twist d={`M110 0 C111 ${SEAM / 2} 111 ${SEAM} 110 ${SEAM + 6}`} />
        </g>
      </svg>

      {/* bow, lower strands and tassels — anchored to the bottom roller */}
      <svg
        aria-hidden="true"
        width="140"
        height="100"
        viewBox="0 0 140 100"
        className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 overflow-visible"
        style={{ bottom: rod + 1 - 100 }}
      >
        <g style={fly(-1, 60, 60)}>
          <g style={loosen(-1)}>
            <Twist d={`M30 0 C29 ${rod / 2} 29 ${rod} 30 ${rod + 3}`} />
            <Twist d="M70 0 C40 -26 6 0 24 16 C40 26 60 10 70 0" w={3.4} />
            <g className={state === 'idle' ? 'animate-tassel-sway' : ''} style={{ transformOrigin: '62px 32px' }}>
              <Twist d="M62 32 C58 46 55 58 52 72" w={3} />
              <Tassel x={52} y={73} />
            </g>
          </g>
        </g>
        <g style={fly(1, 60, 60)}>
          <g style={loosen(1)}>
            <Twist d={`M110 0 C111 ${rod / 2} 111 ${rod} 110 ${rod + 3}`} />
            <Twist d="M70 0 C100 -26 134 0 116 16 C100 26 80 10 70 0" w={3.4} />
            <g className={state === 'idle' ? 'animate-tassel-sway' : ''} style={{ transformOrigin: '78px 32px' }}>
              <Twist d="M78 32 C82 46 85 58 88 74" w={3} />
              <Tassel x={88} y={75} />
            </g>
          </g>
        </g>
      </svg>

      {/* Ganesh seal coin at the seam — tap to open; bursts into light */}
      <div className="absolute left-1/2 z-30 -translate-x-1/2 -translate-y-1/2" style={{ top: SEAM }}>
        {state === 'untie' && (
          <span
            aria-hidden="true"
            className="seal-flash pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 rounded-full"
          />
        )}
        <button
          type="button"
          onClick={onOpen}
          tabIndex={-1}
          aria-label={label}
          className={`relative block h-[76px] w-[76px] cursor-pointer rounded-full ${state === 'idle' ? 'seal-idle' : ''}`}
          style={{
            transform: state === 'idle' ? 'none' : 'scale(1.45)',
            opacity: state === 'idle' ? 1 : 0,
            filter: state === 'idle' ? 'none' : 'brightness(1.9)',
            transition: 'transform 650ms cubic-bezier(.2,.8,.3,1), opacity 550ms ease-in 150ms, filter 400ms ease-out',
            pointerEvents: state === 'idle' ? 'auto' : 'none',
          }}
        >
          <img src={sealUrl} alt="" width={256} height={249} className="h-full w-full object-contain" />
        </button>
      </div>
    </>
  );
};

export const OPEN_H = 'min(70svh, 34rem)';

/**
 * The one farman on screen: rollers + parchment. `height` animates the unroll;
 * children sit in a full-open-height box centred in the sheet, so they reveal
 * from the middle outward instead of squashing.
 */
/**
 * A pair of decorated elephants facing inwards from the bottom corners of the first face.
 * They sit in the full-open box, so unrolling uncovers them in place like ink on the paper.
 * Hidden on short phones, where the text needs the whole sheet.
 */
const CornerElephants: React.FC = () => (
  <>
    {['right-4', 'left-4 -scale-x-100'].map((pos) => (
      <img
        key={pos}
        src={elephantUrl}
        alt=""
        aria-hidden="true"
        decoding="async"
        className={`pointer-events-none absolute bottom-6 ${pos} w-[22%] max-w-[7.5rem] [@media(max-height:779px)]:w-[15%] [@media(max-height:779px)_and_(max-width:639px)]:w-[15%]`}
      />
    ))}
  </>
);

export const FarmanSheet: React.FC<{
  height?: string | number;
  transition?: string;
  overlay?: React.ReactNode;
  /** show the corner elephants (first face only) */
  elephants?: boolean;
  children?: React.ReactNode;
}> = ({ height = OPEN_H, transition, overlay, elephants = false, children }) => (
  <div className="relative w-[min(calc(100vw-5.25rem),28rem)] drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)]">
    <Roller size="lg" />
    <div className="-my-1.5" style={{ height, transition }}>
      <Parchment className="h-full">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2" style={{ height: OPEN_H }}>
          {elephants && <CornerElephants />}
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
}> = ({ reveal = () => ({}) }) => (
  <>
    <div style={reveal(0)}>
      <GaneshIcon className="h-20 w-20 [@media(max-height:679px)]:h-14 [@media(max-height:679px)]:w-14" title={WEDDING_CONTENT.ui.ganeshaAlt} />
    </div>
    <p className="mt-2 whitespace-nowrap font-serif-royal text-xl font-semibold text-[#8B1A1E]" style={reveal(1)}>
      {WEDDING_CONTENT.invocation.english}
    </p>
    <p className="font-label mt-3 text-[11px] font-semibold tracking-[0.32em] text-[#7A2E14]" style={reveal(2)}>
      {WEDDING_CONTENT.arrival.eyebrowEn}
    </p>
    <div style={reveal(3)}>
      <h1 className="mt-2 font-serif-royal text-5xl font-semibold leading-[1.05] text-[#8B1A1E] sm:text-6xl">
        {WEDDING_CONTENT.couple.groomEn}
      </h1>
      <p className="font-script -my-2 text-5xl leading-none text-[#8B1A1E]">&amp;</p>
      <h2 className="font-serif-royal text-5xl font-semibold leading-[1.05] text-[#8B1A1E] sm:text-6xl">
        {WEDDING_CONTENT.couple.brideEn}
      </h2>
    </div>
    <p className="font-label mt-4 text-xs font-semibold tracking-[0.22em] text-[#7A2E14]" style={reveal(4)}>
      {WEDDING_CONTENT.couple.datesSummaryEn}
    </p>
    <p className="mt-1 font-serif-royal text-lg italic text-[#3D2416]" style={reveal(4)}>
      {WEDDING_CONTENT.venue.nameEn}
    </p>
    <p
      className="font-label mt-5 flex min-h-[44px] animate-pulse items-center text-[11px] font-semibold tracking-[0.14em] text-[#8B1A1E] sm:tracking-[0.24em]"
      style={reveal(5)}
    >
      {WEDDING_CONTENT.ui.scrollHint}
    </p>
    {/* lifts the centred block so the hint clears the corner elephant */}
    <div aria-hidden="true" className="h-14 shrink-0 [@media(max-height:779px)]:h-9 [@media(max-height:779px)_and_(min-width:640px)]:hidden" />
  </>
);
