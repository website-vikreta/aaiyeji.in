"use client";

import React from "react";

interface BrassPlaqueProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function BrassPlaque({ title, subtitle, className = "" }: BrassPlaqueProps) {
  return (
    <div
      className={`brass-plaque inline-flex flex-col items-center rounded-[2px] border border-[#704C3B]/40 px-5 py-2.5 text-center ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="h-1 w-1 rounded-full bg-[#24221F]/60" />
        <span className="font-display text-[10px] font-semibold tracking-[0.26em] text-[#24221F] uppercase sm:text-[11px]">
          {title}
        </span>
        <span className="h-1 w-1 rounded-full bg-[#24221F]/60" />
      </div>
      {subtitle ? (
        <span className="mt-1 font-editorial text-xs italic tracking-wide text-[#24221F]/85 sm:text-sm">
          {subtitle}
        </span>
      ) : null}
    </div>
  );
}

export function ClassicalDivider({ dark = false }: { dark?: boolean }) {
  const lineColor = dark ? "bg-[#B49A70]/30" : "bg-[#704C3B]/25";
  const accentColor = dark ? "text-[#B49A70]" : "text-[#704C3B]";

  return (
    <div className="my-6 flex items-center justify-center gap-4" aria-hidden="true">
      <span className={`h-px w-14 sm:w-24 ${lineColor}`} />
      <svg
        width="26"
        height="18"
        viewBox="0 0 26 18"
        fill="none"
        className={accentColor}
      >
        <path
          d="M1 9H7M19 9H25M13 2L16.5 9L13 16L9.5 9L13 2Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="13" cy="9" r="1.4" fill="currentColor" />
      </svg>
      <span className={`h-px w-14 sm:w-24 ${lineColor}`} />
    </div>
  );
}

export function OrnateCornerFiligree({
  position,
}: {
  position: "tl" | "tr" | "bl" | "br";
}) {
  const rotation =
    position === "tl"
      ? "rotate-0"
      : position === "tr"
        ? "rotate-90"
        : position === "br"
          ? "rotate-180"
          : "-rotate-90";

  const placement =
    position === "tl"
      ? "top-3 left-3"
      : position === "tr"
        ? "top-3 right-3"
        : position === "br"
          ? "bottom-3 right-3"
          : "bottom-3 left-3";

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${placement} ${rotation} text-[#B49A70]/70`}
    >
      <path d="M2 28V6C2 3.79086 3.79086 2 6 2H28" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 22V8.5C7 7.67157 7.67157 7 8.5 7H22" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.65" />
      <circle cx="7" cy="7" r="1.75" fill="currentColor" />
    </svg>
  );
}

interface GildedMuseumFrameProps {
  children: React.ReactNode;
  variant?: "gold" | "walnut";
  className?: string;
}

export function GildedMuseumFrame({
  children,
  variant = "gold",
  className = "",
}: GildedMuseumFrameProps) {
  return (
    <div
      className={`${variant === "gold" ? "gilded-frame" : "walnut-frame"} relative rounded-[2px] ${className}`}
    >
      <div className="gilded-frame-inner relative">
        <div className="gilded-mat relative overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
