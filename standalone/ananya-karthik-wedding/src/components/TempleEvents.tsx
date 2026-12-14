'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus, MapPin } from 'lucide-react';
import mandapImg from '@/../public/images/mandap.webp';
import moodImg from '@/../public/images/mood.webp';
import { SITE_CONTENT } from '@/../content/site';
import { downloadTempleIcs } from '@/utils/calendar';

function BrassLamp({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 36 48"
      className="w-7 h-9 shrink-0"
      aria-hidden="true"
    >
      {/* Flame (lights up when card enters view) */}
      <path
        data-lamp-flame={index}
        d="M18 3 C21 8, 22 13, 18 17 C14 13, 15 8, 18 3 Z"
        fill="#FFD466"
        className="opacity-20 transition-opacity duration-500"
      />
      {/* Brass oil bowl & stand */}
      <path d="M9 20 L27 20 L23 26 L13 26 Z" fill="#D4A537" />
      <rect x="16" y="26" width="4" height="12" fill="#B88924" />
      <path d="M10 42 L26 42 L22 38 L14 38 Z" fill="#D4A537" />
    </svg>
  );
}

export default function TempleEvents() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.querySelectorAll('[data-lamp-flame]').forEach((el) => {
        el.classList.remove('opacity-20');
        el.classList.add('lamp-flame-lit');
      });
      return;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.temple-event-card');
      cards.forEach((card, idx) => {
        const flame = card.querySelector(`[data-lamp-flame="${idx}"]`);
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            onEnter: () => {
              if (flame) {
                flame.classList.remove('opacity-20');
                flame.classList.add('lamp-flame-lit');
              }
            },
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="events" className="relative py-16 px-5 bg-[#3A0A14]">
      <div className="text-center mb-10">
        <p className="font-ta text-sm text-[#D4A537]">{SITE_CONTENT.copy.eventsHeadingTamil}</p>
        <h2 className="mt-1 font-en text-[clamp(2rem,8vw,2.75rem)] text-[#FFF8E7] font-semibold">
          {SITE_CONTENT.copy.eventsHeading}
        </h2>
      </div>

      <div className="space-y-6">
        {SITE_CONTENT.events.map((ev, idx) => {
          const bgImg = ev.bgKey === 'mandap' ? mandapImg : moodImg;
          return (
            <article
              key={ev.id}
              className="temple-event-card relative overflow-hidden border border-[#D4A537]/65 bg-[#5A0F1E]"
            >
              {/* Gopuram stepped top accent */}
              <div className="h-3 w-28 mx-auto bg-[#D4A537]/80 gopuram-step" aria-hidden="true" />

              <div className="relative">
                <div className="relative w-full aspect-[16/9]">
                  <Image
                    src={bgImg}
                    alt={ev.name}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 480px) 100vw, 440px"
                    className="object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5A0F1E] via-transparent to-transparent" />
                </div>

                <div className="p-5 pt-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-ta text-sm text-[#D4A537]">{ev.tamilName}</p>
                      <h3 className="font-en text-2xl text-[#FFF8E7] font-semibold mt-0.5">
                        {ev.name}
                      </h3>
                    </div>
                    <BrassLamp index={idx} />
                  </div>

                  <p className="mt-2 text-sm text-[#D4A537] font-medium">
                    {ev.date} · {ev.time}
                  </p>
                  <p className="mt-0.5 text-sm text-[#FFF8E7]/85">{ev.venue}</p>
                  <p className="mt-3 text-base text-[#FFF8E7]/90 leading-relaxed">
                    {ev.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        downloadTempleIcs({
                          title: `${SITE_CONTENT.couple.namesCombined} — ${ev.name}`,
                          description: ev.description,
                          location: ev.venue,
                          isoStart: ev.isoStart,
                          isoEnd: ev.isoEnd,
                          filename: `ananya-karthik-${ev.id}`,
                        })
                      }
                      className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D4A537] text-[#3A0A14] font-semibold text-sm tracking-wide hover:bg-[#FFF8E7] transition-colors"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      Add to Calendar
                    </button>

                    <a
                      href={SITE_CONTENT.venue.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#D4A537]/75 text-[#FFF8E7] text-sm hover:bg-[#D4A537]/20 transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-[#D4A537]" />
                      Directions
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
