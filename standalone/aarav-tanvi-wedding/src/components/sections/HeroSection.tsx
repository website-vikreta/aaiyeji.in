'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { Lang, weddingConfig } from '@/data/wedding';
import PetalCanvas from '@/components/PetalCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  lang: Lang;
  opened: boolean;
  reducedMotion: boolean;
}

export default function HeroSection({ lang, opened, reducedMotion }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLImageElement | null>(null);
  const floralsRef = useRef<HTMLImageElement | null>(null);
  const namesRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!opened || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Hanging florals drop in with tiny overshoot
      gsap.fromTo(
        floralsRef.current,
        { y: -48, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.25, ease: 'back.out(1.3)' }
      );

      // Names letter/word rise & fade
      if (namesRef.current) {
        const chars = namesRef.current.querySelectorAll('.hero-char');
        gsap.fromTo(
          chars,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.045,
            duration: 0.9,
            ease: 'power3.out',
            delay: 0.25,
          }
        );
      }

      // Slow parallax on hero-scene background
      gsap.to(bgRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [opened, reducedMotion]);

  const groom = weddingConfig.couple.groomName[lang];
  const bride = weddingConfig.couple.brideName[lang];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full overflow-hidden flex flex-col items-center justify-center bg-plumDeep"
      style={{ minHeight: '100dvh' }}
    >
      {/* Layer 1: Full-bleed Wada Gateway Background */}
      <img
        ref={bgRef}
        src="/images/hero-scene.webp"
        alt="Illustrated Peshwa Wada Gateway at twilight"
        width={941}
        height={1672}
        className="absolute inset-0 w-full h-[112%] -top-[4%] object-cover object-center select-none pointer-events-none"
      />

      {/* Soft warm beige arch wash so deep purple names & date read clearly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,241,223,0.78)_0%,rgba(251,241,223,0.42)_44%,rgba(42,15,58,0.28)_100%)]"
      />

      {/* Layer 2: Drifting Marigold & Magenta Petals */}
      <PetalCanvas reducedMotion={reducedMotion} />

      {/* Layer 3: Hanging Florals Cutout */}
      <img
        ref={floralsRef}
        src="/images/hanging-florals.webp"
        alt=""
        aria-hidden="true"
        width={1200}
        height={400}
        className={`pointer-events-none select-none absolute -top-2 inset-x-0 w-full h-auto z-20 cutout-shadow ${
          reducedMotion ? '' : 'animate-floral-sway'
        }`}
      />

      {/* Center Couple Names & Date — rich purple for crisp contrast */}
      <div className="relative z-30 text-center px-5 pt-24 pb-12">
        <p className="font-serif text-[11px] tracking-[0.34em] uppercase text-[#4a1d5c] font-semibold mb-4">
          {lang === 'mr' ? 'शुभमंगल सोहळा' : 'Shubh Vivah'}
        </p>

        <h1
          ref={namesRef}
          className={`text-[#2a0f3a] leading-tight ${
            lang === 'mr'
              ? 'font-marathiHeading text-5xl sm:text-6xl lang-mr'
              : 'font-script text-6xl sm:text-7xl'
          }`}
        >
          <span className="block">
            {lang === 'mr' ? (
              <span className="hero-char inline-block">{groom}</span>
            ) : (
              Array.from(groom).map((ch, idx) => (
                <span key={`g-${idx}`} className="hero-char inline-block">
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))
            )}
          </span>
          <span className="hero-char inline-block text-[#4a1d5c] text-3xl sm:text-4xl my-1 font-serif italic">
            &amp;
          </span>
          <span className="block">
            {lang === 'mr' ? (
              <span className="hero-char inline-block">{bride}</span>
            ) : (
              Array.from(bride).map((ch, idx) => (
                <span key={`b-${idx}`} className="hero-char inline-block">
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))
            )}
          </span>
        </h1>

        <p
          className={`mt-6 text-[#2a0f3a] font-semibold tracking-[0.2em] uppercase text-xs sm:text-sm ${
            lang === 'mr' ? 'font-marathiBody lang-mr' : 'font-serif'
          }`}
        >
          {weddingConfig.weddingDate.display[lang]}
        </p>
        <p
          className={`mt-1 text-[#4a1d5c] font-semibold text-xs ${
            lang === 'mr' ? 'font-marathiBody lang-mr' : 'font-serif italic'
          }`}
        >
          {weddingConfig.weddingDate.muhurat[lang]}
        </p>
      </div>

      {/* Scroll Cue */}
      <a
        href="#blessing"
        aria-label="Scroll to blessing"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 text-cream/85 hover:text-gold transition-colors"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase font-serif">
          {weddingConfig.hero.scrollCue[lang]}
        </span>
        <ChevronDown className={`w-4 h-4 ${reducedMotion ? '' : 'animate-bounce'}`} />
      </a>
    </section>
  );
}
