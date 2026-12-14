import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../config/weddingData';

export default function WeddingCeremonySection({ reducedMotion = false }) {
  return (
    <section
      id="ceremony"
      className="relative min-h-[88vh] w-full flex items-center justify-center overflow-hidden bg-[#F6EDE0] py-20 sm:py-28 px-4 sm:px-6"
    >
      {/* Sharp Mandap Ceremony Photograph */}
      <img
        src="/assets/umbrella/05_wedding_mandap.webp"
        alt="Grand floral Indian wedding mandap with hanging brass bells, ivory drapes, and red roses"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-left md:object-center select-none pointer-events-none"
      />

      {/* Crisp, High-Contrast Solid Warm-Ivory Content Panel (NO heavy blur or glassmorphism) */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-xl mx-auto"
      >
        <div className="bg-[#F8F1E5]/[0.96] border border-gold/60 px-6 sm:px-12 pt-12 pb-11 rounded-t-[170px] text-center shadow-[0_22px_55px_rgba(58,26,30,0.16)]">
          <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-vermilion font-semibold">
            Shubh Vivah
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl text-burgundy font-semibold mt-2 leading-tight">
            The Wedding Ceremony
          </h2>

          <div className="my-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-gold" />
            <span className="h-px w-10 bg-gold/60" />
          </div>

          <p className="font-serif text-2xl sm:text-3xl text-espresso font-medium">
            {weddingData.date.ceremonyDate}
          </p>

          <p className="font-sans text-xs tracking-[0.22em] uppercase text-leaf font-semibold mt-2">
            {weddingData.date.muhurat}
          </p>

          <p className="font-sans text-sm sm:text-base text-espresso/85 leading-relaxed mt-6 max-w-md mx-auto">
            Beneath cascading jasmine strands and brass temple bells, join us as{' '}
            <strong className="font-semibold text-burgundy">
              {weddingData.couple.display}
            </strong>{' '}
            take their seven sacred vows at {weddingData.venue.name}.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
