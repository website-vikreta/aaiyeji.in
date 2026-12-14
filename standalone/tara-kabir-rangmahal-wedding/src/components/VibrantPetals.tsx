"use client";

import React from "react";

const PETALS = [
  { left: "7%", duration: "14s", delay: "0s", size: 12, color: "#E04826" },
  { left: "19%", duration: "18s", delay: "-4s", size: 11, color: "#EE9B00" },
  { left: "34%", duration: "15s", delay: "-8s", size: 13, color: "#C2185B" },
  { left: "51%", duration: "19s", delay: "-2s", size: 10, color: "#EE9B00" },
  { left: "67%", duration: "16s", delay: "-10s", size: 12, color: "#E04826" },
  { left: "81%", duration: "17s", delay: "-6s", size: 11, color: "#C2185B" },
  { left: "92%", duration: "14s", delay: "-11s", size: 10, color: "#EE9B00" },
];

export function VibrantPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((p, idx) => (
        <span
          key={idx}
          className="animate-vibrant-petal absolute -top-10 block rounded-tl-full rounded-br-full opacity-0"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${Math.round(p.size * 0.72)}px`,
              backgroundColor: p.color,
              boxShadow: "0 0 10px rgba(238,155,0,0.28)",
              "--petal-duration": p.duration,
              "--petal-delay": p.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
