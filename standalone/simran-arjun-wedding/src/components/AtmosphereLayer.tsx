'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

const BOKEH_ORBS = [
  { left: '8%', top: '14%', size: 180, color: 'rgba(216, 27, 96, 0.12)' },
  { left: '78%', top: '18%', size: 220, color: 'rgba(246, 201, 69, 0.16)' },
  { left: '22%', top: '38%', size: 160, color: 'rgba(242, 140, 40, 0.13)' },
  { left: '72%', top: '48%', size: 210, color: 'rgba(216, 27, 96, 0.10)' },
  { left: '14%', top: '66%', size: 190, color: 'rgba(201, 162, 39, 0.14)' },
  { left: '82%', top: '76%', size: 170, color: 'rgba(246, 201, 69, 0.14)' },
  { left: '46%', top: '26%', size: 150, color: 'rgba(252, 228, 236, 0.25)' },
  { left: '54%', top: '84%', size: 200, color: 'rgba(242, 140, 40, 0.11)' },
];

const DUST_SPARKLES = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 19 + 7) % 94}%`,
  top: `${(i * 29 + 11) % 92}%`,
  delay: `${(i % 6) * 0.7}s`,
  dur: `${3.2 + (i % 4) * 0.9}s`,
}));

export default function AtmosphereLayer({
  scrollYProgress,
  reducedMotion,
  lowEnd,
}: {
  scrollYProgress: MotionValue<number>;
  reducedMotion: boolean;
  lowEnd: boolean;
}) {
  const rayRotate = useTransform(scrollYProgress, [0, 1], [-8, 10]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      {/* Soft shifting top-left warm light ray */}
      <motion.div
        style={reducedMotion ? undefined : { rotate: rayRotate }}
        className="absolute -top-[20%] -left-[15%] w-[85vw] h-[75vh] origin-top-left"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse at 20% 20%, rgba(255, 246, 227, 0.42) 0%, rgba(246, 201, 69, 0.12) 42%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Soft drifting bokeh orbs */}
      {!lowEnd &&
        BOKEH_ORBS.map((orb, idx) => (
          <div
            key={idx}
            className="absolute rounded-full"
            style={{
              left: orb.left,
              top: orb.top,
              width: `${orb.size}px`,
              height: `${orb.size}px`,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            }}
          />
        ))}

      {/* Golden-dust sparkles */}
      {!reducedMotion &&
        !lowEnd &&
        DUST_SPARKLES.map((d, idx) => (
          <span
            key={idx}
            className="absolute w-1 h-1 rounded-full bg-haldi/80"
            style={{
              left: d.left,
              top: d.top,
              animation: `dustTwinkle ${d.dur} ease-in-out ${d.delay} infinite`,
            }}
          />
        ))}

      {/* Warm page vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 58%, rgba(74, 16, 48, 0.14) 100%)',
        }}
      />
    </div>
  );
}
