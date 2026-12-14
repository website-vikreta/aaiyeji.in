import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CarTransition({ reducedMotion }) {
  const sectionRef = useRef(null);
  const carTrackRef = useRef(null);
  const carBodyRef = useRef(null);
  const frontWheelRef = useRef(null);
  const rearWheelRef = useRef(null);
  const garlandRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.15,
        },
      });

      // Smooth drive across the courtyard from left to right
      tl.fromTo(
        carTrackRef.current,
        { xPercent: -95 },
        { xPercent: 95, ease: 'none', duration: 1 },
        0
      );

      // Subtle suspension & road ease
      tl.to(
        carBodyRef.current,
        {
          y: -5,
          repeat: 5,
          yoyo: true,
          ease: 'sine.inOut',
          duration: 0.16,
        },
        0
      );

      // Rotating spoked hubcaps in sync with motion
      tl.to(
        [rearWheelRef.current, frontWheelRef.current],
        {
          rotation: 720,
          ease: 'none',
          duration: 1,
        },
        0
      );

      // Gentle floral trail drift
      tl.fromTo(
        garlandRef.current,
        { x: -30, opacity: 0.25 },
        { x: 40, opacity: 0.85, ease: 'sine.inOut', duration: 1 },
        0
      );

      // Subtle poetic caption reveal mid-drive
      tl.fromTo(
        captionRef.current,
        { opacity: 0.35, y: 12 },
        { opacity: 1, y: 0, ease: 'power1.out', duration: 0.45 },
        0.2
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="car-transition"
      ref={sectionRef}
      className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-ivory via-parchment/60 to-ivory border-y border-gold/30"
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain pointer-events-none" />

      {/* Distant Palace Arch Silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-16 sm:bottom-20 flex justify-center opacity-20"
      >
        <svg viewBox="0 0 1200 180" className="w-full max-w-6xl h-28 sm:h-40 text-gold">
          <path
            d="M0 170 H180 V95 C180 65 215 45 240 45 C265 45 300 65 300 95 V170 H480 V80 C480 42 540 16 600 16 C660 16 720 42 720 80 V170 H900 V95 C900 65 935 45 960 45 C985 45 1020 65 1020 95 V170 H1200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="600" cy="12" r="4" fill="currentColor" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center mb-10 sm:mb-14">
        <p className="font-editorial text-[10px] sm:text-xs tracking-[0.32em] uppercase text-gold mb-2">
          The Royal Procession
        </p>
        <h2
          ref={captionRef}
          className="font-display text-3xl sm:text-4xl text-wine italic font-medium"
        >
          Arriving through the palace gates in heirloom style...
        </h2>
      </div>

      {/* Car Driving Stage */}
      <div className="relative w-full h-56 sm:h-72 md:h-80 flex items-end justify-center overflow-hidden">
        {/* Floral breeze trail */}
        <div
          ref={garlandRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-24 flex justify-center gap-12 opacity-60"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-burgundy/40" />
          <span className="w-2 h-2 rounded-full bg-gold/50" />
          <span className="w-3 h-3 rounded-full bg-burgundy/30" />
          <span className="w-2 h-2 rounded-full bg-olive/40" />
        </div>

        {/* Scrubbed Car Wrapper */}
        <div
          ref={carTrackRef}
          className="relative w-[300px] sm:w-[440px] md:w-[540px] will-change-transform"
        >
          <div ref={carBodyRef} className="relative">
            <img
              src="/assets/royal-vintage-car.webp"
              alt="Vintage ivory Ambassador wedding car decorated with roses and jasmine garlands"
              className="w-full h-auto mix-blend-multiply select-none pointer-events-none"
            />

            {/* Subtle rotating antique-gold wheel spoke rings aligned with car wheels */}
            <div
              ref={rearWheelRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-[20.6%] bottom-[11.5%] w-[11.5%] aspect-square rounded-full border border-dashed border-gold/55 flex items-center justify-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold/70" />
            </div>

            <div
              ref={frontWheelRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-[67.2%] bottom-[11.5%] w-[11.5%] aspect-square rounded-full border border-dashed border-gold/55 flex items-center justify-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold/70" />
            </div>
          </div>
        </div>

        {/* Courtyard Sandstone Road Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-5 inset-x-6 sm:inset-x-16 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
        />
      </div>

      <p className="relative z-10 text-center font-editorial text-[10px] tracking-[0.28em] uppercase text-olive mt-4">
        Scroll gently to escort the baraat into our story
      </p>
    </section>
  );
}
