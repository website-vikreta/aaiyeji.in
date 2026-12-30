'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lang, toGurmukhiDigits } from '@/data/wedding';

interface CountdownProps {
  targetIso: string;
  lang: Lang;
  labels: [string, string, string, string];
}

export default function Countdown({ targetIso, lang, labels }: CountdownProps) {
  const calc = () => {
    const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
    return [
      Math.floor(diff / (1000 * 60 * 60 * 24)),
      Math.floor((diff / (1000 * 60 * 60)) % 24),
      Math.floor((diff / (1000 * 60)) % 60),
      Math.floor((diff / 1000) % 60),
    ];
  };

  const [values, setValues] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    setValues(calc());
    const id = setInterval(() => setValues(calc()), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-5 max-w-lg mx-auto">
      {values.map((val, idx) => {
        const padded = String(val).padStart(2, '0');
        const display = lang === 'pa' ? toGurmukhiDigits(padded) : padded;
        return (
          <div
            key={labels[idx]}
            className="rounded-2xl border border-gold/55 bg-cream/25 backdrop-blur-md px-2 py-4 sm:py-5 text-center shadow-lg"
          >
            <div className="overflow-hidden h-10 sm:h-12 flex items-center justify-center">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={display}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 10, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={`text-3xl sm:text-5xl font-semibold text-cream block leading-none ${
                    lang === 'pa' ? 'font-gurmukhi' : 'font-heading'
                  }`}
                >
                  {display}
                </motion.span>
              </AnimatePresence>
            </div>
            <span
              className={`mt-2 block text-xs text-cream/90 ${
                lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans uppercase tracking-[0.18em]'
              }`}
            >
              {labels[idx]}
            </span>
          </div>
        );
      })}
    </div>
  );
}
