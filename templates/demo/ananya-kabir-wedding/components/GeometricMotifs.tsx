import React from "react";

export function KhatamStarMedallion({
  className = "w-7 h-7",
  color = "#DFB164",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="14"
        y="14"
        width="36"
        height="36"
        stroke={color}
        strokeWidth="1.5"
      />
      <rect
        x="14"
        y="14"
        width="36"
        height="36"
        stroke={color}
        strokeWidth="1.5"
        transform="rotate(45 32 32)"
      />
      <circle cx="32" cy="32" r="10" stroke={color} strokeWidth="1.4" />
      <circle cx="32" cy="32" r="3" fill={color} />
    </svg>
  );
}

export function ArchitecturalDivider({
  light = false,
  label,
}: {
  light?: boolean;
  label?: string;
}) {
  const starColor = light ? "#274463" : "#DFB164";
  const textClass = light ? "text-[#274463]/75" : "text-[#DFB164]/80";

  return (
    <div className="mx-auto my-2 flex w-full max-w-4xl items-center gap-4 px-6">
      <div
        className={`h-px flex-1 ${
          light
            ? "bg-gradient-to-r from-transparent via-[#274463]/35 to-[#274463]/55"
            : "bg-gradient-to-r from-transparent via-[#DFB164]/30 to-[#DFB164]/60"
        }`}
      />
      <div className="flex items-center gap-3 shrink-0">
        <KhatamStarMedallion className="h-5 w-5" color={starColor} />
        {label ? (
          <span
            className={`text-[10px] font-medium tracking-[0.34em] uppercase ${textClass}`}
          >
            {label}
          </span>
        ) : null}
        <KhatamStarMedallion className="h-5 w-5" color={starColor} />
      </div>
      <div
        className={`h-px flex-1 ${
          light
            ? "bg-gradient-to-l from-transparent via-[#274463]/35 to-[#274463]/55"
            : "bg-gradient-to-l from-transparent via-[#DFB164]/30 to-[#DFB164]/60"
        }`}
      />
    </div>
  );
}

export function BrassDiyaFlame({ lit = true }: { lit?: boolean }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="h-8 w-8 shrink-0"
      aria-hidden="true"
    >
      {lit ? (
        <>
          <circle cx="20" cy="12" r="8" fill="#DFB164" fillOpacity="0.18" />
          <path
            d="M20 6C22.4 10 24 12.6 24 15.2C24 17.6 22.2 19.5 20 19.5C17.8 19.5 16 17.6 16 15.2C16 12.6 17.6 10 20 6Z"
            fill="#F4C76E"
          />
          <path
            d="M20 11C21.1 13 21.8 14.3 21.8 15.7C21.8 16.9 21 17.8 20 17.8C19 17.8 18.2 16.9 18.2 15.7C18.2 14.3 18.9 13 20 11Z"
            fill="#FFF7DE"
          />
        </>
      ) : null}
      <path
        d="M9 22H31C29.5 28 25.2 31.5 20 31.5C14.8 31.5 10.5 28 9 22Z"
        stroke="#DFB164"
        strokeWidth="1.5"
        fill="#DFB164"
        fillOpacity="0.14"
      />
      <path
        d="M15 34H25"
        stroke="#DFB164"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
