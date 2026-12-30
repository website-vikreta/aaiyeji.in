'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Lang, StoryItem } from '@/data/wedding';

interface TimelineProps {
  milestones: StoryItem[];
  lang: Lang;
  reducedMotion: boolean;
}

export default function Timeline({ milestones, lang, reducedMotion }: TimelineProps) {
  return (
    <div className="relative max-w-3xl mx-auto py-8">
      <ol className="space-y-12 sm:space-y-14">
        {milestones.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <motion.li
              key={item.year}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className={`relative px-5 py-5 rounded-3xl bg-cream/60 backdrop-blur-md border border-gold/40 md:w-[46%] ${
                isLeft ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'
              }`}
            >
              <p
                className={`text-xs text-marigold font-semibold ${
                  lang === 'pa' ? 'font-gurmukhi' : 'font-sans uppercase tracking-[0.22em]'
                }`}
              >
                {item.year}
              </p>
              <h3
                className={`text-2xl sm:text-3xl font-semibold text-maroon mt-1 ${
                  lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`text-sm sm:text-base text-maroon/85 mt-1.5 ${
                  lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans leading-relaxed'
                }`}
              >
                {item.text}
              </p>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
