import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

export default function VintageTvScene({ reducedMotion = false }) {
  return (
    <section
      id="vintage-tv"
      className="relative py-20 sm:py-28 px-4 sm:px-6 paper-surface border-y border-antiqueGold/35 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ornamental-overlay opacity-[0.08]"
      />

      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Editorial Caption */}
        <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
          <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-deepRose">
            A Nostalgic Broadcast
          </p>
          <h2 className="font-cormorant text-4xl sm:text-5xl font-semibold text-ink leading-tight">
            Save the Date
          </h2>
          <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed">
            In a sunlit Jaipur drawing room, an old walnut television brings our happiest news
            to life.
          </p>
        </div>

        {/* Right Illustrated Living Room — Original Untouched Television Image */}
        <div className="lg:col-span-8 flex justify-center">
          <div className="relative aspect-[941/1672] w-full max-w-[460px] shadow-[0_24px_60px_rgba(58,29,36,0.18)] border border-antiqueGold/50 overflow-hidden">
            <img
              src="/assets/television/vintage-tv-room.webp"
              alt="Nostalgic illustrated Indian living room with vintage television, wall clock, and marigold garlands"
              loading="lazy"
              className="w-full h-full object-contain block select-none pointer-events-none"
            />

            {/* Transparent text container positioned strictly over measured orange CRT bounds */}
            <div className="absolute left-[19.13%] top-[38.04%] w-[53.99%] h-[24.22%] flex flex-col items-center justify-center text-center px-2 pointer-events-none">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="flex flex-col items-center justify-center text-center"
                style={{
                  color: '#FFF1D9',
                  textShadow: '0 1px 4px rgba(58, 29, 36, 0.22)',
                }}
              >
                <p className="font-sans text-[8px] sm:text-[10px] tracking-[0.28em] uppercase mb-1.5 sm:mb-2">
                  Save The Date
                </p>

                <p className="font-cormorant text-[24px] sm:text-[36px] font-semibold leading-[0.95] tracking-wide">
                  <span className="block">{weddingConfig.couple.bride} &amp;</span>
                  <span className="block">{weddingConfig.couple.groom}</span>
                </p>

                <p className="font-sans text-[7.5px] sm:text-[10px] tracking-[0.22em] uppercase mt-2 sm:mt-2.5">
                  {weddingConfig.wedding.dateDisplay}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
