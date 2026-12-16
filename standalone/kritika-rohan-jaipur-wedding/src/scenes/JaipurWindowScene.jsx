import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

gsap.registerPlugin(ScrollTrigger);

const PETALS = [
  { left: '34%', delay: '0.2s', duration: '9s' },
  { left: '46%', delay: '2.1s', duration: '11s' },
  { left: '58%', delay: '1.1s', duration: '10s' },
  { left: '64%', delay: '3.4s', duration: '12s' },
];

export default function JaipurWindowScene({ reducedMotion = false }) {
  const sectionRef = useRef(null);
  const cameraRef = useRef(null);
  const leftShutterRef = useRef(null);
  const rightShutterRef = useRef(null);
  const cityscapeRef = useRef(null);
  const glowRef = useRef(null);
  const titleRef = useRef(null);
  const scrollCueRef = useRef(null);
  const portalVeilRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Phase 1 -> 2 -> 3 -> 4: Shutters open symmetrically, warm sunlight & names reveal, then hold cleanly
      const intro = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
      intro
        .fromTo(
          leftShutterRef.current,
          { rotateY: -125 },
          { rotateY: 0, duration: 1.65 },
          0.35
        )
        .fromTo(
          rightShutterRef.current,
          { rotateY: 125 },
          { rotateY: 0, duration: 1.65 },
          0.35
        )
        .fromTo(
          glowRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1.2, ease: 'power1.out' },
          1.25
        )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out' },
          1.45
        )
        .fromTo(
          scrollCueRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          2.0
        );

      // Portal scroll transition into the warm ivory newspaper section
      const portalTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '12% top',
          end: 'bottom top',
          scrub: 1.15,
        },
      });

      portalTl
        .fromTo(cameraRef.current, { scale: 1 }, { scale: 1.18, ease: 'none', duration: 1 }, 0)
        .fromTo(
          cityscapeRef.current,
          { scale: 1, y: 0 },
          { scale: 1.24, y: -18, ease: 'none', duration: 1 },
          0
        )
        .fromTo(
          portalVeilRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'power1.in', duration: 0.7 },
          0.3
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="jaipur-window"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #F29789 0%, #E67A71 62%, #DE726D 100%)',
      }}
    >
      {/* Camera Zoom Wrapper */}
      <div
        ref={cameraRef}
        className="relative w-full max-w-[540px] md:max-w-[580px] mx-auto will-change-transform"
        style={{ perspective: '1400px' }}
      >
        <div className="relative aspect-[941/1672] w-full mx-auto">
          {/* Layer 1: Jaipur Cityscape behind the transparent window arch */}
          <div className="absolute inset-x-[20%] top-[22%] bottom-[27%] overflow-hidden bg-ivory">
            <img
              ref={cityscapeRef}
              src="/assets/backgrounds/jaipur-cityscape.webp"
              alt="Watercolor Jaipur cityscape with Hawa Mahal and Amber Fort"
              className="w-full h-full object-cover object-center will-change-transform"
            />

            {/* Soft warm sunlight glow radiating through the open arch */}
            <div
              ref={glowRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(255, 240, 205, 0.34) 0%, rgba(244, 184, 154, 0.14) 55%, transparent 80%)',
              }}
            />

            {/* Delicate drifting flower petals inside the open window */}
            {!reducedMotion &&
              PETALS.map((p, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 w-2 h-3 rounded-full bg-dustyPink/70"
                  style={{
                    left: p.left,
                    animation: `lilyBob ${p.duration} ease-in-out ${p.delay} infinite`,
                  }}
                />
              ))}
          </div>

          {/* Layer 2: Stationary Outer Rose-Pink Wall + Ornate Window Frame */}
          <img
            src="/assets/architecture/jaipur-window-wall.webp"
            alt="Deep rose-pink illustrated Jaipur wall with ornate Rajasthani window"
            className="relative z-10 w-full h-full object-cover pointer-events-none select-none"
          />

          {/* Layer 3: Hinged Shutters anchored to their inner jamb edges */}
          <img
            ref={leftShutterRef}
            src="/assets/architecture/shutter-left.webp"
            alt=""
            aria-hidden="true"
            style={{ transformOrigin: 'right center', backfaceVisibility: 'visible' }}
            className="pointer-events-none select-none absolute left-[4.5%] top-[25.5%] w-[18%] h-[46%] object-contain z-20 will-change-transform drop-shadow-[4px_6px_12px_rgba(58,29,36,0.22)]"
          />
          <img
            ref={rightShutterRef}
            src="/assets/architecture/shutter-right.webp"
            alt=""
            aria-hidden="true"
            style={{ transformOrigin: 'left center', backfaceVisibility: 'visible' }}
            className="pointer-events-none select-none absolute right-[4.5%] top-[25.5%] w-[18%] h-[46%] object-contain z-20 will-change-transform drop-shadow-[-4px_6px_12px_rgba(58,29,36,0.22)]"
          />

          {/* Layer 4: Decorative Floating Bird */}
          <img
            src="/assets/decorations/flying-bird.webp"
            alt=""
            aria-hidden="true"
            className={`pointer-events-none select-none absolute top-[6%] right-[4%] w-16 sm:w-20 z-30 ${
              reducedMotion ? '' : 'animate-bird'
            }`}
          />

          {/* Layer 5: Integrated Typography beneath the window sill */}
          <div
            ref={titleRef}
            className="absolute inset-x-[12%] top-[75.5%] z-30 text-center pointer-events-none"
          >
            <h1 className="font-cormorant text-4xl sm:text-5xl font-semibold text-ivory tracking-[0.14em] uppercase leading-none">
              {weddingConfig.couple.bride}
              <span className="inline-block font-playfair italic text-2xl sm:text-3xl text-ivory/90 mx-3 font-normal lowercase">
                &amp;
              </span>
              {weddingConfig.couple.groom}
            </h1>
            <p className="mt-2 font-sans text-[11px] sm:text-xs tracking-[0.26em] uppercase text-ivory/95">
              {weddingConfig.wedding.dateDisplay}
            </p>
            <p className="mt-1 font-sans text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-ivory/85">
              {weddingConfig.wedding.city}
            </p>
          </div>
        </div>
      </div>

      {/* Portal Cream-Gold Veil that blends seamlessly into the beige Newspaper section on scroll */}
      <div
        ref={portalVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 opacity-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(244, 184, 154, 0.25) 0%, rgba(245, 235, 216, 0.88) 65%, #F5EBD8 100%)',
        }}
      />

      {/* Phase 4 Scroll Invitation */}
      <a
        ref={scrollCueRef}
        href="#wedding-newspaper"
        aria-label="Step inside The Wedding Chronicles"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1 text-ivory hover:text-peach transition-colors"
      >
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase">
          Step Inside
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
