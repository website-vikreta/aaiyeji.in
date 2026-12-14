'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '@/data/weddingData';
import { OrnamentalDivider, StaircaseSpine } from './PalaceOrnament';

export default function Footer() {
  return (
    <footer id="closing-scene" className="relative px-4 sm:px-6 pt-8 pb-20">
      <StaircaseSpine label="Scene VII · The Palace Courtyard" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95 }}
        className="max-w-5xl mx-auto text-center"
      >
        <div className="relative p-2.5 sm:p-3 bg-[#401313] border border-[#C9A45C]/45 shadow-[0_28px_65px_-16px_rgba(0,0,0,0.85)]">
          <div className="overflow-hidden aspect-[16/9] relative">
            <img
              src="/to-aarohi-arjun-wedding/images/palace-closing.webp"
              alt="Royal Indian heritage palace courtyard with floral garlands and brass urlis"
              loading="lazy"
              className="w-full h-full object-cover object-center scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#291010]/75 via-transparent to-[#291010]/25 pointer-events-none" />
          </div>
        </div>

        <div className="mt-10 sm:mt-12 max-w-xl mx-auto">
          <OrnamentalDivider className="w-40 mx-auto mb-5" />
          <p className="font-display text-3xl sm:text-4xl text-[#F5EAD5] tracking-[0.04em]">
            {WEDDING_DATA.closing.message}
          </p>
          <p className="mt-3 font-serif italic text-xl text-[#E5C994]">
            {WEDDING_DATA.closing.signoff}
          </p>
          <p className="mt-5 font-sans text-[11px] tracking-[0.28em] uppercase text-[#C9A45C]/80">
            {WEDDING_DATA.couple.weddingDateDisplay} · {WEDDING_DATA.couple.city}
          </p>
        </div>
      </motion.div>
      <p className="relative z-10 mt-8 px-4 pb-6 text-center text-[11px] uppercase tracking-[0.2em] text-[#E5C994]/80">
        Designed with <span aria-label="love">♥</span> by{" "}
        <a href="https://aaiyeji.in" target="_blank" rel="noopener" className="underline underline-offset-4 hover:opacity-80">
          aaiyeji.in
        </a>
      </p>
    </footer>
  );
}
