'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function WeddingEmblem({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Outer cusped arch */}
      <path
        d="M40 6 C48 16, 62 18, 66 32 C72 44, 64 62, 40 72 C16 62, 8 44, 14 32 C18 18, 32 16, 40 6 Z"
        stroke="#C9A45C"
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      <path
        d="M40 13 C46 21, 56 23, 59 34 C64 44, 57 57, 40 65 C23 57, 16 44, 21 34 C24 23, 34 21, 40 13 Z"
        stroke="#E5C994"
        strokeWidth="0.7"
        strokeOpacity="0.55"
      />
      {/* Central lotus */}
      <path d="M40 24 C45 31, 46 39, 40 47 C34 39, 35 31, 40 24 Z" fill="#C9A45C" fillOpacity="0.85" />
      <path d="M40 31 C48 33, 52 40, 44 47 C41 42, 40 37, 40 31 Z" fill="#E5C994" fillOpacity="0.65" />
      <path d="M40 31 C32 33, 28 40, 36 47 C39 42, 40 37, 40 31 Z" fill="#E5C994" fillOpacity="0.65" />
      <circle cx="40" cy="53" r="2" fill="#C9A45C" />
    </svg>
  );
}

export function OrnamentalDivider({ className = 'w-56' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 28" fill="none" className={className} aria-hidden="true">
      <line x1="8" y1="14" x2="96" y2="14" stroke="#C9A45C" strokeOpacity="0.5" strokeWidth="0.9" />
      <line x1="144" y1="14" x2="232" y2="14" stroke="#C9A45C" strokeOpacity="0.5" strokeWidth="0.9" />
      <path d="M120 4 L128 14 L120 24 L112 14 Z" stroke="#C9A45C" strokeWidth="1" fill="#401313" />
      <circle cx="120" cy="14" r="2.2" fill="#E5C994" />
      <circle cx="102" cy="14" r="1.5" fill="#C9A45C" fillOpacity="0.7" />
      <circle cx="138" cy="14" r="1.5" fill="#C9A45C" fillOpacity="0.7" />
    </svg>
  );
}

export function ArchCorner({ position = 'tl' }: { position?: 'tl' | 'tr' | 'bl' | 'br' }) {
  const flip = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-[-1]',
  }[position];

  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      className={`w-9 h-9 sm:w-11 sm:h-11 text-[#C9A45C] pointer-events-none ${flip}`}
      aria-hidden="true"
    >
      <path d="M4 44 L4 10 C4 6.5 6.5 4 10 4 L44 4" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.75" />
      <path d="M10 34 L10 14 C10 11.8 11.8 10 14 10 L34 10" stroke="#E5C994" strokeWidth="0.7" strokeOpacity="0.45" />
      <circle cx="13" cy="13" r="2" fill="#C9A45C" />
    </svg>
  );
}

export function StaircaseSpine({ label }: { label?: string }) {
  return (
    <div className="relative flex flex-col items-center py-6 sm:py-10 select-none" aria-hidden="true">
      {/* Vertical carved pillar & diagonal step motif */}
      <div className="w-px h-10 bg-gradient-to-b from-transparent via-[#C9A45C]/60 to-[#C9A45C]/80" />
      <svg viewBox="0 0 120 48" className="w-28 h-12 text-[#C9A45C]" fill="none">
        {/* Diagonal staircase railing silhouette */}
        <path d="M16 40 L44 26 L76 26 L104 12" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.75" />
        <path d="M16 44 L44 30 L76 30 L104 16" stroke="#E5C994" strokeWidth="0.6" strokeOpacity="0.45" />
        {/* Carved balusters */}
        <line x1="30" y1="33" x2="30" y2="42" stroke="currentColor" strokeOpacity="0.55" />
        <line x1="60" y1="26" x2="60" y2="38" stroke="currentColor" strokeOpacity="0.55" />
        <line x1="90" y1="19" x2="90" y2="29" stroke="currentColor" strokeOpacity="0.55" />
        <circle cx="60" cy="28" r="3" fill="#401313" stroke="currentColor" strokeWidth="1.1" />
      </svg>
      {label && (
        <span className="mt-1 font-sans text-[10px] tracking-[0.28em] uppercase text-[#C9A45C]/75">
          {label}
        </span>
      )}
      <div className="w-px h-10 bg-gradient-to-b from-[#C9A45C]/80 via-[#C9A45C]/50 to-transparent mt-1" />
    </div>
  );
}

export function GoldenParticles() {
  const particles = [
    { id: 1, left: '12%', top: '18%', delay: 0, dur: 9 },
    { id: 2, left: '28%', top: '42%', delay: 2.2, dur: 11 },
    { id: 3, left: '52%', top: '24%', delay: 1.4, dur: 10 },
    { id: 4, left: '74%', top: '55%', delay: 3.1, dur: 12 },
    { id: 5, left: '86%', top: '28%', delay: 0.8, dur: 9.5 },
    { id: 6, left: '38%', top: '72%', delay: 4.0, dur: 11.5 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.left, top: p.top }}
          className="absolute w-1.5 h-1.5 rounded-full bg-[#E5C994]/45 blur-[0.5px]"
          animate={{
            y: [0, -28, 0],
            opacity: [0.15, 0.65, 0.15],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
