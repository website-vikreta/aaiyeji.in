"use client";

import React from "react";

const PETALS = [
  { left: "6%", delay: "0s", duration: "13s", size: 14, color: "#FACC15", shape: "round" },
  { left: "14%", delay: "3s", duration: "16s", size: 11, color: "#FFFBEB", shape: "jasmine" },
  { left: "23%", delay: "1.5s", duration: "14s", size: 16, color: "#F97316", shape: "round" },
  { left: "34%", delay: "5s", duration: "17s", size: 12, color: "#E11D48", shape: "petal" },
  { left: "46%", delay: "2.2s", duration: "15s", size: 10, color: "#FFFBEB", shape: "jasmine" },
  { left: "58%", delay: "4.1s", duration: "13.5s", size: 15, color: "#F59E0B", shape: "round" },
  { left: "69%", delay: "0.8s", duration: "16.5s", size: 13, color: "#FB7185", shape: "petal" },
  { left: "78%", delay: "6s", duration: "15s", size: 12, color: "#FACC15", shape: "round" },
  { left: "87%", delay: "2.8s", duration: "14.5s", size: 10, color: "#FFFBEB", shape: "jasmine" },
  { left: "94%", delay: "4.8s", duration: "17.5s", size: 15, color: "#EA580C", shape: "petal" },
];

export default function PetalDrift() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="animate-petal absolute -top-8 block opacity-0"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        >
          {petal.shape === "jasmine" ? (
            <svg width={petal.size} height={petal.size} viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="4" r="3" fill={petal.color} opacity="0.92" />
              <circle cx="16" cy="10" r="3" fill={petal.color} opacity="0.92" />
              <circle cx="10" cy="16" r="3" fill={petal.color} opacity="0.92" />
              <circle cx="4" cy="10" r="3" fill={petal.color} opacity="0.92" />
              <circle cx="10" cy="10" r="2.2" fill="#FDE047" />
            </svg>
          ) : (
            <svg width={petal.size} height={petal.size} viewBox="0 0 20 20" fill="none">
              <path
                d="M10 1 C15 5 18 12 10 19 C2 12 5 5 10 1 Z"
                fill={petal.color}
                opacity="0.88"
              />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
