'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lang } from '@/data/wedding';

export function MonogramWreath({
  initials,
  lang,
  reducedMotion = false,
}: {
  initials: string;
  lang: Lang;
  reducedMotion?: boolean;
}) {
  return (
    <div className="relative inline-flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 mx-auto">
      {/* Breathing golden-warm glow behind wreath */}
      <span
        aria-hidden="true"
        className={`absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(246,201,69,0.55)_0%,rgba(242,140,40,0.2)_55%,transparent_75%)] ${
          reducedMotion ? '' : 'animate-breathe-glow'
        }`}
      />
      <img
        src="/to-simran-arjun-wedding/assets/23-monogram-wreath.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={180}
        height={180}
        className="w-full h-full object-contain cutout-shadow select-none pointer-events-none"
      />
      <span
        className={`absolute inset-0 flex items-center justify-center text-maroon font-semibold ${
          lang === 'pa' ? 'font-gurmukhi text-lg sm:text-xl' : 'font-script text-2xl sm:text-3xl'
        }`}
      >
        {initials}
      </span>
    </div>
  );
}

export function MarigoldSwag({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none relative z-20 -my-8 sm:-my-12 flex justify-center overflow-hidden ${className}`}
    >
      <img
        src="/to-simran-arjun-wedding/assets/26-marigold-swag.webp"
        alt=""
        loading="lazy"
        width={1400}
        height={466}
        className="w-full max-w-4xl h-auto max-h-28 sm:max-h-36 object-contain animate-sway cutout-shadow"
      />
    </div>
  );
}

export function HangingBellEdge({ side }: { side: 'left' | 'right' }) {
  const [swing, setSwing] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        setSwing(true);
        setTimeout(() => setSwing(false), 1100);
      }}
      onMouseEnter={() => setSwing(true)}
      onMouseLeave={() => setSwing(false)}
      aria-label="Ring decorative wedding bell"
      className={`hidden md:block fixed top-0 z-20 w-20 lg:w-24 cursor-pointer focus:outline-none ${
        side === 'left' ? 'left-3' : 'right-3 -scale-x-100'
      }`}
    >
      <img
        src="/to-simran-arjun-wedding/assets/28-hanging-bells.webp"
        alt=""
        loading="lazy"
        width={120}
        height={180}
        className={`w-full h-auto cutout-shadow transition-transform duration-700 origin-top ${
          swing ? 'rotate-12 scale-105' : 'animate-sway'
        }`}
      />
    </button>
  );
}

export function GuestSeatCard({
  guestName,
  template,
  lang,
}: {
  guestName: string;
  template: string;
  lang: Lang;
}) {
  if (!guestName) return null;
  const text = template.replace('{Name}', guestName);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, rotate: -1 }}
      whileInView={{ opacity: 1, y: 0, rotate: -1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative max-w-sm mx-auto my-8 px-8 py-7 text-center"
    >
      <img
        src="/to-simran-arjun-wedding/assets/24-paper-note.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={360}
        height={480}
        className="absolute inset-0 w-full h-full object-fill cutout-shadow select-none pointer-events-none"
      />
      <p
        className={`relative z-10 text-base sm:text-lg text-maroon font-medium px-3 py-4 ${
          lang === 'pa' ? 'font-handwritten-pa lang-pa' : 'font-handwritten-en text-2xl'
        }`}
      >
        {text}
      </p>
    </motion.div>
  );
}

export function CoupleNote({
  heading,
  lines,
  signature,
  lang,
  reducedMotion = false,
}: {
  heading: string;
  lines: string[];
  signature: string;
  lang: Lang;
  reducedMotion?: boolean;
}) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 24, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: -2 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="relative max-w-md mx-auto my-14 px-8 py-10 text-center"
    >
      <img
        src="/to-simran-arjun-wedding/assets/24-paper-note.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={420}
        height={560}
        className="absolute inset-0 w-full h-full object-fill cutout-shadow select-none pointer-events-none"
      />
      <div className="relative z-10 px-3 py-4 space-y-2">
        <p className="font-sans text-[11px] tracking-[0.24em] uppercase text-magenta font-semibold">
          {heading}
        </p>
        {lines.map((line, i) => (
          <motion.p
            key={line}
            initial={reducedMotion ? false : { opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.18 }}
            className={`text-maroon ${
              lang === 'pa'
                ? 'font-handwritten-pa text-lg sm:text-xl lang-pa'
                : 'font-handwritten-en text-2xl sm:text-3xl leading-snug'
            }`}
          >
            {line}
          </motion.p>
        ))}
        <p
          className={`pt-2 text-rani font-semibold ${
            lang === 'pa' ? 'font-handwritten-pa text-lg' : 'font-script text-3xl'
          }`}
        >
          — {signature}
        </p>
      </div>
    </motion.div>
  );
}

export function EldersBlessings({
  heading,
  blessings,
  lang,
  reducedMotion = false,
}: {
  heading: string;
  blessings: { from: string; text: string }[];
  lang: Lang;
  reducedMotion?: boolean;
}) {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 text-center">
      <p
        className={`text-lg sm:text-xl text-maroon/90 mb-8 font-semibold ${
          lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
        }`}
      >
        {heading}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {blessings.map((b, idx) => (
          <div
            key={b.from}
            className={`relative pt-5 ${reducedMotion ? '' : 'animate-tag-sway'}`}
            style={{ animationDelay: `${idx * 0.9}s` }}
          >
            {/* Thread line */}
            <span
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-5 bg-gold"
            />
            <span
              aria-hidden="true"
              className="absolute top-4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gold"
            />
            <div className="rounded-2xl border border-gold/55 bg-cream/75 backdrop-blur-md px-5 py-5 shadow-md">
              <p
                className={`text-sm sm:text-base text-maroon ${
                  lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading italic text-lg'
                }`}
              >
                “{b.text}”
              </p>
              <p className="mt-2.5 text-xs text-magenta font-semibold">— {b.from}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RangoliFloor({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none flex justify-center py-4">
      <img
        src="/to-simran-arjun-wedding/assets/27-rangoli.webp"
        alt=""
        loading="lazy"
        width={280}
        height={280}
        className={`w-44 sm:w-56 h-auto opacity-85 cutout-shadow ${
          reducedMotion ? '' : 'animate-slow-spin'
        }`}
      />
    </div>
  );
}

export function WishesWall({
  heading,
  wishes,
  lang,
}: {
  heading: string;
  wishes: { name: string; text: string }[];
  lang: Lang;
}) {
  return (
    <div className="max-w-3xl mx-auto pt-10 pb-6 px-4 text-center">
      <p
        className={`text-sm uppercase tracking-[0.2em] text-magenta font-semibold mb-5 ${
          lang === 'pa' ? 'font-gurmukhi' : 'font-sans'
        }`}
      >
        {heading}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {wishes.map((w, i) => (
          <div
            key={`${w.name}-${i}`}
            className="max-w-xs rounded-2xl border border-gold/50 bg-cream/70 backdrop-blur-md px-4 py-3 text-left shadow-sm animate-bob"
            style={{ animationDelay: `${(i % 4) * 0.6}s` }}
          >
            <p
              className={`text-xs sm:text-sm text-maroon ${
                lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans'
              }`}
            >
              “{w.text}”
            </p>
            <p className="mt-1 text-[11px] text-emerald font-semibold">— {w.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WaxSealBadge() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-magenta border-2 border-gold shadow-md text-haldi text-xs font-serif"
      title="Shubh Vivah Seal"
    >
      ✿
    </span>
  );
}
