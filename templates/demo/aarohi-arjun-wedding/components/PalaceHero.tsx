'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { WeddingEmblem, OrnamentalDivider } from './PalaceOrnament';

export default function PalaceHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      id="palace-hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#291010]"
    >
      {/* Full-bleed Illustrated Grand Palace Staircase */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <img
          src="/invite/aarohi-arjun-wedding/images/palace-hero.jpg"
          alt="Royal Indian heritage palace grand staircase with chandeliers and marigold garlands"
          className="w-full h-full object-cover object-center"
        />
        {/* Deep burgundy & candlelight vignette for legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 62% at 50% 48%, rgba(41,16,16,0.68) 0%, rgba(41,16,16,0.45) 55%, rgba(25,8,8,0.88) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#291010] to-transparent" />
      </motion.div>

      {/* Subtle Chandelier Ambient Glow */}
      <motion.div
        animate={{ opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full bg-[#C9A45C]/15 blur-3xl"
      />

      {/* Centered Royal Invitation Composition */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-2xl mx-auto px-6 py-12 text-center flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <WeddingEmblem className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#E5C994]"
        >
          {WEDDING_DATA.hero.preTitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 sm:mt-5"
        >
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-normal tracking-[0.1em] text-[#F5EAD5] drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)]">
            {WEDDING_DATA.couple.bride}
          </h1>
          <p className="font-display italic text-3xl sm:text-4xl text-[#C9A45C] my-1 sm:my-1.5">
            &amp;
          </p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-normal tracking-[0.1em] text-[#F5EAD5] drop-shadow-[0_6px_22px_rgba(0,0,0,0.65)]">
            {WEDDING_DATA.couple.groom}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-5"
        >
          <OrnamentalDivider className="w-48 sm:w-64 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-4 space-y-1.5"
        >
          <p className="font-serif italic text-lg sm:text-xl text-[#F5EAD5]/90">
            {WEDDING_DATA.hero.requestLine}
          </p>
          <p className="font-sans text-xs sm:text-sm tracking-[0.3em] uppercase text-[#C9A45C] font-medium pt-1">
            {WEDDING_DATA.hero.date}
          </p>
        </motion.div>

        {/* Scroll Prompt */}
        <motion.a
          href="#wedding-story"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.95 }}
          className="mt-10 sm:mt-12 inline-flex flex-col items-center gap-2 text-[#D8C5A2] hover:text-[#E5C994] transition-colors"
        >
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase">
            {WEDDING_DATA.hero.scrollPrompt}
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-7 bg-gradient-to-b from-[#C9A45C] to-transparent"
          />
        </motion.a>
      </motion.div>
    </section>
  );
}
