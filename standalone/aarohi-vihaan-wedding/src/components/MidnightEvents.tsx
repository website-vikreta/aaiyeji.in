'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus, MapPin } from 'lucide-react';
import mandapImg from '@/../public/images/mandap.webp';
import moodImg from '@/../public/images/mood.webp';
import { SITE_CONTENT } from '@/../content/site';
import { downloadMidnightIcs } from '@/utils/calendar';

export default function MidnightEvents() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.midnight-event-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="events" className="relative py-16 px-5 bg-transparent">
      <div className="text-center mb-10">
        <p className="font-hi text-base text-[#E3C98B]">{SITE_CONTENT.copy.eventsHeadingHindi}</p>
        <h2 className="mt-1 font-en text-[clamp(2rem,8vw,2.75rem)] text-[#F4F1E8] font-semibold">
          {SITE_CONTENT.copy.eventsHeading}
        </h2>
      </div>

      <div className="space-y-6">
        {SITE_CONTENT.events.map((ev) => {
          const bgImg = ev.bgKey === 'mandap' ? mandapImg : moodImg;
          return (
            <article
              key={ev.id}
              className="midnight-event-card relative overflow-hidden border border-[#C9D1E6]/35 bg-[#1B2A6B]/45 backdrop-blur-md shadow-xl"
            >
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={bgImg}
                  alt={ev.name}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 480px) 100vw, 440px"
                  className="object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1437] via-transparent to-transparent" />
              </div>

              <div className="p-5 pt-3">
                <p className="font-hi text-sm text-[#E3C98B]">{ev.hindiName}</p>
                <h3 className="font-en text-2xl text-[#F4F1E8] font-semibold mt-0.5">
                  {ev.name}
                </h3>
                <p className="mt-2 text-sm text-[#E3C98B] font-medium">
                  {ev.date} · {ev.time}
                </p>
                <p className="mt-0.5 text-sm text-[#C9D1E6]">{ev.venue}</p>
                <p className="mt-3 text-base text-[#F4F1E8]/90 leading-relaxed">
                  {ev.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      downloadMidnightIcs({
                        title: `${SITE_CONTENT.couple.namesCombined} — ${ev.name}`,
                        description: ev.description,
                        location: ev.venue,
                        isoStart: ev.isoStart,
                        isoEnd: ev.isoEnd,
                        filename: `aarohi-vihaan-${ev.id}`,
                      })
                    }
                    className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#E3C98B] text-[#0B1437] font-semibold text-sm tracking-wide hover:bg-[#F4F1E8] transition-colors"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    Add to Calendar
                  </button>

                  <a
                    href={SITE_CONTENT.venue.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#C9D1E6]/55 text-[#F4F1E8] text-sm hover:bg-[#1B2A6B]/70 transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#E3C98B]" />
                    Directions
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
