'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lang, weddingConfig } from '@/data/wedding';

gsap.registerPlugin(ScrollTrigger);

interface FamiliesSectionProps {
  lang: Lang;
  reducedMotion: boolean;
}

export default function FamiliesSection({ lang, reducedMotion }: FamiliesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const topCornerRef = useRef<HTMLImageElement | null>(null);
  const bottomCornerRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.to(topCornerRef.current, {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to(bottomCornerRef.current, {
        y: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="families"
      className="relative py-20 px-5 bg-plum text-cream overflow-hidden"
    >
      {/* Parallax Floral Corners (pure alpha cutouts) */}
      <img
        ref={topCornerRef}
        src="/images/floral-corner.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={300}
        height={300}
        className="pointer-events-none select-none absolute -top-4 -left-4 w-32 sm:w-40 h-auto cutout-shadow"
      />
      <img
        ref={bottomCornerRef}
        src="/images/floral-corner.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={300}
        height={300}
        className="pointer-events-none select-none absolute -bottom-4 -right-4 w-32 sm:w-40 h-auto rotate-180 cutout-shadow"
      />

      {/* Cusped Peshwa Arch Frame */}
      <div className="relative z-10 max-w-sm mx-auto border border-[#fbf1df]/65 bg-plumDeep/55 px-6 pt-20 pb-12 rounded-t-[170px] text-center">
        <p
          className={`max-w-[230px] mx-auto text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#fbf1df] leading-relaxed mb-6 ${
            lang === 'mr' ? 'font-marathiBody lang-mr' : 'font-serif'
          }`}
        >
          {weddingConfig.families.heading[lang]}
        </p>

        <div className="space-y-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-lavender/80 mb-1">
              {weddingConfig.families.groomSideLabel[lang]}
            </p>
            <p
              className={`text-lg text-cream ${
                lang === 'mr' ? 'font-marathiHeading lang-mr' : 'font-serif font-medium'
              }`}
            >
              {weddingConfig.families.groomParents[lang]}
            </p>
          </div>

          <p className="font-script text-3xl text-gold">
            {weddingConfig.families.withConnector[lang]}
          </p>

          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-lavender/80 mb-1">
              {weddingConfig.families.brideSideLabel[lang]}
            </p>
            <p
              className={`text-lg text-cream ${
                lang === 'mr' ? 'font-marathiHeading lang-mr' : 'font-serif font-medium'
              }`}
            >
              {weddingConfig.families.brideParents[lang]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
