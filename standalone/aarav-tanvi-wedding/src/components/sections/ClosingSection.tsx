'use client';

import React from 'react';
import { Lang, weddingConfig } from '@/data/wedding';

interface ClosingSectionProps {
  lang: Lang;
  reducedMotion: boolean;
}

const LANTERNS = [
  { left: '10%', size: 22, dur: '16s', del: '-4s' },
  { left: '24%', size: 28, dur: '19s', del: '-11s' },
  { left: '42%', size: 18, dur: '21s', del: '-2s' },
  { left: '61%', size: 26, dur: '17s', del: '-8s' },
  { left: '78%', size: 20, dur: '20s', del: '-14s' },
  { left: '89%', size: 24, dur: '18s', del: '-6s' },
];

export default function ClosingSection({ lang, reducedMotion }: ClosingSectionProps) {
  return (
    <footer
      id="closing"
      className="relative w-full overflow-hidden flex flex-col items-center justify-between py-20 px-6 bg-plumDeep text-cream text-center"
      style={{ minHeight: '90dvh' }}
    >
      <img
        src="/images/night-sky-closing.webp"
        alt="Twilight Puneri Wada under a starry night sky"
        loading="lazy"
        width={941}
        height={1672}
        className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-plumDeep/40 via-transparent to-plumDeep/80"
      />

      {/* Lightweight CSS Floating Paper Lanterns (max 6 on mobile) */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
          {LANTERNS.map((l, idx) => (
            <div
              key={idx}
              className="absolute bottom-0 animate-lantern-drift"
              style={
                {
                  left: l.left,
                  width: `${l.size}px`,
                  height: `${l.size * 1.35}px`,
                  '--dur': l.dur,
                  '--del': l.del,
                } as React.CSSProperties
              }
            >
              <div
                className="w-full h-full rounded-t-md rounded-b-sm"
                style={{
                  background: 'linear-gradient(180deg, #b3326e 0%, #f59e0b 55%, #fde68a 100%)',
                  boxShadow: '0 0 14px rgba(245, 158, 11, 0.55)',
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="relative z-20 my-auto space-y-4">
        <p
          className={`text-4xl sm:text-5xl text-gold ${
            lang === 'mr' ? 'font-marathiHeading lang-mr' : 'font-script'
          }`}
          style={{ textShadow: '0 0 22px rgba(201, 162, 74, 0.45)' }}
        >
          {weddingConfig.closing.headline[lang]}
        </p>
        <p
          className={`text-sm text-cream/90 ${
            lang === 'mr' ? 'font-marathiBody lang-mr' : 'font-serif'
          }`}
        >
          {weddingConfig.closing.subline[lang]}
        </p>
        <p className="font-serif text-lg tracking-widest uppercase text-cream pt-2">
          {weddingConfig.couple.groomName[lang]} &amp; {weddingConfig.couple.brideName[lang]}
        </p>
      </div>

      <p className="relative z-20 font-serif text-xs tracking-[0.2em] uppercase text-cream/70">
        {weddingConfig.closing.footer}
      </p>
    </footer>
  );
}
