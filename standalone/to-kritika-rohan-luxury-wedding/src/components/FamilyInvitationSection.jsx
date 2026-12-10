import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../config/weddingData';

export default function FamilyInvitationSection({ reducedMotion = false }) {
  return (
    <section
      id="family-invitation"
      className="relative bg-[#F6EDE0] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 items-center">
        {/* Clean Editorial Typography on Warm Ivory */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="md:col-span-7 px-6 sm:px-10 py-16 sm:py-24"
        >
          <div className="max-w-xl mx-auto md:mx-0 space-y-6 text-center md:text-left">
            <div>
              <p className="font-serif text-xl sm:text-2xl text-vermilion font-medium">
                {weddingData.blessing}
              </p>
              <p className="font-sans text-[10px] sm:text-xs tracking-[0.28em] uppercase text-gold font-semibold mt-1">
                {weddingData.blessingSubtitle}
              </p>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-burgundy font-semibold leading-tight">
              {weddingData.families.surnames}
            </h2>

            <p className="font-sans text-sm sm:text-base text-espresso/85 leading-relaxed">
              {weddingData.families.invitationMessage}
            </p>

            <div className="pt-4 space-y-4 border-t border-gold/40">
              <div>
                <p className="font-script text-4xl sm:text-5xl text-burgundy">
                  {weddingData.couple.bride}
                </p>
                <p className="font-sans text-xs tracking-[0.16em] uppercase text-espresso/75 mt-1">
                  Daughter of {weddingData.families.brideParents}
                </p>
              </div>

              <p className="font-serif italic text-xl text-gold">&amp;</p>

              <div>
                <p className="font-script text-4xl sm:text-5xl text-burgundy">
                  {weddingData.couple.groom}
                </p>
                <p className="font-sans text-xs tracking-[0.16em] uppercase text-espresso/75 mt-1">
                  Son of {weddingData.families.groomParents}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sharp Edge-Aligned Floral Garland & Brass Lantern */}
        <div className="md:col-span-5 h-80 sm:h-96 md:h-[620px] overflow-hidden">
          <img
            src="/assets/umbrella/02_floral_right_edge.webp"
            alt="Jasmine and red rose garlands framing the right edge with a brass lantern"
            loading="lazy"
            className="w-full h-full object-cover object-right-bottom md:object-right select-none pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}
