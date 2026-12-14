import React from 'react';
import { motion } from 'framer-motion';

export default function CulturalThresholdSection({ reducedMotion = false }) {
  return (
    <section
      id="cultural-details"
      className="relative bg-[#F6EDE0] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 items-center">
        {/* Sharp Left-Aligned Kalash, Banana Leaf & Kolam Composition */}
        <div className="md:col-span-6 order-2 md:order-1 h-80 sm:h-96 md:h-[580px] overflow-hidden">
          <img
            src="/assets/umbrella/03_ceremonial_threshold.webp"
            alt="Traditional copper kalash with coconut, banana leaves, jasmine garlands, and floor kolam"
            loading="lazy"
            className="w-full h-full object-cover object-left-bottom md:object-left select-none pointer-events-none"
          />
        </div>

        {/* Clean Breathing Space Editorial Quote */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="md:col-span-6 order-1 md:order-2 px-6 sm:px-10 py-16 sm:py-24"
        >
          <div className="max-w-lg mx-auto md:ml-auto text-center md:text-right space-y-5">
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-leaf font-semibold">
              Sacred Traditions
            </p>
            <h2 className="font-serif italic text-3xl sm:text-5xl text-burgundy leading-snug">
              “Where banana leaves, brass lamps, and jasmine garlands bless a new home.”
            </h2>
            <div className="flex items-center justify-center md:justify-end gap-3 pt-2">
              <span className="h-px w-12 bg-gold/60" />
              <span className="font-sans text-xs tracking-[0.22em] uppercase text-gold font-medium">
                Kalash • Kolam • Mangalam
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
