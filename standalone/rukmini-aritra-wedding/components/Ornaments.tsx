import type { Locale } from '@/lib/content';

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 52 52" aria-hidden="true" focusable="false">
      <circle cx="26" cy="26" r="24.2" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <circle
        cx="26"
        cy="26"
        r="20.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeDasharray="1.2 3.4"
        opacity="0.7"
      />
      <text
        x="26"
        y="31.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="15"
        fontWeight="600"
        fontFamily="var(--font-cormorant), Georgia, serif"
        letterSpacing="-0.02em"
      >
        R&amp;A
      </text>
    </svg>
  );
}

export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <span className="ornament-line" />
      <svg viewBox="0 0 64 24" className="ornament-mark">
        <path d="M32 3c3.4 4.8 8 5.6 12 5.4-2.8 2.7-6.8 3.4-10.2 2.4L32 21l-1.8-10.2C26.8 11.8 22.8 11.1 20 8.4c4 .2 8.6-.6 12-5.4Z" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M32 7.2c1.8 2.8 4.4 3.4 6.8 3.4-1.6 2-4 2.4-6.8.4-2.8 2-5.2 1.6-6.8-.4 2.4 0 5-.6 6.8-3.4Z" fill="currentColor" opacity=".75" />
        <circle cx="7" cy="12" r="1.6" fill="currentColor" />
        <circle cx="57" cy="12" r="1.6" fill="currentColor" />
        <path d="M12 12h7M45 12h7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <span className="ornament-line" />
    </div>
  );
}

export function AlponaCorner({ className = '' }: { className?: string }) {
  return (
    <svg className={`alpona-corner ${className}`} viewBox="0 0 140 140" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M6 6C6 58 38 48 38 82C38 102 22 106 14 95C8 86 16 74 28 78C44 84 46 105 62 112C82 121 108 112 132 132" />
      <path d="M6 6C58 6 48 38 82 38C102 38 106 22 95 14C86 8 74 16 78 28C84 44 105 46 112 62C121 82 112 108 132 132" />
      <path d="M6 28C28 32 34 47 18 53M28 6C32 28 47 34 53 18" opacity=".75" />
      <path d="M46 60c8-2 14 2 16 8M60 46c-2 8 2 14 8 16" opacity=".6" />
      <circle cx="68" cy="70" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="90" cy="92" r="2" fill="currentColor" stroke="none" opacity=".8" />
      <circle cx="48" cy="48" r="1.8" fill="currentColor" stroke="none" opacity=".8" />
      <circle cx="112" cy="112" r="1.8" fill="currentColor" stroke="none" opacity=".7" />
    </svg>
  );
}

const fishBody = (
  <>
    <path
      d="M248 588C226 556 180 554 146 588C180 622 226 620 248 588Z"
      fill="#c05b35"
      stroke="#7b1019"
      strokeWidth="1.5"
    />
    <path
      d="M146 588L105 559C117 578 117 598 105 617Z"
      fill="#a51c24"
      stroke="#7b1019"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M186 561C198 575 198 601 186 615" fill="none" stroke="#f8ecd9" strokeWidth="1.7" />
    <path d="M201 560C212 568 220 576 228 582" fill="none" stroke="#f8ecd9" strokeWidth="1.3" opacity=".75" />
    <path d="M201 616C212 608 220 600 228 594" fill="none" stroke="#f8ecd9" strokeWidth="1.3" opacity=".75" />
    <circle cx="229" cy="581" r="3.4" fill="#2a1a15" />
    <circle cx="230.2" cy="579.8" r="1" fill="#fff6e7" />
    <path d="M210 563C217 548 232 550 234 562" fill="#e3bd7e" stroke="#7b1019" strokeWidth="1.2" />
    <path d="M193 596C202 603 214 603 222 596" fill="none" stroke="#e3bd7e" strokeWidth="1.5" />
  </>
);

export function HeroArch({
  locale,
  ariaLabel,
  overline,
  monogram,
  archDate,
  caption,
}: {
  locale: Locale;
  ariaLabel: string;
  overline: string;
  monogram: string;
  archDate: string;
  caption: string;
}) {
  const rays = Array.from({ length: 16 }, (_, i) => {
    const angle = (i * Math.PI * 2) / 16;
    const x1 = 260 + Math.cos(angle) * 43;
    const y1 = 128 + Math.sin(angle) * 43;
    const x2 = 260 + Math.cos(angle) * 51;
    const y2 = 128 + Math.sin(angle) * 51;
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b28543" strokeWidth="1.5" strokeLinecap="round" />;
  });
  const petals = Array.from({ length: 8 }, (_, i) => (
    <ellipse key={i} cx="260" cy="114" rx="4" ry="9.5" fill="#f3d7a0" opacity=".9" transform={`rotate(${i * 45} 260 128)`} />
  ));

  return (
    <figure className="hero-arch-figure">
      <div className="hero-arch">
        <svg className="hero-arch-art" viewBox="0 0 520 700" role="img" aria-label={ariaLabel}>
          <defs>
            <linearGradient id="ha-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4e4cb" />
              <stop offset="1" stopColor="#ebd4b3" />
            </linearGradient>
            <linearGradient id="ha-inner" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fdf7ec" />
              <stop offset="1" stopColor="#f5e7d2" />
            </linearGradient>
            <radialGradient id="ha-sun" cx="50%" cy="38%" r="68%">
              <stop offset="0" stopColor="#cb3531" />
              <stop offset="1" stopColor="#8b141d" />
            </radialGradient>
            <pattern id="ha-dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.05" fill="#b9542f" opacity=".24" />
            </pattern>
            <g id="ha-fish">{fishBody}</g>
          </defs>

          <path d="M46 668V286C46 144 142 38 260 38C378 38 474 144 474 286V668Z" fill="url(#ha-bg)" stroke="#b9542f" strokeWidth="2.2" />
          <path d="M60 656V288C60 153 149 52 260 52C371 52 460 153 460 288V656" fill="none" stroke="#b28543" strokeWidth="1.8" strokeDasharray="1 7" strokeLinecap="round" opacity=".8" />
          <path d="M80 662V292C80 166 158 70 260 70C362 70 440 166 440 292V662Z" fill="url(#ha-inner)" stroke="#b28543" strokeWidth="1.4" />
          <path d="M80 662V292C80 166 158 70 260 70C362 70 440 166 440 292V662Z" fill="url(#ha-dots)" opacity=".75" />
          <path d="M98 644V296C98 184 170 92 260 92C350 92 422 184 422 296V644" fill="none" stroke="#a51c24" strokeWidth="1" strokeDasharray="2 6" opacity=".5" />
          <path d="M52 668H468" stroke="#8d3c20" strokeWidth="2" strokeLinecap="round" />

          {rays}
          <circle cx="260" cy="128" r="39" fill="url(#ha-sun)" stroke="#e3bd7e" strokeWidth="1.6" />
          <circle cx="260" cy="128" r="30" fill="none" stroke="#f0d9ad" strokeWidth="1" strokeDasharray="2 4" opacity=".65" />
          {petals}
          <circle cx="260" cy="128" r="4.5" fill="#6f0e17" stroke="#f0d9ad" strokeWidth="1" />

          <g stroke="#b28543" strokeWidth="1.1" fill="none" opacity=".85">
            <path d="M122 212V292M398 212V292" />
          </g>
          <g>
            {[226, 243, 260, 277].map((y) => (
              <g key={y}>
                <circle cx="122" cy={y} r="3.2" fill={y % 2 === 0 ? '#b28543' : '#c05b35'} />
                <circle cx="398" cy={y} r="3.2" fill={y % 2 === 0 ? '#b28543' : '#c05b35'} />
              </g>
            ))}
            <circle cx="122" cy="296" r="6" fill="#d47a2c" stroke="#8d3c20" strokeWidth="1" />
            <circle cx="398" cy="296" r="6" fill="#d47a2c" stroke="#8d3c20" strokeWidth="1" />
          </g>

          <g opacity=".55" stroke="#b28543" strokeWidth="1.2" fill="none">
            <path d="M74 584c9-6 20-6 29 0M417 584c9-6 20-6 29 0M86 604c6-4 13-4 19 0M415 604c6-4 13-4 19 0" strokeLinecap="round" />
          </g>
          <use href="#ha-fish" />
          <use href="#ha-fish" transform="translate(520 0) scale(-1 1)" />
          <g transform="translate(260 588)">
            <path d="M0 -14L8 0L0 14L-8 0Z" fill="#e3bd7e" stroke="#8d3c20" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="3.2" fill="#a51c24" />
          </g>
          <g fill="#b28543" opacity=".55">
            <circle cx="118" cy="632" r="2" />
            <circle cx="260" cy="636" r="2" />
            <circle cx="402" cy="632" r="2" />
          </g>
        </svg>

        <div className="hero-arch-content">
          <span className="arch-overline">{overline}</span>
          <span className={`arch-monogram ${locale === 'bn' ? 'is-bn' : ''}`}>{monogram}</span>
          <span className="arch-date">{archDate}</span>
        </div>
      </div>
      <figcaption className="arch-caption">
        <span />
        {caption}
        <span />
      </figcaption>
    </figure>
  );
}

export function StoryArt({ variant, label }: { variant: 'book' | 'rain' | 'temple'; label: string }) {
  if (variant === 'book') {
    return (
      <svg className="story-art-svg" viewBox="0 0 400 230" role="img" aria-label={label}>
        <rect width="400" height="230" fill="#e4b877" />
        <circle cx="330" cy="46" r="58" fill="#f1d7a4" opacity=".65" />
        <circle cx="330" cy="46" r="35" fill="#d99a55" opacity=".55" />
        <g stroke="#7b1019" strokeWidth="2" strokeLinecap="round" opacity=".45">
          <path d="M38 24l-10 20M72 16l-10 20M106 26l-10 20M148 18l-10 20M188 24l-10 20M226 16l-10 20M260 26l-10 20" />
        </g>
        <ellipse cx="198" cy="196" rx="146" ry="11" fill="#6d3a22" opacity=".2" />
        <path d="M54 180C100 161 160 163 200 184C240 163 298 161 336 180L336 192C298 175 240 175 200 196C160 175 100 175 54 192Z" fill="#8f141d" />
        <path d="M62 88C104 70 164 74 200 96V182C164 161 104 158 62 174Z" fill="#fbf3e3" stroke="#5b2b1f" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M324 88C282 70 236 74 200 96V182C236 161 282 158 324 174Z" fill="#fff8eb" stroke="#5b2b1f" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M200 96V182" stroke="#5b2b1f" strokeWidth="1.5" />
        <g fill="none" stroke="#b28543" strokeWidth="2" strokeLinecap="round" opacity=".7">
          <path d="M84 104c26-7 54-6 86 5M84 120c26-7 54-6 86 5M84 136c20-5 40-5 62 0M222 109c34-11 62-12 86-5M222 125c34-11 62-12 86-5M222 141c22-7 44-8 64-2" />
        </g>
        <path d="M296 80l10 3-4 28-7-2-5-3Z" fill="#a51c24" opacity=".9" />
        <circle cx="76" cy="206" r="6" fill="#d47a2c" />
        <circle cx="92" cy="212" r="4.5" fill="#f2c14e" />
        <circle cx="286" cy="207" r="5" fill="#f2c14e" />
        <ellipse cx="354" cy="194" rx="32" ry="7" fill="#6d3a22" opacity=".18" />
        <ellipse cx="354" cy="190" rx="31" ry="6.5" fill="#fbf3e3" stroke="#5b2b1f" strokeWidth="1.3" />
        <path d="M337 152h35l-4 30a7 7 0 0 1-7 6h-14a7 7 0 0 1-7-6Z" fill="#a51c24" stroke="#5b2b1f" strokeWidth="1.3" />
        <path d="M372 160c13 0 14 17 1 20" fill="none" stroke="#a51c24" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M347 142c-8-10 8-14 0-25M360 142c-8-10 8-14 0-25" fill="none" stroke="#fff8eb" strokeWidth="2" strokeLinecap="round" opacity=".75" />
      </svg>
    );
  }

  if (variant === 'rain') {
    return (
      <svg className="story-art-svg" viewBox="0 0 400 230" role="img" aria-label={label}>
        <rect width="400" height="230" fill="#5f7b6f" />
        <circle cx="74" cy="48" r="38" fill="#e8c58a" opacity=".3" />
        <g stroke="#e9e2d2" strokeWidth="1.6" strokeLinecap="round" opacity=".4">
          <path d="M22 22l-10 22M56 14l-10 22M96 28l-10 22M136 16l-10 22M176 26l-10 22M216 14l-10 22M256 24l-10 22M298 14l-10 22M338 26l-10 22M378 16l-10 22M40 70l-8 18M250 66l-8 18M364 72l-8 18" />
        </g>
        <path d="M0 176C76 158 146 180 218 172C290 164 348 180 400 168V230H0Z" fill="#3f5a4f" />
        <path d="M0 206C88 194 160 206 242 200C312 195 360 204 400 198V230H0Z" fill="#cfa165" opacity=".85" />
        <path d="M0 214C90 204 170 214 250 208C320 204 364 212 400 208V230H0Z" fill="#e4bd82" opacity=".55" />
        <ellipse cx="114" cy="198" rx="60" ry="15" fill="#32493f" opacity=".6" />
        <g fill="#2f473d">
          <ellipse cx="122" cy="74" rx="56" ry="38" />
          <ellipse cx="78" cy="98" rx="40" ry="28" />
          <ellipse cx="166" cy="96" rx="42" ry="30" />
        </g>
        <g fill="#506d5b" opacity=".9">
          <ellipse cx="104" cy="62" rx="30" ry="20" />
          <ellipse cx="154" cy="86" rx="26" ry="17" />
        </g>
        <g fill="#f2d8a4">
          <circle cx="88" cy="74" r="4" />
          <circle cx="118" cy="58" r="3.4" />
          <circle cx="144" cy="80" r="4" />
          <circle cx="72" cy="102" r="3.2" />
          <circle cx="172" cy="104" r="3.6" />
          <circle cx="128" cy="96" r="3" />
        </g>
        <path d="M112 204C116 166 110 140 122 112C126 100 136 92 146 86" fill="none" stroke="#2a1a15" strokeWidth="9" strokeLinecap="round" />
        <path d="M118 150c14-8 24-8 36-20M116 172c-10-6-18-8-26-18" fill="none" stroke="#2a1a15" strokeWidth="4" strokeLinecap="round" />
        <path d="M244 116C260 78 332 74 354 116C338 107 324 109 318 118C308 107 290 107 282 118C272 107 256 109 244 116Z" fill="#a51c24" stroke="#5b2b1f" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M299 116C295 98 292 90 288 80M299 116C302 100 308 88 312 82M299 116C285 104 276 102 266 104M299 116C312 106 324 104 336 104" fill="none" stroke="#f0c98b" strokeWidth="1.2" opacity=".7" />
        <path d="M299 116V190c0 13 15 13 15 2" fill="none" stroke="#f3e2c4" strokeWidth="3" strokeLinecap="round" />
        <path d="M283 119c-8 0-14 4-16 12M315 119c8 0 14 4 16 12" fill="none" stroke="#a51c24" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="306" cy="204" rx="36" ry="6" fill="#e4bd82" opacity=".7" />
        <ellipse cx="302" cy="203" rx="14" ry="2.2" fill="#e9e2d2" opacity=".4" />
        <g fill="#f2d8a4" opacity=".7">
          <circle cx="352" cy="160" r="2" />
          <circle cx="236" cy="148" r="2" />
          <circle cx="372" cy="184" r="1.8" />
        </g>
      </svg>
    );
  }

  const garland = Array.from({ length: 23 }, (_, i) => {
    const t = i / 22;
    const x = (1 - t) * (1 - t) * 26 + 2 * (1 - t) * t * 200 + t * t * 374;
    const y = (1 - t) * (1 - t) * 24 + 2 * (1 - t) * t * 146 + t * t * 24;
    const colors = ['#e59a2f', '#f2c14e', '#d9782a', '#f7d98a'];
    return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 5.4 : 4.4} fill={colors[i % colors.length]} stroke="#8d3c20" strokeWidth="0.5" />;
  });

  return (
    <svg className="story-art-svg" viewBox="0 0 400 230" role="img" aria-label={label}>
      <rect width="400" height="230" fill="#b4532f" />
      <circle cx="324" cy="64" r="66" fill="none" stroke="#e8c17c" strokeWidth="1.2" strokeDasharray="2 7" opacity=".45" />
      <circle cx="324" cy="64" r="44" fill="#e8c17c" opacity=".92" />
      <circle cx="324" cy="64" r="32" fill="#f2d7a0" opacity=".5" />
      <path d="M0 194C74 172 142 190 214 184C288 178 346 188 400 176V230H0Z" fill="#8d3c20" opacity=".6" />
      <path d="M104 188H296" stroke="#5e1c10" strokeWidth="3" strokeLinecap="round" />
      <rect x="118" y="138" width="164" height="52" fill="#7b2a18" stroke="#5e1c10" strokeWidth="1.6" />
      <path d="M98 140C126 128 142 102 200 70C258 102 274 128 302 140Z" fill="#8f3320" stroke="#5e1c10" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M120 132C144 120 160 100 200 80C240 100 256 120 280 132" fill="none" stroke="#d99a55" strokeWidth="1.5" opacity=".55" />
      <path d="M200 70V44M190 54h20" stroke="#f2d7a0" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="200" cy="40" r="5" fill="#f2d7a0" />
      <path d="M178 190V158C178 146 187 138 200 138C213 138 222 146 222 158V190Z" fill="#2c1511" />
      <path d="M186 190V160C186 151 192 146 200 146C208 146 214 151 214 160V190Z" fill="#e3a94f" opacity=".8" />
      <path d="M190 190V163C190 157 194 153 200 153C206 153 210 157 210 163V190Z" fill="#6b1a12" />
      <path d="M200 190v-22M189 190v-27M211 190v-27" stroke="#7b2a18" strokeWidth="2" />
      <g fill="#6b2a1c">
        <rect x="108" y="150" width="8" height="40" />
        <rect x="284" y="150" width="8" height="40" />
        <path d="M104 150l8-16 8 16ZM280 150l8-16 8 16Z" fill="#7b2a18" />
      </g>
      <g fill="#e8c17c">
        <circle cx="112" cy="128" r="3" />
        <circle cx="288" cy="128" r="3" />
      </g>
      <path d="M26 24C200 146 200 146 374 24" fill="none" stroke="#5e1c10" strokeWidth="1.4" opacity=".5" />
      {garland}
      <g>
        <ellipse cx="72" cy="200" rx="30" ry="7" fill="#6d1a10" opacity=".55" />
        <path d="M50 190h44c-2 9-10 13-22 13s-20-4-22-13Z" fill="#c97b34" stroke="#5e1c10" strokeWidth="1.3" />
        <path d="M72 186c-7-6-5-14 1-21 6 8 7 15-1 21Z" fill="#ffd67a" />
        <circle cx="72" cy="180" r="14" fill="#ffcf6e" opacity=".18" />
      </g>
      <g>
        <ellipse cx="330" cy="202" rx="28" ry="6.5" fill="#6d1a10" opacity=".55" />
        <path d="M309 192h42c-2 8-9 12-21 12s-19-4-21-12Z" fill="#c97b34" stroke="#5e1c10" strokeWidth="1.3" />
        <path d="M330 188c-6-6-4-13 1-20 6 8 6 14-1 20Z" fill="#ffd67a" />
        <circle cx="330" cy="182" r="13" fill="#ffcf6e" opacity=".18" />
      </g>
      <g fill="#f2d7a0" opacity=".55">
        <circle cx="34" cy="208" r="2" />
        <circle cx="366" cy="208" r="2" />
        <circle cx="200" cy="218" r="2" />
      </g>
    </svg>
  );
}

export function MapArt({ locale, labels, ariaLabel }: { locale: Locale; labels: Record<string, string>; ariaLabel: string }) {
  return (
    <svg className="map-art" viewBox="0 0 600 470" role="img" aria-label={ariaLabel}>
      <defs>
        <pattern id="map-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1" fill="#b28543" opacity=".22" />
        </pattern>
      </defs>
      <rect width="600" height="470" rx="18" fill="#f5ecd9" />
      <rect width="600" height="470" rx="18" fill="url(#map-dots)" />
      <rect x="14" y="14" width="572" height="442" rx="12" fill="none" stroke="#b28543" strokeWidth="1.2" opacity=".55" />
      <rect x="20" y="20" width="560" height="430" rx="9" fill="none" stroke="#a51c24" strokeWidth="0.7" strokeDasharray="2 6" opacity=".3" />

      {/* railway */}
      <path d="M24 96C136 82 284 82 420 92S540 102 578 94" fill="none" stroke="#563b2e" strokeWidth="9" opacity=".12" />
      <path d="M24 96C136 82 284 82 420 92S540 102 578 94" fill="none" stroke="#563b2e" strokeWidth="2.2" />
      <path d="M24 96C136 82 284 82 420 92S540 102 578 94" fill="none" stroke="#f5ecd9" strokeWidth="7" strokeDasharray="1.5 13" />

      {/* roads */}
      <g fill="none" strokeLinecap="round">
        <path d="M474 96C450 146 400 174 362 206S318 236 300 252" stroke="#d9c19d" strokeWidth="17" />
        <path d="M474 96C450 146 400 174 362 206S318 236 300 252" stroke="#fffaf0" strokeWidth="12" />
        <path d="M300 252C264 228 224 204 176 176" stroke="#d9c19d" strokeWidth="15" />
        <path d="M300 252C264 228 224 204 176 176" stroke="#fffaf0" strokeWidth="10" />
        <path d="M300 252C336 270 372 298 424 324" stroke="#d9c19d" strokeWidth="15" />
        <path d="M300 252C336 270 372 298 424 324" stroke="#fffaf0" strokeWidth="10" />
        <path d="M300 446C298 390 300 314 300 252" stroke="#d9c19d" strokeWidth="15" />
        <path d="M300 446C298 390 300 314 300 252" stroke="#fffaf0" strokeWidth="10" />
        <path d="M474 96C450 146 400 174 362 206S318 236 300 252M300 252C264 228 224 204 176 176M300 252C336 270 372 298 424 324M300 446C298 390 300 314 300 252" stroke="#b28543" strokeWidth="1.3" strokeDasharray="3 8" opacity=".75" />
      </g>

      {/* lake */}
      <path d="M66 358C62 320 108 298 168 302C226 306 262 330 248 364C234 398 172 412 116 401C86 395 68 380 66 358Z" fill="#b8d1c8" stroke="#7aa096" strokeWidth="2" />
      <path d="M96 366c22-8 46-8 68 0M140 388c20-7 42-7 62 0M120 344c14-5 28-5 42 0" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity=".55" />
      <text x="156" y="360" textAnchor="middle" className="map-water-label">
        {labels.lalbandh}
      </text>

      {/* trees */}
      <g>
        <g transform="translate(532 194)">
          <path d="M0 18V2" stroke="#6b4a33" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="0" cy="-6" r="16" fill="#8fae93" opacity=".85" />
          <circle cx="-10" cy="2" r="11" fill="#7c9f84" opacity=".85" />
          <circle cx="11" cy="2" r="11" fill="#7c9f84" opacity=".85" />
        </g>
        <g transform="translate(58 230) scale(.8)">
          <path d="M0 18V2" stroke="#6b4a33" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="0" cy="-6" r="16" fill="#8fae93" opacity=".85" />
          <circle cx="-10" cy="2" r="11" fill="#7c9f84" opacity=".85" />
          <circle cx="11" cy="2" r="11" fill="#7c9f84" opacity=".85" />
        </g>
        <g transform="translate(536 386) scale(.9)">
          <path d="M0 18V2" stroke="#6b4a33" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="0" cy="-6" r="16" fill="#8fae93" opacity=".85" />
          <circle cx="-10" cy="2" r="11" fill="#7c9f84" opacity=".85" />
          <circle cx="11" cy="2" r="11" fill="#7c9f84" opacity=".85" />
        </g>
      </g>

      {/* Shyam Rai temple */}
      <g transform="translate(176 176)">
        <circle r="27" fill="#fffaf0" stroke="#8d3c20" strokeOpacity=".35" />
        <path d="M-15 13V-2h30v15M-18-2c5-2 8-7 18-15 10 8 13 13 18 15ZM0-17v-8M-4-24h8" fill="#c05b35" stroke="#5e1c10" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M-4 13V5a4 4 0 0 1 8 0v8Z" fill="#5e1c10" />
      </g>
      <g>
        <rect x="62" y="102" width="158" height="30" rx="15" fill="#fffaf1" stroke="#8d3c20" strokeOpacity=".3" />
        <text x="141" y="122" textAnchor="middle" className="map-label">
          {labels.shyamrai}
        </text>
      </g>

      {/* Rasmancha */}
      <g transform="translate(442 334)">
        <circle r="27" fill="#fffaf0" stroke="#8d3c20" strokeOpacity=".35" />
        <path d="M-18 14h36M-16 14V4h32v10M-11 4l11-17 11 17M0-13v-8" fill="#c05b35" stroke="#5e1c10" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M-12 8h5M-2.5 8h5M7 8h5" stroke="#f8ecd9" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <g>
        <rect x="378" y="370" width="128" height="30" rx="15" fill="#fffaf1" stroke="#8d3c20" strokeOpacity=".3" />
        <text x="442" y="390" textAnchor="middle" className="map-label">
          {labels.rasmancha}
        </text>
      </g>

      {/* station */}
      <g transform="translate(478 96)">
        <circle r="21" fill="#fffaf0" stroke="#563b2e" strokeWidth="1.5" />
        <rect x="-9" y="-10" width="18" height="17" rx="4" fill="#563b2e" />
        <path d="M-6-2h12M-5 7l-4 6M5 7l4 6" stroke="#563b2e" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="-4" cy="2" r="1.8" fill="#ffd98a" />
        <circle cx="4" cy="2" r="1.8" fill="#ffd98a" />
      </g>
      <g>
        <rect x="424" y="40" width="142" height="30" rx="15" fill="#fffaf1" stroke="#563b2e" strokeOpacity=".3" />
        <text x="495" y="60" textAnchor="middle" className="map-label">
          {labels.station}
        </text>
      </g>

      {/* Rajbari pin */}
      <circle cx="300" cy="244" r="30" fill="#a51c24" opacity=".14" className="map-pulse" />
      <path d="M300 222c-12 0-22 9-22 22 0 15 22 37 22 37s22-22 22-37c0-13-10-22-22-22Z" fill="#a51c24" stroke="#fffaf0" strokeWidth="2.2" />
      <circle cx="300" cy="244" r="7" fill="#f0d9ad" />
      <g>
        <rect x="238" y="284" width="124" height="34" rx="17" fill="#7b1019" />
        <text x="300" y="306" textAnchor="middle" className="map-label-strong map-label-light">
          {labels.rajabari}
        </text>
      </g>

      {/* compass */}
      <g transform="translate(62 62)">
        <circle r="25" fill="#fffaf1" stroke="#b28543" strokeWidth="1.2" opacity=".9" />
        <path d="M0-16l5 13-5 19-5-19Z" fill="#a51c24" opacity=".85" />
        <path d="M0 16l-5-13 5-19 5 19Z" fill="#b28543" opacity=".5" />
        <text x="0" y="-19" textAnchor="middle" className="map-north">N</text>
      </g>

      <text x="580" y="446" textAnchor="end" className="map-note">
        {labels.note}
      </text>
      <text x="28" y="446" className="map-coords" textAnchor="start">
        {locale === 'bn' ? 'বিষ্ণুপুর · বাঁকুড়া · ২৩.০৭° উ, ৮৭.৩২° পূ' : 'Bishnupur · Bankura · 23.07° N, 87.32° E'}
      </text>
    </svg>
  );
}
