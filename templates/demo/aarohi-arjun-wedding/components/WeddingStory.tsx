'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { ArchCorner, OrnamentalDivider, StaircaseSpine } from './PalaceOrnament';

export default function WeddingStory() {
  return (
    <section id="wedding-story" className="relative px-4 sm:px-6 pt-6 pb-8">
      <StaircaseSpine label="The Royal Threshold" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-3xl mx-auto heritage-frame p-6 sm:p-12 text-center"
      >
        <div className="relative border border-[#C9A45C]/40 px-5 py-10 sm:px-10 sm:py-14">
          <div className="absolute top-2 left-2">
            <ArchCorner position="tl" />
          </div>
          <div className="absolute top-2 right-2">
            <ArchCorner position="tr" />
          </div>
          <div className="absolute bottom-2 left-2">
            <ArchCorner position="bl" />
          </div>
          <div className="absolute bottom-2 right-2">
            <ArchCorner position="br" />
          </div>

          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#C9A45C]">
            Scene I · The Wedding Announcement
          </p>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl tracking-[0.08em] text-[#F5EAD5]">
            {WEDDING_DATA.couple.bride} <span className="italic text-[#C9A45C]">&amp;</span>{' '}
            {WEDDING_DATA.couple.groom}
          </h2>

          <OrnamentalDivider className="w-44 mx-auto my-5" />

          <p className="font-serif italic text-xl sm:text-2xl text-[#E5C994] max-w-xl mx-auto leading-relaxed">
            “{WEDDING_DATA.announcement.headline}”
          </p>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#D8C5A2]/85 max-w-lg mx-auto leading-relaxed font-light">
            {WEDDING_DATA.announcement.subtext}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
