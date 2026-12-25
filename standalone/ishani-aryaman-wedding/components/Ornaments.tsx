'use client';

import { useId } from 'react';
import type { EventId, GalleryId, Locale, StoryId, TokenId } from '@/lib/content';

/**
 * SVG coordinates generated with Math.sin/Math.cos can differ in the last
 * floating-point digit between Node (SSR) and the browser, which React treats
 * as a hydration mismatch. Rounding keeps both renders byte-identical.
 */
function svgCoord(value: number): number {
  return Math.round(value * 1000) / 1000;
}

/* ------------------------------------------------------------------ */
/*  Brand & shared ornament                                           */
/* ------------------------------------------------------------------ */

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 52 52" aria-hidden="true" fill="none">
      <circle cx="26" cy="26" r="24.5" stroke="currentColor" strokeWidth="1.2" opacity=".9" />
      <circle cx="26" cy="26" r="20.5" stroke="currentColor" strokeWidth=".7" strokeDasharray="1.4 3.4" opacity=".8" />
      <path
        d="M26 9.5c2.6 4.3 6.9 6.4 11.3 7.1-2 4.4-1.5 8.8 1.2 12.4-4.1 2.2-6.8 5.8-7.4 10.5-1.8-.8-3.5-1.2-5.1-1.2s-3.3.4-5.1 1.2c-.6-4.7-3.3-8.3-7.4-10.5 2.7-3.6 3.2-8 1.2-12.4 4.4-.7 8.7-2.8 11.3-7.1Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M26 15.5c1.7 2.6 3.9 4.1 6.5 4.8-1 2.6-.6 5.2 1 7.3-2.5 1.5-4.2 3.8-4.8 6.9-1-.4-1.9-.6-2.7-.6s-1.7.2-2.7.6c-.6-3.1-2.3-5.4-4.8-6.9 1.6-2.1 2-4.7 1-7.3 2.6-.7 4.8-2.2 6.5-4.8Z" fill="currentColor" opacity=".28" />
      <circle cx="26" cy="25.2" r="2.2" fill="currentColor" />
      <circle cx="12.5" cy="39.5" r="1.1" fill="currentColor" />
      <circle cx="39.5" cy="39.5" r="1.1" fill="currentColor" />
      <circle cx="26" cy="44" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 360 28" aria-hidden="true" fill="none" stroke="currentColor">
      <path d="M4 14h118" strokeWidth="1" opacity=".65" />
      <path d="M238 14h118" strokeWidth="1" opacity=".65" />
      <path d="M122 14c8-8 16-8 22 0-6 8-14 8-22 0Zm116 0c-8-8-16-8-22 0 6 8 14 8 22 0Z" strokeWidth="1" />
      <path d="M180 3.5c3.8 3.4 8 4.8 13 5.2-3 3-4.4 6.2-4.4 10.3 0-4.1-1.4-7.3-4.4-10.3" strokeWidth="1" transform="translate(0 5.5)" opacity=".9" />
      <path d="M180 24.5c-3.8-3.4-8-4.8-13-5.2 3-3 4.4-6.2 4.4-10.3 0 4.1 1.4 7.3 4.4 10.3" strokeWidth="1" transform="translate(0 -5.5)" opacity=".9" />
      <path d="M180 2.5 187 14l-7 11.5L173 14l7-11.5Z" strokeWidth="1.1" />
      <circle cx="180" cy="14" r="2.4" fill="currentColor" stroke="none" />
      <circle cx="146" cy="14" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="214" cy="14" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Monogram({ locale, className }: { locale: Locale; className?: string }) {
  if (locale === 'bn') {
    return (
      <span className={`monogram ${className ?? ''}`} aria-hidden="true">
        <span className="monogram-letter">ই</span>
        <span className="monogram-amp">ও</span>
        <span className="monogram-letter">আ</span>
      </span>
    );
  }
  return (
    <span className={`monogram ${className ?? ''}`} aria-hidden="true">
      <span className="monogram-letter">I</span>
      <span className="monogram-amp">&amp;</span>
      <span className="monogram-letter">A</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero palace backdrop                                               */
/* ------------------------------------------------------------------ */

export function HeroBackdrop({ className }: { className?: string }) {
  const stars: Array<[number, number, number, number]> = [
    [160, 110, 1.6, 0.7], [255, 190, 1.1, 0.5], [330, 90, 1.4, 0.6], [390, 300, 1.2, 0.45],
    [1090, 120, 1.5, 0.65], [1200, 210, 1.1, 0.5], [1310, 100, 1.7, 0.7], [1140, 330, 1.2, 0.45],
    [720, 40, 1.5, 0.6], [645, 96, 1, 0.5], [805, 82, 1.3, 0.55], [510, 170, 1.1, 0.45],
    [935, 150, 1.2, 0.5], [90, 330, 1.3, 0.4], [1370, 360, 1.2, 0.4], [450, 60, 1, 0.45],
    [1000, 50, 1.2, 0.5], [190, 430, 1, 0.35], [1270, 470, 1.1, 0.35],
  ];
  return (
    <svg
      className={className}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="38%" r="52%">
          <stop offset="0%" stopColor="#e2bb6d" stopOpacity=".2" />
          <stop offset="55%" stopColor="#c9a24b" stopOpacity=".05" />
          <stop offset="100%" stopColor="#c9a24b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-line" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3d896" stopOpacity=".9" />
          <stop offset="60%" stopColor="#c9a24b" stopOpacity=".55" />
          <stop offset="100%" stopColor="#c9a24b" stopOpacity=".12" />
        </linearGradient>
        <linearGradient id="hero-line-soft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7c77f" stopOpacity=".5" />
          <stop offset="100%" stopColor="#c9a24b" stopOpacity=".06" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#hero-glow)" />

      {stars.map(([x, y, r, o], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#f4dfae" opacity={o} />
      ))}

      {/* outer frame */}
      <rect x="28" y="110" width="1384" height="740" rx="4" stroke="url(#hero-line-soft)" strokeWidth="1" />
      <rect x="40" y="122" width="1360" height="716" rx="2" stroke="url(#hero-line-soft)" strokeWidth=".7" strokeDasharray="2 7" />

      {/* side pavilions */}
      <g stroke="url(#hero-line-soft)" strokeWidth="1.3">
        <path d="M80 850V520c0-70 42-108 102-134 40-17 64-42 78-82 14 40 38 65 78 82 60 26 102 64 102 134v330" />
        <path d="M100 850V540c0-58 38-92 92-114 34-14 56-34 70-64 14 30 36 50 70 64 54 22 92 56 92 114v310" strokeWidth=".8" opacity=".7" />
        <path d="M282 304v-26c0-18-10-30-22-38m22 38c0-18 10-30 22-38" opacity=".8" />
        <path d="M202 500v350M362 500v350" strokeWidth="3" opacity=".45" />
        <path d="M194 500h16M194 512h16M354 500h16M354 512h16" strokeWidth="5" opacity=".45" />

        <path d="M1360 850V520c0-70-42-108-102-134-40-17-64-42-78-82-14 40-38 65-78 82-60 26-102 64-102 134v330" />
        <path d="M1340 850V540c0-58-38-92-92-114-34-14-56-34-70-64-14 30-36 50-70 64-54 22-92 56-92 114v310" strokeWidth=".8" opacity=".7" />
        <path d="M1158 304v-26c0-18 10-30 22-38m-22 38c0-18-10-30-22-38" opacity=".8" />
        <path d="M1238 500v350M1078 500v350" strokeWidth="3" opacity=".45" />
        <path d="M1230 500h16M1230 512h16M1070 500h16M1070 512h16" strokeWidth="5" opacity=".45" />
      </g>

      {/* hanging lanterns */}
      <g stroke="url(#hero-line)" strokeWidth="1.1">
        <path d="M260 160v115" opacity=".7" />
        <path d="M238 292c0-12 10-17 22-17s22 5 22 17l-6 22c-4 9-28 9-32 0l-6-22Z" fill="#c9a24b" fillOpacity=".1" />
        <path d="M246 286h28M244 318h32M260 337v14" />
        <path d="M1180 160v115" opacity=".7" />
        <path d="M1158 292c0-12 10-17 22-17s22 5 22 17l-6 22c-4 9-28 9-32 0l-6-22Z" fill="#c9a24b" fillOpacity=".1" />
        <path d="M1166 286h28M1164 318h32M1180 337v14" />
      </g>

      {/* central ogee arch */}
      <g stroke="url(#hero-line)">
        <path
          d="M424 860V436c0-118 76-176 150-214 54-28 108-74 146-140 38 66 92 112 146 140 74 38 150 96 150 214v424"
          strokeWidth="1.7"
        />
        <path
          d="M452 860V452c0-100 66-152 132-188 52-28 100-68 136-124 36 56 84 96 136 124 66 36 132 88 132 188v408"
          strokeWidth=".8"
          opacity=".65"
        />
        <path
          d="M480 860V468c0-84 56-132 114-164 46-24 92-60 126-108 34 48 80 84 126 108 58 32 114 80 114 164v392"
          strokeWidth=".7"
          opacity=".35"
          strokeDasharray="3 6"
        />
        {/* columns */}
        <path d="M424 860V520M404 500h40M404 514h40M404 486h40" strokeWidth="2" />
        <path d="M1016 860V520M996 500h40M996 514h40M996 486h40" strokeWidth="2" />
        {/* finial */}
        <path d="M720 82V52M704 66c8-14 24-14 32 0M712 54c4-9 12-9 16 0" strokeWidth="1.4" />
      </g>

      {/* floor */}
      <g stroke="url(#hero-line-soft)" strokeWidth="1" opacity=".7">
        <path d="M0 858h1440" />
        <path d="M120 884h1200" strokeDasharray="1 9" />
      </g>

      {/* corner flourishes */}
      <g stroke="url(#hero-line-soft)" strokeWidth="1.1">
        <path d="M58 168c34 2 58 16 70 46 5-24 18-40 40-48-30-2-48-14-58-36-8 22-26 34-52 38Z" />
        <path d="M1382 168c-34 2-58 16-70 46-5-24-18-40-40-48 30-2 48-14 58-36 8 22 26 34 52 38Z" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Story chapter illustrations                                        */
/* ------------------------------------------------------------------ */

export function ChapterArt({ id, className }: { id: StoryId; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gold = '#e0bd73';
  const cream = '#f6ead2';
  return (
    <svg className={className} viewBox="0 0 520 420" role="img" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          {id === 'meeting' && (<><stop offset="0%" stopColor="#3c1220" /><stop offset="100%" stopColor="#102a23" /></>)}
          {id === 'letters' && (<><stop offset="0%" stopColor="#11352b" /><stop offset="100%" stopColor="#071c16" /></>)}
          {id === 'question' && (<><stop offset="0%" stopColor="#2c1430" /><stop offset="55%" stopColor="#6b2a3e" /><stop offset="100%" stopColor="#c07945" /></>)}
          {id === 'forever' && (<><stop offset="0%" stopColor="#2a0813" /><stop offset="100%" stopColor="#4a1424" /></>)}
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor={id === 'question' ? '#ffd58a' : gold} stopOpacity=".35" />
          <stop offset="100%" stopColor={gold} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="520" height="420" fill={`url(#${uid}-bg)`} />
      <rect width="520" height="420" fill={`url(#${uid}-glow)`} />
      <rect x="14" y="14" width="492" height="392" rx="6" stroke={gold} strokeOpacity=".28" strokeWidth="1" />
      <rect x="22" y="22" width="476" height="376" rx="4" stroke={gold} strokeOpacity=".16" strokeWidth=".7" strokeDasharray="2 5" />

      {id === 'meeting' && (
        <g>
          {/* fairy lights */}
          <path d="M50 92c70 58 150 66 210 58s142-10 210-58" stroke={gold} strokeWidth="1.2" opacity=".7" />
          {[96, 142, 192, 242, 296, 346, 396, 440].map((x, i) => {
            const y = svgCoord(110 + Math.sin((i / 7) * Math.PI) * 38);
            return (
              <g key={x}>
                <path d={`M${x} ${y - 2}v12`} stroke={gold} strokeOpacity=".7" />
                <circle cx={x} cy={y + 17} r="5.5" fill="#ffd88f" opacity=".9" />
                <circle cx={x} cy={y + 17} r="12" fill="#ffd88f" opacity=".16" />
              </g>
            );
          })}
          {/* table */}
          <path d="M48 322h424" stroke={gold} strokeOpacity=".55" strokeWidth="1.4" />
          <path d="M48 332c120 22 304 22 424 0" stroke={gold} strokeOpacity=".2" strokeWidth="1" />
          {/* stacked books */}
          <g>
            <path d="M92 300l150-20 54 14-150 22-54-16Z" fill="#7c1f2e" stroke={gold} strokeWidth="1.2" />
            <path d="M96 282l146-22 54 14-146 24-54-16Z" fill="#f0e1c4" stroke={gold} strokeWidth="1.2" />
            <path d="M102 262l136-24 52 14-136 26-52-16Z" fill="#1b4b3d" stroke={gold} strokeWidth="1.2" />
            <path d="M112 260l130-23M100 280l140-21M102 299l134-18" stroke={gold} strokeOpacity=".65" strokeWidth="1" />
            <path d="M168 236l16 28M232 228l12 28" stroke={gold} strokeOpacity=".5" strokeWidth="1.4" />
          </g>
          {/* open book on top */}
          <g transform="translate(300 236) rotate(-8)">
            <path d="M0 36c34-20 62-22 88-10 26-12 54-10 88 10v28c-34-18-62-20-88-8-26-12-54-10-88 8V36Z" fill={cream} stroke={gold} strokeWidth="1.2" />
            <path d="M88 26v38" stroke={gold} strokeWidth="1.2" />
            <path d="M16 44c22-10 42-11 60-5M16 54c22-10 42-11 60-5M100 39c18-6 38-5 60 5M100 49c18-6 38-5 60 5" stroke={gold} strokeOpacity=".6" strokeWidth="1" />
          </g>
          {/* coffee cup */}
          <g transform="translate(340 286)">
            <ellipse cx="46" cy="42" rx="58" ry="12" fill="#12060a" opacity=".5" />
            <path d="M8 10h76l-9 30c-3 10-13 14-29 14s-26-4-29-14L8 10Z" fill={cream} stroke={gold} strokeWidth="1.3" />
            <path d="M84 16c24 0 28 26 2 30" stroke={gold} strokeWidth="2" />
            <ellipse cx="46" cy="10" rx="38" ry="8" fill="#5a2c1c" stroke={gold} strokeWidth="1.2" />
            <path d="M38 0c-6-8 4-12 0-22M54 0c6-8-4-12 0-22" stroke={gold} strokeOpacity=".6" strokeWidth="1.2" strokeLinecap="round" />
          </g>
          {/* little sparkles */}
          <path d="M88 168l4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12ZM434 178l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill={gold} opacity=".8" />
        </g>
      )}

      {id === 'letters' && (
        <g>
          {/* postmark rings */}
          <circle cx="118" cy="110" r="46" stroke={gold} strokeOpacity=".3" strokeWidth="1" />
          <circle cx="118" cy="110" r="36" stroke={gold} strokeOpacity=".25" strokeWidth="1" strokeDasharray="2 4" />
          <circle cx="118" cy="110" r="25" stroke={gold} strokeOpacity=".25" strokeWidth="1" />
          <path d="M86 110c4 16 14 24 32 24s28-8 32-24" stroke={gold} strokeOpacity=".35" />
          {/* botanical */}
          <path d="M420 300c6-58 20-104 46-138" stroke={gold} strokeOpacity=".6" strokeWidth="1.3" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${430 + i * 9} ${286 - i * 28}) rotate(${-36 + i * 8})`}>
              <path d="M0 0c-20-10-30-2-34 12 16 8 28 4 34-12Z" fill="#c9a24b" fillOpacity=".26" stroke={gold} strokeOpacity=".6" />
              <path d="M0 0c18-12 30-6 36 8-16 10-28 8-36-8Z" fill="#c9a24b" fillOpacity=".18" stroke={gold} strokeOpacity=".6" />
            </g>
          ))}
          {/* envelope back */}
          <g transform="translate(74 176) rotate(-7)">
            <rect x="0" y="0" width="250" height="160" rx="4" fill="#ead9bb" stroke={gold} strokeWidth="1.5" />
            <path d="M0 6l125 88L250 6" stroke={gold} strokeOpacity=".75" strokeWidth="1.4" />
            <path d="M0 154l86-62M250 154l-86-62" stroke={gold} strokeOpacity=".45" strokeWidth="1" />
            <circle cx="125" cy="92" r="19" fill="#8f1f2c" stroke={gold} strokeWidth="1.2" />
            <circle cx="125" cy="92" r="12" stroke="#f3d080" strokeWidth=".9" strokeDasharray="1.5 3" />
            <path d="M118 92c3-6 11-6 14 0-3 6-11 6-14 0Z" fill="#f3d080" opacity=".85" />
            <path d="M42 34l34 28M208 34l-34 28" stroke={gold} strokeOpacity=".5" />
          </g>
          {/* second envelope */}
          <g transform="translate(270 222) rotate(6)">
            <rect x="0" y="0" width="200" height="128" rx="4" fill="#f4e6cb" stroke={gold} strokeWidth="1.4" />
            <path d="M0 5l100 70L200 5" stroke={gold} strokeOpacity=".7" strokeWidth="1.3" />
            <path d="M64 70h72M64 82h48" stroke="#5b3a2a" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
            <circle cx="158" cy="92" r="13" fill="none" stroke="#9b2533" strokeWidth="1.4" />
          </g>
          {/* coffee cup smaller */}
          <g transform="translate(78 326)">
            <ellipse cx="46" cy="16" rx="64" ry="12" fill="#030b09" opacity=".5" />
            <path d="M0 8h92c-2 24-16 36-46 36S2 32 0 8Z" fill="#17473a" stroke={gold} strokeWidth="1.3" />
            <ellipse cx="46" cy="8" rx="46" ry="9" fill="#452417" stroke={gold} strokeWidth="1.3" />
            <path d="M92 14c22 0 24 22 2 24" stroke={gold} strokeWidth="2" />
            <path d="M34 2c-6-8 4-12 0-20M58 2c6-8-4-12 0-20" stroke={gold} strokeOpacity=".55" strokeWidth="1.2" strokeLinecap="round" />
          </g>
          <path d="M356 108l4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" fill={gold} opacity=".75" />
        </g>
      )}

      {id === 'question' && (
        <g>
          {/* moon */}
          <circle cx="392" cy="108" r="54" fill="#ffe6ad" opacity=".92" />
          <circle cx="392" cy="108" r="72" fill="#ffe6ad" opacity=".14" />
          <circle cx="408" cy="96" r="10" fill="#f0cd88" opacity=".4" />
          <circle cx="380" cy="126" r="6" fill="#f0cd88" opacity=".35" />
          {/* birds */}
          <path d="M120 120c10-8 18-8 26 0 8-8 16-8 26 0M210 92c7-6 13-6 19 0 6-6 12-6 19 0" stroke="#2a0d1c" strokeOpacity=".6" strokeWidth="1.6" strokeLinecap="round" />
          {/* water */}
          <path d="M0 270c90-20 180-10 260-24s170-10 260 4v170H0V270Z" fill="#1a1a36" fillOpacity=".55" />
          <path d="M0 282c100-20 180-8 270-22s160-8 250 6" stroke="#ffd993" strokeOpacity=".45" strokeWidth="1.2" />
          {[298, 322, 350, 378, 400].map((y, i) => (
            <path key={y} d={`M${60 + i * 18} ${y}h${90 - i * 8}M${300 + i * 10} ${y}h${130 - i * 12}`} stroke="#ffd993" strokeOpacity={0.34 - i * 0.05} strokeWidth="1.2" strokeLinecap="round" />
          ))}
          {/* moon reflection */}
          <path d="M356 288h76M366 302h56M374 316h40M384 330h20" stroke="#ffe4a8" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
          {/* boat */}
          <g transform="translate(140 270)">
            <path d="M-34 22c32 30 130 30 172 0-28 10-146 10-172 0Z" fill="#1d0b12" />
            <path d="M6 20C24-2 78-8 118 12c-30 4-74 6-112 8Z" fill="#6d2534" stroke={gold} strokeWidth="1.1" />
            <path d="M62 14V-52l40 12-40 14" fill="#f0d9a9" stroke={gold} strokeWidth="1.1" />
            <path d="M58-52l4 70" stroke={gold} strokeWidth="2" />
            {/* two figures */}
            <circle cx="30" cy="-8" r="9" fill="#2a0b14" />
            <path d="M14 22c0-20 8-28 16-28s16 8 16 28" fill="#2a0b14" />
            <circle cx="16" cy="-6" r="8" fill="#e0bd73" />
            <path d="M0 22c0-20 6-28 16-28s16 8 16 28" fill="#e0bd73" opacity=".85" />
            {/* lantern */}
            <path d="M130-6v-26" stroke={gold} strokeWidth="1" />
            <circle cx="130" cy="-38" r="6" fill="#ffd88f" />
            <circle cx="130" cy="-38" r="14" fill="#ffd88f" opacity=".22" />
            {/* glint ring */}
            <path d="M88-4l4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8Z" fill="#fff1c7" />
          </g>
          <path d="M108 188l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9ZM452 190l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9ZM288 56l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7Z" fill="#ffe6ad" opacity=".8" />
        </g>
      )}

      {id === 'forever' && (
        <g>
          {/* stars */}
          {[[74, 86], [148, 128], [392, 76], [446, 132], [330, 52], [204, 60]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 2 ? 1.5 : 2.2} fill={gold} opacity=".75" />
          ))}
          {/* palace */}
          <g stroke={gold} strokeWidth="1.3" fill="#1c0710" fillOpacity=".75">
            <path d="M118 330V214h284v116" />
            {/* central dome */}
            <path d="M204 214c0-64 28-88 56-110 28 22 56 46 56 110" fill="#3a0e1c" />
            <path d="M260 104V76M246 88c8-16 20-16 28 0" />
            <circle cx="260" cy="68" r="4" fill={gold} />
            {/* side domes */}
            <path d="M140 214c0-36 16-50 32-62 16 12 32 26 32 62" fill="#3a0e1c" />
            <path d="M154 152v-14M172 152v-14" />
            <path d="M316 214c0-36 16-50 32-62 16 12 32 26 32 62" fill="#3a0e1c" />
            <path d="M330 152v-14M348 152v-14" />
            {/* finials */}
            <path d="M172 136v-14M154 136v-14M348 136v-14M330 136v-14" opacity=".8" />
            {/* facade arches */}
            <path d="M142 330v-58c0-18 10-26 22-30 12 4 22 12 22 30v58M196 330v-68c0-20 12-30 26-36 14 6 26 16 26 36v68M272 330v-68c0-20 12-30 26-36 14 6 26 16 26 36v68M326 330v-58c0-18 10-26 22-30 12 4 22 12 22 30v58" fill="#240812" strokeOpacity=".85" />
            <path d="M118 214h284M104 330h312M90 342h340" strokeOpacity=".7" />
          </g>
          {/* mandap foreground */}
          <g>
            <path d="M162 342V256M358 342V256" stroke={gold} strokeWidth="2.4" />
            <path d="M150 256c20-34 58-42 110-42s90 8 110 42" stroke={gold} strokeWidth="1.5" />
            <path d="M170 342V264M350 342V264" stroke={gold} strokeWidth=".8" opacity=".5" />
            <path d="M150 256h220" stroke={gold} strokeWidth="1.6" />
            {/* marigold garlands */}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <circle key={i} cx={162 + i * 21.8} cy={svgCoord(258 + Math.sin((i / 9) * Math.PI) * 22)} r="4.2" fill="#f0a43c" />
            ))}
            {/* fire */}
            <ellipse cx="260" cy="336" rx="44" ry="9" fill="#0e0408" opacity=".7" />
            <path d="M230 334l30-12 30 12-30 6-30-6Z" fill="#5b3220" stroke={gold} strokeWidth="1" />
            <path d="M260 330c-16-14-12-34 0-52 4 14 16 20 14 36-1 9-6 14-14 16Z" fill="#f6b14a" />
            <path d="M260 326c-7-8-4-18 1-28 3 8 8 11 7 20-1 4-3 7-8 8Z" fill="#ffe29a" />
            <circle cx="260" cy="316" r="44" fill="#ffb85c" opacity=".10" />
            {/* two stools / figures */}
            <path d="M206 344c0-16 8-24 22-24s22 8 22 24" fill="#8e1e2d" stroke={gold} strokeWidth="1.1" />
            <path d="M270 344c0-16 8-24 22-24s22 8 22 24" fill="#8e1e2d" stroke={gold} strokeWidth="1.1" />
          </g>
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Event emblems                                                      */
/* ------------------------------------------------------------------ */

export function EventEmblem({ id, className }: { id: EventId; className?: string }) {
  if (id === 'mehendi') {
    return (
      <svg className={className} viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <path d="M40 94c-22-14-22-48 4-64 20-12 48-8 54 14 5 18-8 36-26 36-14 0-24-10-22-22 2-10 12-16 21-12 7 3 10 11 6 17-3 4-9 5-13 2" />
        <path d="M66 78c10 4 18 12 22 24M74 66c12 2 22 8 30 18" strokeOpacity=".7" />
        <path d="M54 30c4-8 12-12 20-12M40 40c-2-8 0-16 6-22" strokeOpacity=".6" />
        <circle cx="88" cy="36" r="2.4" fill="currentColor" stroke="none" />
        <circle cx="98" cy="48" r="2" fill="currentColor" stroke="none" />
        <circle cx="76" cy="26" r="1.8" fill="currentColor" stroke="none" />
        <circle cx="30" cy="64" r="2" fill="currentColor" stroke="none" />
        <path d="M22 78c4 6 10 10 18 12M46 16c0 6 2 10 6 14" strokeOpacity=".5" />
      </svg>
    );
  }
  if (id === 'holud') {
    return (
      <svg className={className} viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M42 64c0 22 6 34 18 34s18-12 18-34" />
        <path d="M36 62h48M42 56c4-8 10-10 18-10s14 2 18 10" />
        <path d="M60 46V34" />
        <path d="M60 34c-14-2-24-12-26-26 14 2 24 12 26 26ZM60 34c14-2 24-12 26-26-14 2-24 12-26 26Z" />
        <path d="M60 34c-2-14 6-26 18-32 2 14-6 26-18 32Z" fill="currentColor" fillOpacity=".22" />
        <path d="M30 98h60M36 104h48" strokeOpacity=".7" />
        <path d="M60 20v-6M56 18c2-4 6-4 8 0" />
        <path d="M48 72c4 4 8 6 12 6s8-2 12-6" strokeOpacity=".6" />
      </svg>
    );
  }
  if (id === 'bibaho') {
    return (
      <svg className={className} viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 100V56c0-22 16-32 36-40 20 8 36 18 36 40v44" />
        <path d="M34 100V58c0-15 11-22 26-29 15 7 26 14 26 29v42" strokeOpacity=".5" />
        <path d="M14 100h92M28 68c12 10 52 10 64 0" />
        <path d="M60 100V74" />
        <path d="M60 76c-9-8-7-18 0-28 3 8 9 11 8 20-1 5-3 8-8 8Z" fill="currentColor" fillOpacity=".28" />
        <circle cx="46" cy="94" r="4.5" fill="currentColor" fillOpacity=".22" />
        <circle cx="74" cy="94" r="4.5" fill="currentColor" fillOpacity=".22" />
        <path d="M60 20V10M52 16c4-8 12-8 16 0" />
        <path d="M40 52c10 8 30 8 40 0" strokeOpacity=".7" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M60 14v18M60 32l-26 16M60 32l26 16M60 32l-10 28M60 32l10 28" />
      <path d="M34 48c-8 0-14 6-14 14M86 48c8 0 14 6 14 14" />
      <path d="M26 70c-10 0-16 8-16 16v8h112v-8c0-8-6-16-16-16" />
      <path d="M22 78c6 10 18 14 38 14s32-4 38-14" />
      <path d="M42 62c0 8 4 12 10 12s10-4 10-12M58 62c0 8 4 12 10 12s10-4 10-12" />
      <path d="M46 46v-8M60 40v-8M74 46v-8" />
      <circle cx="46" cy="34" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="60" cy="28" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="74" cy="34" r="3.5" fill="currentColor" stroke="none" />
      <path d="M52 94v4M60 94v6M68 94v4" strokeOpacity=".75" />
      <path d="M28 100h64" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Gallery vignettes                                                  */
/* ------------------------------------------------------------------ */

export function GalleryArt({ id, className }: { id: GalleryId; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gold = '#e5c57a';

  if (id === 'palace') {
    return (
      <svg className={className} viewBox="0 0 600 420" role="img" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#20102e" />
            <stop offset="45%" stopColor="#5c203c" />
            <stop offset="78%" stopColor="#be6549" />
            <stop offset="100%" stopColor="#f0b56b" />
          </linearGradient>
          <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe6ad" stopOpacity=".95" />
            <stop offset="100%" stopColor="#ffcf87" stopOpacity=".1" />
          </radialGradient>
        </defs>
        <rect width="600" height="420" fill={`url(#${uid}-sky)`} />
        <circle cx="300" cy="286" r="150" fill={`url(#${uid}-sun)`} />
        <circle cx="300" cy="286" r="58" fill="#ffe2a3" opacity=".85" />
        {[[70, 60, 1.8], [140, 100, 1.2], [200, 52, 1.5], [430, 70, 1.5], [500, 40, 2], [540, 120, 1.2], [90, 160, 1.3], [470, 150, 1]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#ffe9bf" opacity={0.7 - i * 0.04} />
        ))}
        {/* birds */}
        <path d="M112 150c9-8 17-8 26 0 9-8 17-8 26 0M420 122c7-6 13-6 20 0 7-6 13-6 20 0" stroke="#2b0d1d" strokeWidth="2" strokeLinecap="round" opacity=".8" />
        {/* garden silhouette */}
        <path d="M0 420V364c46-32 84-36 124-22 44-26 96-28 136 2 66-36 160-36 226 4 40-22 82-18 114 8v64H0Z" fill="#1b0a14" />
        {/* palace facade */}
        <g fill="#2a0c18" stroke={gold} strokeWidth="1.6" strokeOpacity=".75">
          <path d="M124 370V218c0-56 32-86 62-104 10-6 20-14 26-26 6 12 16 20 26 26 30 18 62 48 62 104v152" />
          <path d="M166 198v-16M176 198v-22M186 198v-16" strokeWidth="1.2" />
          <path d="M306 370V192c0-64 40-96 78-120 12-8 22-18 28-34 6 16 16 26 28 34 38 24 78 56 78 120v178" />
          <path d="M388 152v-26M398 146v-36M408 146v-36M418 152v-26" strokeWidth="1.3" />
          <circle cx="412" cy="92" r="5" fill={gold} stroke="none" />
          <path d="M490 370V228c0-48 26-72 50-88 8-5 16-12 20-20 4 8 12 15 20 20 24 16 50 40 50 88v142" />
        </g>
        {/* arches & windows */}
        <g fill="#5b1f2f" stroke={gold} strokeWidth="1" strokeOpacity=".55">
          <path d="M228 370v-64c0-18 12-28 26-34 14 6 26 16 26 34v64Z" />
          <path d="M330 370V262c0-22 16-34 34-42 18 8 34 20 34 42v108ZM394 370V262c0-22 16-34 34-42 18 8 34 20 34 42v108Z" />
          <path d="M152 370v-56c0-16 10-24 22-30 12 6 22 14 22 30v56ZM450 370v-50c0-14 10-22 20-26 10 4 20 12 20 26v50Z" />
        </g>
        {/* dome highlights */}
        <path d="M330 248c4-40 24-62 48-78M394 248c4-40 24-62 48-78" stroke={gold} strokeWidth="1" strokeOpacity=".5" />
        {/* steps */}
        <path d="M64 370h472v16H64zM40 386h520v14H40z" fill="#160811" stroke={gold} strokeWidth="1" strokeOpacity=".6" />
        <path d="M110 382h380" stroke={gold} strokeOpacity=".3" strokeDasharray="3 8" />
        {/* foreground foliage */}
        <g fill="#0f1e19">
          <path d="M0 420c0-26 24-42 54-40 14-22 48-26 70-8 20-12 52-4 60 20 24-2 44 10 52 28H0Z" />
          <path d="M600 420c0-30-22-44-50-42-14-24-52-26-74-6-24-12-54-2-62 22-20 0-36 10-44 26h230Z" />
        </g>
        <path d="M0 372c54-12 110-6 160 14M600 376c-50-14-104-8-150 12" stroke={gold} strokeOpacity=".4" strokeWidth="1.5" />
      </svg>
    );
  }

  if (id === 'garad') {
    return (
      <svg className={className} viewBox="0 0 600 420" role="img" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4a0d1a" />
            <stop offset="55%" stopColor="#7c1627" />
            <stop offset="100%" stopColor="#a51c24" />
          </linearGradient>
          <linearGradient id={`${uid}-cloth`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff7e8" />
            <stop offset="100%" stopColor="#ead6b7" />
          </linearGradient>
          <pattern id={`${uid}-weave`} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M0 0h18v18H0z" fill="none" />
            <path d="M0 9h18M9 0v18" stroke="#f3d58f" strokeOpacity=".26" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="420" fill={`url(#${uid}-bg)`} />
        <rect width="600" height="420" fill={`url(#${uid}-weave)`} />
        {/* decorative loom / temple border backdrop */}
        <g stroke={gold} strokeOpacity=".32" strokeWidth="1.4">
          <path d="M40 46h520v328H40z" />
          <path d="M40 74l20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20" />
          <path d="M40 354l20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20 20 20 20-20" />
        </g>
        {/* flowing saree drape */}
        <path d="M76 336C150 250 250 190 372 166c72-14 128-44 160-112l40 34c-42 108-118 190-228 232-98 38-192 50-286 72l18-56Z" fill={`url(#${uid}-cloth)`} />
        <path d="M94 350c106-46 236-88 338-148 60-36 98-84 122-134" stroke="#b21e2c" strokeWidth="16" strokeOpacity=".9" />
        <path d="M104 360c116-50 250-92 350-156 54-34 86-76 108-122" stroke={gold} strokeWidth="4" />
        <path d="M106 360c112-50 240-90 338-152 56-36 92-80 116-128" stroke="#f6e0a8" strokeWidth="1.5" strokeDasharray="5 5" />
        {/* buti motifs */}
        {[[188, 288], [260, 250], [342, 212], [424, 166], [492, 110], [140, 316]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(-26)`} fill="#b21e2c" opacity=".8">
            <path d="M0-9c5 4 8 7 8 11A8 8 0 1 1-8 2c0-4 3-7 8-11Z" />
            <circle cx="0" cy="3" r="2" fill="#f6e0a8" />
          </g>
        ))}
        {/* gold zari border strip */}
        <path d="M468 246c60-30 96-72 120-118l26 26c-28 56-72 100-132 132l-14-40Z" fill="#c9a24b" />
        <path d="M484 252c52-28 84-62 106-104M498 262c48-28 78-58 98-94" stroke="#6e4c1a" strokeWidth="1.6" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={500 + i * 18} cy={234 - i * 19} r="4" fill="#f7e4af" />
        ))}
        {/* jewellery accents */}
        <g transform="translate(126 128)">
          <circle cx="0" cy="0" r="46" fill="none" stroke={gold} strokeWidth="2" />
          <circle cx="0" cy="0" r="36" fill="none" stroke={gold} strokeWidth="1" strokeDasharray="2 5" />
          <circle cx="0" cy="0" r="20" fill="#c9a24b" fillOpacity=".28" stroke={gold} strokeWidth="1.4" />
          <path d="M0-28l8 20 20 8-20 8L0 28l-8-20-20-8 20-8L0-28Z" fill={gold} fillOpacity=".7" />
        </g>
        <path d="M448 330c14-10 30-10 44 0M448 344c14-10 30-10 44 0" stroke={gold} strokeWidth="1.4" opacity=".6" />
      </svg>
    );
  }

  if (id === 'henna') {
    return (
      <svg className={className} viewBox="0 0 600 420" role="img" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b2a22" />
            <stop offset="60%" stopColor="#123c31" />
            <stop offset="100%" stopColor="#1e4936" />
          </linearGradient>
          <radialGradient id={`${uid}-flame`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffdb8f" stopOpacity=".9" />
            <stop offset="45%" stopColor="#f0a43c" stopOpacity=".3" />
            <stop offset="100%" stopColor="#f0a43c" stopOpacity="0" />
          </radialGradient>
          <pattern id={`${uid}-jaal`} width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M22 2l20 20-20 20L2 22 22 2Zm0 10-10 10 10 10 10-10-10-10Z" stroke="#e5c57a" strokeOpacity=".12" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="420" fill={`url(#${uid}-bg)`} />
        <rect width="600" height="420" fill={`url(#${uid}-jaal)`} />
        {/* henna mandala */}
        <g transform="translate(300 206)" stroke={gold} strokeWidth="2">
          <circle r="158" fill="#3a0f1a" fillOpacity=".92" strokeOpacity=".8" />
          <circle r="148" strokeOpacity=".5" strokeWidth="1.2" strokeDasharray="2 7" />
          <circle r="122" strokeOpacity=".85" />
          <circle r="78" strokeOpacity=".85" />
          <circle r="36" fill="#c9a24b" fillOpacity=".16" />
          {/* outer petals */}
          {Array.from({ length: 16 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 22.5})`}>
              <path d="M0-150c14 14 14 26 0 38-14-12-14-24 0-38Z" fill="#e5c57a" fillOpacity=".16" />
              <circle cx="0" cy="-136" r="4.5" fill={gold} stroke="none" />
              <path d="M0-112c8 10 8 20 0 30-8-10-8-20 0-30Z" fill="#8f1f2c" fillOpacity=".7" />
              <circle cx="0" cy="-100" r="2.4" fill={gold} stroke="none" />
            </g>
          ))}
          {/* middle arcs */}
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 45})`}>
              <path d="M0-78c24 26 24 50 0 78-24-28-24-52 0-78Z" fill="#e5c57a" fillOpacity=".14" />
              <path d="M0-70v64" strokeOpacity=".7" />
              <path d="M0-44c10 8 10 18 0 26-10-8-10-18 0-26Z" fill="#f3d896" fillOpacity=".55" />
            </g>
          ))}
          <circle r="14" fill={gold} fillOpacity=".8" stroke="none" />
          <circle r="6" fill="#5c1424" stroke="none" />
          {/* inner dots ring */}
          {Array.from({ length: 24 }).map((_, i) => (
            <circle key={i} cx={svgCoord(Math.cos((i * Math.PI) / 12) * 100)} cy={svgCoord(Math.sin((i * Math.PI) / 12) * 100)} r="2.6" fill={gold} stroke="none" />
          ))}
        </g>
        {/* paisley corner */}
        <g transform="translate(90 326)" stroke={gold} strokeWidth="1.8">
          <path d="M0 0c-26-30-10-68 26-76 28-6 50 16 42 38-6 16-26 18-34 6-6-10 2-20 12-18" />
          <path d="M-2 6c-14-10-22-26-20-44M10-10c4-8 12-14 22-16" strokeOpacity=".6" />
          <circle cx="26" cy="-56" r="2.6" fill={gold} stroke="none" />
        </g>
        {/* diya */}
        <g transform="translate(474 298)">
          <circle cx="22" cy="-10" r="68" fill={`url(#${uid}-flame)`} />
          <path d="M-16 34c8 18 68 18 76 0-8 10-68 10-76 0Z" fill="#7c1f2e" stroke={gold} strokeWidth="1.2" />
          <path d="M-36 34c14-12 96-12 116 0-18 12-98 12-116 0Z" fill="#a8452f" stroke={gold} strokeWidth="1.2" />
          <path d="M-2 34h48l-20 18H18L-2 34Z" fill="#6e3f22" stroke={gold} strokeWidth="1" />
          <path d="M22 30c-14-10-8-26 0-42 6 12 16 18 12 30-2 7-6 10-12 12Z" fill="#ffce74" stroke={gold} strokeWidth="1" />
        </g>
        <path d="M110 108l4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12ZM506 118l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill={gold} opacity=".8" />
      </svg>
    );
  }

  if (id === 'saatpaak') {
    return (
      <svg className={className} viewBox="0 0 600 420" role="img" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a0711" />
            <stop offset="60%" stopColor="#43101f" />
            <stop offset="100%" stopColor="#1e0710" />
          </linearGradient>
          <radialGradient id={`${uid}-fire`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffdd94" stopOpacity=".95" />
            <stop offset="40%" stopColor="#f09a3e" stopOpacity=".4" />
            <stop offset="100%" stopColor="#f09a3e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="420" fill={`url(#${uid}-bg)`} />
        <rect x="18" y="18" width="564" height="384" rx="8" stroke={gold} strokeOpacity=".3" />
        <rect x="28" y="28" width="544" height="364" rx="6" stroke={gold} strokeOpacity=".16" strokeDasharray="3 7" />
        {/* seven circles in perspective */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <ellipse key={i} cx="300" cy="284" rx={248 - i * 26} ry={128 - i * 14} stroke={gold} strokeWidth={i === 0 ? 1.8 : 1.1} strokeOpacity={0.75 - i * 0.07} strokeDasharray={i % 2 ? '6 7' : undefined} />
        ))}
        {/* small markers on circles */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle key={i} cx={300 + (226 - i * 24)} cy={320 - i * 4} r="4.5" fill="#f0a43c" opacity=".85" />
        ))}
        {/* stars */}
        {[[68, 78], [132, 128], [470, 88], [522, 142], [390, 62], [222, 64]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y - 6}l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z`} fill={gold} opacity=".7" />
        ))}
        {/* fire glow */}
        <circle cx="300" cy="240" r="128" fill={`url(#${uid}-fire)`} />
        {/* sacred fire */}
        <g transform="translate(300 282)">
          <ellipse cx="0" cy="16" rx="72" ry="14" fill="#16050b" opacity=".8" />
          <path d="M-52 14l52-18 52 18-52 10-52-10Z" fill="#6b3a22" stroke={gold} strokeWidth="1.3" />
          <path d="M-30 8l62-22M30 8L-32-14" stroke={gold} strokeWidth="1.4" strokeOpacity=".7" />
          <path d="M0 8c-42-32-28-82 0-126 10 32 44 50 34 90-4 20-16 32-34 36Z" fill="#f2a541" />
          <path d="M0 4c-24-20-16-50 2-78 6 18 24 30 18 52-2 14-8 22-20 26Z" fill="#ffd480" />
          <path d="M0 0c-11-10-8-24 2-38 3 9 10 14 8 26-1 7-4 10-10 12Z" fill="#fff2cf" />
        </g>
        {/* kalash / offerings */}
        <g transform="translate(118 330)">
          <ellipse cx="0" cy="28" rx="42" ry="8" fill="#100409" opacity=".7" />
          <path d="M-26 24c-18-22-6-48 26-48s44 26 26 48c-10 8-42 8-52 0Z" fill="#8f1f2c" stroke={gold} strokeWidth="1.4" />
          <path d="M-14 -22c4-14 24-14 28 0" fill="#c9a24b" stroke={gold} strokeWidth="1.2" />
          <path d="M-32 2h64M-28 12h56" stroke={gold} strokeOpacity=".6" />
          <path d="M0 -34v-12M-12 -36c6-12 18-12 24 0" stroke={gold} strokeWidth="1.4" />
        </g>
        <g transform="translate(482 330)">
          <ellipse cx="0" cy="28" rx="42" ry="8" fill="#100409" opacity=".7" />
          <path d="M-26 24c-18-22-6-48 26-48s44 26 26 48c-10 8-42 8-52 0Z" fill="#8f1f2c" stroke={gold} strokeWidth="1.4" />
          <path d="M-14 -22c4-14 24-14 28 0" fill="#c9a24b" stroke={gold} strokeWidth="1.2" />
          <path d="M-32 2h64M-28 12h56" stroke={gold} strokeOpacity=".6" />
          <path d="M0 -34v-12M-12 -36c6-12 18-12 24 0" stroke={gold} strokeWidth="1.4" />
        </g>
        {/* flower petals */}
        {[[86, 210], [104, 236], [500, 200], [518, 236], [76, 264], [526, 274]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 2 ? 5 : 6.5} fill="#f0a43c" opacity=".8" />
        ))}
      </svg>
    );
  }

  if (id === 'shakha') {
    return (
      <svg className={className} viewBox="0 0 600 420" role="img" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2d0a16" />
            <stop offset="55%" stopColor="#5b1424" />
            <stop offset="100%" stopColor="#8e1f2d" />
          </linearGradient>
          <linearGradient id={`${uid}-ivory`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdf4" />
            <stop offset="50%" stopColor="#f2e6cf" />
            <stop offset="100%" stopColor="#d8c39f" />
          </linearGradient>
          <linearGradient id={`${uid}-red`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e2444b" />
            <stop offset="50%" stopColor="#b31d2b" />
            <stop offset="100%" stopColor="#7a0f1c" />
          </linearGradient>
          <pattern id={`${uid}-jaal2`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20 0l20 20-20 20L0 20 20 0Z" stroke="#e5c57a" strokeOpacity=".1" />
          </pattern>
        </defs>
        <rect width="600" height="420" fill={`url(#${uid}-bg)`} />
        <rect width="600" height="420" fill={`url(#${uid}-jaal2)`} />
        <circle cx="300" cy="214" r="164" fill="#c9a24b" fillOpacity=".09" stroke={gold} strokeOpacity=".4" strokeWidth="1.2" />
        <circle cx="300" cy="214" r="150" stroke={gold} strokeOpacity=".25" strokeDasharray="2 8" />
        {/* bangle stack, each bangle is an ellipse ring */}
        <g transform="translate(300 224)">
          {[
            { y: -88, c: `url(#${uid}-red)`, r: 108, sw: 20 },
            { y: -64, c: `url(#${uid}-ivory)`, r: 112, sw: 22 },
            { y: -38, c: `url(#${uid}-red)`, r: 114, sw: 22 },
            { y: -12, c: `url(#${uid}-ivory)`, r: 116, sw: 24 },
            { y: 16, c: `url(#${uid}-ivory)`, r: 118, sw: 26 },
            { y: 46, c: `url(#${uid}-red)`, r: 118, sw: 24 },
            { y: 74, c: `url(#${uid}-ivory)`, r: 116, sw: 24 },
            { y: 100, c: `url(#${uid}-red)`, r: 112, sw: 20 },
          ].map((b, i) => (
            <g key={i}>
              <ellipse cx="0" cy={b.y + 8} rx={b.r} ry="36" stroke="#1a040a" strokeOpacity=".45" strokeWidth={b.sw} />
              <ellipse cx="0" cy={b.y} rx={b.r} ry="36" stroke={b.c} strokeWidth={b.sw} />
              <ellipse cx="0" cy={b.y - 5} rx={b.r - 2} ry="31" stroke="#fff" strokeOpacity=".28" strokeWidth="2.2" />
              <ellipse cx="0" cy={b.y} rx={b.r + b.sw / 2 - 2} ry="36" stroke={gold} strokeOpacity=".5" strokeWidth="1" />
            </g>
          ))}
          {/* bangle engravings */}
          {[-72, -18, 18, 66].map((y, i) => (
            <g key={i}>
              {Array.from({ length: 10 }).map((_, j) => (
                <circle key={j} cx={svgCoord(-100 + j * 22 - Math.abs(j - 4.5) * -2)} cy={svgCoord(y - 2 + Math.sin((j / 9) * Math.PI) * 2)} r="2.6" fill="#b98c41" opacity=".75" />
              ))}
            </g>
          ))}
          {/* gold kadas at edges */}
          <ellipse cx="0" cy="-108" rx="100" ry="31" stroke="#c9a24b" strokeWidth="14" />
          <ellipse cx="0" cy="-115" rx="96" ry="27" stroke="#f6e3b4" strokeWidth="2" strokeOpacity=".7" />
          <ellipse cx="0" cy="120" rx="104" ry="32" stroke="#c9a24b" strokeWidth="14" />
          <ellipse cx="0" cy="114" rx="100" ry="28" stroke="#f6e3b4" strokeWidth="2" strokeOpacity=".7" />
        </g>
        {/* marigolds & petals */}
        {[[96, 86], [120, 116], [500, 94], [476, 128], [78, 330], [524, 322]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="14" fill="#f0a43c" opacity=".88" />
            <circle r="8" fill="#f6c568" />
            <circle r="3" fill="#d68124" />
          </g>
        ))}
        <path d="M84 190c16-16 18-38 8-58M518 186c-14-16-16-34-8-54" stroke="#3b6b4a" strokeWidth="3" strokeLinecap="round" />
        <path d="M76 168c-14-2-20-12-22-24 14 0 24 8 26 22M96 160c12-6 16-18 14-30-12 4-20 14-18 28M528 164c14-2 20-12 22-24-14 0-24 8-26 22" fill="#3b6b4a" opacity=".8" />
      </svg>
    );
  }

  /* durbar */
  return (
    <svg className={className} viewBox="0 0 600 420" role="img" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#071b17" />
          <stop offset="55%" stopColor="#0d3028" />
          <stop offset="100%" stopColor="#1c0d12" />
        </linearGradient>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffdd97" stopOpacity=".85" />
          <stop offset="45%" stopColor="#e5b65e" stopOpacity=".26" />
          <stop offset="100%" stopColor="#e5b65e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="420" fill={`url(#${uid}-bg)`} />
      {/* hall arches */}
      <g stroke={gold} strokeWidth="1.6" strokeOpacity=".55">
        <path d="M50 420V146c0-42 32-70 74-70s74 28 74 70v274M402 420V146c0-42 32-70 74-70s74 28 74 70v274" />
        <path d="M168 420V138c0-52 46-92 132-92s132 40 132 92v282" />
        <path d="M196 420V150c0-40 38-72 104-72s104 32 104 72v270" strokeOpacity=".3" strokeDasharray="3 6" />
        <path d="M50 190h148M402 190h148M168 196h264" strokeOpacity=".4" />
        <path d="M24 420V120M576 420V120" strokeWidth="3" strokeOpacity=".35" />
      </g>
      {/* chandeliers */}
      {[{ x: 124, y: 96, s: 0.9 }, { x: 300, y: 116, s: 1.25 }, { x: 476, y: 96, s: 0.9 }].map(({ x, y, s }, idx) => (
        <g key={idx} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0-96V0" stroke={gold} strokeWidth="2" />
          <circle cy="112" r="92" fill={`url(#${uid}-halo)`} opacity=".8" />
          <path d="M-46 22c0-22 20-34 46-34s46 12 46 34" stroke={gold} strokeWidth="2" />
          <path d="M-64 34c20 20 42 28 64 28s44-8 64-28" stroke={gold} strokeWidth="2" />
          <path d="M-64 34l-8 28M-32 48l-4 28M0 56v28M32 48l4 28M64 34l8 28" stroke={gold} strokeWidth="1.6" />
          <circle cx="-72" cy="66" r="4" fill="#ffd88f" />
          <circle cx="-36" cy="80" r="4" fill="#ffd88f" />
          <circle cx="0" cy="88" r="4.5" fill="#ffe6ad" />
          <circle cx="36" cy="80" r="4" fill="#ffd88f" />
          <circle cx="72" cy="66" r="4" fill="#ffd88f" />
          <path d="M-30 4v-16M-15 4v-20M0 4v-24M15 4v-20M30 4v-16" stroke={gold} strokeWidth="1.6" />
          <circle cx="-30" cy="-16" r="4" fill="#ffe6ad" />
          <circle cx="-15" cy="-20" r="4" fill="#ffe6ad" />
          <circle cx="0" cy="-24" r="4.5" fill="#ffe6ad" />
          <circle cx="15" cy="-20" r="4" fill="#ffe6ad" />
          <circle cx="30" cy="-16" r="4" fill="#ffe6ad" />
          <path d="M0 88v20" stroke={gold} strokeWidth="1.4" />
          <path d="M0 108l-4 10 4 10 4-10-4-10Z" fill={gold} />
        </g>
      ))}
      {/* floor */}
      <path d="M0 356h600v64H0z" fill="#1b090f" fillOpacity=".85" />
      <path d="M0 356h600" stroke={gold} strokeOpacity=".6" strokeWidth="1.4" />
      <path d="M60 378h180M360 378h180M120 398h360" stroke={gold} strokeOpacity=".22" />
      {[140, 300, 460].map((x, i) => (
        <ellipse key={i} cx={x} cy="370" rx={i === 1 ? 100 : 54} ry="10" fill="#ffdd97" opacity=".12" />
      ))}
      {/* silhouettes of celebrating guests */}
      <g fill="#0b1310" opacity=".85">
        <circle cx="214" cy="322" r="11" /><path d="M196 370c0-26 8-40 18-40s18 14 18 40h-36Z" />
        <circle cx="262" cy="310" r="12" /><path d="M242 370c0-32 8-50 20-50s20 18 20 50h-40Z" />
        <circle cx="344" cy="314" r="11" /><path d="M326 370c0-30 7-46 18-46s18 16 18 46h-36Z" />
        <circle cx="390" cy="324" r="10" /><path d="M374 370c0-24 6-36 16-36s16 12 16 36h-32Z" />
      </g>
      <path d="M300 296l-10 16h20l-10-16Z" fill="#f6d58e" opacity=".9" />
      <path d="M0 24h600" stroke={gold} strokeOpacity=".2" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Blessing token icons                                               */
/* ------------------------------------------------------------------ */

export function TokenIcon({ id, className }: { id: TokenId; className?: string }) {
  const common = {
    className,
    viewBox: '0 0 64 64',
    'aria-hidden': true,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  if (id === 'shakha') {
    return (
      <svg {...common}>
        <path d="M20 50c-8-8-9-22-1-32 8-10 24-11 32-3 7 7 7 19-1 25-7 5-17 4-21-3-3-6-1-13 5-15 4-2 9 0 10 4 1 3-1 6-4 6-2 0-4-1-4-3" />
        <path d="M16 46c4 6 12 8 20 6M44 50c6-6 8-14 6-22" />
        <path d="M30 14c2-4 6-6 10-6" />
        <circle cx="49" cy="43" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="52" cy="49" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'sindoor') {
    return (
      <svg {...common}>
        <path d="M14 38c0-12 8-20 18-20s18 8 18 20l-4 14H18l-4-14Z" />
        <path d="M22 20c2-6 7-10 10-10s8 4 10 10" />
        <path d="M14 38h36M20 46h24" strokeOpacity=".7" />
        <path d="M32 9c0-3 2-5 4-5M32 9c0-3-2-5-4-5" />
        <path d="M48 30c4-4 8-4 10 0s0 8-4 8" />
        <circle cx="25" cy="42" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="32" cy="42" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="39" cy="42" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'diya') {
    return (
      <svg {...common}>
        <path d="M10 38c6 12 36 12 44 0-6 8-38 8-44 0Z" />
        <path d="M6 38c8-6 44-6 52 0-8 6-44 6-52 0Z" />
        <path d="M22 44h20l-8 8h-4l-8-8Z" />
        <path d="M32 36c-8-6-4-16 0-26 4 8 8 12 6 18-1 4-3 6-6 8Z" />
        <path d="M35 16l4-6M29 14l-4-6M44 14l2-6M18 16l-3-5" strokeOpacity=".65" />
      </svg>
    );
  }
  if (id === 'fish') {
    return (
      <svg {...common}>
        <path d="M10 30c8-12 24-12 34 0-10 12-26 12-34 0Z" />
        <path d="M44 30l10-8v16l-10-8Z" />
        <circle cx="20" cy="28" r="1.6" fill="currentColor" stroke="none" />
        <path d="M24 38c4 8 14 12 24 8-4 8-16 12-26 6" />
        <path d="M50 42l8-4-2 12-8-2" />
        <path d="M30 22c2 2 2 4 0 6M36 23c2 2 2 4 0 6" strokeOpacity=".6" />
      </svg>
    );
  }
  if (id === 'paan') {
    return (
      <svg {...common}>
        <path d="M32 54C18 44 8 30 14 18c5-9 16-6 18 4 2-10 13-13 18-4 6 12-4 26-18 36Z" />
        <path d="M32 22v32M32 28c-5-1-9-4-12-8M32 28c5-1 9-4 12-8M32 40c-5-1-9-3-12-6M32 40c5-1 9-3 12-6" strokeOpacity=".7" />
        <path d="M26 52l6 4 6-4" strokeOpacity=".7" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M32 52c-10-8-12-20-4-28 3-3 7-4 10-3" />
      <path d="M32 52c10-8 12-20 4-28-3-3-7-4-10-3" />
      <path d="M32 50c-6-10-4-22 0-32 4 10 6 22 0 32Z" />
      <path d="M32 56c-12 0-24-4-28-12 8-2 14-2 20 2M32 56c12 0 24-4 28-12-8-2-14-2-20 2" />
      <path d="M10 48c8-6 18-8 28-6M54 48c-8-6-18-8-28-6" strokeOpacity=".7" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Royal thali illustration                                           */
/* ------------------------------------------------------------------ */

export function ThaliArt({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg className={className} viewBox="0 0 420 420" aria-hidden="true" fill="none">
      <defs>
        <radialGradient id={`${uid}-plate`} cx="42%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#f4dfa8" />
          <stop offset="45%" stopColor="#c9a24b" />
          <stop offset="100%" stopColor="#6f4e1d" />
        </radialGradient>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e5c57a" stopOpacity=".3" />
          <stop offset="100%" stopColor="#e5c57a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="210" r="200" fill={`url(#${uid}-halo)`} />
      <circle cx="210" cy="210" r="170" fill="#1c090f" opacity=".4" />
      <circle cx="210" cy="204" r="164" fill={`url(#${uid}-plate)`} />
      <circle cx="210" cy="204" r="154" stroke="#5a3d16" strokeWidth="2" strokeDasharray="2 7" />
      <circle cx="210" cy="204" r="140" stroke="#f8e7bd" strokeWidth="2" strokeOpacity=".7" />
      <circle cx="210" cy="204" r="128" stroke="#6f4e1d" strokeWidth="1.4" />
      {/* leaf liner */}
      <path d="M210 78c74 0 126 54 126 126s-52 126-126 126-126-54-126-126S136 78 210 78Z" fill="#1f4a39" stroke="#e5c57a" strokeWidth="1.6" />
      <path d="M210 86v236M96 196h228" stroke="#e5c57a" strokeWidth="1" strokeOpacity=".3" />
      {/* rice mound */}
      <path d="M156 182c6-28 32-42 56-42s48 14 54 42c-12 18-96 18-110 0Z" fill="#fff7e6" stroke="#d8c39f" strokeWidth="1.4" />
      {[[180, 164], [196, 156], [214, 160], [230, 170], [200, 174], [222, 180], [244, 174], [172, 178]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y}l6-3`} stroke="#c9a24b" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <circle cx="208" cy="144" r="7" fill="#c9a24b" />
      {/* bowls */}
      {[
        { cx: 136, cy: 214, r: 34, fill: '#b3401f', sw: 'gold' },
        { cx: 284, cy: 214, r: 34, fill: '#d9a43a', sw: 'gold' },
        { cx: 210, cy: 292, r: 36, fill: '#f0e3c6', sw: 'gold' },
        { cx: 210, cy: 132, r: 0, fill: 'none', sw: 'none' },
      ].filter((b) => b.r > 0).map((b, i) => (
        <g key={i}>
          <circle cx={b.cx} cy={b.cy + 4} r={b.r + 5} fill="#5c3b15" />
          <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} stroke="#e5c57a" strokeWidth="2.5" />
          <circle cx={b.cx} cy={b.cy} r={b.r - 7} stroke="#fff3d5" strokeWidth="1" strokeOpacity=".5" />
          {i === 0 && (
            <>
              <path d={`M${b.cx - 18} ${b.cy}q18-16 36 0q-18 12-36 0Z`} fill="#f3b06a" />
              <path d={`M${b.cx + 18} ${b.cy}l10-7v14l-10-7Z`} fill="#f3b06a" />
            </>
          )}
          {i === 1 && (
            <>
              <circle cx={b.cx - 8} cy={b.cy - 4} r="10" fill="#fff2cf" />
              <circle cx={b.cx + 10} cy={b.cy + 6} r="9" fill="#f8e2ad" />
              <path d={`M${b.cx - 16} ${b.cy + 12}q16 8 32 0`} stroke="#8a5a20" strokeWidth="1.6" />
            </>
          )}
          {i === 2 && (
            <>
              <circle cx={b.cx - 10} cy={b.cy - 4} r="9" fill="#fffaf0" />
              <circle cx={b.cx + 11} cy={b.cy + 2} r="8" fill="#f2d18a" />
              <circle cx={b.cx - 4} cy={b.cy + 12} r="7" fill="#f7e7c4" />
            </>
          )}
        </g>
      ))}
      {/* luchi */}
      <g>
        <ellipse cx="328" cy="298" rx="38" ry="28" fill="#e8b75a" stroke="#f8e3ab" strokeWidth="2" />
        <ellipse cx="328" cy="294" rx="28" ry="19" fill="#f6d48b" />
        <path d="M310 294c8-8 28-10 38 0M316 286c8-4 20-5 28 0" stroke="#c08a34" strokeWidth="1.4" />
      </g>
      <g>
        <ellipse cx="278" cy="320" rx="34" ry="24" fill="#dfa84a" stroke="#f8e3ab" strokeWidth="2" />
        <ellipse cx="278" cy="317" rx="24" ry="16" fill="#f4cf84" />
      </g>
      {/* dessert bowl */}
      <g>
        <circle cx="92" cy="296" r="30" fill="#5c3b15" />
        <circle cx="92" cy="292" r="28" fill="#7c1f2e" stroke="#e5c57a" strokeWidth="2.4" />
        <circle cx="92" cy="292" r="18" fill="#a83243" />
        <circle cx="86" cy="286" r="5" fill="#f3d58f" />
        <circle cx="99" cy="294" r="4" fill="#f3d58f" />
      </g>
      {/* marigolds on rim */}
      {[[106, 112], [316, 108], [330, 250], [96, 236]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="10" fill="#f0a43c" />
          <circle r="5.5" fill="#f8ce78" />
          <circle r="2" fill="#c9771d" />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Illustrated route map                                              */
/* ------------------------------------------------------------------ */

export function MapArt({
  labels,
  className,
  ariaLabel,
  chip,
  north,
}: {
  labels: { palace: string; station: string; airport: string; town: string; river: string };
  className?: string;
  ariaLabel: string;
  chip: string;
  north: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg className={className} viewBox="0 0 600 460" role="img" aria-label={ariaLabel}>
      <defs>
        <linearGradient id={`${uid}-paper`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbf4e5" />
          <stop offset="100%" stopColor="#ecdfc6" />
        </linearGradient>
        <pattern id={`${uid}-dots`} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#8f6c28" opacity=".18" />
        </pattern>
      </defs>
      <rect width="600" height="460" rx="10" fill={`url(#${uid}-paper)`} />
      <rect width="600" height="460" rx="10" fill={`url(#${uid}-dots)`} />
      <rect x="12" y="12" width="576" height="436" rx="8" fill="none" stroke="#b08a43" strokeOpacity=".5" strokeWidth="1.2" />
      <rect x="20" y="20" width="560" height="420" rx="6" fill="none" stroke="#b08a43" strokeOpacity=".25" strokeWidth="1" strokeDasharray="3 6" />

      {/* fields / parks */}
      <path d="M60 320c40-50 130-48 170 6 24 32-10 84-64 86-66 2-132-42-106-92Z" fill="#2c5c46" fillOpacity=".12" />
      <path d="M430 360c34-38 110-30 128 10 12 30-14 52-56 52-48 0-94-28-72-62Z" fill="#2c5c46" fillOpacity=".1" />
      <path d="M390 70c36-28 108-18 120 24 10 34-22 56-66 56-52 0-82-46-54-80Z" fill="#c9a24b" fillOpacity=".12" />

      {/* river */}
      <path d="M520 0c-30 70-90 104-80 170 10 64 62 92 46 150-12 44-62 66-84 140" stroke="#3e7d86" strokeWidth="22" strokeOpacity=".32" fill="none" strokeLinecap="round" />
      <path d="M520 0c-30 70-90 104-80 170 10 64 62 92 46 150-12 44-62 66-84 140" stroke="#2c6670" strokeWidth="1.6" strokeDasharray="8 10" fill="none" opacity=".55" />

      {/* roads */}
      <path d="M58 380C130 360 190 330 240 292c60-46 76-110 104-156 16-26 42-42 70-52" stroke="#b08a43" strokeWidth="1.4" strokeOpacity=".45" fill="none" />
      <path d="M86 372C150 352 206 322 248 286c56-42 80-104 108-148 14-22 34-36 58-46" stroke="#7c1f2e" strokeWidth="2.6" strokeDasharray="9 9" fill="none" />
      <path d="M448 356c-44-40-90-58-136-68-52-12-88-28-118-58" stroke="#b08a43" strokeWidth="1.4" strokeOpacity=".45" fill="none" />
      <path d="M462 346c-40-34-84-50-126-60-54-12-98-30-132-62" stroke="#7c1f2e" strokeWidth="2.2" strokeDasharray="8 8" fill="none" />
      <path d="M120 246c60-16 112-14 160-4 58 12 110 18 166 4" stroke="#8a6a35" strokeWidth="1.8" fill="none" strokeOpacity=".45" />

      {/* palace marker */}
      <g transform="translate(372 108)">
        <circle r="62" fill="#7c1f2e" fillOpacity=".08" />
        <circle r="46" fill="#f7efe1" stroke="#b08a43" strokeWidth="1.3" />
        <g fill="#7c1f2e" stroke="#8f6c28" strokeWidth="1">
          <path d="M-28 20V0h56v20Z" />
          <path d="M-14 0c0-16 8-22 14-28 6 6 14 12 14 28" fill="#a51c24" />
          <path d="M-28 2c0-10 6-14 10-18 4 4 10 8 10 18M8 2c0-10 6-14 10-18 4 4 10 8 10 18" fill="#7c1f2e" />
          <path d="M0-28v-8M-5-32c3-5 7-5 10 0" fill="none" stroke="#8f6c28" strokeWidth="1.4" />
          <path d="M-20 20v-8c0-5 4-7 6-8 2 1 6 3 6 8v8M-2 20v-8c0-5 4-7 6-8 2 1 6 3 6 8v8" fill="#f7efe1" />
        </g>
        <text x="0" y="78" textAnchor="middle" className="map-label map-label--strong">
          {labels.palace}
        </text>
      </g>

      {/* station marker */}
      <g transform="translate(100 372)">
        <circle r="22" fill="#f7efe1" stroke="#b08a43" strokeWidth="1.3" />
        <g fill="none" stroke="#7c1f2e" strokeWidth="1.7" strokeLinecap="round">
          <rect x="-10" y="-8" width="20" height="13" rx="3" />
          <path d="M-10-1h20M-5 5l-4 5M5 5l4 5M-6-3h3M3-3h3" />
        </g>
        <text x="0" y="42" textAnchor="middle" className="map-label">
          {labels.station}
        </text>
      </g>

      {/* airport marker */}
      <g transform="translate(480 340)">
        <circle r="22" fill="#f7efe1" stroke="#b08a43" strokeWidth="1.3" />
        <path d="M0-11l3 8 9 3-9 3-3 8-3-8-9-3 9-3 3-8Z" fill="none" stroke="#7c1f2e" strokeWidth="1.5" transform="rotate(40)" />
        <path d="M-10 4l20-8" stroke="#7c1f2e" strokeWidth="1.5" strokeLinecap="round" />
        <text x="0" y="42" textAnchor="middle" className="map-label">
          {labels.airport}
        </text>
      </g>

      {/* town marker */}
      <g transform="translate(250 244)">
        <circle r="6" fill="#b08a43" />
        <circle r="12" fill="none" stroke="#b08a43" strokeWidth="1" strokeDasharray="2 4" />
        <text x="0" y="-22" textAnchor="middle" className="map-label map-label--soft">
          {labels.town}
        </text>
      </g>

      <text x="506" y="146" className="map-label map-label--river" textAnchor="middle" transform="rotate(78 506 146)">
        {labels.river}
      </text>

      {/* compass */}
      <g transform="translate(72 88)">
        <circle r="30" fill="#fbf4e5" stroke="#b08a43" strokeWidth="1" />
        <circle r="23" fill="none" stroke="#b08a43" strokeWidth=".8" strokeDasharray="1.5 4" />
        <path d="M0-22L6 0 0 22-6 0Z" fill="#7c1f2e" />
        <path d="M0-22L6 0H-6Z" fill="#c9a24b" />
        <path d="M-22 0H22" stroke="#b08a43" strokeWidth=".8" />
        <text x="0" y="-36" textAnchor="middle" className="map-label map-label--soft">{north}</text>
      </g>

      {/* distance chip */}
      <g transform="translate(330 392)">
        <rect x="-104" y="-17" width="208" height="34" rx="17" fill="#2a0711" />
        <text x="0" y="5" textAnchor="middle" className="map-chip-text">
          {chip}
        </text>
      </g>
    </svg>
  );
}
