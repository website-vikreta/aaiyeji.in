import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { wedding } from '../data/wedding';
import { playMusic } from '../lib/music';
import { Monogram } from './Monogram';
import { MangoToran } from './WeddingMotifs';
import { Petals } from './Petals';

const c = wedding.copy.opener;

/** Number of hanging garlands across the phone column. */
const STRANDS = 15;
const MID = (STRANDS - 1) / 2;

/** Deterministic per-strand variety (length, sway, colour) — no Math.random in render. */
const strands = Array.from({ length: STRANDS }, (_, i) => {
  const dist = Math.abs(i - MID);
  return {
    i,
    dir: i < MID ? -1 : i > MID ? 1 : (i % 2 ? 1 : -1),
    dist,
    // Garlands dip towards the centre like a real phoolon ka parda.
    length: 100 - ((Math.sin(i * 1.7) + 1) * 3 + (MID - dist) * 0.6),
    offset: (i * 13) % 44,
    tone: i % 3 === 1 ? 'yellow' : 'orange',
    sway: 5.2 + ((i * 7) % 5) * 0.55,
    swayDelay: -((i * 0.83) % 4),
  };
});

type Phase = 'idle' | 'parting' | 'leaving';

type OpenerProps = {
  /** Mount the site beneath the curtain (called as the garlands finish parting). */
  onOpen: () => void;
  /** Remove the curtain once it has faded away. */
  onDone: () => void;
  /** Start loading the animated site while the curtain parts. */
  onPrepare: () => void;
};

/** One marigold bloom: ruffled outer petals, a lighter ring and a deep centre. */
function Bloom({ cx, cy, outer, mid, core }: { cx: number; cy: number; outer: string; mid: string; core: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="12" fill={outer} />
      <circle cx={cx} cy={cy} r="12" fill="none" stroke={core} strokeOpacity="0.35" strokeWidth="2.4" strokeDasharray="2.2 2.6" />
      <circle cx={cx} cy={cy} r="8" fill={mid} />
      <circle cx={cx} cy={cy} r="8" fill="none" stroke={outer} strokeWidth="1.6" strokeDasharray="1.6 2.2" />
      <circle cx={cx} cy={cy} r="3" fill={core} />
    </g>
  );
}

/** Shared SVG patterns: a vertical run of blooms on a gold thread. */
function MarigoldDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <pattern id="mg-orange" width="30" height="44" patternUnits="userSpaceOnUse">
          <Bloom cx={14} cy={11} outer="#E8701A" mid="#F59A2C" core="#B4470A" />
          <Bloom cx={16} cy={33} outer="#F08422" mid="#FBAE3C" core="#BE520C" />
        </pattern>
        <pattern id="mg-yellow" width="30" height="44" patternUnits="userSpaceOnUse">
          <Bloom cx={14} cy={11} outer="#F5A623" mid="#FFC94A" core="#C0700E" />
          <Bloom cx={16} cy={33} outer="#F7B733" mid="#FFD45E" core="#C77A10" />
        </pattern>
      </defs>
    </svg>
  );
}

export function CurtainOpener({ onOpen, onDone, onPrepare }: OpenerProps) {
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const open = () => {
    if (phase !== 'idle') return;
    // Start the music inside the user gesture so mobile autoplay allows it.
    playMusic();
    onPrepare();
    if (reduced) {
      onOpen();
      onDone();
      return;
    }
    setPhase('parting');
    timers.current.push(window.setTimeout(onOpen, 1150));
    timers.current.push(window.setTimeout(() => setPhase('leaving'), 1500));
    timers.current.push(window.setTimeout(onDone, 2300));
  };

  const parted = phase !== 'idle';

  return (
    <div
      className={`fixed inset-0 z-50 mx-auto max-w-[480px] overflow-hidden bg-maroon-dark transition-opacity duration-700 ease-lux ${
        phase === 'leaving' ? 'opacity-0' : 'opacity-100'
      }`}
      onClick={open}
      data-testid="curtain"
    >
      <MarigoldDefs />

      {/* Behind the curtain: the mandap the hero opens on, so the reveal is seamless. */}
      <img
        src={wedding.images.mandapArch}
        alt={c.alt}
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover object-[50%_40%] transition-[transform,filter] duration-[1600ms] ease-lux ${
          parted ? 'scale-100 brightness-100' : 'scale-110 brightness-[.45]'
        }`}
      />

      {/* The garlands. */}
      <div className="absolute inset-x-0 top-3 bottom-0 flex justify-between px-[2px]" aria-hidden="true">
        {strands.map((s) => (
          <div
            key={s.i}
            className="strand relative h-full w-[30px]"
            style={{
              transform: parted
                ? `translateX(${s.dir * (260 + (MID - s.dist) * 6)}px) rotate(${s.dir * 9}deg)`
                : 'none',
              transitionDelay: parted ? `${s.dist * 45}ms` : '0ms',
            }}
          >
            <div
              className="strand-sway absolute inset-x-0 top-0"
              style={
                {
                  height: `${s.length}%`,
                  '--sway': `${s.sway}s`,
                  '--sway-delay': `${s.swayDelay}s`,
                } as CSSProperties
              }
            >
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gold-light/60" />
              <svg className="absolute inset-0 h-full w-full drop-shadow-[0_3px_4px_rgba(26,4,12,.45)]">
                <rect x="0" y={-s.offset} width="30" height="200%" fill={`url(#mg-${s.tone})`} />
              </svg>
              {/* Tassel: a small gold bell at the end of every strand. */}
              <span className="absolute -bottom-3 left-1/2 h-4 w-3 -translate-x-1/2 rounded-b-full rounded-t-[4px] bg-gradient-to-b from-gold-light to-gold shadow-[0_2px_4px_rgba(26,4,12,.5)]" />
            </div>
          </div>
        ))}
      </div>

      {/* Gold rail and mango-leaf toran the garlands hang from. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10" aria-hidden="true">
        <div className="mx-2 mt-1 h-2 rounded-full bg-gradient-to-b from-gold-light via-gold to-[#8f6a28] shadow-[0_3px_8px_rgba(26,4,12,.6)]" />
        <MangoToran className="toran-sway -mt-1 h-12 w-full text-[#3f7a2a]" />
      </div>

      {parted && <Petals count={14} className="z-20" />}

      {/* Centre medallion: who and when. */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-[24%] z-20 flex flex-col items-center px-8 text-center transition-[opacity,transform] duration-700 ease-lux ${
          parted ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="grid h-[104px] w-[104px] place-items-center rounded-full bg-[radial-gradient(circle_at_36%_28%,#8a1a3d,#6e0f2e_58%,#4a0a20)] text-gold-light shadow-[0_0_0_3px_#e2c37a,0_0_0_7px_rgba(74,10,32,.85),0_0_0_8px_rgba(226,195,122,.6),0_20px_40px_-12px_rgba(26,4,12,.9)]">
          <Monogram className="h-14 w-16" />
        </div>
        <div className="mt-6 rounded-[28px] bg-maroon-dark/80 px-7 py-5 shadow-[0_20px_50px_-20px_rgba(26,4,12,.9)] backdrop-blur-md">
          <p className="caps text-[10px] font-semibold tracking-[0.3em] text-gold-light">{c.eyebrow}</p>
          <p className="name-script mt-1 text-[44px] leading-[1.05] text-cream">{c.names}</p>
          <p className="caps mt-2 text-[11px] font-semibold tracking-[0.2em] text-cream/90">{c.dateLine}</p>
        </div>
      </div>

      {/* The call to action: impossible to miss. */}
      <div
        className={`absolute inset-x-0 bottom-[max(36px,env(safe-area-inset-bottom))] z-30 flex flex-col items-center gap-3 px-6 transition-opacity duration-500 ${
          parted ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <div className="relative">
          <span className="tap-ring pointer-events-none absolute inset-0 rounded-full border-2 border-gold-light" aria-hidden="true" />
          <span
            className="tap-ring pointer-events-none absolute inset-0 rounded-full border-2 border-gold-light"
            style={{ animationDelay: '1.1s' }}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              open();
            }}
            data-testid="open-invitation"
            className="relative flex min-h-[60px] items-center gap-3 rounded-full bg-gradient-to-b from-gold-light to-gold px-8 text-[13px] font-bold uppercase tracking-[0.18em] text-maroon-dark shadow-[0_16px_36px_-12px_rgba(26,4,12,.95),inset_0_1px_0_rgba(255,255,255,.5)] focus:outline-none focus-visible:ring-4 focus-visible:ring-cream/70"
            autoFocus
          >
            <svg viewBox="0 0 24 24" className="tap-hand h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10" />
              <path d="M12 9.5a1.5 1.5 0 0 1 3 0V11" />
              <path d="M15 10.5a1.5 1.5 0 0 1 3 0v3.5a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.5-2l-2.6-3a1.5 1.5 0 0 1 2.2-2L9 15V11" />
            </svg>
            {c.cta}
          </button>
        </div>
        <p className="rounded-full bg-maroon-dark/70 px-4 py-1.5 text-[12px] font-medium text-cream backdrop-blur-sm">
          {c.hint}
        </p>
        <p className="flex items-center gap-1.5 text-[11px] font-medium text-cream/80">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M11 5 6 9H3v6h3l5 4z" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
          </svg>
          {c.sound}
        </p>
      </div>
    </div>
  );
}
