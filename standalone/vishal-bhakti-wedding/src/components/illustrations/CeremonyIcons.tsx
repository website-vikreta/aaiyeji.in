import React from 'react';

/**
 * Ceremony icon family — 96×96 viewBox, shared medallion ring, gold gradient and
 * palette (kumkum #A3262A, marigold #E8892B, leaf #3D5229, teak #23140C).
 * Each icon owns its gradient ids (prefix) so several can render on one page.
 */

interface IconProps {
  className?: string;
  title: string;
}

const Gold: React.FC<{ id: string }> = ({ id }) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stopColor="#F8DE97" />
    <stop offset="0.5" stopColor="#C8933A" />
    <stop offset="1" stopColor="#7E5214" />
  </linearGradient>
);

const Medallion: React.FC = () => (
  <>
    <circle cx="48" cy="48" r="45" fill="#FFF8EA" stroke="#B8893A" strokeOpacity="0.55" strokeWidth="1.2" />
    <circle cx="48" cy="48" r="41" fill="none" stroke="#B8893A" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="1.5 3" />
  </>
);

const Svg: React.FC<IconProps & { children: React.ReactNode }> = ({ className, title, children }) => (
  <svg viewBox="0 0 96 96" className={className} role="img" aria-label={title}>
    <title>{title}</title>
    <Medallion />
    {children}
  </svg>
);

const Leaf: React.FC<{ d: string; rib: string; fill?: string }> = ({ d, rib, fill = '#4E6B30' }) => (
  <>
    <path d={d} fill={fill} stroke="#2E4220" strokeWidth="0.8" />
    <path d={rib} stroke="#A9C27A" strokeWidth="0.7" fill="none" strokeLinecap="round" />
  </>
);

const Marigold: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 5 }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <circle key={i} cx={x + Math.cos(a) * r * 0.6} cy={y + Math.sin(a) * r * 0.6} r={r * 0.55} fill="#E8892B" />;
    })}
    <circle cx={x} cy={y} r={r * 0.55} fill="#F6B43A" />
    <circle cx={x} cy={y} r={r * 0.22} fill="#B4532A" />
  </g>
);

export const RingsIcon: React.FC<Omit<IconProps, 'title'> & { title?: string }> = ({ className, title = 'Engagement rings' }) => (
  <Svg className={className} title={title}>
    <defs>
      <Gold id="ri-g" />
      <linearGradient id="ri-d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#F1DDB0" />
      </linearGradient>
    </defs>
    <circle cx="39" cy="57" r="17" fill="none" stroke="url(#ri-g)" strokeWidth="5" />
    <circle cx="57" cy="57" r="17" fill="none" stroke="url(#ri-g)" strokeWidth="5" />
    {/* re-draw left ring's lower-right arc on top so the rings interlock */}
    <path d="M55.5 62 A17 17 0 0 1 47 72" fill="none" stroke="url(#ri-g)" strokeWidth="5" strokeLinecap="round" />
    {/* setting + diamond */}
    <path d="M52 41 L62 41 L60 37 L54 37 Z" fill="url(#ri-g)" />
    <path d="M57 22 L64 29 L57 38 L50 29 Z" fill="url(#ri-d)" stroke="#B8893A" strokeWidth="1" strokeLinejoin="round" />
    <path d="M50 29 H64 M57 22 L54.5 29 L57 38 L59.5 29 Z" fill="none" stroke="#C9A86A" strokeWidth="0.6" />
    {/* sparkles */}
    <path d="M71 20 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z" fill="#E8B54A" />
    <path d="M42 26 l0.8 2 2 0.8 -2 0.8 -0.8 2 -0.8 -2 -2 -0.8 2 -0.8 Z" fill="#E8B54A" opacity="0.8" />
  </Svg>
);

export const HaldiIcon: React.FC<Omit<IconProps, 'title'> & { title?: string }> = ({ className, title = 'Haldi bowl' }) => (
  <Svg className={className} title={title}>
    <defs>
      <Gold id="ha-g" />
      <radialGradient id="ha-p" cx="0.45" cy="0.35" r="0.7">
        <stop offset="0" stopColor="#FFE680" />
        <stop offset="1" stopColor="#E9A514" />
      </radialGradient>
    </defs>
    <Leaf d="M30 52 C16 44 15 27 24 19 C33 29 35 42 30 52 Z" rib="M24 21 C28 31 30 42 30 51" />
    <Leaf d="M66 52 C80 44 81 27 72 19 C63 29 61 42 66 52 Z" rib="M72 21 C68 31 66 42 66 51" fill="#5E7A3A" />
    {/* turmeric mound */}
    <path d="M27 54 Q48 30 69 54 Z" fill="url(#ha-p)" />
    <path d="M38 45 Q44 40 50 42" stroke="#FFF3B8" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.8" />
    {/* brass bowl */}
    <path d="M17 55 Q48 50 79 55 Q73 78 48 80 Q23 78 17 55 Z" fill="url(#ha-g)" stroke="#6B4210" strokeWidth="1" />
    <ellipse cx="48" cy="55" rx="31" ry="5" fill="#E2B452" stroke="#7A4C12" strokeWidth="0.8" />
    <path d="M24 64 Q48 70 72 64" stroke="#F8DE97" strokeWidth="1" fill="none" opacity="0.7" />
    <path d="M40 80 L56 80 L58 84 L38 84 Z" fill="url(#ha-g)" />
    <Marigold x={61} y={48} r={5} />
  </Svg>
);

export const MandapIcon: React.FC<Omit<IconProps, 'title'> & { title?: string }> = ({ className, title = 'Wedding mandap' }) => (
  <Svg className={className} title={title}>
    <defs>
      <Gold id="ma-g" />
      <radialGradient id="ma-f" cx="0.5" cy="0.7" r="0.6">
        <stop offset="0" stopColor="#FFF8D6" />
        <stop offset="0.5" stopColor="#FFC93C" />
        <stop offset="1" stopColor="#E8641A" />
      </radialGradient>
    </defs>
    {/* finial + dome */}
    <path d="M48 9 L50 15 H46 Z" fill="url(#ma-g)" />
    <circle cx="48" cy="17" r="2.6" fill="url(#ma-g)" />
    <path d="M22 36 Q24 22 48 19 Q72 22 74 36 Z" fill="url(#ma-g)" stroke="#7E5214" strokeWidth="0.8" />
    <rect x="18" y="35" width="60" height="4" rx="1.5" fill="#A3262A" />
    {/* marigold toran scallops */}
    <path d="M20 39 q3.5 6 7 0 q3.5 6 7 0 q3.5 6 7 0 q3.5 6 7 0 q3.5 6 7 0 q3.5 6 7 0 q3.5 6 7 0 q3.5 6 7 0" fill="none" stroke="#E8892B" strokeWidth="2.6" strokeLinecap="round" />
    {/* curtains */}
    <path d="M27 42 Q30 58 37 66 L27 66 Z" fill="#FBEFD8" stroke="#C8933A" strokeWidth="0.8" />
    <path d="M69 42 Q66 58 59 66 L69 66 Z" fill="#FBEFD8" stroke="#C8933A" strokeWidth="0.8" />
    {/* pillars */}
    <rect x="21" y="39" width="6" height="38" rx="1" fill="url(#ma-g)" />
    <rect x="69" y="39" width="6" height="38" rx="1" fill="url(#ma-g)" />
    {/* agni kund + flame */}
    <path d="M48 52 C54 58 55 65 48 70 C41 65 42 58 48 52 Z" fill="url(#ma-f)" />
    <path d="M41 70 H55 L53 76 H43 Z" fill="#A3262A" stroke="#6E1215" strokeWidth="0.8" />
    {/* platform */}
    <rect x="15" y="77" width="66" height="5" rx="1.5" fill="url(#ma-g)" />
  </Svg>
);

export const KalashIcon: React.FC<Omit<IconProps, 'title'> & { title?: string }> = ({ className, title = 'Mangal kalash' }) => (
  <Svg className={className} title={title}>
    <defs>
      <Gold id="ka-g" />
      <radialGradient id="ka-c" cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stopColor="#A9743A" />
        <stop offset="1" stopColor="#5A3412" />
      </radialGradient>
    </defs>
    {/* mango leaves fanning from the mouth */}
    <Leaf d="M40 38 C28 36 20 28 20 22 C30 22 38 28 40 38 Z" rib="M21 23 C30 26 37 32 40 37" />
    <Leaf d="M56 38 C68 36 76 28 76 22 C66 22 58 28 56 38 Z" rib="M75 23 C66 26 59 32 56 37" />
    <Leaf d="M43 36 C36 30 34 20 37 15 C43 20 45 28 43 36 Z" rib="M37 16 C41 22 43 29 43 35" fill="#5E7A3A" />
    <Leaf d="M53 36 C60 30 62 20 59 15 C53 20 51 28 53 36 Z" rib="M59 16 C55 22 53 29 53 35" fill="#5E7A3A" />
    {/* coconut */}
    <ellipse cx="48" cy="30" rx="8" ry="9.5" fill="url(#ka-c)" />
    <path d="M45 21 Q48 16 51 21" stroke="#7A5A2A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    {/* neck + rim */}
    <rect x="39" y="38" width="18" height="6" rx="1.5" fill="url(#ka-g)" />
    <ellipse cx="48" cy="38.5" rx="12" ry="2.6" fill="#E2B452" stroke="#7A4C12" strokeWidth="0.6" />
    {/* body */}
    <path d="M38 44 Q22 52 27 68 Q32 80 48 80 Q64 80 69 68 Q74 52 58 44 Z" fill="url(#ka-g)" stroke="#6B4210" strokeWidth="1" />
    <path d="M29 60 Q48 66 67 60" stroke="#A3262A" strokeWidth="3" fill="none" />
    <circle cx="40" cy="62.5" r="1.2" fill="#FBEFD8" />
    <circle cx="48" cy="63.6" r="1.2" fill="#FBEFD8" />
    <circle cx="56" cy="62.5" r="1.2" fill="#FBEFD8" />
    <path d="M34 52 Q38 48 44 47" stroke="#F8DE97" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.8" />
    <path d="M40 80 H56 L58 84 H38 Z" fill="url(#ka-g)" />
  </Svg>
);

/** Gold double-line arch overlay for a 3:4 portrait window with a semicircular top. */
export const ArchFrame: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 300 400" preserveAspectRatio="none" className={className} aria-hidden="true">
    <defs>
      <Gold id="af-g" />
    </defs>
    <path d="M10 392 V150 A140 140 0 0 1 290 150 V392" fill="none" stroke="url(#af-g)" strokeWidth="3" />
    <path d="M18 384 V150 A132 132 0 0 1 282 150 V384" fill="none" stroke="#F8DE97" strokeOpacity="0.75" strokeWidth="1" />
    {/* keystone lotus */}
    <path d="M150 4 C156 12 156 18 150 24 C144 18 144 12 150 4 Z" fill="#D9798A" stroke="#A3262A" strokeWidth="0.8" />
    <path d="M150 24 C141 22 136 15 136 11 C143 12 148 16 150 24 Z M150 24 C159 22 164 15 164 11 C157 12 152 16 150 24 Z" fill="#E9A0AC" stroke="#A3262A" strokeWidth="0.8" />
    {/* bottom corner rosettes */}
    {[18, 282].map((x) => (
      <g key={x}>
        <circle cx={x} cy="384" r="6" fill="url(#af-g)" />
        <circle cx={x} cy="384" r="2.4" fill="#A3262A" />
      </g>
    ))}
  </svg>
);
