"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import { CollectionEvent, EXHIBITION_CONFIG } from "@/config/exhibitionConfig";
import { ClassicalDivider } from "./MuseumOrnaments";

function downloadEventIcs(event: CollectionEvent) {
  const { couple, museum } = EXHIBITION_CONFIG;
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//The Royal Museum of Love//Exhibition Itinerary//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}-${event.icsStart}@royalmuseumoflove`,
    `DTSTAMP:20261209T120000Z`,
    `DTSTART:${event.icsStart}`,
    `DTEND:${event.icsEnd}`,
    `SUMMARY:${event.title} — ${couple.displayNames} (${museum.name})`,
    `LOCATION:${event.venue} (${event.venueWing})`,
    `DESCRIPTION:${event.description} Attire: ${event.attire}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}-royal-museum-of-love.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function WeddingCollection() {
  const { collection } = EXHIBITION_CONFIG;
  const [activeId, setActiveId] = useState<string>(collection.events[0].id);

  return (
    <section
      id="collection"
      className="ivory-gallery-surface relative overflow-hidden border-t border-[#704C3B]/20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Wing Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-body text-[11px] font-semibold tracking-[0.28em] text-[#704C3B] uppercase">
            {collection.wingLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-[0.12em] text-[#24221F] uppercase sm:text-5xl">
            {collection.heading}
          </h2>
          <ClassicalDivider />
          <p className="font-editorial text-xl leading-relaxed italic text-[#26372F] sm:text-2xl">
            {collection.subheading}
          </p>
        </motion.div>

        {/* Quick Wing Index Pills */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Ceremony Catalogue Filter"
        >
          {collection.events.map((event) => {
            const isSelected = activeId === event.id;
            return (
              <button
                key={event.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveId(event.id);
                  const el = document.getElementById(`event-${event.id}`);
                  el?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className={`rounded-[2px] border px-4 py-2 font-display text-[10px] tracking-[0.2em] uppercase transition-all ${
                  isSelected
                    ? "border-[#26372F] bg-[#26372F] text-[#E9DFC9]"
                    : "border-[#704C3B]/35 bg-[#F5F0E6]/75 text-[#24221F] hover:border-[#B49A70]"
                }`}
              >
                {event.catalogueNumber} · {event.title}
              </button>
            );
          })}
        </div>

        {/* Curated Exhibition Timeline */}
        <div className="relative mt-16">
          {/* Vertical museum brass rail */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-[#B49A70]/20 via-[#B49A70] to-[#B49A70]/20 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {collection.events.map((event, index) => {
              const isLeft = index % 2 === 0;
              const isHighlighted = activeId === event.id;

              return (
                <motion.article
                  id={`event-${event.id}`}
                  key={event.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.8, delay: index * 0.05 }}
                  onMouseEnter={() => setActiveId(event.id)}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-14"
                >
                  {/* Timeline Brass Medallion */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-6 left-4 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border transition-colors duration-300 md:left-1/2 ${
                      isHighlighted
                        ? "border-[#B49A70] bg-[#26372F]"
                        : "border-[#704C3B]/60 bg-[#F5F0E6]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isHighlighted ? "bg-[#B49A70]" : "bg-[#704C3B]"
                      }`}
                    />
                  </div>

                  {/* Alternating placement on desktop */}
                  <div
                    className={`pl-11 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-6 md:text-right"
                        : "md:col-start-2 md:pl-6 md:text-left"
                    }`}
                  >
                    <div
                      className={`parchment-surface relative border p-7 transition-all duration-500 sm:p-9 ${
                        isHighlighted
                          ? "border-[#B49A70] shadow-[0_20px_50px_-20px_rgba(36,34,31,0.28)]"
                          : "border-[#704C3B]/25 shadow-sm"
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-3 ${
                          isLeft ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <span className="brass-plaque px-3 py-1 font-display text-[10px] font-semibold tracking-[0.22em] uppercase">
                          {event.catalogueNumber}
                        </span>
                        <span className="font-body text-[11px] font-medium tracking-[0.18em] text-[#704C3B] uppercase">
                          {event.venueWing}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl tracking-[0.1em] text-[#24221F] uppercase sm:text-3xl">
                        {event.title}
                      </h3>
                      <p className="mt-1 font-editorial text-lg italic text-[#704C3B]">
                        {event.subtitle}
                      </p>

                      <p className="mt-4 font-body text-sm leading-[1.8] text-[#24221F]/82">
                        {event.description}
                      </p>

                      {/* Date, Time & Venue Specification Grid */}
                      <dl
                        className={`mt-6 space-y-2.5 border-t border-[#704C3B]/20 pt-5 font-body text-xs text-[#24221F]/85 ${
                          isLeft ? "md:flex md:flex-col md:items-end" : ""
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-[#704C3B]" />
                          <span>
                            <strong className="font-semibold">{event.date}</strong> ·{" "}
                            {event.time}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#704C3B]" />
                          <span>{event.venue}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#704C3B]" />
                          <span>Attire: {event.attire}</span>
                        </div>
                      </dl>

                      <div
                        className={`mt-6 flex ${
                          isLeft ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => downloadEventIcs(event)}
                          className="inline-flex items-center gap-2 rounded-[2px] border border-[#704C3B]/40 bg-[#E9DFC9]/65 px-4 py-2 font-display text-[10px] tracking-[0.18em] text-[#24221F] uppercase transition-colors hover:border-[#26372F] hover:bg-[#26372F] hover:text-[#F5F0E6]"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                          <span>Save to Calendar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
