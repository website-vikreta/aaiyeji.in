"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import { weddingData } from "@/data/wedding";
import { downloadChapterICS } from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { CinemaTitleReveal } from "./CinemaTitleReveal";

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-bleed atmospheric wedding chapters — NO generic event cards.
 * Each ceremony unfolds like its own scene in a luxury Indian historical film.
 */
export function EventChapters() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState<string>(weddingData.events[0].id);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scenes = sectionRef.current?.querySelectorAll<HTMLElement>(".chapter-scene");
        scenes?.forEach((scene) => {
          const bg = scene.querySelector<HTMLImageElement>(".chapter-bg");
          if (bg) {
            gsap.fromTo(
              bg,
              { scale: 1.1 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: scene,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.75,
                },
              }
            );
          }
          ScrollTrigger.create({
            trigger: scene,
            start: "top 55%",
            end: "bottom 55%",
            onEnter: () => setActiveChapter(scene.dataset.id || "haldi"),
            onEnterBack: () => setActiveChapter(scene.dataset.id || "haldi"),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section id="celebrations" ref={sectionRef} className="relative bg-navy-deep">
      {/* Sticky understated desktop chapter rail (inspired by restrained film chapter markers) */}
      <nav
        aria-label="Event chapters"
        className="sticky top-16 z-30 border-b border-champagne/20 bg-navy-deep/85 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 overflow-x-auto px-4 py-3 sm:justify-center sm:gap-8 sm:px-6">
          {weddingData.events.map((ev) => {
            const active = activeChapter === ev.id;
            return (
              <a
                key={ev.id}
                href={`#chapter-${ev.id}`}
                onClick={() => setActiveChapter(ev.id)}
                className={cn(
                  "shrink-0 inline-flex items-center gap-2 border-b px-2 py-1 font-sans text-[10px] uppercase tracking-[0.26em] transition",
                  active
                    ? "border-champagne text-champagne-bright"
                    : "border-transparent text-ivory-dim hover:text-ivory"
                )}
              >
                <span className="font-display">{ev.roman}</span>
                <span>{ev.title.split(" ")[0]}</span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Full-bleed atmospheric ceremony chapters */}
      {weddingData.events.map((event, idx) => {
        const alignRight = idx % 2 === 1;
        return (
          <article
            key={event.id}
            id={`chapter-${event.id}`}
            data-id={event.id}
            className="chapter-scene relative flex min-h-[86svh] w-full items-end overflow-hidden border-b border-champagne/15 sm:items-center"
          >
            {/* Full-bleed photorealistic scene */}
            <img
              src={event.image}
              alt={event.imageAlt}
              loading="lazy"
              className="chapter-bg absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            />

            {/* Tailored dramatic lighting overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: event.toneOverlay }}
            />
            <div
              aria-hidden="true"
              className={cn(
                "absolute inset-0",
                alignRight
                  ? "bg-gradient-to-l from-navy-deep/90 via-navy-deep/55 to-transparent"
                  : "bg-gradient-to-r from-navy-deep/90 via-navy-deep/55 to-transparent"
              )}
            />

            {/* Subtle architectural brass ornament anchored on opposite side */}
            <img
              src={event.ornament}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className={cn(
                "pointer-events-none absolute top-0 hidden w-24 origin-top opacity-75 drop-shadow-[0_14px_30px_rgba(0,0,0,0.8)] lg:block xl:w-28",
                event.id === "haldi" || event.id === "sangeet" ? "animate-lantern-sway" : "top-24 opacity-35",
                alignRight ? "left-14 xl:left-24" : "right-14 xl:right-24"
              )}
            />

            {/* Chapter Content */}
            <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-28">
              <div
                className={cn(
                  "max-w-xl",
                  alignRight && "sm:ml-auto sm:text-right"
                )}
              >
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.38em] text-champagne sm:text-[11px]">
                  {event.eyebrow}
                </p>

                <CinemaTitleReveal>
                  <h3 className="cinema-title-gold mt-3 font-display text-5xl tracking-[0.12em] uppercase sm:text-6xl md:text-7xl">
                    {event.title}
                  </h3>
                </CinemaTitleReveal>

                <p className="mt-2 font-serif text-xl italic text-champagne-bright/85 sm:text-2xl">
                  {event.subtitle}
                </p>

                <div
                  className={cn(
                    "my-6 h-px w-20 bg-champagne/65",
                    alignRight && "sm:ml-auto"
                  )}
                />

                <p className="font-serif text-lg leading-[1.78] text-ivory/92 sm:text-xl">
                  {event.description}
                </p>

                <dl
                  className={cn(
                    "mt-8 space-y-3 border-t border-champagne/25 pt-6 font-sans text-xs tracking-[0.06em] text-ivory/90",
                    alignRight && "sm:flex sm:flex-col sm:items-end"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-champagne" />
                    <span>
                      {event.date} · {event.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-champagne" />
                    <span>
                      {event.venue} · {weddingData.venue.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 shrink-0 text-champagne" />
                    <span>{event.dressCode}</span>
                  </div>
                </dl>

                <div
                  className={cn(
                    "mt-9 flex flex-wrap items-center gap-5",
                    alignRight && "sm:justify-end"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => downloadChapterICS(event)}
                    className="inline-flex items-center gap-2 rounded-full border border-champagne/55 bg-navy-deep/65 px-6 py-2.5 font-sans text-[10px] uppercase tracking-[0.26em] text-ivory backdrop-blur-sm transition hover:border-champagne hover:bg-champagne hover:text-navy-deep"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    <span>Add to Calendar</span>
                  </button>
                  <a
                    href="#rsvp"
                    className="cinema-link font-sans text-[10px] uppercase tracking-[0.26em] text-champagne"
                  >
                    Confirm Attendance
                  </a>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
