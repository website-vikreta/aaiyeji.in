"use client";

import React from "react";

const PETAL_SPECS = [
  { left: "6%", duration: "17s", delay: "0s", size: 12, tone: "#C9A3A7" },
  { left: "16%", duration: "21s", delay: "-5s", size: 10, tone: "#F1E8D9" },
  { left: "29%", duration: "15s", delay: "-9s", size: 13, tone: "#C9A3A7" },
  { left: "44%", duration: "22s", delay: "-3s", size: 9, tone: "#E2C58F" },
  { left: "61%", duration: "18s", delay: "-11s", size: 12, tone: "#C9A3A7" },
  { left: "76%", duration: "20s", delay: "-7s", size: 10, tone: "#F1E8D9" },
  { left: "89%", duration: "16s", delay: "-13s", size: 11, tone: "#C9A3A7" },
];

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {PETAL_SPECS.map((petal, idx) => (
        <span
          key={idx}
          className="animate-petal absolute -top-10 block rounded-tl-full rounded-br-full opacity-0"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 0.72)}px`,
              backgroundColor: petal.tone,
              boxShadow: "0 0 8px rgba(201,163,167,0.28)",
              "--petal-duration": petal.duration,
              "--petal-delay": petal.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
