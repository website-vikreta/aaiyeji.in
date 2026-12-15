import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../config/weddingConfig';

gsap.registerPlugin(ScrollTrigger);

export default function LilyPondScene({ reducedMotion = false }) {
  const sectionRef = useRef(null);
  const boatRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        boatRef.current,
        { xPercent: -45, y: 12, rotate: -4 },
        {
          xPercent: 35,
          y: -10,
          rotate: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer
      id="lily-pond"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-forest flex flex-col items-center justify-between py-16 sm:py-24 px-4 sm:px-6"
    >
      {/* Layer 1: Top-down emerald-green lily pond background */}
      <img
        src="/assets/pond/lily-pond-bg.webp"
        alt="Top-down emerald-green lily pond with water reflections"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-forest/25"
      />

      {/* Layer 2: Gentle expanding water ripples */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="w-56 h-56 rounded-full border border-ivory/35 animate-ripple" />
          <span
            className="w-72 h-72 rounded-full border border-turquoise/35 animate-ripple"
            style={{ animationDelay: '1.8s' }}
          />
        </div>
      )}

      {/* Layer 3: Floating Lily Pads & Lotus Flowers */}
      <img
        src="/assets/pond/pad-1.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={`pointer-events-none select-none absolute top-10 left-4 sm:left-14 w-32 sm:w-44 z-10 ${
          reducedMotion ? '' : 'animate-lily'
        }`}
      />
      <img
        src="/assets/pond/pad-2.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={`pointer-events-none select-none absolute bottom-14 right-4 sm:right-14 w-32 sm:w-48 z-10 ${
          reducedMotion ? '' : 'animate-lily'
        }`}
        style={{ animationDelay: '1.5s' }}
      />
      <img
        src="/assets/pond/lotus-1.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={`pointer-events-none select-none hidden sm:block absolute top-16 right-12 w-32 z-10 ${
          reducedMotion ? '' : 'animate-lily'
        }`}
        style={{ animationDelay: '0.8s' }}
      />
      <img
        src="/assets/pond/lotus-2.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={`pointer-events-none select-none hidden sm:block absolute bottom-20 left-12 w-28 z-10 ${
          reducedMotion ? '' : 'animate-lily'
        }`}
        style={{ animationDelay: '2.2s' }}
      />

      {/* Top poetic caption */}
      <div className="relative z-20 text-center max-w-2xl mx-auto">
        <p className="font-cormorant italic text-3xl sm:text-5xl text-ivory font-medium drop-shadow-sm">
          “{weddingConfig.farewell.quote}”
        </p>
      </div>

      {/* Layer 4: Wooden Boat carrying the illustrated couple */}
      <div className="relative z-20 w-full flex justify-center items-center my-8">
        <div
          ref={boatRef}
          className="relative w-48 sm:w-64 md:w-72 will-change-transform"
        >
          {/* Subtle water wake behind boat */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-10 rounded-full border-b-2 border-ivory/40 blur-[1px]"
          />
          <img
            src="/assets/pond/wooden-boat.webp"
            alt="Illustrated wooden boat carrying Kritika and Rohan across the lily pond"
            loading="lazy"
            className="w-full h-auto block select-none pointer-events-none drop-shadow-[0_14px_24px_rgba(12,38,24,0.45)]"
          />
        </div>
      </div>

      {/* Bottom couple signoff */}
      <div className="relative z-20 text-center space-y-2 bg-forest/70 backdrop-blur-[2px] px-7 py-4 border border-antiqueGold/60">
        <p className="font-cormorant text-3xl sm:text-4xl text-ivory font-semibold tracking-wide">
          {weddingConfig.couple.displayNames}
        </p>
        <p className="font-sans text-xs tracking-[0.26em] uppercase text-peach">
          {weddingConfig.wedding.dateDisplay} • {weddingConfig.wedding.city}
        </p>
      </div>
    </footer>
  );
}
