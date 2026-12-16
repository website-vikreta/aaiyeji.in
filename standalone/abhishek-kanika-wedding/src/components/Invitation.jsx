import React from 'react';
import { motion } from 'framer-motion';

export default function Invitation({ reducedMotion = false }) {
  return (
    <section
      id="invitation"
      className="relative py-24 sm:py-32 px-6 bg-ivory overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-peach/25 to-transparent"
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative z-10 max-w-2xl mx-auto text-center"
      >
        <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-magenta mb-4">
          The Invitation
        </p>

        <h2 className="font-serif text-4xl sm:text-5xl font-normal text-ink leading-tight">
          A Promise Written in Sunset Light
        </h2>

        <div className="my-7 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-coral/50" />
          <span className="w-2 h-2 rounded-full bg-lanternOrange/80" />
          <span className="h-px w-12 bg-coral/50" />
        </div>

        <p className="font-sans text-base sm:text-lg text-ink/80 leading-relaxed">
          With joyful hearts and the blessings of our families, we invite you to celebrate two
          sun-drenched days of music, ocean breezes, and sacred vows as we begin our forever by
          the sea.
        </p>

        <div className="mt-10 pt-8 border-t border-coral/25 space-y-2">
          <p className="font-serif text-3xl sm:text-4xl text-ink tracking-wide">
            Abhishek <span className="italic text-magenta">&amp;</span> Kanika
          </p>
          <p className="font-sans text-xs sm:text-sm tracking-[0.22em] uppercase text-deepOcean pt-2">
            14th &amp; 15th November 2027
          </p>
          <p className="font-sans text-sm text-ink/70">
            Alila Diwa Shorefront, Majorda Beach, South Goa, India
          </p>
        </div>
      </motion.div>
    </section>
  );
}
