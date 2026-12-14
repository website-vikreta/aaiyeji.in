import React from "react";

/** Subtle diamond-and-lotus hairline divider matching the storybook rhythm */
export function OrnamentalDivider({ light = false }: { light?: boolean }) {
  const lineClass = light ? "bg-[#C5A36A]/50" : "bg-[#C5A36A]/45";
  return (
    <div
      className="mx-auto my-8 flex max-w-xs items-center justify-center gap-3"
      aria-hidden="true"
    >
      <span className={`h-px flex-1 ${lineClass}`} />
      <svg
        viewBox="0 0 36 24"
        className="h-5 w-8 text-[#C5A36A]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M18 3C15 8 11.5 11 4.5 12C11.5 13 15 16 18 21C21 16 24.5 13 31.5 12C24.5 11 21 8 18 3Z" />
        <circle cx="18" cy="12" r="2.2" fill="currentColor" />
        <circle cx="8.5" cy="12" r="1" fill="currentColor" opacity="0.65" />
        <circle cx="27.5" cy="12" r="1" fill="currentColor" opacity="0.65" />
      </svg>
      <span className={`h-px flex-1 ${lineClass}`} />
    </div>
  );
}

/** Cascading mogra jasmine & dusty rose botanical corner vine */
export function MograVineCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mograPetal" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="68%" stopColor="#F1E8D9" />
          <stop offset="100%" stopColor="#D7C9B4" />
        </radialGradient>
        <radialGradient id="blushBud" cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#E6C7CA" />
          <stop offset="65%" stopColor="#C9A3A7" />
          <stop offset="100%" stopColor="#8E6268" />
        </radialGradient>
      </defs>

      {/* Main sweeping stem */}
      <path
        d="M-8 18 C48 28, 94 56, 132 108 C154 138, 174 166, 206 188"
        stroke="#4D6E5C"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M12 58 C56 74, 86 108, 108 158"
        stroke="#3C5147"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M74 36 C126 32, 168 48, 204 82"
        stroke="#4D6E5C"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Leaves */}
      {[
        { x: 34, y: 24, r: 22 },
        { x: 76, y: 42, r: -18 },
        { x: 118, y: 82, r: 34 },
        { x: 158, y: 132, r: -26 },
        { x: 46, y: 82, r: 52 },
        { x: 92, y: 122, r: -40 },
        { x: 142, y: 46, r: 12 },
        { x: 184, y: 66, r: 30 },
      ].map((leaf, i) => (
        <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r})`}>
          <path
            d="M0 0 C12 -10, 26 -7, 32 0 C26 7, 12 10, 0 0 Z"
            fill={i % 2 === 0 ? "#24473A" : "#355C4C"}
            stroke="#C5A36A"
            strokeWidth="0.45"
            strokeOpacity="0.45"
          />
          <path d="M2 0 L26 0" stroke="#C5A36A" strokeWidth="0.4" opacity="0.4" />
        </g>
      ))}

      {/* Mogra Jasmine blossoms */}
      {[
        { x: 24, y: 38, s: 1 },
        { x: 66, y: 60, s: 0.9 },
        { x: 112, y: 54, s: 1.05 },
        { x: 136, y: 108, s: 0.95 },
        { x: 176, y: 162, s: 0.8 },
        { x: 94, y: 148, s: 0.85 },
        { x: 176, y: 72, s: 0.8 },
      ].map((f, idx) => (
        <g key={idx} transform={`translate(${f.x}, ${f.y}) scale(${f.s})`}>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-8.5"
              rx="4.2"
              ry="7.5"
              fill="url(#mograPetal)"
              transform={`rotate(${deg})`}
              opacity="0.96"
            />
          ))}
          <circle cx="0" cy="0" r="3" fill="#C5A36A" />
        </g>
      ))}

      {/* Blush Rose buds */}
      {[
        { x: 52, y: 20, s: 0.9 },
        { x: 152, y: 90, s: 0.85 },
        { x: 198, y: 184, s: 0.72 },
      ].map((b, i) => (
        <g key={i} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
          <circle cx="0" cy="0" r="8" fill="url(#blushBud)" />
          <path
            d="M-5 -2 C-2 -6, 4 -5, 5 1 C2 5, -4 4, -5 -2 Z"
            fill="#F1D6D8"
            opacity="0.55"
          />
        </g>
      ))}
    </svg>
  );
}

/** Handcrafted royal invitation envelope with emerald botanical liner */
export function EnvelopeIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 390"
      fill="none"
      className={className}
      aria-label="Handcrafted romantic wedding invitation envelope"
    >
      <defs>
        <linearGradient id="envPaper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAF3E6" />
          <stop offset="55%" stopColor="#EFE3CE" />
          <stop offset="100%" stopColor="#DFCEB1" />
        </linearGradient>
        <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5EBDA" />
          <stop offset="100%" stopColor="#E4D3B7" />
        </linearGradient>
        <linearGradient id="envLiner" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#163C31" />
          <stop offset="100%" stopColor="#0B211A" />
        </linearGradient>
        <filter id="envShadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#05110D" floodOpacity="0.6" />
        </filter>
      </defs>

      {/* Soft mogra & rose sprigs behind envelope */}
      <g opacity="0.9">
        <path d="M55 110 C25 80, 22 45, 42 20" stroke="#456756" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="34" cy="60" rx="14" ry="7" transform="rotate(-35 34 60)" fill="#24473A" />
        <ellipse cx="48" cy="40" rx="12" ry="6" transform="rotate(20 48 40)" fill="#315848" />
        <circle cx="42" cy="22" r="9" fill="#F6EFE2" />
        <circle cx="42" cy="22" r="3" fill="#C5A36A" />

        <path d="M505 290 C535 315, 535 348, 515 368" stroke="#456756" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="524" cy="322" rx="14" ry="7" transform="rotate(35 524 322)" fill="#24473A" />
        <circle cx="515" cy="364" r="10" fill="#C9A3A7" />
        <circle cx="515" cy="364" r="4" fill="#E9CBD0" />
      </g>

      {/* Envelope body */}
      <g filter="url(#envShadow)">
        <rect
          x="52"
          y="58"
          width="456"
          height="282"
          rx="14"
          fill="url(#envPaper)"
          stroke="#C5A36A"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />

        {/* Emerald inner liner visible at top */}
        <path
          d="M62 66 L498 66 L280 218 Z"
          fill="url(#envLiner)"
        />
        {/* Gold botanical lattice inside liner */}
        <path
          d="M145 78 Q280 140 415 78 M195 78 Q280 116 365 78"
          stroke="#C5A36A"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />

        {/* Left and right side folds */}
        <path
          d="M52 68 L260 210 L52 332 Z"
          fill="#EBDEC7"
          stroke="#C5A36A"
          strokeWidth="0.8"
          strokeOpacity="0.4"
        />
        <path
          d="M508 68 L300 210 L508 332 Z"
          fill="#E7D8BE"
          stroke="#C5A36A"
          strokeWidth="0.8"
          strokeOpacity="0.4"
        />

        {/* Bottom fold */}
        <path
          d="M52 332 L252 192 C268 180, 292 180, 308 192 L508 332 Z"
          fill="url(#envPaper)"
          stroke="#C5A36A"
          strokeWidth="0.9"
          strokeOpacity="0.5"
        />

        {/* Top triangular flap */}
        <path
          d="M54 62 L280 228 L506 62 Z"
          fill="url(#envFlap)"
          stroke="#C5A36A"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />

        {/* Delicate gold foil border trim on flap */}
        <path
          d="M84 74 L280 212 L476 74"
          stroke="#C5A36A"
          strokeWidth="0.9"
          strokeDasharray="3 4"
          strokeOpacity="0.7"
        />

        {/* Gold silk ribbon bands */}
        <line x1="52" y1="226" x2="508" y2="226" stroke="#C5A36A" strokeWidth="2.5" strokeOpacity="0.55" />
      </g>
    </svg>
  );
}

/** Hero atmospheric twilight garden backdrop */
export function HeroGardenBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyTwilight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E1327" />
          <stop offset="45%" stopColor="#112E26" />
          <stop offset="100%" stopColor="#091C17" />
        </linearGradient>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5E6C8" stopOpacity="0.45" />
          <stop offset="40%" stopColor="#C5A36A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#102D25" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lanternWarm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE4A3" stopOpacity="0.75" />
          <stop offset="45%" stopColor="#C5A36A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#102D25" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#skyTwilight)" />
      <circle cx="1120" cy="180" r="240" fill="url(#moonGlow)" />
      {/* Crescent moon */}
      <path
        d="M1134 128 A38 38 0 1 0 1168 182 A30 30 0 1 1 1134 128 Z"
        fill="#F6E9CE"
        opacity="0.82"
      />

      {/* Distant Peshwa courtyard arcade silhouettes */}
      <g opacity="0.28" fill="#071612">
        <path d="M0 900 L0 440 L1440 440 L1440 900 Z" />
        {[120, 360, 600, 840, 1080, 1320].map((cx) => (
          <path
            key={cx}
            d={`M${cx - 85} 780 L${cx - 85} 560 Q${cx - 85} 480 ${cx} 455 Q${cx + 85} 480 ${cx + 85} 560 L${cx + 85} 780 Z`}
            fill="#14372D"
          />
        ))}
      </g>

      {/* Hanging glowing lanterns across courtyard */}
      {[
        { x: 180, y: 210, l: 110 },
        { x: 390, y: 150, l: 75 },
        { x: 720, y: 140, l: 65 },
        { x: 1030, y: 175, l: 90 },
        { x: 1270, y: 230, l: 125 },
      ].map((lan, idx) => (
        <g key={idx}>
          <line x1={lan.x} y1="0" x2={lan.x} y2={lan.y} stroke="#C5A36A" strokeWidth="1" opacity="0.45" />
          <circle cx={lan.x} cy={lan.y + 18} r="75" fill="url(#lanternWarm)" />
          <path
            d={`M${lan.x - 10} ${lan.y + 4} L${lan.x + 10} ${lan.y + 4} L${lan.x + 13} ${lan.y + 26} L${lan.x} ${lan.y + 34} L${lan.x - 13} ${lan.y + 26} Z`}
            fill="#F6D186"
            stroke="#C5A36A"
            strokeWidth="1"
            opacity="0.85"
          />
        </g>
      ))}

      {/* Delicate starry motes */}
      {[
        [140, 110], [280, 85], [470, 120], [640, 75], [850, 95],
        [980, 140], [1220, 88], [1340, 155], [520, 290], [910, 270],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 1.8 : 1.2} fill="#F1E8D9" opacity="0.55" />
      ))}
    </svg>
  );
}

/** Carved Peshwa Peacock Arch + Romantic Couple Illustration */
export function HeroCoupleArchArtwork({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 580"
      fill="none"
      className={className}
      aria-label="Meera and Siddharth beneath a carved Peshwa peacock arch"
    >
      <defs>
        <linearGradient id="archBackdrop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#281834" />
          <stop offset="52%" stopColor="#13342B" />
          <stop offset="100%" stopColor="#0C221C" />
        </linearGradient>
        <linearGradient id="goldFiligree" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6CA94" />
          <stop offset="50%" stopColor="#C5A36A" />
          <stop offset="100%" stopColor="#9A7842" />
        </linearGradient>
        <linearGradient id="paithaniEmerald" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B5644" />
          <stop offset="100%" stopColor="#0E3429" />
        </linearGradient>
        <linearGradient id="ivorySherwani" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7EFE1" />
          <stop offset="100%" stopColor="#DDD0B8" />
        </linearGradient>
        <linearGradient id="plumShawl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5D2645" />
          <stop offset="100%" stopColor="#311528" />
        </linearGradient>
        <radialGradient id="haloCouple" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#C5A36A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#102D25" stopOpacity="0" />
        </radialGradient>
        <clipPath id="archClip">
          <path d="M52 540 L52 215 C52 135, 130 78, 230 48 C330 78, 408 135, 408 215 L408 540 Z" />
        </clipPath>
      </defs>

      {/* Outer carved arch silhouette */}
      <path
        d="M38 556 L38 212 C38 122, 122 60, 230 24 C338 60, 422 122, 422 212 L422 556 Z"
        fill="#0D251E"
        stroke="url(#goldFiligree)"
        strokeWidth="2.5"
      />
      <path
        d="M52 540 L52 215 C52 135, 130 78, 230 48 C330 78, 408 135, 408 215 L408 540 Z"
        fill="url(#archBackdrop)"
        stroke="url(#goldFiligree)"
        strokeWidth="1.4"
        strokeOpacity="0.8"
      />

      {/* Inside clipped arch scene */}
      <g clipPath="url(#archClip)">
        <circle cx="230" cy="285" r="190" fill="url(#haloCouple)" />

        {/* Cascading mogra floral garlands from upper arch */}
        {[92, 126, 162, 298, 334, 368].map((x, idx) => {
          const len = idx === 0 || idx === 5 ? 115 : idx === 1 || idx === 4 ? 90 : 68;
          return (
            <g key={x}>
              <line x1={x} y1="65" x2={x} y2={65 + len} stroke="#4C6F5D" strokeWidth="1.4" />
              {Array.from({ length: Math.floor(len / 18) }).map((_, j) => (
                <circle
                  key={j}
                  cx={x + (j % 2 === 0 ? -2 : 2)}
                  cy={82 + j * 18}
                  r="5.2"
                  fill={j === Math.floor(len / 18) - 1 ? "#C9A3A7" : "#F5EDE0"}
                />
              ))}
            </g>
          );
        })}

        {/* Romantic Couple Standing Close Together */}
        {/* Groom (Siddharth) - Right */}
        <g transform="translate(268, 200)">
          {/* Shadow & Sherwani body */}
          <path
            d="M-36 112 C-34 86, -18 74, 0 74 C22 74, 38 88, 44 118 L54 345 L-46 345 Z"
            fill="url(#ivorySherwani)"
            stroke="#C5A36A"
            strokeWidth="1"
          />
          {/* Gold button placket */}
          <line x1="2" y1="84" x2="2" y2="230" stroke="#C5A36A" strokeWidth="1.4" />
          {[100, 122, 144, 166, 188].map((y) => (
            <circle key={y} cx="2" cy={y} r="2.2" fill="#C5A36A" />
          ))}
          {/* Plum & Gold Dupatta Shawl */}
          <path
            d="M-24 76 C-12 115, 16 142, 42 154 L46 218 C12 200, -18 164, -34 106 Z"
            fill="url(#plumShawl)"
            stroke="#C5A36A"
            strokeWidth="0.9"
          />
          {/* Pearl Mala */}
          <path d="M-14 78 Q2 118 18 78" stroke="#FAF3E6" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M-18 82 Q2 132 22 82" stroke="#E8DEC9" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Neck & Face */}
          <rect x="-8" y="54" width="16" height="22" rx="6" fill="#C99672" />
          <ellipse cx="0" cy="40" rx="19" ry="23" fill="#D4A17E" />
          {/* Gentle brow & beard trim */}
          <path d="M-16 44 Q0 66 16 44" stroke="#2D1E17" strokeWidth="2.6" strokeLinecap="round" opacity="0.65" />
          {/* Peshwa Pheta Turban */}
          <path
            d="M-24 32 C-26 10, -8 0, 12 4 C28 8, 32 24, 24 36 C12 28, -10 28, -24 32 Z"
            fill="#F4E8D4"
            stroke="#C5A36A"
            strokeWidth="1.2"
          />
          <path d="M-20 24 Q2 12 24 26" stroke="#C5A36A" strokeWidth="1.8" />
          {/* Kalgi feather */}
          <path d="M-10 6 C-18 -8, -12 -20, -2 -24 C0 -14, -4 -4, -10 6 Z" fill="#C5A36A" />
          {/* Groom arm gently holding bride's hand */}
          <path d="M-34 94 C-48 135, -48 168, -36 188" stroke="#ECE0CC" strokeWidth="15" strokeLinecap="round" />
        </g>

        {/* Bride (Meera) - Left */}
        <g transform="translate(182, 214)">
          {/* Paithani Nauvari Saree Drape */}
          <path
            d="M-38 112 C-34 86, -16 74, 4 74 C22 74, 34 86, 38 112 L50 330 L-54 330 Z"
            fill="url(#paithaniEmerald)"
            stroke="#C5A36A"
            strokeWidth="1.1"
          />
          {/* Zari Gold Paithani Pallu & Border */}
          <path
            d="M-26 76 C-10 120, 12 162, 36 196 L38 272 C6 232, -22 178, -36 112 Z"
            fill="#1D5E4B"
            stroke="#DEC28E"
            strokeWidth="1.6"
          />
          <path d="M-48 314 L46 314" stroke="#DEC28E" strokeWidth="5" />
          {/* Saree pleats */}
          <path d="M-12 180 L-18 312 M2 185 L-2 312 M16 192 L16 312" stroke="#0B2920" strokeWidth="1.2" opacity="0.55" />
          {/* Neck & Jewelry */}
          <rect x="-7" y="54" width="14" height="20" rx="5" fill="#CF9B78" />
          <path d="M-12 76 Q0 96 12 76" stroke="#DEC28E" strokeWidth="2.8" fill="none" />
          <path d="M-16 80 Q0 112 16 80" stroke="#C5A36A" strokeWidth="2" fill="none" />
          {/* Face */}
          <ellipse cx="0" cy="40" rx="17" ry="21" fill="#DBA987" />
          {/* Hair bun & Mogra Gajra */}
          <path d="M-18 36 C-20 14, 18 12, 18 36 C10 24, -10 24, -18 36 Z" fill="#1C1414" />
          <circle cx="-18" cy="42" r="10" fill="#1C1414" />
          <path d="M-24 32 Q-18 52 -10 50" stroke="#FAF4E8" strokeWidth="5" strokeLinecap="round" />
          {/* Crescent Nath & Bindi */}
          <circle cx="2" cy="31" r="2.2" fill="#8E223A" />
          <circle cx="8" cy="43" r="4.5" stroke="#E6CA94" strokeWidth="1.3" fill="none" />
          {/* Mundavalya Pearls */}
          <path d="M-16 25 Q0 29 16 25" stroke="#FAF3E6" strokeWidth="2" />
          <line x1="-15" y1="25" x2="-17" y2="48" stroke="#FAF3E6" strokeWidth="1.5" strokeDasharray="2 2" />
          <line x1="15" y1="25" x2="17" y2="48" stroke="#FAF3E6" strokeWidth="1.5" strokeDasharray="2 2" />
          {/* Joined hands */}
          <circle cx="44" cy="176" r="8" fill="#CF9B78" />
        </g>

        {/* Blush rose floral varmala garlands */}
        <path
          d="M172 292 Q196 346 218 294"
          stroke="#E7C2C6"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M244 284 Q268 340 294 282"
          stroke="#F5EDE0"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Ornate Peacock Crown Crest at Arch Apex */}
      <g transform="translate(230, 34)">
        <circle cx="0" cy="0" r="16" fill="#102D25" stroke="url(#goldFiligree)" strokeWidth="1.6" />
        <path
          d="M-32 10 C-18 -6, -6 -10, 0 -22 C6 -10, 18 -6, 32 10 C18 4, 8 4, 0 10 C-8 4, -18 4, -32 10 Z"
          fill="url(#goldFiligree)"
        />
        <circle cx="0" cy="-2" r="4" fill="#7B2747" stroke="#E6CA94" strokeWidth="1" />
      </g>
    </svg>
  );
}

/** Sunlit Haldi Marigold & Brass Urli Courtyard Illustration */
export function HaldiArtwork({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 400" fill="none" className={className} aria-label="Sunlit Haldi Courtyard">
      <defs>
        <linearGradient id="haldiSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5DBA0" />
          <stop offset="55%" stopColor="#E6B667" />
          <stop offset="100%" stopColor="#C98A42" />
        </linearGradient>
        <linearGradient id="teakWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B2317" />
          <stop offset="100%" stopColor="#1E1009" />
        </linearGradient>
        <radialGradient id="brassUrli" cx="45%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#F4D38B" />
          <stop offset="65%" stopColor="#C5923E" />
          <stop offset="100%" stopColor="#7C541B" />
        </radialGradient>
      </defs>

      <rect width="640" height="400" fill="url(#haldiSky)" />
      {/* Sunbeam */}
      <polygon points="80,0 320,0 560,400 220,400" fill="#FFF4D2" opacity="0.24" />

      {/* Courtyard floor */}
      <rect x="0" y="290" width="640" height="110" fill="#D5B893" />
      <line x1="0" y1="290" x2="640" y2="290" stroke="#9B754B" strokeWidth="2" />

      {/* Carved wooden pillars & cusped arch */}
      <rect x="44" y="20" width="38" height="295" fill="url(#teakWood)" />
      <rect x="558" y="20" width="38" height="295" fill="url(#teakWood)" />
      <path d="M82 20 L558 20 L558 95 C470 55, 390 120, 320 65 C250 120, 170 55, 82 95 Z" fill="url(#teakWood)" />

      {/* Hanging Marigold & Mogra Toran Garlands */}
      {[120, 168, 216, 264, 320, 376, 424, 472, 520].map((x, idx) => {
        const drop = idx % 2 === 0 ? 155 : 120;
        return (
          <g key={x}>
            <line x1={x} y1="75" x2={x} y2={75 + drop} stroke="#2E543E" strokeWidth="2" />
            {Array.from({ length: Math.floor(drop / 22) }).map((_, j) => (
              <circle
                key={j}
                cx={x}
                cy={92 + j * 22}
                r={j % 3 === 1 ? 6 : 9}
                fill={j % 3 === 1 ? "#FAF2E3" : j % 2 === 0 ? "#F2A922" : "#E68A1E"}
              />
            ))}
          </g>
        );
      })}

      {/* Woven silk mat & Hammered Brass Urli */}
      <ellipse cx="320" cy="340" rx="190" ry="30" fill="#8C283B" stroke="#DEC28E" strokeWidth="2" />
      <path d="M235 305 Q320 365 405 305 Z" fill="url(#brassUrli)" />
      <ellipse cx="320" cy="305" rx="85" ry="18" fill="#5D7D82" stroke="#F4D38B" strokeWidth="3" />
      {/* Floating rose petals & marigold blooms in water */}
      {[
        [275, 304, "#C96A75"], [310, 309, "#F5B82E"], [345, 302, "#E38793"],
        [295, 300, "#FAF2E3"], [362, 307, "#F5B82E"],
      ].map(([cx, cy, c], i) => (
        <circle key={i} cx={Number(cx)} cy={Number(cy)} r="6" fill={String(c)} />
      ))}

      {/* Small brass haldi katori bowls */}
      <ellipse cx="195" cy="336" rx="26" ry="10" fill="#F2B830" stroke="#7C541B" strokeWidth="2" />
      <ellipse cx="445" cy="336" rx="26" ry="10" fill="#D94E5C" stroke="#7C541B" strokeWidth="2" />
    </svg>
  );
}

/** Lantern-lit Twilight Sangeet Darbar Illustration */
export function SangeetArtwork({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 400" fill="none" className={className} aria-label="Moonlit Sangeet Darbar">
      <defs>
        <linearGradient id="sangeetSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#190E22" />
          <stop offset="60%" stopColor="#2B1836" />
          <stop offset="100%" stopColor="#122B23" />
        </linearGradient>
        <radialGradient id="sangeetGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#C5A36A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#24162D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="400" fill="url(#sangeetSky)" />
      {/* Starry sky */}
      {[[90, 45], [190, 72], [310, 38], [430, 65], [540, 42], [250, 95]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="#F1E8D9" opacity="0.7" />
      ))}

      {/* Three carved Peshwa archways */}
      {[120, 320, 520].map((cx) => (
        <g key={cx}>
          <path
            d={`M${cx - 88} 320 L${cx - 88} 145 Q${cx - 88} 78 ${cx} 52 Q${cx + 88} 78 ${cx + 88} 145 L${cx + 88} 320 Z`}
            fill="#190E22"
            stroke="#C5A36A"
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          <circle cx={cx} cy="165" r="78" fill="url(#sangeetGlow)" />
          <line x1={cx} y1="62" x2={cx} y2="145" stroke="#C5A36A" strokeWidth="1" />
          <path
            d={`M${cx - 12} 145 L${cx + 12} 145 L${cx + 15} 172 L${cx} 182 L${cx - 15} 172 Z`}
            fill="#F9D582"
            stroke="#C5A36A"
          />
        </g>
      ))}

      {/* Marble floor + Plum Silk Rug */}
      <rect x="0" y="305" width="640" height="95" fill="#171E22" />
      <polygon points="90,320 550,320 600,395 40,395" fill="#471D3D" stroke="#C5A36A" strokeWidth="2" />

      {/* Classical Sitar resting on bolster */}
      <g transform="translate(275, 290) rotate(-18)">
        <ellipse cx="0" cy="40" rx="28" ry="26" fill="#9E5B30" stroke="#DEC28E" strokeWidth="1.5" />
        <rect x="-4" y="-75" width="8" height="100" rx="3" fill="#7A421E" stroke="#DEC28E" strokeWidth="1" />
        <circle cx="0" cy="-76" r="7" fill="#DEC28E" />
      </g>
      {/* Tabla pair */}
      <ellipse cx="405" cy="348" rx="22" ry="13" fill="#B78348" stroke="#F1E8D9" strokeWidth="2" />
      <ellipse cx="446" cy="353" rx="16" ry="10" fill="#8B5A2B" stroke="#F1E8D9" strokeWidth="2" />

      {/* Velvet bolsters & rose petals */}
      <rect x="115" y="330" width="95" height="28" rx="14" fill="#6F2547" stroke="#C5A36A" strokeWidth="1.2" />
      {[[165, 376], [230, 368], [350, 378], [490, 368]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="7" ry="4" fill="#C9A3A7" opacity="0.85" />
      ))}
    </svg>
  );
}

/** Dusk Mogra & Rose Wedding Mandap Illustration */
export function MandapArtwork({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 400" fill="none" className={className} aria-label="Romantic Wedding Mandap at Dusk">
      <defs>
        <linearGradient id="mandapDusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#24162D" />
          <stop offset="50%" stopColor="#102D25" />
          <stop offset="100%" stopColor="#0A1D17" />
        </linearGradient>
        <radialGradient id="havanFlame" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#F59E3F" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#102D25" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="400" fill="url(#mandapDusk)" />
      {/* Courtyard floor */}
      <rect x="0" y="315" width="640" height="85" fill="#182C25" />
      <polygon points="110,322 530,322 575,392 65,392" fill="#233A31" stroke="#C5A36A" strokeWidth="1.4" />

      {/* Mandap four floral pillars */}
      {[145, 225, 415, 495].map((x) => (
        <g key={x}>
          <rect x={x - 9} y="95" width="18" height="230" fill="#422619" />
          {/* Mogra and rose wrap */}
          {Array.from({ length: 9 }).map((_, i) => (
            <g key={i}>
              <circle cx={x - 4} cy={108 + i * 24} r="7" fill="#FAF2E4" />
              <circle cx={x + 5} cy={120 + i * 24} r="6.5" fill={i % 2 === 0 ? "#C9A3A7" : "#E8A63A"} />
            </g>
          ))}
        </g>
      ))}

      {/* Canopy top & floral swag */}
      <path d="M125 96 L320 42 L515 96 Z" fill="#32182C" stroke="#C5A36A" strokeWidth="2" />
      <path d="M140 98 Q230 140 320 98 Q410 140 500 98" stroke="#FAF2E4" strokeWidth="8" fill="none" />
      <path d="M140 104 Q230 148 320 104 Q410 148 500 104" stroke="#C9A3A7" strokeWidth="5" fill="none" />

      {/* Silk Antarpat cloth */}
      <rect x="262" y="168" width="116" height="106" rx="4" fill="#7B223C" stroke="#E5C78E" strokeWidth="2" />
      <path d="M276 184 L364 184 L364 258 L276 258 Z" stroke="#E5C78E" strokeWidth="0.9" strokeDasharray="3 3" />
      <circle cx="320" cy="221" r="14" stroke="#E5C78E" strokeWidth="1.4" />

      {/* Sacred Havan Kund & Flame */}
      <circle cx="320" cy="318" r="78" fill="url(#havanFlame)" />
      <polygon points="282,340 358,340 344,366 296,366" fill="#9A6832" stroke="#E5C78E" strokeWidth="1.5" />
      <path d="M320 292 C332 312, 336 330, 320 340 C304 330, 308 312, 320 292 Z" fill="#FFCB6B" />
      <path d="M320 306 C326 318, 328 330, 320 338 C312 330, 314 318, 320 306 Z" fill="#FFF7D6" />
    </svg>
  );
}

/** Grand Heritage Wada Palace Elevation & Diya Lotus Pool */
export function HeritageWadaArtwork({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 700 480" fill="none" className={className} aria-label="Chandani Bagh Heritage Wada">
      <defs>
        <linearGradient id="wadaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B1226" />
          <stop offset="60%" stopColor="#123027" />
          <stop offset="100%" stopColor="#0A1D18" />
        </linearGradient>
        <linearGradient id="poolWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12322A" />
          <stop offset="100%" stopColor="#071813" />
        </linearGradient>
      </defs>

      <rect width="700" height="480" fill="url(#wadaSky)" />
      {/* Crescent moon */}
      <path d="M582 68 A26 26 0 1 0 606 106 A20 20 0 1 1 582 68 Z" fill="#F4E3C2" opacity="0.82" />

      {/* Main Wada Stone & Teakwood Elevation */}
      <rect x="75" y="130" width="550" height="205" fill="#2A1E1B" stroke="#C5A36A" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* Upper Jharokha Balconies */}
      {[130, 260, 440, 570].map((x) => (
        <g key={x}>
          <rect x={x - 36} y="152" width="72" height="74" fill="#3F271C" stroke="#C5A36A" strokeWidth="1" />
          <path d={`M${x - 24} 226 L${x - 24} 180 Q${x} 162 ${x + 24} 180 L${x + 24} 226 Z`} fill="#F4C977" opacity="0.72" />
        </g>
      ))}
      {/* Central Royal Arched Gatehouse */}
      <rect x="295" y="95" width="110" height="240" fill="#35241D" stroke="#C5A36A" strokeWidth="1.4" />
      <path d="M312 335 L312 225 Q350 185 388 225 L388 335 Z" fill="#112A23" stroke="#E2C58F" strokeWidth="1.8" />
      <circle cx="350" cy="242" r="22" fill="#F8D68B" opacity="0.32" />
      <circle cx="350" cy="242" r="7" fill="#F8D68B" />

      {/* Courtyard Terrace & Lotus Reflecting Pool */}
      <rect x="0" y="335" width="700" height="145" fill="#1C3028" />
      <polygon points="150,355 550,355 615,455 85,455" fill="url(#poolWater)" stroke="#C5A36A" strokeWidth="1.8" />

      {/* Floating brass diyas & rose blossoms in pool */}
      {[
        [210, 390], [290, 415], [360, 385], [440, 420], [500, 395],
      ].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + 6} rx="18" ry="5" fill="#F5C76B" opacity="0.24" />
          <circle cx={x} cy={y} r="4.5" fill="#FFD980" />
          <circle cx={x + 18} cy={y + 8} r="4" fill="#C9A3A7" opacity="0.75" />
        </g>
      ))}
    </svg>
  );
}

/** Romantic Moonlit Garden Jhoola Swing Illustration */
export function MoonlitGardenArtwork({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 400" fill="none" className={className} aria-label="Moonlit Jasmine Garden">
      <defs>
        <linearGradient id="gardenNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#24162D" />
          <stop offset="55%" stopColor="#123128" />
          <stop offset="100%" stopColor="#081813" />
        </linearGradient>
        <radialGradient id="fireflyDot" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#C5A36A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="400" fill="url(#gardenNight)" />
      {/* Banyan silhouette & hanging floral branches */}
      <path d="M0 95 C160 35, 440 45, 640 105 L640 0 L0 0 Z" fill="#0B221B" />
      <rect x="200" y="60" width="240" height="10" rx="5" fill="#462A1B" />
      {/* Swing chains */}
      <line x1="238" y1="70" x2="238" y2="265" stroke="#C5A36A" strokeWidth="2.5" />
      <line x1="402" y1="70" x2="402" y2="265" stroke="#C5A36A" strokeWidth="2.5" />
      {/* Carved Jhoola seat */}
      <rect x="218" y="262" width="204" height="16" rx="5" fill="#4B2C1D" stroke="#C5A36A" strokeWidth="1.4" />
      <rect x="234" y="246" width="52" height="16" rx="8" fill="#6D2646" />
      <rect x="354" y="246" width="52" height="16" rx="8" fill="#6D2646" />

      {/* Jasmine & blush roses along chains */}
      {[95, 130, 165, 200, 235].map((y, idx) => (
        <g key={y}>
          <circle cx="238" cy={y} r="6.5" fill={idx % 2 === 0 ? "#FAF2E4" : "#C9A3A7"} />
          <circle cx="402" cy={y} r="6.5" fill={idx % 2 === 1 ? "#FAF2E4" : "#C9A3A7"} />
        </g>
      ))}

      {/* Garden path & fireflies */}
      <path d="M0 325 Q320 295 640 325 L640 400 L0 400 Z" fill="#0E261E" />
      {[[110, 170], [160, 240], [310, 145], [475, 185], [535, 255], [270, 290]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="14" fill="url(#fireflyDot)" />
      ))}
    </svg>
  );
}

/** Individual Bride Vignette Plate on Warm Parchment */
export function BrideVignetteArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 280" fill="none" className={className} aria-label="Meera Deshmukh illustrated vignette">
      <rect width="260" height="280" rx="18" fill="#ECE0CB" />
      <path d="M22 258 L22 108 C22 52, 74 22, 130 22 C186 22, 238 52, 238 108 L238 258 Z" fill="#17382E" stroke="#C5A36A" strokeWidth="1.5" />
      <g transform="translate(130, 86)">
        <path d="M-42 74 C-36 52, -16 42, 0 42 C18 42, 36 52, 42 74 L56 172 L-56 172 Z" fill="#5D2442" stroke="#DEC28E" strokeWidth="1.5" />
        <path d="M-24 44 Q0 90 36 116 L36 172 L-38 172 Z" fill="#773056" stroke="#DEC28E" strokeWidth="1" />
        <ellipse cx="0" cy="18" rx="18" ry="22" fill="#DDA986" />
        <path d="M-19 14 C-18 -8, 18 -8, 19 14 C8 4, -8 4, -19 14 Z" fill="#1A1212" />
        <path d="M-17 4 Q0 8 17 4" stroke="#FAF2E4" strokeWidth="2.2" />
        <circle cx="9" cy="21" r="4.5" stroke="#E5C78E" strokeWidth="1.3" fill="none" />
        <circle cx="0" cy="9" r="2" fill="#8E223A" />
      </g>
    </svg>
  );
}

/** Individual Groom Vignette Plate on Warm Parchment */
export function GroomVignetteArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 280" fill="none" className={className} aria-label="Siddharth Joshi illustrated vignette">
      <rect width="260" height="280" rx="18" fill="#ECE0CB" />
      <path d="M22 258 L22 108 C22 52, 74 22, 130 22 C186 22, 238 52, 238 108 L238 258 Z" fill="#24162D" stroke="#C5A36A" strokeWidth="1.5" />
      <g transform="translate(130, 82)">
        <path d="M-44 76 C-36 54, -16 44, 0 44 C18 44, 38 54, 46 78 L58 176 L-58 176 Z" fill="#F5EBDA" stroke="#C5A36A" strokeWidth="1.4" />
        <path d="M-24 46 C-10 86, 18 112, 46 122 L46 176 L-12 176 Z" fill="#194B3C" stroke="#C5A36A" strokeWidth="1" />
        <path d="M-15 48 Q0 82 15 48" stroke="#FAF3E6" strokeWidth="2.6" fill="none" />
        <ellipse cx="0" cy="20" rx="18" ry="22" fill="#D5A17D" />
        <path d="M-22 12 C-24 -8, 18 -14, 24 14 C8 4, -10 4, -22 12 Z" fill="#F2E4CC" stroke="#C5A36A" strokeWidth="1.2" />
        <path d="M-8 -6 C-16 -20, -10 -30, 0 -32 C0 -22, -4 -14, -8 -6 Z" fill="#C5A36A" />
      </g>
    </svg>
  );
}

/** Ornamental Peacock & Lotus Crest for the Final Page */
export function PeacockCrestFlourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 96" fill="none" className={className} aria-hidden="true">
      <path
        d="M90 14 C72 28, 52 34, 24 32 C42 46, 62 52, 90 48 C118 52, 138 46, 156 32 C128 34, 108 28, 90 14 Z"
        fill="#C5A36A"
        opacity="0.85"
      />
      <circle cx="90" cy="48" r="22" fill="#102D25" stroke="#C5A36A" strokeWidth="1.4" />
      <text
        x="90"
        y="55"
        textAnchor="middle"
        fill="#F1E8D9"
        fontSize="16"
        fontFamily="var(--font-serif), Georgia, serif"
        letterSpacing="2"
      >
        M · S
      </text>
      <path d="M36 74 Q90 88 144 74" stroke="#C5A36A" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
