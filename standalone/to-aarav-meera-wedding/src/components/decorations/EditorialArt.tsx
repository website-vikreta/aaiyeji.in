import { useId } from "react";
import type { FunctionArtworkId } from "@/data/events";

/**
 * Light, contemporary Indian marigold & mango-leaf toran garland border
 * tailored to the warm peach, butter yellow, tangerine, and sage palette.
 */
export function IndianToranSvg({
  className = "w-full h-12 sm:h-16",
}: {
  className?: string;
}) {
  const centers = [60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140];
  return (
    <svg
      viewBox="0 0 1200 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <line x1="0" y1="6" x2="1200" y2="6" stroke="#C8553D" strokeWidth="1.5" opacity="0.65" />
      {centers.map((cx, i) => {
        const left = cx - 60;
        const right = cx + 60;
        const even = i % 2 === 0;
        return (
          <g key={cx}>
            {/* Mango leaves */}
            <path
              d={`M ${cx - 28} 8 C ${cx - 34} 22, ${cx - 24} 34, ${cx - 18} 35 C ${cx - 14} 27, ${cx - 16} 16, ${cx - 28} 8 Z`}
              fill="#A9C6B5"
              stroke="#4E1E22"
              strokeWidth="1"
            />
            <path
              d={`M ${cx + 28} 8 C ${cx + 34} 22, ${cx + 24} 34, ${cx + 18} 35 C ${cx + 14} 27, ${cx + 16} 16, ${cx + 28} 8 Z`}
              fill="#A9C6B5"
              stroke="#4E1E22"
              strokeWidth="1"
            />
            {/* Garlands */}
            <path
              d={`M ${left} 8 Q ${cx} 50 ${right} 8`}
              stroke={even ? "#E96B4B" : "#F5C85B"}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="1 9"
            />
            <path d={`M ${left} 8 Q ${cx} 50 ${right} 8`} stroke="#4E1E22" strokeWidth="0.9" opacity="0.35" />
            {/* Central marigold / jasmine tassel */}
            <circle cx={cx} cy="29" r="6" fill={even ? "#F4A7A9" : "#E96B4B"} stroke="#4E1E22" strokeWidth="1" />
            <line x1={cx} y1="35" x2={cx} y2={even ? "66" : "56"} stroke="#C8553D" strokeWidth="1.2" />
            <circle cx={cx} cy={even ? "71" : "60"} r="4" fill={even ? "#F5C85B" : "#F4A7A9"} stroke="#4E1E22" strokeWidth="0.9" />
            <circle cx={left} cy="8" r="3.5" fill="#F8E8CE" stroke="#4E1E22" strokeWidth="0.9" />
          </g>
        );
      })}
      <circle cx="1200" cy="8" r="3.5" fill="#F8E8CE" stroke="#4E1E22" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * Delicate lotus and vine stationery divider in warm terracotta & gold.
 */
export function LotusDividerSvg({
  color = "#C8553D",
  accentColor = "#F5C85B",
  className = "w-56 sm:w-72 h-9",
}: {
  color?: string;
  accentColor?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 320 40" fill="none" aria-hidden="true" className={className}>
      <path d="M10 20 L120 20 M200 20 L310 20" stroke={color} strokeWidth="1" opacity="0.6" />
      <path d="M74 20 C84 12, 96 12, 104 20 C112 28, 120 26, 126 20" stroke={color} strokeWidth="1.1" />
      <path d="M246 20 C236 12, 224 12, 216 20 C208 28, 200 26, 194 20" stroke={color} strokeWidth="1.1" />
      <path d="M160 6 C165 13, 165 22, 160 31 C155 22, 155 13, 160 6 Z" fill={accentColor} stroke={color} strokeWidth="1.2" />
      <path d="M160 26 C152 22, 146 15, 148 10 C154 12, 158 18, 160 26 Z" fill="#F4A7A9" stroke={color} strokeWidth="1.1" />
      <path d="M160 26 C168 22, 174 15, 172 10 C166 12, 162 18, 160 26 Z" fill="#F4A7A9" stroke={color} strokeWidth="1.1" />
      <circle cx="160" cy="34" r="2" fill={color} />
    </svg>
  );
}

/**
 * Carved Rajasthani cusped arch (Jharokha) frame line-art overlay.
 */
export function JharokhaArchSvg({
  color = "#C8553D",
  className = "w-full h-full",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 500"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M 16 484 L 16 168
           C 16 142, 32 132, 48 118
           C 58 98, 74 92, 94 82
           C 110 64, 132 58, 154 48
           C 172 32, 188 24, 200 16
           C 212 24, 228 32, 246 48
           C 268 58, 290 64, 306 82
           C 326 92, 342 98, 352 118
           C 368 132, 384 142, 384 168
           L 384 484 Z"
        stroke={color}
        strokeWidth="1.8"
      />
      <path
        d="M 28 472 L 28 174
           C 28 152, 42 142, 56 130
           C 66 112, 82 106, 100 96
           C 116 78, 138 72, 158 62
           C 174 46, 188 38, 200 30
           C 212 38, 226 46, 242 62
           C 262 72, 284 78, 300 96
           C 318 106, 334 112, 344 130
           C 358 142, 372 152, 372 174
           L 372 472 Z"
        stroke={color}
        strokeWidth="0.9"
        strokeDasharray="4 4"
        opacity="0.7"
      />
      <circle cx="200" cy="12" r="3.5" fill={color} />
    </svg>
  );
}

/**
 * Circular contemporary Indian wedding stationery stamp seal.
 */
export function StationerySealSvg({
  className = "w-24 h-24",
  inkColor = "#4E1E22",
  fillColor = "#F4A7A9",
}: {
  className?: string;
  inkColor?: string;
  fillColor?: string;
}) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <defs>
        <path id={`${uid}-top`} d="M 22 60 A 38 38 0 0 1 98 60" />
        <path id={`${uid}-bot`} d="M 22 64 A 38 38 0 0 0 98 64" />
      </defs>
      <circle cx="60" cy="60" r="54" fill={fillColor} stroke={inkColor} strokeWidth="1.5" />
      <circle cx="60" cy="60" r="47" stroke={inkColor} strokeWidth="0.9" strokeDasharray="2.5 2.5" />
      <text
        fill={inkColor}
        fontSize="6.6"
        fontWeight="700"
        letterSpacing="1.6"
      >
        <textPath href={`#${uid}-top`} startOffset="50%" textAnchor="middle">
          SHUBH VIVAH · JAIPUR
        </textPath>
      </text>
      <text
        x="60"
        y="66"
        textAnchor="middle"
        fill={inkColor}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="24"
        fontWeight="600"
      >
        A &amp; M
      </text>
      <text
        fill={inkColor}
        fontSize="6.4"
        fontWeight="700"
        letterSpacing="1.5"
      >
        <textPath href={`#${uid}-bot`} startOffset="50%" textAnchor="middle">
          15 · 02 · 2027
        </textPath>
      </text>
    </svg>
  );
}

/**
 * Authentic Indian wedding editorial illustrations for all five functions.
 */
export function EventArtSvg({
  id,
  accentColor,
  inkColor = "#4E1E22",
  className = "w-14 h-14",
}: {
  id: FunctionArtworkId;
  accentColor: string;
  inkColor?: string;
  className?: string;
}) {
  switch (id) {
    case "haldi":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          {/* Marigold bloom & brass haldi urli */}
          <circle cx="40" cy="23" r="13" fill={accentColor} stroke={inkColor} strokeWidth="1.5" />
          <circle cx="40" cy="23" r="5.5" fill="#F8E8CE" stroke={inkColor} strokeWidth="1.2" />
          <path d="M16 46 C18 61, 28 67, 40 67 C52 67, 62 61, 64 46 Z" fill="#F8E8CE" stroke={inkColor} strokeWidth="1.5" />
          <ellipse cx="40" cy="46" rx="24" ry="5" fill={accentColor} stroke={inkColor} strokeWidth="1.4" />
        </svg>
      );

    case "mehendi":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          {/* Intricate henna paisley & bangle detail */}
          <path
            d="M42 12 C60 14, 64 34, 54 48 C46 60, 28 66, 22 56 C16 46, 24 34, 34 32 C42 30, 46 38, 42 44"
            fill="#F8E8CE"
            stroke={inkColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="40" cy="24" r="3.5" fill={accentColor} stroke={inkColor} strokeWidth="1.2" />
          <circle cx="28" cy="50" r="3" fill="#F5C85B" stroke={inkColor} strokeWidth="1.2" />
          <path d="M56 16 Q66 18 62 28" stroke={inkColor} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "sangeet":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          {/* Traditional Indian dholak drum & festive star */}
          <path d="M22 28 C34 22, 46 22, 58 28 L58 54 C46 60, 34 60, 22 54 Z" fill={accentColor} stroke={inkColor} strokeWidth="1.5" />
          <ellipse cx="22" cy="41" rx="6" ry="13" fill="#F8E8CE" stroke={inkColor} strokeWidth="1.4" />
          <ellipse cx="58" cy="41" rx="6" ry="13" fill="#F8E8CE" stroke={inkColor} strokeWidth="1.4" />
          <path d="M26 32 L38 41 L26 50 M54 32 L42 41 L54 50" stroke={inkColor} strokeWidth="1.2" />
          <circle cx="40" cy="14" r="3.5" fill="#F5C85B" stroke={inkColor} strokeWidth="1.2" />
        </svg>
      );

    case "wedding":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          {/* Sacred wedding mandap arch & Mangal Kalash */}
          <path d="M14 66 L14 34 C14 22, 28 18, 40 10 C52 18, 66 22, 66 34 L66 66 Z" fill="#F8E8CE" stroke={inkColor} strokeWidth="1.5" />
          <circle cx="40" cy="48" r="10" fill={accentColor} stroke={inkColor} strokeWidth="1.4" />
          <path d="M35 38 L45 38 L43 34 L37 34 Z" fill="#F5C85B" stroke={inkColor} strokeWidth="1.2" />
          <path d="M40 24 C44 28, 44 32, 40 34 C36 32, 36 28, 40 24 Z" fill="#A9C6B5" stroke={inkColor} strokeWidth="1.1" />
        </svg>
      );

    case "reception":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          {/* Rajasthani Jharokha arch & celebratory brass lamp */}
          <path d="M18 66 L18 34 C18 22, 30 18, 40 12 C50 18, 62 22, 62 34 L62 66 Z" fill="#F8E8CE" stroke={inkColor} strokeWidth="1.5" />
          <path d="M40 24 C43 30, 43 35, 40 39 C37 35, 37 30, 40 24 Z" fill="#E96B4B" />
          <path d="M27 44 C29 53, 34 57, 40 57 C46 57, 51 53, 53 44 Z" fill={accentColor} stroke={inkColor} strokeWidth="1.3" />
          <line x1="34" y1="59" x2="46" y2="59" stroke={inkColor} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * Custom editorial illustrated map of Jaipur for Section 6 (The Venue).
 */
export function JaipurMapSvg({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 360" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <rect x="0" y="0" width="560" height="360" fill="#F8E8CE" />
      <path d="M0 95 Q110 40 230 85 T440 70 L560 95 L560 0 L0 0 Z" fill="#A9C6B5" fillOpacity="0.52" />
      <path d="M0 80 Q95 55 180 78 T390 64" stroke="#4E1E22" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.4" />
      <path
        d="M65 215 C95 170, 215 168, 252 212 C275 242, 240 292, 165 292 C98 292, 46 258, 65 215 Z"
        fill="#8E9DD8"
        fillOpacity="0.45"
        stroke="#4E1E22"
        strokeWidth="1.4"
      />
      <text x="158" y="238" textAnchor="middle" fill="#4E1E22" fontSize="11" fontWeight="700" letterSpacing="1.6">
        JAL MAHAL LAKE
      </text>
      <path
        d="M30 335 C120 325, 220 300, 295 235 C345 190, 390 135, 515 70"
        stroke="#4E1E22"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M30 335 C120 325, 220 300, 295 235 C345 190, 390 135, 515 70"
        stroke="#F5C85B"
        strokeWidth="2.8"
        strokeDasharray="8 6"
        strokeLinecap="round"
      />
      <path d="M295 235 L465 275" stroke="#4E1E22" strokeWidth="1.8" strokeDasharray="5 4" />

      <g transform="translate(432, 44)">
        <rect x="0" y="0" width="98" height="28" rx="14" fill="#F5C85B" stroke="#4E1E22" strokeWidth="1.3" />
        <text x="49" y="18" textAnchor="middle" fill="#4E1E22" fontSize="10" fontWeight="700">
          AMER FORT · 8M
        </text>
      </g>

      <g transform="translate(335, 132)">
        <circle cx="24" cy="48" r="22" fill="#F4A7A9" fillOpacity="0.6" />
        <path
          d="M24 0 C37 0, 48 10.5, 48 24 C48 40, 24 62, 24 62 C24 62, 0 40, 0 24 C0 10.5, 11 0, 24 0 Z"
          fill="#E96B4B"
          stroke="#4E1E22"
          strokeWidth="1.8"
        />
        <circle cx="24" cy="23" r="8" fill="#F8E8CE" stroke="#4E1E22" strokeWidth="1.4" />
        <rect x="-48" y="68" width="144" height="32" rx="16" fill="#4E1E22" />
        <text x="24" y="88" textAnchor="middle" fill="#F8E8CE" fontSize="10.5" fontWeight="700" letterSpacing="1.2">
          SURYA MAHAL HAVELI
        </text>
      </g>

      <g transform="translate(24, 24)">
        <rect x="0" y="0" width="146" height="30" rx="15" fill="#F8E8CE" stroke="#4E1E22" strokeWidth="1.3" />
        <text x="73" y="19" textAnchor="middle" fill="#4E1E22" fontSize="9.5" fontWeight="700" letterSpacing="1">
          JAIPUR, RAJASTHAN
        </text>
      </g>

      <text x="468" y="294" textAnchor="middle" fill="#4E1E22" fontSize="10" fontWeight="700" letterSpacing="1">
        CITY PALACE · 15 MIN
      </text>
      <text x="95" y="346" textAnchor="middle" fill="#4E1E22" fontSize="10" fontWeight="700" letterSpacing="1">
        FROM JAI AIRPORT (40 MIN)
      </text>
    </svg>
  );
}

/**
 * Hand-etched Rajasthani lotus & paisley corner filigree for luxury stationery borders.
 */
export function CornerFiligreeSvg({
  color = "#C98E2B",
  className = "w-10 h-10",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path d="M 6 58 L 6 12 Q 6 6 12 6 L 58 6" stroke={color} strokeWidth="1.4" />
      <path d="M 12 52 L 12 18 Q 12 12 18 12 L 52 12" stroke={color} strokeWidth="0.7" opacity="0.65" />
      <path d="M 12 12 C 18 14, 24 18, 26 26 C 18 24, 14 18, 12 12 Z" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="0.9" />
      <circle cx="12" cy="12" r="2.2" fill={color} />
      <circle cx="32" cy="9" r="1.4" fill={color} opacity="0.7" />
      <circle cx="9" cy="32" r="1.4" fill={color} opacity="0.7" />
    </svg>
  );
}

/**
 * Delicate architectural mandala watermark backing for stationery blocks.
 */
export function MandalaWatermarkSvg({
  color = "#4E1E22",
  className = "w-72 h-72",
}: {
  color?: string;
  className?: string;
}) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
      <circle cx="120" cy="120" r="106" stroke={color} strokeWidth="0.9" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="82" stroke={color} strokeWidth="1" />
      <circle cx="120" cy="120" r="52" stroke={color} strokeWidth="0.8" />
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M 120 38 C 127 54, 127 72, 120 84 C 113 72, 113 54, 120 38 Z"
            stroke={color}
            strokeWidth="0.9"
          />
          <circle cx="120" cy="24" r="2.5" fill={color} />
        </g>
      ))}
    </svg>
  );
}
