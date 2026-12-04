'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { OrnamentalDivider, StaircaseSpine } from './PalaceOrnament';

export default function FamilyIntroduction() {
  const { brideFamily, groomFamily } = WEDDING_DATA.families;

  return (
    <section id="family-introduction" className="relative px-4 sm:px-6 py-8">
      <StaircaseSpine label="Ascend to the Family Gallery" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#C9A45C]">
            Scene II · The Families
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl tracking-[0.08em] text-[#F5EAD5]">
            With Ancestral Blessings
          </h2>
        </motion.div>

        {/* Two Palace Staircase Alcoves flanking the center railing */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-stretch">
          {/* Bride's Family */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="heritage-frame p-7 sm:p-10 text-center border border-[#C9A45C]/35 flex flex-col justify-center"
          >
            <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#C9A45C]">
              {brideFamily.title}
            </p>
            <OrnamentalDivider className="w-36 mx-auto my-4" />
            <div className="space-y-2 font-display text-2xl sm:text-3xl tracking-[0.04em] text-[#F5EAD5]">
              {brideFamily.parents.map((name) => (
                <p key={name}>{name}</p>
              ))}
            </div>
            <p className="mt-4 font-serif italic text-sm sm:text-base text-[#D8C5A2]/80">
              {brideFamily.blessings}
            </p>
          </motion.div>

          {/* Groom's Family */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="heritage-frame p-7 sm:p-10 text-center border border-[#C9A45C]/35 flex flex-col justify-center"
          >
            <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#C9A45C]">
              {groomFamily.title}
            </p>
            <OrnamentalDivider className="w-36 mx-auto my-4" />
            <div className="space-y-2 font-display text-2xl sm:text-3xl tracking-[0.04em] text-[#F5EAD5]">
              {groomFamily.parents.map((name) => (
                <p key={name}>{name}</p>
              ))}
            </div>
            <p className="mt-4 font-serif italic text-sm sm:text-base text-[#D8C5A2]/80">
              {groomFamily.blessings}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
