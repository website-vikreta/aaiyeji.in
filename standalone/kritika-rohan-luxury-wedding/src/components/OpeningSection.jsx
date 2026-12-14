import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingData } from '../config/weddingData';
import PetalOverlay from './PetalOverlay';

export default function OpeningSection({ reducedMotion = false }) {
  return (
    <section
      id="opening"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#F6EDE0]"
    >
      {/* Sharp First Umbrella Background — no blur or washed-out mask */}
      <img
        src="/assets/umbrella/01_hero_palace_entrance.webp"
        alt="Sunlit sandstone palace entrance arch adorned with red roses and jasmine garlands"
        className="absolute inset-0 w-full h-full object-cover object-[center_35%] md:object-center select-none pointer-events-none"
      />

      <PetalOverlay reducedMotion={reducedMotion} />

      {/* Central Arch Typography */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className="relative z-30 text-center px-6 py-16 max-w-2xl mx-auto"
      >
        <svg
          viewBox="0 0 80 28"
          aria-hidden="true"
          className="w-16 h-6 mx-auto mb-5 text-gold"
        >
          <path
            d="M4 14 H28 M52 14 H76 M40 4 L45 14 L40 24 L35 14 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="40" cy="14" r="2.2" fill="#9E2A2B" />
        </svg>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[0.22em] uppercase text-burgundy">
          Together
        </h1>
        <p className="mt-2 font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-gold font-semibold">
          A Beautiful Beginning
        </p>

        <div className="my-7 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gold/70" />
          <span className="w-1.5 h-1.5 rotate-45 bg-vermilion" />
          <span className="h-px w-10 bg-gold/70" />
        </div>

        <p className="font-script text-5xl sm:text-7xl text-espresso leading-tight">
          {weddingData.couple.bride}
          <span className="block sm:inline text-3xl sm:text-5xl text-vermilion mx-2 sm:mx-4">
            &amp;
          </span>
          {weddingData.couple.groom}
        </p>

        <p className="mt-6 font-serif text-lg sm:text-2xl text-espresso font-medium tracking-wide">
          {weddingData.date.display}
        </p>
        <p className="mt-1 font-sans text-xs tracking-[0.24em] uppercase text-leaf font-semibold">
          {weddingData.venue.city}
        </p>
      </motion.div>

      <a
        href="#family-invitation"
        aria-label="Scroll to The Family Invitation"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 text-burgundy hover:text-vermilion transition-colors"
      >
        <span className="font-sans text-[10px] tracking-[0.28em] uppercase font-medium">
          Scroll
        </span>
        <ChevronDown className={`w-4 h-4 ${reducedMotion ? '' : 'animate-bounce'}`} />
      </a>
    </section>
  );
}
