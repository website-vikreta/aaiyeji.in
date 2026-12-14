'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lang, weddingConfig } from '@/data/wedding';

gsap.registerPlugin(ScrollTrigger);

interface BlessingSectionProps {
  lang: Lang;
  reducedMotion: boolean;
}

export default function BlessingSection({ lang, reducedMotion }: BlessingSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const coupleRef = useRef<HTMLImageElement | null>(null);
  const lineRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        coupleRef.current,
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );

      if (lineRef.current) {
        const length = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="blessing"
      className="relative py-16 px-6 bg-gradient-to-b from-cream via-lavender/35 to-cream paper-grain text-center overflow-hidden"
    >
      <div className="max-w-sm mx-auto space-y-5">
        <p className="font-marathiHeading text-2xl sm:text-3xl text-magenta lang-mr">
          {weddingConfig.blessings.ganesh}
        </p>

        <p
          className={`text-sm sm:text-base text-plumDeep/90 ${
            lang === 'mr' ? 'font-marathiBody lang-mr' : 'font-serif leading-relaxed'
          }`}
        >
          {weddingConfig.blessings.invitationLine[lang]}
        </p>

        {/* Gold SVG Line-Art Divider */}
        <svg viewBox="0 0 240 24" aria-hidden="true" className="w-48 h-6 mx-auto text-gold">
          <path
            ref={lineRef}
            d="M8 12 H96 C108 12 112 4 120 4 C128 4 132 12 144 12 H232"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="120" cy="12" r="2.5" fill="var(--magenta)" />
        </svg>

        {/* Floating Couple Cutout — NO box, pure alpha + drop-shadow */}
        <div className="pt-2 flex justify-center">
          <img
            ref={coupleRef}
            src="/images/couple.webp"
            alt="Illustrated Maharashtrian bride and groom"
            loading="lazy"
            width={420}
            height={630}
            className={`w-56 sm:w-64 h-auto cutout-shadow ${
              reducedMotion ? '' : 'animate-couple-float'
            }`}
          />
        </div>

        <p
          className={`text-sm italic text-plum/90 ${
            lang === 'mr' ? 'font-marathiBody lang-mr' : 'font-serif'
          }`}
        >
          “{weddingConfig.blessings.poeticQuote[lang]}”
        </p>
      </div>
    </section>
  );
}
