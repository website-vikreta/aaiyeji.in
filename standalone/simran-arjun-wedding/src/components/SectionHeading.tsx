'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Lang } from '@/data/wedding';

interface SectionHeadingProps {
  title: string;
  lang: Lang;
  light?: boolean;
  reducedMotion?: boolean;
}

export default function SectionHeading({
  title,
  lang,
  light = false,
  reducedMotion = false,
}: SectionHeadingProps) {
  return (
    <div className="relative inline-flex flex-col items-center justify-center px-10 py-3">
      {/* Mehndi Corner Ornaments framing the heading */}
      <motion.img
        src="/to-simran-arjun-wedding/assets/corners/corner-01.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={64}
        height={64}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 0.85, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none select-none absolute -top-2 -left-1 w-10 sm:w-12 h-auto cutout-shadow"
      />
      <motion.img
        src="/to-simran-arjun-wedding/assets/corners/corner-02.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={64}
        height={64}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 0.85, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="pointer-events-none select-none absolute -top-2 -right-1 w-10 sm:w-12 h-auto cutout-shadow"
      />

      <h2
        className={`text-3xl sm:text-5xl font-semibold ${
          light ? 'text-cream' : 'text-maroon soft-text-glow'
        } ${lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'}`}
      >
        {title}
      </h2>

      {/* Hand-drawn squiggle underline */}
      <svg viewBox="0 0 180 14" aria-hidden="true" className="w-36 sm:w-44 h-3.5 mt-1 text-gold">
        <motion.path
          d="M6 8 Q 32 2, 58 8 T 114 8 T 174 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="200"
          initial={reducedMotion ? false : { strokeDashoffset: 200 }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
