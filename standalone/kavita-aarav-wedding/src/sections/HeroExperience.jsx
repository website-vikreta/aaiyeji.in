import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import FloatingPetals from '../components/FloatingPetals';
import { weddingData } from '../data/weddingData';

function HangingBell({ className = '', delayClass = 'animate-bell-slow' }) {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <div className={delayClass}>
        <svg viewBox="0 0 64 180" className="w-10 sm:w-14 h-auto drop-shadow-sm">
          <line x1="32" y1="0" x2="32" y2="96" stroke="#A47A4C" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="32" cy="28" r="5" fill="#E9DCC5" stroke="#A47A4C" strokeWidth="1.4" />
          <circle cx="32" cy="52" r="4.5" fill="#D88D96" stroke="#A47A4C" strokeWidth="1.2" />
          <circle cx="32" cy="76" r="5.5" fill="#E9DCC5" stroke="#A47A4C" strokeWidth="1.4" />
          {/* Ornate brass temple bell */}
          <path
            d="M32 94 C22 94 17 108 15 124 L11 134 L53 134 L49 124 C47 108 42 94 32 94 Z"
            fill="url(#brassGrad)"
            stroke="#641C2C"
            strokeWidth="1.2"
          />
          <ellipse cx="32" cy="135" rx="21" ry="4" fill="#A47A4C" />
          <circle cx="32" cy="142" r="4" fill="#641C2C" />
          <path d="M32 146 L27 168 L32 162 L37 168 Z" fill="#641C2C" opacity="0.85" />
          <defs>
            <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D6C2A0" />
              <stop offset="55%" stopColor="#A47A4C" />
              <stop offset="100%" stopColor="#7A5630" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export default function HeroExperience({ reducedMotion }) {
  const [sealedOpen, setSealedOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ivory pt-20 pb-14 px-4 sm:px-6"
    >
      {/* Subtle vintage textile border vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: "url('/assets/royal-textile-pattern.webp')" }}
      />
      <div aria-hidden="true" className="absolute inset-0 paper-grain pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(233,220,197,0.92)_0%,rgba(214,194,160,0.65)_68%,rgba(100,28,44,0.18)_100%)] pointer-events-none"
      />

      {/* Slowly floating lotus petals */}
      <FloatingPetals reducedMotion={reducedMotion} />

      {/* Botanical corner accents */}
      <img
        src="/assets/royal-lotus-botanical.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute -bottom-8 -left-10 w-64 md:w-80 opacity-65 mix-blend-multiply"
      />
      <img
        src="/assets/royal-lotus-botanical.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute -bottom-8 -right-10 w-64 md:w-80 opacity-65 mix-blend-multiply -scale-x-100"
      />

      {/* Ornate Mughal Palace Arch Frame */}
      <div className="relative z-20 w-full max-w-3xl mx-auto">
        <div className="relative mx-auto px-5 sm:px-12 pt-14 pb-12 sm:pt-20 sm:pb-16 border border-gold/55 bg-ivory/85 shadow-[0_24px_70px_rgba(59,16,28,0.14)] mughal-arch-mask">
          {/* Inner double gold border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-5 border border-gold/40 mughal-arch-mask jaali-lattice"
          />

          {/* Hanging Palace Bells */}
          <HangingBell
            className="absolute top-3 left-6 sm:left-14"
            delayClass="animate-bell-slow"
          />
          <HangingBell
            className="absolute top-3 right-6 sm:right-14"
            delayClass="animate-bell-delayed"
          />

          <div className="relative z-10 text-center max-w-xl mx-auto">
            <p className="font-editorial text-[10px] sm:text-xs tracking-[0.34em] uppercase text-gold mb-4">
              The Royal Garden • Jaipur
            </p>

            {/* Ornamental divider */}
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="h-px w-10 sm:w-16 bg-gold/60" />
              <span className="font-script text-2xl sm:text-3xl text-burgundy">Shubh Vivah</span>
              <span className="h-px w-10 sm:w-16 bg-gold/60" />
            </div>

            {/* Couple Names */}
            <h1 className="font-display text-5xl sm:text-7xl font-semibold tracking-tight text-wine leading-[1.04]">
              {weddingData.couple.bride}
              <span className="block sm:inline font-script text-4xl sm:text-6xl text-gold mx-2 sm:mx-4 font-normal">
                &amp;
              </span>
              {weddingData.couple.groom}
            </h1>

            <p className="mt-4 font-display italic text-xl sm:text-2xl text-burgundy">
              {weddingData.couple.tagline}
            </p>

            <div className="mt-6 inline-flex flex-col items-center gap-1 border-y border-gold/45 py-3 px-6">
              <span className="font-editorial text-xs sm:text-sm tracking-[0.26em] uppercase text-wine">
                {weddingData.couple.dateRange}
              </span>
              <span className="font-body text-xs sm:text-sm text-olive">
                {weddingData.venue.name}, {weddingData.couple.city}
              </span>
            </div>

            {/* Interactive Royal Invitation Opening */}
            <div className="mt-8">
              {!sealedOpen ? (
                <button
                  type="button"
                  onClick={() => setSealedOpen(true)}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-burgundy text-ivory border border-gold/70 shadow-md hover:bg-wine transition-all duration-300"
                >
                  <Sparkles className="w-4 h-4 text-parchment group-hover:rotate-12 transition-transform" />
                  <span className="font-editorial text-xs tracking-[0.24em] uppercase">
                    Unseal Royal Invitation
                  </span>
                </button>
              ) : (
                <div className="mt-2 p-5 sm:p-6 bg-parchment/45 border border-gold/50 text-wine transition-all duration-500">
                  <p className="font-editorial text-[10px] tracking-[0.28em] uppercase text-burgundy mb-2">
                    By Royal Decree of Both Families
                  </p>
                  <p className="font-body text-sm sm:text-base leading-relaxed text-wine/90">
                    With the blessings of our elders, we joyfully invite you to join us beneath
                    the painted arches and lotus courtyards of Jaipur as we begin our forever.
                  </p>
                  <a
                    href="#car-transition"
                    className="mt-4 inline-flex items-center gap-2 font-editorial text-[11px] tracking-[0.22em] uppercase text-burgundy hover:text-wine underline underline-offset-4"
                  >
                    Enter the Palace Courtyard
                    <ChevronDown className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            <div className="mt-7 flex justify-center">
              <a
                href="#car-transition"
                aria-label="Scroll to the royal procession"
                className="inline-flex flex-col items-center gap-1 text-gold hover:text-burgundy transition-colors"
              >
                <span className="font-editorial text-[10px] tracking-[0.25em] uppercase">
                  Scroll to Begin
                </span>
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
