'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { buildGoogleCalendarUrl, Lang, weddingConfig } from '@/data/wedding';
import { BASE_PATH } from '@/lib/basePath';

gsap.registerPlugin(ScrollTrigger);

interface CelebrationsSectionProps {
  lang: Lang;
  reducedMotion: boolean;
}

export default function CelebrationsSection({
  lang,
  reducedMotion,
}: CelebrationsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const elephantRef = useRef<HTMLImageElement | null>(null);
  const dholRef = useRef<HTMLDivElement | null>(null);
  const bailgadaRef = useRef<HTMLImageElement | null>(null);

  const enabledEvents = weddingConfig.events.filter((ev) => ev.enabled);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=2200',
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              enabledEvents.length - 1,
              Math.floor(self.progress * enabledEvents.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      // Elephant walks left to right with gentle body bob
      tl.fromTo(
        elephantRef.current,
        { xPercent: -45 },
        { xPercent: 120, ease: 'none', duration: 1 },
        0
      ).to(
        elephantRef.current,
        { y: -5, repeat: 9, yoyo: true, ease: 'sine.inOut', duration: 0.1 },
        0
      );

      // Missing baraat-dhol fallback placeholder follows behind at parallax speed
      tl.fromTo(
        dholRef.current,
        { xPercent: -70 },
        { xPercent: 95, ease: 'none', duration: 1 },
        0
      );

      // Bailgada crosses in opposite background layer
      tl.fromTo(
        bailgadaRef.current,
        { xPercent: 115 },
        { xPercent: -55, ease: 'none', duration: 1 },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, enabledEvents.length]);

  const currentEvent = enabledEvents[activeIndex] || enabledEvents[0];

  if (reducedMotion) {
    return (
      <section id="celebrations" className="py-16 px-5 bg-cream paper-grain">
        <h2
          className={`text-center text-3xl text-plum mb-8 ${
            lang === 'mr' ? 'font-marathiHeading lang-mr' : 'font-serif'
          }`}
        >
          {weddingConfig.celebrationsHeading[lang]}
        </h2>
        <div className="space-y-6 max-w-sm mx-auto">
          {enabledEvents.map((ev) => (
            <div key={ev.id} className="border border-gold/55 bg-cream p-5 text-center space-y-2">
              <h3 className="text-xl text-plum font-semibold">{ev.title[lang]}</h3>
              <p className="text-xs text-magenta">{ev.date[lang]} · {ev.time[lang]}</p>
              <p className="text-xs text-plumDeep/80">{ev.place[lang]}</p>
              <a
                href={buildGoogleCalendarUrl(ev, lang)}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-2 px-4 py-1.5 rounded-full border border-gold text-[11px] uppercase tracking-wider text-plum"
              >
                {lang === 'mr' ? 'कॅलेंडरमध्ये जोडा' : 'Add to calendar'}
              </a>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="celebrations"
      className="relative w-full overflow-hidden bg-gradient-to-b from-cream via-lavender/30 to-cream paper-grain flex flex-col justify-between py-12 px-5"
      style={{ height: '100dvh' }}
    >
      {/* Header */}
      <div className="relative z-20 text-center pt-4">
        <p className="font-serif text-[10px] tracking-[0.3em] uppercase text-magenta">
          {activeIndex + 1} / {enabledEvents.length}
        </p>
        <h2
          className={`text-3xl sm:text-4xl text-plum mt-1 ${
            lang === 'mr' ? 'font-marathiHeading lang-mr' : 'font-serif'
          }`}
        >
          {weddingConfig.celebrationsHeading[lang]}
        </h2>
      </div>

      {/* Active Event Card + Paired Cutout Illustration */}
      <div className="relative z-20 max-w-sm w-full mx-auto my-auto">
        <div className="flex justify-center mb-3">
          <img
            src={`${BASE_PATH}/images/${currentEvent.illustration}.webp`}
            alt={currentEvent.title[lang]}
            width={220}
            height={220}
            className="h-36 sm:h-44 w-auto object-contain cutout-shadow"
          />
        </div>

        <div className="border border-gold/65 bg-cream/95 px-6 py-5 text-center shadow-lg">
          <h3
            className={`text-2xl sm:text-3xl text-plum ${
              lang === 'mr' ? 'font-marathiHeading lang-mr' : 'font-serif font-semibold'
            }`}
          >
            {currentEvent.title[lang]}
          </h3>

          <div className="mt-3 space-y-1 text-xs text-plumDeep/85">
            <p className="inline-flex items-center justify-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-magenta" />
              <span>{currentEvent.date[lang]}</span>
            </p>
            <p className="flex items-center justify-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold" />
              <span>{currentEvent.time[lang]}</span>
            </p>
            <p className="flex items-center justify-center gap-1.5 text-emerald">
              <MapPin className="w-3.5 h-3.5" />
              <span>{currentEvent.place[lang]}</span>
            </p>
          </div>

          <a
            href={buildGoogleCalendarUrl(currentEvent, lang)}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center justify-center px-5 py-2 rounded-full border border-gold text-plum text-[11px] tracking-[0.18em] uppercase hover:bg-plum hover:text-cream transition-colors"
          >
            {lang === 'mr' ? 'कॅलेंडरमध्ये जोडा' : 'Add to calendar'}
          </a>
        </div>
      </div>

      {/* Scrubbed Procession Track (3 Depth Layers) */}
      <div
        aria-hidden="true"
        className="relative h-28 w-full overflow-hidden pointer-events-none select-none"
      >
        {/* Opposite layer: Bailgada */}
        <img
          ref={bailgadaRef}
          src="/images/bailgada.webp"
          alt=""
          width={240}
          height={120}
          className="absolute bottom-2 left-0 w-36 h-auto opacity-80 cutout-shadow"
        />

        {/* Mid layer: Soft gradient placeholder for missing baraat-dhol */}
        <div
          ref={dholRef}
          className="absolute bottom-3 left-0 w-14 h-14 rounded-full bg-gradient-to-br from-gold/55 to-magenta/45 flex items-center justify-center"
        >
          <span className="w-6 h-6 rounded-full border border-cream/70" />
        </div>

        {/* Foreground layer: Decorated Wedding Elephant */}
        <img
          ref={elephantRef}
          src="/images/elephant.webp"
          alt=""
          width={240}
          height={160}
          className="absolute bottom-0 left-0 w-36 sm:w-40 h-auto cutout-shadow"
        />
      </div>
    </section>
  );
}
