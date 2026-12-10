'use client';

import React, { useState } from 'react';
import { Lang, weddingConfig } from '@/data/wedding';

interface GateSectionProps {
  lang: Lang;
  reducedMotion: boolean;
  onOpen: () => void;
}

export default function GateSection({ lang, reducedMotion, onOpen }: GateSectionProps) {
  const [opening, setOpening] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const handleTap = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      setDismissed(true);
      onOpen();
    }, reducedMotion ? 150 : 950);
  };

  if (dismissed) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Gate"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream paper-grain px-6 transition-all duration-700 ${
        opening ? 'opacity-0 -translate-y-8 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
      style={{ height: '100dvh' }}
    >
      {/* Subtle 3D envelope flap fold */}
      <div
        aria-hidden="true"
        className={`w-64 sm:w-72 h-20 border-b border-gold/40 bg-cream/60 transition-transform duration-700 origin-top ${
          opening ? '[transform:rotateX(160deg)] opacity-0' : ''
        }`}
      />

      {/* Floating seal-envelope cutout */}
      <button
        type="button"
        onClick={handleTap}
        aria-label={weddingConfig.gate.prompt[lang]}
        className={`relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full p-2 ${
          opening ? 'scale-125 opacity-0 transition-all duration-500' : ''
        }`}
      >
        <img
          src="/images/seal-envelope.webp"
          alt="Royal Puneri Ganesh Wax Seal Envelope"
          width={300}
          height={300}
          className={`w-56 sm:w-64 h-auto cutout-shadow ${
            reducedMotion ? '' : 'animate-seal-float'
          }`}
        />

        {/* Small gold sparkle burst on tap */}
        {opening && !reducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-gold animate-ping opacity-75"
          />
        )}
      </button>

      <p
        className={`mt-6 text-center text-sm sm:text-base tracking-widest text-plum uppercase ${
          lang === 'mr' ? 'font-marathiBody lang-mr' : 'font-serif'
        }`}
      >
        {weddingConfig.gate.prompt[lang]}
      </p>
    </div>
  );
}
