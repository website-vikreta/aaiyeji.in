'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function FallingPetals() {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  const petals = [
    { id: 1, left: '9%', delay: 0, dur: 15, drift: 42, size: 14, color: '#F4D9DC' },
    { id: 2, left: '24%', delay: 3.5, dur: 18, drift: -36, size: 11, color: '#FFF5ED' },
    { id: 3, left: '46%', delay: 6.2, dur: 16, drift: 48, size: 13, color: '#F4D9DC' },
    { id: 4, left: '68%', delay: 1.8, dur: 19, drift: -40, size: 12, color: '#E8B8BE' },
    { id: 5, left: '84%', delay: 5.0, dur: 17, drift: 32, size: 14, color: '#FFF5ED' },
    { id: 6, left: '93%', delay: 8.2, dur: 20, drift: -30, size: 11, color: '#F4D9DC' },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          style={{ left: p.left, width: p.size, height: p.size * 1.25 }}
          className="absolute -top-6"
          initial={{ y: -24, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '106vh'],
            x: [0, p.drift, 0],
            opacity: [0, 0.72, 0.72, 0],
            rotate: [0, 135, 240],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 20 26" className="w-full h-full drop-shadow-sm">
            <path
              d="M10 1 C16 6, 18 14, 14 21 C11 25, 7 25, 5 20 C2 13, 4 6, 10 1 Z"
              fill={p.color}
              fillOpacity="0.82"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
