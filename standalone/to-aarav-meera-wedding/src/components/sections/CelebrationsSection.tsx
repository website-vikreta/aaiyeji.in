import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, CalendarPlus, Clock, MapPin, Shirt } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { WEDDING_FUNCTIONS } from "@/data/events";
import { EventArtSvg } from "@/components/decorations/EditorialArt";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

/**
 * Section 3 — Wedding Functions Itinerary.
 * Clear, easy-to-scan event chooser with numbered schedule tabs on the left
 * (or top pill switcher on mobile) paired with the selected function details card.
 */
export function CelebrationsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [selectedId, setSelectedId] = useState(WEDDING_FUNCTIONS[0].id);

  const selected =
    WEDDING_FUNCTIONS.find((fn) => fn.id === selectedId) ?? WEDDING_FUNCTIONS[0];

  return (
    <section
      id="celebrations"
      className="relative overflow-hidden border-t border-[#4E1E22]/20 bg-[#A9C6B5] py-14 sm:py-20 text-[#4E1E22]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span
              className="inline-block rounded-full border border-[#4E1E22]/35 bg-[#F5C85B] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Wedding Functions
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold leading-none">
              Celebration Schedule
            </h2>
          </div>
          <p className="text-sm font-medium text-[#263B30]">
            14 &amp; 15 February 2027 · Choose any function to view timings
          </p>
        </div>

        {/* Clean Split Selector: Left Scannable Itinerary List + Right Details Spread */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Top Easy Selector Tabs */}
          <div
            role="tablist"
            aria-label="Wedding functions"
            className="lg:col-span-5 flex flex-wrap lg:grid lg:grid-cols-1 gap-2.5"
          >
            {WEDDING_FUNCTIONS.map((fn) => {
              const isSelected = fn.id === selected.id;
              return (
                <button
                  key={fn.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(fn.id)}
                  style={{
                    backgroundColor: isSelected ? fn.palette.bg : "#FFF7EA",
                    color: isSelected ? fn.palette.ink : "#4E1E22",
                  }}
                  className={`flex items-center justify-between gap-3 border border-[#4E1E22]/35 px-3.5 py-2.5 lg:px-4 lg:py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E1E22] flex-1 min-w-[140px] lg:flex-none ${
                    isSelected
                      ? "stationery-card ring-2 ring-[#4E1E22]/55"
                      : "opacity-90 hover:opacity-100 hover:bg-[#F8E8CE]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 lg:gap-3 min-w-0">
                    <span
                      style={{
                        backgroundColor: fn.palette.chipBg,
                        color: fn.palette.chipText,
                      }}
                      className="shrink-0 rounded-full border border-[#4E1E22]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em]"
                    >
                      {fn.number}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-serif text-xl sm:text-2xl font-semibold leading-none">
                        {fn.name}
                      </span>
                      <span className="mt-1 hidden sm:block text-[11px] font-medium opacity-80 truncate">
                        {fn.date.split(",")[0]} · {fn.time.split("—")[0].trim()}
                      </span>
                    </div>
                  </div>

                  <EventArtSvg
                    id={fn.id}
                    accentColor={fn.palette.accent}
                    className="hidden sm:block w-9 h-9 shrink-0"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Instant Details Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={selected.id}
                role="tabpanel"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="border border-[#4E1E22]/35 bg-[#FFF7EA] text-[#4E1E22] stationery-card overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-[#F5E3C8] border-b md:border-b-0 md:border-r border-[#4E1E22]/25 overflow-hidden">
                    <ResponsiveImage
                      asset={selected.asset}
                      alt={selected.imageAlt}
                      progressive
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            backgroundColor: selected.palette.bg,
                            color: selected.palette.ink,
                          }}
                          className="rounded-full border border-[#4E1E22]/30 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em]"
                        >
                          {selected.number} · {selected.name}
                        </span>
                        <EventArtSvg
                          id={selected.id}
                          accentColor={selected.palette.accent}
                          className="w-9 h-9"
                        />
                      </div>

                      <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold">
                        {selected.name}
                      </h3>
                      <p className="mt-1 font-serif text-lg italic text-[#754045]">
                        {selected.tagline}
                      </p>

                      <dl className="mt-4 space-y-2.5 border-t border-[#4E1E22]/15 pt-4 text-xs sm:text-sm">
                        <div className="flex items-center gap-2.5">
                          <Calendar className="h-4 w-4 shrink-0 text-[#E96B4B]" aria-hidden="true" />
                          <dd className="font-semibold">{selected.date}</dd>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Clock className="h-4 w-4 shrink-0 text-[#E96B4B]" aria-hidden="true" />
                          <dd className="font-semibold">{selected.time}</dd>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <MapPin className="h-4 w-4 shrink-0 text-[#E96B4B]" aria-hidden="true" />
                          <dd className="font-semibold">{selected.venue}</dd>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Shirt className="h-4 w-4 shrink-0 text-[#E96B4B]" aria-hidden="true" />
                          <dd className="text-[#754045]">{selected.attire}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="pt-1">
                      <a
                        href={buildGoogleCalendarUrl(
                          `${WEDDING_CONFIG.couple.displayNames} — ${selected.name}`,
                          selected.calendarStartUtc,
                          selected.calendarEndUtc,
                          selected.description,
                          `${selected.venue}, ${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.addressLine2}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#4E1E22]/45 bg-[#F5C85B] px-5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4E1E22] stationery-pill transition-transform hover:-translate-y-0.5"
                      >
                        <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add {selected.name} to Calendar</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
