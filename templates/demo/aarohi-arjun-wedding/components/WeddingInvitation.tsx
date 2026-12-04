'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { ArchCorner, OrnamentalDivider, StaircaseSpine, WeddingEmblem } from './PalaceOrnament';

export default function WeddingInvitation() {
  return (
    <section id="wedding-invitation" className="relative px-4 sm:px-6 py-8">
      <StaircaseSpine label="The Formal Invitation" />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-2xl mx-auto heritage-frame p-6 sm:p-12"
      >
        <div className="relative border border-[#C9A45C]/50 p-6 sm:p-12 text-center">
          <div className="absolute inset-1.5 border border-[#C9A45C]/25 pointer-events-none" />

          <div className="absolute top-2.5 left-2.5">
            <ArchCorner position="tl" />
          </div>
          <div className="absolute top-2.5 right-2.5">
            <ArchCorner position="tr" />
          </div>
          <div className="absolute bottom-2.5 left-2.5">
            <ArchCorner position="bl" />
          </div>
          <div className="absolute bottom-2.5 right-2.5">
            <ArchCorner position="br" />
          </div>

          <WeddingEmblem className="w-14 h-14 mx-auto mb-4" />

          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#C9A45C]">
            Scene VI · {WEDDING_DATA.invitation.title}
          </p>

          <p className="mt-6 font-serif italic text-xl sm:text-2xl leading-relaxed text-[#F5EAD5] max-w-lg mx-auto">
            “{WEDDING_DATA.invitation.message}”
          </p>

          <OrnamentalDivider className="w-44 mx-auto my-6" />

          <h2 className="font-display text-4xl sm:text-5xl tracking-[0.1em] text-[#E5C994]">
            {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
          </h2>

          <div className="mt-5 space-y-1">
            <p className="font-sans text-xs sm:text-sm tracking-[0.26em] uppercase text-[#C9A45C]">
              {WEDDING_DATA.invitation.date}
            </p>
            <p className="font-serif text-base sm:text-lg text-[#D8C5A2]">
              {WEDDING_DATA.invitation.venue}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
