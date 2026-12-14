import React from "react";

export function HangingKalira({ className = "w-16 h-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Golden thread */}
      <line x1="40" y1="0" x2="40" y2="34" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="40" cy="36" r="5" fill="currentColor" />
      {/* Upper umbrella dome */}
      <path
        d="M16 62 C22 44, 58 44, 64 62 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Hanging bell chains */}
      <line x1="22" y1="62" x2="20" y2="112" stroke="currentColor" strokeWidth="1.1" />
      <line x1="40" y1="62" x2="40" y2="132" stroke="currentColor" strokeWidth="1.2" />
      <line x1="58" y1="62" x2="60" y2="112" stroke="currentColor" strokeWidth="1.1" />
      {/* Little jhumka domes */}
      <path d="M13 118 C16 108, 24 108, 27 118 Z" fill="currentColor" />
      <path d="M53 118 C56 108, 64 108, 67 118 Z" fill="currentColor" />
      {/* Center large kalira */}
      <path
        d="M25 148 C30 128, 50 128, 55 148 Z"
        fill="currentColor"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="20" cy="124" r="2.2" fill="#5B1B48" />
      <circle cx="60" cy="124" r="2.2" fill="#5B1B48" />
      <circle cx="32" cy="156" r="2.5" fill="#E87A14" />
      <circle cx="40" cy="162" r="3" fill="#C83E2B" />
      <circle cx="48" cy="156" r="2.5" fill="#E87A14" />
    </svg>
  );
}

export function PhulkariCrest({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Phulkari diamond star */}
      <polygon
        points="60,8 112,60 60,112 8,60"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <polygon
        points="60,20 100,60 60,100 20,60"
        stroke="#5B1B48"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <circle cx="60" cy="60" r="26" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <text
        x="47"
        y="65"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontFamily="Georgia, serif"
        fontWeight="bold"
      >
        M
      </text>
      <text
        x="73"
        y="65"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontFamily="Georgia, serif"
        fontWeight="bold"
      >
        Z
      </text>
      <circle cx="60" cy="60" r="2.4" fill="#C83E2B" />
    </svg>
  );
}

export function PhulkariDiamondDivider({ className = "w-56 h-7" }: { className?: string }) {
  return (
    <div className="flex items-center justify-center text-sarson" aria-hidden="true">
      <svg viewBox="0 0 260 28" fill="none" className={className}>
        <line x1="6" y1="14" x2="98" y2="14" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
        <line x1="162" y1="14" x2="254" y2="14" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
        <polygon points="112,14 120,7 128,14 120,21" fill="#14486B" fillOpacity="0.82" />
        <polygon points="130,4 140,14 130,24 120,14" fill="#5B1B48" />
        <polygon points="132,14 140,7 148,14 140,21" fill="#E87A14" fillOpacity="0.92" />
      </svg>
    </div>
  );
}
