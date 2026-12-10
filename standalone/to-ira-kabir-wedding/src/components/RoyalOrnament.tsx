import React from "react";

export function RoyalCameoCrest({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate scalloped porcelain cameo */}
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2.5 4"
        opacity="0.7"
      />
      <ellipse
        cx="60"
        cy="60"
        rx="42"
        ry="48"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.9"
      />
      {/* Four-point celestial stars */}
      <path
        d="M60 4 L62 10 L68 12 L62 14 L60 20 L58 14 L52 12 L58 10 Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M60 100 L62 106 L68 108 L62 110 L60 116 L58 110 L52 108 L58 106 Z"
        fill="currentColor"
        opacity="0.85"
      />
      {/* Heart filigree */}
      <path
        d="M60 84 C60 84 31 67 31 48 C31 38 39 31 48 31 C54 31 58 34.5 60 38 C62 34.5 66 31 72 31 C81 31 89 38 89 48 C89 67 60 84 60 84 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <text
        x="47"
        y="61"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontFamily="Georgia, serif"
        fontStyle="italic"
      >
        I
      </text>
      <text
        x="73"
        y="61"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontFamily="Georgia, serif"
        fontStyle="italic"
      >
        K
      </text>
      <circle cx="60" cy="56" r="2" fill="currentColor" />
    </svg>
  );
}

export function LaceDivider({
  className = "w-56 h-7",
  tone = "amethyst",
}: {
  className?: string;
  tone?: "amethyst" | "champagne" | "light";
}) {
  const colorClass =
    tone === "champagne"
      ? "text-champagne"
      : tone === "light"
        ? "text-champagne-light"
        : "text-mauve/75";

  return (
    <div className={`flex items-center justify-center ${colorClass}`} aria-hidden="true">
      <svg viewBox="0 0 260 28" fill="none" className={className}>
        <line x1="6" y1="14" x2="96" y2="14" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
        <line x1="164" y1="14" x2="254" y2="14" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
        <circle cx="106" cy="14" r="3" stroke="currentColor" strokeWidth="1" />
        <circle cx="154" cy="14" r="3" stroke="currentColor" strokeWidth="1" />
        <path
          d="M130 22 C130 22 119 15.5 119 10 C119 7.2 121.4 5 124.4 5 C126.5 5 128.5 6.2 130 8.1 C131.5 6.2 133.5 5 135.6 5 C138.6 5 141 7.2 141 10 C141 15.5 130 22 130 22 Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
      </svg>
    </div>
  );
}
