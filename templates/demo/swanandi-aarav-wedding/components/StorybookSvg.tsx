import React from "react";

export function GaneshaLineIcon({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="32" cy="34" r="26" strokeOpacity=".28" />
      <path d="M24 16 L28 8 L32 13 L36 8 L40 16" />
      <circle cx="28" cy="7" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="36" cy="7" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="32" cy="5.5" r="1.4" fill="currentColor" stroke="none" />
      <path d="M24 17c-5 0-9 4-10 10-1 6 2 11 7 12" />
      <path d="M40 17c5 0 9 4 10 10 1 6-2 11-7 12" />
      <path d="M24 17c1-4 4-6 8-6s7 2 8 6c2 6 1 13-2 17-3 4-4 6-6 6s-3-2-6-6c-3-4-4-11-2-17Z" />
      <path d="M32 39c0 5 4 8 3 13-1 4-6 5-9 2-2-2-2-5 0-7" />
      <path d="M26 37c-1 4 0 7 2 9" />
      <path d="M38 37c1 4 0 7-2 9" />
      <circle cx="27" cy="27" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="37" cy="27" r="1.3" fill="currentColor" stroke="none" />
      <path d="M32 19v4" />
      <circle cx="32" cy="25" r="1" fill="currentColor" stroke="none" />
      <path d="M20 58c5-3 19-3 24 0" />
    </svg>
  );
}

export function LotusEmblem({ className = "w-7 h-5 mx-auto text-[#881337]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <path d="M20 3c-4 5-4 11 0 17 4-6 4-12 0-17zM20 20c-6-1-11-5-13-11 6 0 10 4 13 11zM20 20c6-1 11-5 13-11-6 0-10 4-13 11zM20 20c-7 1-13 0-17-4M20 20c7 1 13 0 17-4" />
    </svg>
  );
}

export function LotusRule({ className = "" }: { className?: string }) {
  return (
    <div className={`lotus-rule ${className}`} aria-hidden="true">
      <svg className="w-[18px] h-[11px]" viewBox="0 0 20 12" fill="currentColor">
        <path d="M10 0c-2 3-2 6 0 9 2-3 2-6 0-9zM10 9C7 9 4 7 3 4c3 0 6 2 7 5zm0 0c3 0 6-2 7-5-3 0-6 2-7 5z" />
      </svg>
    </div>
  );
}

export function CeremonyMedallionIcon({
  motif,
  color,
}: {
  motif: "halad" | "mehendi" | "muhurtham" | "feast";
  color: string;
}) {
  return (
    <div
      className="w-[74px] h-[74px] rounded-full shrink-0 grid place-items-center"
      style={{
        color,
        background: "radial-gradient(circle, #fff9ef, #f5e2c6)",
        boxShadow:
          "inset 0 0 0 1px rgba(185,139,62,0.65), inset 0 0 0 5px #fbf2e6, inset 0 0 0 6px rgba(185,139,62,0.3), 0 10px 24px -14px rgba(91,58,46,0.6)",
      }}
    >
      {motif === "halad" && (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M9 22h22c-1 7-6 11-11 11s-10-4-11-11Z" />
          <path d="M13 22c2-3 5-4 7-4s5 1 7 4" />
          <path d="M20 8c3 3 3 6 0 9-3-3-3-6 0-9Z" fill="#FACC15" fillOpacity="0.45" />
          <path d="M11 14c3 1 5 3 6 6M29 14c-3 1-5 3-6 6" stroke="#15803D" />
        </svg>
      )}
      {motif === "mehendi" && (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.35">
          <circle cx="20" cy="20" r="12" strokeDasharray="2 3" />
          <circle cx="20" cy="20" r="6" />
          <path d="M20 6v6M20 28v6M6 20h6M28 20h6M10 10l4 4M26 26l4 4M30 10l-4 4M14 26l-4 4" strokeLinecap="round" />
          <circle cx="20" cy="20" r="2" fill="currentColor" />
        </svg>
      )}
      {motif === "muhurtham" && (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 8c4 5 5 10 0 14-5-4-4-9 0-14Z" fill="#F97316" fillOpacity="0.35" />
          <path d="M11 26h18l-2 6H13l-2-6Z" />
          <path d="M9 22h22" />
          <circle cx="15" cy="17" r="1.5" fill="currentColor" />
          <circle cx="25" cy="17" r="1.5" fill="currentColor" />
        </svg>
      )}
      {motif === "feast" && (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M7 22c7-6 19-6 26 0-7 6-19 6-26 0Z" fill="#16A34A" fillOpacity="0.2" />
          <path d="M9 22h22" />
          <circle cx="15" cy="20" r="2.2" fill="#F59E0B" />
          <circle cx="20" cy="19.5" r="2.5" fill="#9F1239" />
          <circle cx="25" cy="20" r="2.2" fill="#F59E0B" />
          <path d="M20 10v4M17 14c0-2 6-2 6 0" />
        </svg>
      )}
    </div>
  );
}

export function CoupleCrestMonogram() {
  return (
    <svg className="w-[124px] h-[124px] mx-auto" viewBox="0 0 120 120" aria-label="A and S monogram">
      <circle cx="60" cy="62" r="44" fill="none" stroke="#B98B3E" strokeWidth="1" />
      <circle cx="60" cy="62" r="40" fill="#FFF7EA" stroke="#B98B3E" strokeOpacity=".4" strokeWidth=".7" />
      <g transform="translate(60 18)">
        <g fill="#FFFDF7" stroke="#D9C49A" strokeWidth=".6">
          <ellipse cx="0" cy="-5" rx="3.2" ry="5.2" />
          <ellipse cx="0" cy="-5" rx="3.2" ry="5.2" transform="rotate(72)" />
          <ellipse cx="0" cy="-5" rx="3.2" ry="5.2" transform="rotate(144)" />
          <ellipse cx="0" cy="-5" rx="3.2" ry="5.2" transform="rotate(216)" />
          <ellipse cx="0" cy="-5" rx="3.2" ry="5.2" transform="rotate(288)" />
        </g>
        <circle r="2.3" fill="#F59E0B" />
        <path d="M-9 4c-6-1-10 1-12 5M9 4c6-1 10 1 12 5" stroke="#15803D" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <ellipse cx="-16" cy="6" rx="4" ry="1.8" fill="#16A34A" transform="rotate(-20 -16 6)" />
        <ellipse cx="16" cy="6" rx="4" ry="1.8" fill="#16A34A" transform="rotate(20 16 6)" />
      </g>
      <text
        x="60"
        y="72"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, serif"
        fontStyle="italic"
        fontWeight="600"
        fontSize="30"
        fill="#881337"
      >
        A<tspan fontSize="18" fill="#B98B3E" dx="3" dy="-2">&amp;</tspan><tspan dx="3" dy="2">S</tspan>
      </text>
      <path d="M48 84c4 3 8 4 12 4s8-1 12-4" stroke="#EA580C" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M60 93c-2.6-2-4.4-3.6-4.4-5.4 0-1.2 1-2.2 2.2-2.2.9 0 1.7.5 2.2 1.2.5-.7 1.3-1.2 2.2-1.2 1.2 0 2.2 1 2.2 2.2 0 1.8-1.8 3.4-4.4 5.4z" fill="#C81E32" />
    </svg>
  );
}

const PETAL_LIST = [
  { left: "8%", delay: "0s", duration: "11s", color: "#F59E0B" },
  { left: "19%", delay: "2.4s", duration: "13s", color: "#E11D48" },
  { left: "31%", delay: "4.2s", duration: "12s", color: "#FACC15" },
  { left: "45%", delay: "1.1s", duration: "14s", color: "#FFFBEB" },
  { left: "58%", delay: "3.6s", duration: "11.5s", color: "#EA580C" },
  { left: "72%", delay: "0.7s", duration: "13.5s", color: "#BE123C" },
  { left: "84%", delay: "5s", duration: "12.5s", color: "#FACC15" },
  { left: "92%", delay: "2.1s", duration: "14.5s", color: "#FFFBEB" },
];

export function StorybookPetals({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
      aria-hidden="true"
    >
      {PETAL_LIST.map((p, idx) => (
        <span
          key={idx}
          className="storybook-petal block w-[14px] h-[11px] rounded-[70%_10%]"
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
