import React from 'react';
import LanternField from './LanternField';

export default function Footer({ reducedMotion = false }) {
  return (
    <footer
      id="farewell"
      className="relative min-h-[75vh] w-full flex items-center justify-center overflow-hidden bg-deepOcean"
    >
      <img
        src="/assets/hero-beach-sunset.webp"
        alt="Sunset ocean horizon with floating sky lanterns"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deepOcean/40 via-transparent to-magenta/20"
      />

      <LanternField reducedMotion={reducedMotion} density="compact" />

      <div className="relative z-20 text-center px-6 py-16 max-w-2xl mx-auto">
        <p className="font-serif italic text-3xl sm:text-5xl text-ivory font-light leading-snug">
          “Until we meet under the stars...”
        </p>

        <div className="my-7 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-ivory/60" />
          <span className="w-1.5 h-1.5 rounded-full bg-lanternGold" />
          <span className="h-px w-10 bg-ivory/60" />
        </div>

        <p className="font-serif text-2xl sm:text-3xl tracking-[0.2em] uppercase text-ivory font-light">
          Abhishek &amp; Kanika
        </p>
        <p className="mt-3 font-sans text-[11px] tracking-[0.28em] uppercase text-ivory/85">
          14th &amp; 15th November 2027 • Majorda Beach, Goa
        </p>
      </div>
    </footer>
  );
}
