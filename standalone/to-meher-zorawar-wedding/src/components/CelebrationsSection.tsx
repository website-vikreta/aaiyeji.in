"use client";

import React from "react";
import Image from "next/image";
import { CalendarPlus, Clock, MapPin, Utensils } from "lucide-react";
import { PUNJABI_EVENTS, PunjabiEvent } from "@/data/punjabiWeddingData";
import { PhulkariDiamondDivider } from "./PunjabiOrnament";

function downloadIcs(event: PunjabiEvent) {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MeherAndZorawar//PhulkariAndDhol//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@meherandzorawar.punjab`,
    `DTSTART;TZID=Asia/Kolkata:${event.ics.start}`,
    `DTEND;TZID=Asia/Kolkata:${event.ics.end}`,
    `SUMMARY:Meher & Zorawar — ${event.title}`,
    `DESCRIPTION:${event.description} | Hospitality: ${event.hospitalityNote} | Attire: ${event.attire}`,
    `LOCATION:${event.ics.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function CelebrationsSection() {
  return (
    <section
      id="events"
      className="relative overflow-hidden bg-bagh-emerald-gota py-20 sm:py-26 text-khaddar border-t-4 border-marigold"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full border border-marigold/50 bg-black/25 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-marigold">
            21 – 23 November 2027 · Amritsar
          </span>
          <h2 className="mt-3 font-festive text-4xl sm:text-5xl text-khaddar">
            Three Days of Music, Food &amp; Blessings
          </h2>
          <PhulkariDiamondDivider className="mt-3 w-52 h-6" />
        </div>

        {/* Vertical Timeline Itinerary */}
        <div className="mt-14 relative space-y-10 before:hidden md:before:block before:absolute before:top-4 before:bottom-4 before:left-7 before:w-0.5 before:bg-gradient-to-b before:from-marigold before:via-khaddar/60 before:to-marigold">
          {PUNJABI_EVENTS.map((event, idx) => (
            <article key={event.id} className="relative md:pl-16">
              <div className="hidden md:flex absolute left-2 top-6 h-10 w-10 items-center justify-center rounded-full border-2 border-khaddar bg-marigold text-xs font-bold text-ink shadow-md">
                0{idx + 1}
              </div>

              <div className="overflow-hidden rounded-[2rem] border-2 border-marigold/65 bg-khaddar text-ink shadow-[0_24px_65px_rgba(0,0,0,0.35)] grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 relative min-h-[240px]">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-bagh px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-marigold">
                      {event.dayNumber}
                    </span>
                    <h3 className="mt-2.5 font-festive text-2xl sm:text-3xl text-phulkari">
                      {event.title}
                    </h3>
                    <p className="font-editorial italic text-lg text-chooda">
                      {event.punjabiSubtitle}
                    </p>

                    <div className="mt-4 space-y-1.5 text-xs sm:text-sm text-ink/80">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-chooda shrink-0" />
                        <span>{event.dateTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-phulkari shrink-0" />
                        <span>{event.venue}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-ink/85 leading-relaxed">
                      {event.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 rounded-xl bg-lassi px-3.5 py-2 text-xs font-semibold text-terracotta">
                      <Utensils className="h-3.5 w-3.5 text-phulkari shrink-0" />
                      <span>{event.hospitalityNote}</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-sarson/35 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/65">
                        Dress Code · {event.attire}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2">
                        {event.swatches.map((sw) => (
                          <span
                            key={sw.name}
                            title={sw.name}
                            className="inline-flex items-center gap-1 text-[11px] text-ink/80"
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-ink/25"
                              style={{ backgroundColor: sw.hex }}
                            />
                            <span className="hidden sm:inline">{sw.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => downloadIcs(event)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-phulkari px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-khaddar hover:bg-phulkari-deep transition-colors cursor-pointer"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      Save .ICS
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
