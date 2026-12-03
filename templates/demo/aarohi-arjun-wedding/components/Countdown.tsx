'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { OrnamentalDivider, StaircaseSpine } from './PalaceOrnament';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(WEDDING_DATA.couple.targetDateIso));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_DATA.couple.targetDateIso));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = timeLeft
    ? [
        { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
        { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
        { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
        { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
      ]
    : [
        { label: 'Days', value: '--' },
        { label: 'Hours', value: '--' },
        { label: 'Minutes', value: '--' },
        { label: 'Seconds', value: '--' },
      ];

  return (
    <section id="countdown" className="relative px-4 sm:px-6 py-8">
      <StaircaseSpine label="Counting Down to the Vows" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9 }}
        className="max-w-3xl mx-auto heritage-frame p-7 sm:p-12 text-center border border-[#C9A45C]/40"
      >
        <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#C9A45C]">
          Scene V · {WEDDING_DATA.couple.weddingDateDisplay}
        </p>

        <h2 className="mt-2 font-display text-3xl sm:text-4xl tracking-[0.08em] text-[#F5EAD5]">
          Until We Celebrate Together
        </h2>

        <OrnamentalDivider className="w-44 mx-auto my-5" />

        {timeLeft?.isPast ? (
          <p className="font-serif italic text-xl text-[#E5C994] py-4">
            The royal celebrations have begun in Jaipur.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="border border-[#C9A45C]/35 bg-[#291010]/70 py-5 px-3"
              >
                <div className="font-display text-4xl sm:text-5xl text-[#E5C994] tracking-[0.06em]">
                  {unit.value}
                </div>
                <div className="mt-2 font-sans text-[10px] tracking-[0.28em] uppercase text-[#D8C5A2]/80">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
