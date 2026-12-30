'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface GoldenThreadProps {
  scrollYProgress: MotionValue<number>;
  reducedMotion: boolean;
}

export default function GoldenThread({ scrollYProgress, reducedMotion }: GoldenThreadProps) {
  const pathLength = useTransform(scrollYProgress, [0.04, 0.94], [0, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-24 sm:w-40 z-[5] opacity-55"
    >
      <svg
        viewBox="0 0 120 1200"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <motion.path
          d="M60 0 C92 140, 28 280, 60 420 C92 560, 28 700, 60 840 C92 980, 28 1100, 60 1200"
          fill="none"
          stroke="#C9A227"
          strokeWidth="1.6"
          strokeLinecap="round"
          pathLength={reducedMotion ? 1 : undefined}
          style={reducedMotion ? undefined : { pathLength }}
        />
        {/* Tiny marigold & diya buds along the thread */}
        {[210, 420, 630, 840, 1050].map((cy, idx) => (
          <circle
            key={cy}
            cx={idx % 2 === 0 ? 74 : 46}
            cy={cy}
            r="3.2"
            fill="#F28C28"
            fillOpacity="0.85"
          />
        ))}
      </svg>
    </div>
  );
}
