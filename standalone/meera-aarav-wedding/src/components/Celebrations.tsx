"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { CalendarPlus, Clock, Images, MapPin, Sparkles, X } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "@/data/wedding";
import { downloadEventICS } from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { GoldDivider } from "./GoldDivider";
import { TextMaskReveal, WatercolorReveal } from "./WatercolorReveal";

export function Celebrations() {
  const [galleryEvent, setGalleryEvent] = useState<WeddingEvent | null>(null);
  const [activeId, setActiveId] = useState<string>("all");

  const visibleEvents =
    activeId === "all"
      ? weddingConfig.events
      : weddingConfig.events.filter((e) => e.id === activeId);

  return (
    <section
      id="celebrations"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Subtle botanical side flourish */}
      <img
        src={weddingConfig.assets.botanical.jasmineVine}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-24 hidden w-40 opacity-50 lg:block xl:right-2 xl:w-48"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-sage-deep sm:text-[11px]">
            The Itinerary
          </p>
          <TextMaskReveal>
            <h2 className="mt-2 font-script text-5xl text-espresso sm:text-6xl md:text-7xl">
              Wedding Celebrations
            </h2>
          </TextMaskReveal>
          <p className="mt-3 font-serif text-lg italic leading-relaxed text-espresso-muted sm:text-xl">
            Three sun-drenched days of colour, music, henna, and sacred vows
          </p>
          <GoldDivider variant="lotus" className="pt-4" />
        </div>

        {/* Refined parchment filter pills */}
        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Filter wedding ceremonies"
        >
          {[{ id: "all", label: "All Events" }, ...weddingConfig.events.map((e) => ({ id: e.id, label: e.title.split(" ")[0] }))].map(
            (tab) => {
              const selected = activeId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(tab.id)}
                  className={cn(
                    "relative rounded-full border px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] transition-colors sm:px-5 sm:text-[11px]",
                    selected
                      ? "border-gold bg-espresso text-ivory"
                      : "border-gold/35 bg-ivory/80 text-espresso-muted hover:border-gold hover:text-espresso"
                  )}
                >
                  {tab.label}
                </button>
              );
            }
          )}
        </div>

        {/* Alternating Illustrated Event Compositions */}
        <div className="mt-14 space-y-20 sm:mt-20 sm:space-y-28">
          <AnimatePresence mode="wait">
            <m.div
              key={activeId}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-20 sm:space-y-28"
            >
              {visibleEvents.map((event, idx) => {
                const flip = idx % 2 === 1;
                return (
                  <article
                    key={event.id}
                    className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
                  >
                  {/* Transparent Watercolor Illustration (no boxy border!) */}
                  <div
                    className={cn(
                      "relative flex flex-col items-center lg:col-span-7",
                      flip ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    {/* Soft translucent watercolor aura matching the ceremony mood */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-10 bottom-4 top-6 rounded-full opacity-25 blur-3xl"
                      style={{ backgroundColor: event.accentHex }}
                    />
                    <WatercolorReveal
                      src={event.artwork}
                      alt={event.artworkAlt}
                      ambient={event.ambientType}
                      className="relative z-10 w-full max-w-[600px]"
                    />

                    {/* Subtle gallery link to view all 5 alternate watercolor plates */}
                    <button
                      type="button"
                      onClick={() => setGalleryEvent(event)}
                      className="mt-2 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-ivory/75 px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-espresso-muted transition hover:border-gold hover:bg-parchment hover:text-espresso"
                    >
                      <Images className="h-3.5 w-3.5 text-gold-deep" />
                      <span>View {event.alternates.length} Illustrated Studies</span>
                    </button>
                  </div>

                  {/* Editorial Ceremony Details Card */}
                  <div
                    className={cn(
                      "lg:col-span-5",
                      flip ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <div className="relative rounded-2xl border border-gold/30 bg-ivory/90 p-7 shadow-stationery sm:p-9">
                      <span
                        aria-hidden="true"
                        className="absolute right-5 top-5 h-2.5 w-2.5 rounded-full opacity-75"
                        style={{ backgroundColor: event.accentHex }}
                      />

                      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-sage-deep">
                        {event.dayLabel}
                      </p>
                      <h3 className="mt-2 font-script text-4xl text-espresso sm:text-5xl">
                        {event.title}
                      </h3>
                      <p className="mt-1 font-display text-[11px] uppercase tracking-[0.22em] text-gold-deep">
                        {event.subtitle}
                      </p>

                      <div className="gold-rule my-5" />

                      <p className="font-serif text-[17px] leading-[1.75] text-espresso-muted">
                        {event.description}
                      </p>

                      <dl className="mt-6 space-y-3 font-sans text-xs text-espresso-muted">
                        <div className="flex items-start gap-3">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                          <div>
                            <dt className="sr-only">Date and time</dt>
                            <dd className="font-medium text-espresso">{event.date}</dd>
                            <dd className="text-espresso-soft">{event.time}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                          <div>
                            <dt className="sr-only">Venue</dt>
                            <dd className="font-medium text-espresso">{event.venue}</dd>
                            <dd className="text-espresso-soft">{weddingConfig.venue.name}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                          <div className="flex flex-col gap-1.5">
                            <dt className="sr-only">Dress code</dt>
                            <dd className="text-espresso">{event.dressCode}</dd>
                            <dd className="flex items-center gap-1.5" aria-label="Suggested colour palette">
                              {event.paletteSwatches.map((hex) => (
                                <span
                                  key={hex}
                                  className="h-3.5 w-3.5 rounded-full border border-espresso/15 shadow-sm"
                                  style={{ backgroundColor: hex }}
                                  title={hex}
                                />
                              ))}
                            </dd>
                          </div>
                        </div>
                      </dl>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => downloadEventICS(event)}
                          className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-parchment/70 px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-espresso transition hover:border-gold hover:bg-gold/15"
                        >
                          <CalendarPlus className="h-3.5 w-3.5 text-gold-deep" />
                          <span>Save Date</span>
                        </button>
                        <a
                          href="#rsvp"
                          className="ink-link font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-sage-deep"
                        >
                          Confirm Attendance
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
                );
              })}
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Curated Watercolor Studies Modal (showcases all remaining cutouts!) */}
      <AnimatePresence>
        {galleryEvent && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-espresso/45 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setGalleryEvent(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${galleryEvent.title} illustrated studies`}
          >
            <m.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-gold/40 bg-ivory p-6 shadow-stationery sm:p-10"
            >
              <button
                type="button"
                onClick={() => setGalleryEvent(null)}
                aria-label="Close illustrated studies"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-ivory text-espresso transition hover:bg-parchment sm:right-6 sm:top-6"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-sage-deep">
                Atelier Archive
              </p>
              <h3 className="mt-1 font-script text-4xl text-espresso sm:text-5xl">
                {galleryEvent.title} Studies
              </h3>
              <p className="mt-1 font-serif text-base italic text-espresso-muted">
                Hand-painted watercolor vignettes created for the {galleryEvent.subtitle}
              </p>

              <div className="gold-rule my-6" />

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { src: galleryEvent.artwork, caption: "Featured Invitation Plate" },
                  ...galleryEvent.alternates,
                ].map((item) => (
                  <figure
                    key={item.src}
                    className="flex flex-col items-center rounded-2xl border border-gold/25 bg-parchment/45 p-4 text-center"
                  >
                    <div className="flex aspect-[4/3] w-full items-center justify-center">
                      <img
                        src={item.src}
                        alt={item.caption}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain watercolor-blend"
                      />
                    </div>
                    <figcaption className="mt-3 font-serif text-sm italic text-espresso-muted">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
