import React from "react";

/**
 * Edge-to-edge Mango Leaf & Marigold Garland Thoranam
 */
export function MangoMarigoldToran({ className = "" }: { className?: string }) {
  const loops = Array.from({ length: 12 });
  return (
    <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="w-full h-14 sm:h-20 md:h-24 block"
      >
        <defs>
          <linearGradient id="marigoldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="55%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
          <linearGradient id="leafGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#14532D" />
          </linearGradient>
        </defs>

        {/* Top silk crimson braided cord */}
        <rect x="0" y="0" width="1440" height="8" fill="#9F1239" />
        <rect x="0" y="8" width="1440" height="3" fill="#FBBF24" />

        {loops.map((_, i) => {
          const x0 = i * 120;
          const mid = x0 + 60;
          return (
            <g key={i}>
              {/* Draped Marigold Swag */}
              <path
                d={`M ${x0} 10 Q ${mid} 76 ${x0 + 120} 10`}
                fill="none"
                stroke="url(#marigoldGrad)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d={`M ${x0} 10 Q ${mid} 76 ${x0 + 120} 10`}
                fill="none"
                stroke="#FEF08A"
                strokeWidth="2.5"
                strokeDasharray="3 11"
                strokeLinecap="round"
              />
              {/* Mango leaves hanging along the top line */}
              <path
                d={`M ${x0 + 24} 11 C ${x0 + 14} 32 ${x0 + 18} 48 ${x0 + 24} 58 C ${x0 + 30} 48 ${x0 + 34} 32 ${x0 + 24} 11 Z`}
                fill="url(#leafGrad)"
              />
              <path
                d={`M ${x0 + 96} 11 C ${x0 + 86} 32 ${x0 + 90} 48 ${x0 + 96} 58 C ${x0 + 102} 48 ${x0 + 106} 32 ${x0 + 96} 11 Z`}
                fill="url(#leafGrad)"
              />
              {/* Center Jasmine & Kumkum tassel drop */}
              <line x1={mid} y1="43" x2={mid} y2="76" stroke="#FEF9C3" strokeWidth="3" />
              <circle cx={mid} cy="45" r="9" fill="#F59E0B" />
              <circle cx={mid} cy="45" r="4.5" fill="#FEF08A" />
              <circle cx={mid} cy="62" r="5" fill="#FFFBEB" />
              <circle cx={mid} cy="76" r="6" fill="#B91C1C" />
              <circle cx={mid} cy="86" r="3.5" fill="#FBBF24" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Glowing Brass Kuthuvilakku (South Indian Oil Lamp) Illustration
 */
export function KuthuvilakkuIllustration({ className = "w-20 h-44" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 260" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brassBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="38%" stopColor="#FDE047" />
          <stop offset="65%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>

      {/* Halo glow */}
      <circle cx="60" cy="46" r="42" fill="url(#lampGlow)" />

      {/* Flames */}
      <path
        d="M60 12 C67 24 70 34 60 44 C50 34 53 24 60 12 Z"
        fill="#FEF08A"
        className="animate-pulse"
      />
      <path
        d="M60 22 C64 30 65 36 60 42 C55 36 56 30 60 22 Z"
        fill="#F97316"
      />
      {/* Side flames */}
      <path d="M32 42 C36 49 37 55 32 60 C27 55 28 49 32 42 Z" fill="#FDE047" />
      <path d="M88 42 C92 49 93 55 88 60 C83 55 84 49 88 42 Z" fill="#FDE047" />

      {/* Top Kalash Finial */}
      <path d="M60 40 L65 56 L55 56 Z" fill="url(#brassBody)" />
      <circle cx="60" cy="58" r="5" fill="url(#brassBody)" />

      {/* Five-wick Oil Bowl */}
      <path
        d="M24 60 Q60 76 96 60 L84 74 Q60 82 36 74 Z"
        fill="url(#brassBody)"
      />
      <ellipse cx="60" cy="60" rx="34" ry="6" fill="#92400E" />

      {/* Jasmine garland draped around stem */}
      <path
        d="M46 92 Q60 108 74 92"
        stroke="#FFFBEB"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="1 6"
      />
      <path
        d="M44 102 Q60 120 76 102"
        stroke="#F97316"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="1 6"
      />

      {/* Turned Brass Pillar Stem */}
      <path
        d="M52 74 L68 74 L64 96 L70 112 L62 126 L68 152 L63 188 L76 212 L44 212 L57 188 L52 152 L58 126 L50 112 L56 96 Z"
        fill="url(#brassBody)"
      />
      {/* Stem decorative rings */}
      <ellipse cx="60" cy="112" rx="12" ry="3.5" fill="#FDE047" />
      <ellipse cx="60" cy="152" rx="11" ry="3.5" fill="#FDE047" />
      <ellipse cx="60" cy="188" rx="10" ry="3.5" fill="#FDE047" />

      {/* Tiered Pedestal Base */}
      <path d="M32 212 L88 212 L98 228 L22 228 Z" fill="url(#brassBody)" />
      <rect x="16" y="228" width="88" height="8" rx="4" fill="#92400E" />
      <rect x="26" y="236" width="68" height="4" rx="2" fill="#FBBF24" opacity="0.6" />
    </svg>
  );
}

/**
 * Lotus Kolam Mandala Divider
 */
export function KolamLotusDivider({
  color = "#FBBF24",
  accent = "#B91C1C",
  className = "",
}: {
  color?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-4 my-2 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[180px]" style={{ background: `linear-gradient(90deg, transparent, ${color})` }} />
      <svg viewBox="0 0 120 48" className="w-24 h-10 shrink-0" fill="none">
        {/* Outer Kolam dots */}
        <circle cx="14" cy="24" r="2.5" fill={color} />
        <circle cx="26" cy="24" r="3" fill={accent} />
        <circle cx="94" cy="24" r="3" fill={accent} />
        <circle cx="106" cy="24" r="2.5" fill={color} />
        {/* Lotus petals */}
        <path
          d="M60 6 C66 15 66 24 60 32 C54 24 54 15 60 6 Z"
          fill={accent}
          stroke={color}
          strokeWidth="1.5"
        />
        <path
          d="M60 32 C68 20 77 16 83 18 C79 27 71 32 60 32 Z"
          fill={color}
          fillOpacity="0.85"
        />
        <path
          d="M60 32 C52 20 43 16 37 18 C41 27 49 32 60 32 Z"
          fill={color}
          fillOpacity="0.85"
        />
        <path d="M40 36 Q60 44 80 36" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="60" cy="40" r="2.2" fill={accent} />
      </svg>
      <div className="h-px flex-1 max-w-[180px]" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
    </div>
  );
}

/**
 * Ceremony-specific Folk & Temple Spot Illustrations
 */
export function CeremonyMotifIllustration({
  motif,
  className = "w-24 h-24",
}: {
  motif: "haldi" | "mehendi" | "muhurtham" | "virundhu";
  className?: string;
}) {
  if (motif === "haldi") {
    return (
      <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
        {/* Brass Uruli Bowl with Turmeric & Marigolds */}
        <circle cx="60" cy="60" r="54" stroke="#FEF08A" strokeWidth="1.2" strokeDasharray="4 5" opacity="0.55" />
        <ellipse cx="60" cy="62" rx="34" ry="11" fill="#FDE047" />
        <path d="M26 62 Q60 98 94 62 L84 82 Q60 96 36 82 Z" fill="#D97706" />
        <path d="M36 62 Q60 44 84 62 Z" fill="#FACC15" />
        {/* Floating Lotus & Marigold blossoms */}
        <circle cx="46" cy="59" r="7" fill="#F97316" />
        <circle cx="46" cy="59" r="3" fill="#FEF08A" />
        <circle cx="74" cy="59" r="7" fill="#EA580C" />
        <circle cx="74" cy="59" r="3" fill="#FEF08A" />
        <path d="M60 36 C65 44 65 52 60 58 C55 52 55 44 60 36 Z" fill="#FB7185" />
        <path d="M60 58 C67 50 73 48 77 50 C74 56 68 58 60 58 Z" fill="#FDA4AF" />
        <path d="M60 58 C53 50 47 48 43 50 C46 56 52 58 60 58 Z" fill="#FDA4AF" />
        {/* Mango leaves */}
        <path d="M22 50 C30 52 34 58 32 64 C25 61 21 56 22 50 Z" fill="#22C55E" />
        <path d="M98 50 C90 52 86 58 88 64 C95 61 99 56 98 50 Z" fill="#22C55E" />
      </svg>
    );
  }

  if (motif === "mehendi") {
    return (
      <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
        {/* Intricate Mandala + Nadaswaram */}
        <circle cx="60" cy="60" r="52" stroke="#FDE047" strokeWidth="1.2" strokeDasharray="3 6" opacity="0.55" />
        <circle cx="60" cy="60" r="34" stroke="#A7F3D0" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="18" stroke="#FBBF24" strokeWidth="1.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 60 60)`}>
            <path d="M60 22 C65 30 65 38 60 44 C55 38 55 30 60 22 Z" fill="#FDE047" fillOpacity="0.85" />
            <circle cx="60" cy="16" r="2.4" fill="#FCA5A5" />
          </g>
        ))}
        <circle cx="60" cy="60" r="7" fill="#DC2626" stroke="#FEF08A" strokeWidth="2" />
      </svg>
    );
  }

  if (motif === "muhurtham") {
    return (
      <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
        {/* Sacred Coconut Kalash & Havan Flames */}
        <circle cx="60" cy="60" r="54" stroke="#FEF08A" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.6" />
        {/* Mango leaves crown */}
        <path d="M60 20 C66 34 65 44 60 52 C55 44 54 34 60 20 Z" fill="#22C55E" />
        <path d="M40 28 C50 34 54 44 52 52 C44 46 39 38 40 28 Z" fill="#16A34A" />
        <path d="M80 28 C70 34 66 44 68 52 C76 46 81 38 80 28 Z" fill="#16A34A" />
        {/* Coconut */}
        <circle cx="60" cy="52" r="13" fill="#78350F" stroke="#FBBF24" strokeWidth="1.5" />
        {/* Copper Kalash Pot */}
        <path d="M44 58 L76 58 L82 82 Q60 100 38 82 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.5" />
        {/* Sacred Swastik / Tilak mark */}
        <circle cx="60" cy="76" r="4" fill="#DC2626" />
        <path d="M44 96 L76 96" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  // virundhu: Temple Bells & Lotus Feast
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="54" stroke="#FDE047" strokeWidth="1.3" strokeDasharray="5 4" opacity="0.6" />
      {/* Banana leaf arc */}
      <path d="M22 72 Q60 44 98 72 Q60 96 22 72 Z" fill="#16A34A" stroke="#FEF08A" strokeWidth="1.5" />
      <path d="M24 72 L96 72" stroke="#86EFAC" strokeWidth="1.2" />
      {/* Twin Temple Bells above */}
      <path d="M46 26 L46 34 M40 48 C40 38 52 38 52 48 L56 54 L36 54 Z" fill="#FBBF24" />
      <circle cx="46" cy="56" r="2.5" fill="#FEF08A" />
      <path d="M74 26 L74 34 M68 48 C68 38 80 38 80 48 L84 54 L64 54 Z" fill="#FBBF24" />
      <circle cx="74" cy="56" r="2.5" fill="#FEF08A" />
      {/* Payasam katori dots */}
      <circle cx="44" cy="68" r="5" fill="#FEF9C3" />
      <circle cx="60" cy="66" r="6" fill="#F97316" />
      <circle cx="76" cy="68" r="5" fill="#FEF08A" />
    </svg>
  );
}

/**
 * South Indian Temple Gopuram Silhouette Skyline
 */
export function TempleGopuramSkyline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 180"
      preserveAspectRatio="xMidYMax slice"
      className={`w-full pointer-events-none select-none ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      {/* Left Mandapam */}
      <path d="M0 180 L0 130 L40 130 L50 112 L90 112 L100 130 L210 130 L210 180 Z" opacity="0.22" />
      {/* Center Gopuram */}
      <path
        d="M450 180 L470 130 L485 130 L495 102 L510 102 L520 76 L536 76 L544 52 L562 52 L572 32 L588 32 L600 12 L612 32 L628 32 L638 52 L656 52 L664 76 L680 76 L690 102 L705 102 L715 130 L730 130 L750 180 Z"
        opacity="0.28"
      />
      {/* Gopuram Kalasams */}
      <circle cx="600" cy="8" r="4" opacity="0.45" />
      <circle cx="574" cy="27" r="3" opacity="0.4" />
      <circle cx="626" cy="27" r="3" opacity="0.4" />
      {/* Right Mandapam */}
      <path d="M990 180 L990 130 L1100 130 L1110 112 L1150 112 L1160 130 L1200 130 L1200 180 Z" opacity="0.22" />
      {/* Ground line */}
      <rect x="0" y="175" width="1200" height="5" opacity="0.35" />
    </svg>
  );
}

/**
 * Flowing Wavy Silk-Zari Section Transition
 */
export function SilkWaveTransition({
  topColor,
  bottomColor,
  zariColor = "#FBBF24",
}: {
  topColor: string;
  bottomColor: string;
  zariColor?: string;
}) {
  return (
    <div style={{ backgroundColor: topColor }} className="w-full overflow-hidden leading-none pointer-events-none select-none" aria-hidden="true">
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-10 sm:h-14 md:h-16 block">
        <path
          d="M0,26 C240,72 480,0 720,34 C960,68 1200,4 1440,36 L1440,72 L0,72 Z"
          fill={bottomColor}
        />
        <path
          d="M0,26 C240,72 480,0 720,34 C960,68 1200,4 1440,36"
          fill="none"
          stroke={zariColor}
          strokeWidth="2.2"
          opacity="0.8"
        />
      </svg>
    </div>
  );
}
