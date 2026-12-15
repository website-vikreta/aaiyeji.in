'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { Lang, weddingConfig } from '@/data/wedding';

gsap.registerPlugin(ScrollTrigger);

interface VenueSectionProps {
  lang: Lang;
  reducedMotion: boolean;
}

export default function VenueSection({ lang, reducedMotion }: VenueSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 10,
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
      id="venue"
      className="relative w-full overflow-hidden flex items-center justify-center py-24 px-5 bg-plumDeep"
      style={{ minHeight: '85dvh' }}
    >
      {/* Background: Venue Wada with subtle parallax */}
      <img
        ref={bgRef}
        src="/images/venue-wada.webp"
        alt="Heritage Peshwa Wada courtyard in Pune"
        loading="lazy"
        width={941}
        height={1672}
        className="absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center select-none pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-plumDeep/50 via-plumDeep/35 to-plumDeep/70"
      />

      {/* Swaying Marigold Garland draped across the top */}
      <img
        src="/images/marigold-garland.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={1200}
        height={400}
        className={`pointer-events-none select-none absolute -top-2 inset-x-0 w-full h-auto cutout-shadow ${
          reducedMotion ? '' : 'animate-floral-sway'
        }`}
      />

      {/* Beige Scroll Venue Panel with Purple Typography */}
      <div className="relative z-10 max-w-sm w-full bg-[#fbf1df] border-2 border-[#c9a24a] px-6 py-9 text-center text-[#2a0f3a] shadow-[0_20px_50px_rgba(42,15,58,0.45)]">
        <div
          aria-hidden="true"
          className="h-1.5 w-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-transparent via-[#c9a24a] to-transparent"
        />
        <p className="text-[11px] tracking-[0.28em] uppercase text-[#4a1d5c] font-semibold mb-2">
          {weddingConfig.venue.heading[lang]}
        </p>
        <h2
          className={`text-2xl sm:text-3xl text-[#2a0f3a] font-semibold ${
            lang === 'mr' ? 'font-marathiHeading lang-mr' : 'font-serif'
          }`}
        >
          {weddingConfig.venue.name[lang]}
        </h2>
        <p
          className={`mt-3 text-sm text-[#4a1d5c] leading-relaxed ${
            lang === 'mr' ? 'font-marathiBody lang-mr' : 'font-serif'
          }`}
        >
          {weddingConfig.venue.address[lang]}
        </p>

        <a
          href={weddingConfig.venue.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#4a1d5c] text-[#fbf1df] border border-[#c9a24a] text-xs tracking-[0.2em] uppercase hover:bg-[#2a0f3a] transition-colors"
        >
          <MapPin className="w-3.5 h-3.5" />
          {weddingConfig.venue.cta[lang]}
        </a>
        <div
          aria-hidden="true"
          className="h-1.5 w-24 mx-auto mt-5 rounded-full bg-gradient-to-r from-transparent via-[#c9a24a] to-transparent"
        />
      </div>
    </section>
  );
}
