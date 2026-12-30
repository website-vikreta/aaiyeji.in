"use client";

import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import { journalData } from "@/data/wedding";
import { downloadJournalICS } from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { EditorialReveal, PaperCutReveal } from "./EditorialReveal";

/**
 * Four distinct art-directed magazine pages for Haldi, Mehendi, Sangeet & Wedding.
 * Every ceremony carries its own handmade paper swatch, colour world, cutout sticker,
 * and expressive asymmetrical layout.
 */
export function CelebrationSpreads() {
  return (
    <section id="celebrations" className="relative bg-cream">
      {/* Masthead band introducing the events section */}
      <div className="border-y-2 border-ink/15 bg-cream py-16 text-center sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <img
            src={journalData.assets.cutouts.scrollDivider}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="mx-auto mb-5 w-48 opacity-90 sm:w-60"
          />
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.28em] text-terracotta">
            The Programme · Four Painted Gatherings
          </p>
          <EditorialReveal>
            <h2 className="mt-2 font-serif text-5xl font-semibold tracking-tight text-ink sm:text-6xl md:text-7xl">
              The <span className="font-light italic text-cobalt">Celebrations</span>
            </h2>
          </EditorialReveal>
        </div>
      </div>

      {/* Individual full-width magazine spreads */}
      {journalData.celebrations.map((ev, idx) => {
        const isDark = ev.id === "sangeet";
        const flip = idx % 2 === 1;
        return (
          <article
            key={ev.id}
            className={cn(
              "relative overflow-hidden border-b-2 border-ink/15 py-20 sm:py-28",
              ev.bgClass,
              ev.inkClass
            )}
          >
            {/* Subtle handmade paper texture wash on light spreads */}
            {!isDark && (
              <img
                src={ev.paperBg}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
              />
            )}

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {/* Painted Event Illustration */}
                <div className={cn("relative lg:col-span-7", flip ? "lg:order-2" : "lg:order-1")}>
                  <div
                    className={cn(
                      "relative border-2 p-3 sm:p-4",
                      isDark
                        ? "border-butter/80 bg-cream shadow-[10px_10px_0px_#EBCB79]"
                        : "border-ink bg-cream shadow-[10px_10px_0px_#231E1A]"
                    )}
                  >
                    <PaperCutReveal
                      src={ev.image}
                      alt={ev.imageAlt}
                      className="aspect-[16/10] w-full"
                    />
                  </div>

                  {/* Independent animated gouache sticker */}
                  <img
                    src={ev.sticker}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className={cn(
                      "cutout-shadow pointer-events-none absolute hidden sm:block",
                      ev.stickerClass,
                      flip ? "-left-8 -top-8" : "-right-8 -top-8"
                    )}
                  />
                </div>

                {/* Editorial Text Column */}
                <div className={cn("lg:col-span-5", flip ? "lg:order-1" : "lg:order-2")}>
                  <div className="flex items-center gap-3 font-sans text-[10px] font-bold uppercase tracking-[0.24em]">
                    <span
                      className={cn(
                        "rounded-full px-3 py-1",
                        isDark ? "bg-butter text-ink" : "bg-ink text-cream"
                      )}
                    >
                      {ev.issuePage}
                    </span>
                    <span className={isDark ? "text-butter" : "text-terracotta"}>
                      {ev.date.split(",")[0]}
                    </span>
                  </div>

                  <EditorialReveal>
                    <h3 className="mt-4 font-serif text-5xl font-semibold leading-[0.95] sm:text-6xl">
                      {ev.title}
                    </h3>
                  </EditorialReveal>

                  <p
                    className={cn(
                      "mt-2 font-script text-2xl sm:text-3xl",
                      isDark ? "text-butter" : "text-terracotta"
                    )}
                  >
                    {ev.italicTag}
                  </p>

                  <p
                    className={cn(
                      "mt-5 font-sans text-sm leading-[1.82] sm:text-[15px]",
                      isDark ? "text-cream/90" : "text-ink/85"
                    )}
                  >
                    {ev.description}
                  </p>

                  <dl
                    className={cn(
                      "mt-7 space-y-3 border-y py-5 font-sans text-xs",
                      isDark ? "border-cream/25 text-cream/90" : "border-ink/20 text-ink"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <Clock className={cn("mt-0.5 h-4 w-4 shrink-0", isDark ? "text-butter" : "text-cobalt")} />
                      <span>
                        <strong>{ev.date}</strong> · {ev.time}
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className={cn("mt-0.5 h-4 w-4 shrink-0", isDark ? "text-butter" : "text-terracotta")} />
                      <span>
                        {ev.venue} · {journalData.details.venueName}
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Sparkles className={cn("mt-0.5 h-4 w-4 shrink-0", isDark ? "text-butter" : "text-forest")} />
                      <span>{ev.dressCode}</span>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => downloadJournalICS(ev)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border-2 px-5 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] transition",
                        isDark
                          ? "border-butter bg-butter text-ink hover:bg-cream"
                          : "border-ink bg-cream text-ink shadow-[4px_4px_0px_#231E1A] hover:bg-cobalt hover:text-cream"
                      )}
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      <span>Add to Calendar</span>
                    </button>
                    <span className={cn("font-script text-xl", isDark ? "text-cream/85" : "text-forest")}>
                      {ev.note}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
