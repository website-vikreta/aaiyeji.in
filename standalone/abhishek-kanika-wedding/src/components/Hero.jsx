import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import LanternField from '../components/LanternField';

export default function Hero({ reducedMotion = false }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-deepOcean"
    >
      {/* Sunset sky & turquoise ocean backdrop */}
      <img
        src="/assets/hero-beach-sunset.webp"
        alt="Vibrant pink and orange sunset sky over a turquoise-blue ocean"
        className={`absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none ${
          reducedMotion ? '' : 'ocean-drift'
        }`}
      />

      {/* Subtle atmospheric gradient preserving sky & ocean clarity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-magenta/20 via-transparent to-deepOcean/25"
      />

      {/* Multi-depth floating paper sky lanterns */}
      <LanternField reducedMotion={reducedMotion} density="full" />

      {/* Central Editorial Typography */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="relative z-20 text-center px-6 py-10 max-w-3xl mx-auto"
      >
        <p className="font-sans text-[11px] sm:text-xs tracking-[0.36em] uppercase text-ivory/90 mb-6">
          Together With Their Families
        </p>

        <h1 className="font-serif font-light text-ivory tracking-[0.14em] leading-[1.08]">
          <span className="block text-5xl sm:text-7xl md:text-8xl uppercase">Abhishek</span>
          <span className="block font-serif italic text-xl sm:text-2xl tracking-[0.38em] uppercase text-ivory/90 my-3 sm:my-4">
            Weds
          </span>
          <span className="block text-5xl sm:text-7xl md:text-8xl uppercase">Kanika</span>
        </h1>

        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="h-px w-10 sm:w-16 bg-ivory/60" />
          <span className="font-sans text-[11px] sm:text-xs tracking-[0.3em] uppercase text-ivory/95">
            14th &amp; 15th November 2027 • Goa, India
          </span>
          <span className="h-px w-10 sm:w-16 bg-ivory/60" />
        </div>

        <p className="mt-4 font-serif italic text-lg sm:text-2xl text-ivory/95 tracking-wide">
          A Celebration of Love by the Sea
        </p>
      </motion.div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#invitation"
        aria-label="Scroll to the wedding invitation"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 text-ivory/90 hover:text-ivory transition-colors"
      >
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown className={`w-4 h-4 ${reducedMotion ? '' : 'animate-bounce'}`} />
      </a>
    </section>
  );
}
