import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, MapPin, Navigation } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function TreasureMap() {
  const [activeEvent, setActiveEvent] = useState(weddingConfig.events[0]);

  return (
    <section
      id="palace-map"
      className="relative overflow-hidden bg-royal-pearl py-24 text-royal-ink md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="text-center">
          <p className="font-label text-[11px] uppercase tracking-[0.3em] text-royal-gold">
            Royal Travel Journal
          </p>
          <h2
            className="mt-2 font-serif font-medium text-royal-ink"
            style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.4rem)" }}
          >
            The Palace Treasure Map
          </h2>
          <p className="mx-auto mt-2 max-w-lg font-sans text-sm text-royal-ink/75">
            Tap any antique gold marker around Lake Pichola to uncover each celebration’s location.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          {/* Illustrated Interactive Udaipur Map */}
          <div className="relative overflow-hidden rounded-2xl border border-royal-gold/45 bg-royal-ivory p-4 shadow-lg lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-royal-gold/25 bg-[#F3EAD8]">
              {/* Hand-drawn SVG Map of Lake Pichola & Palace Grounds */}
              <svg
                viewBox="0 0 800 550"
                className="h-full w-full"
                aria-label="Illustrated map of Udaipur palace grounds and Lake Pichola"
              >
                {/* Lake Pichola water */}
                <path
                  d="M0,290 C160,250 280,350 470,310 C620,280 710,330 800,305 L800,550 L0,550 Z"
                  fill="#DDE5E1"
                  opacity="0.75"
                />
                {/* Water ripple lines */}
                <path
                  d="M70,380 Q150,372 230,380 M360,410 Q460,400 560,412 M180,460 Q280,452 380,462"
                  stroke="#A7AE98"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.6"
                />
                {/* Small royal boat */}
                <path
                  d="M570,425 Q605,442 640,425 Z"
                  fill="#B89A64"
                  opacity="0.85"
                />
                {/* Palace architectural silhouette */}
                <path
                  d="M90,235 L90,150 L130,150 L130,120 L165,95 L200,120 L200,150 L290,150 L290,115 L330,85 L370,115 L370,165 L520,165 L520,125 L555,100 L590,125 L590,200 L680,200 L680,245"
                  fill="none"
                  stroke="#B89A64"
                  strokeWidth="2"
                  opacity="0.75"
                />
                {/* Dotted pathways */}
                <path
                  d="M220,235 C300,200 370,180 420,185 C490,192 540,245 560,275 C490,330 410,365 350,385"
                  stroke="#563C40"
                  strokeWidth="1.8"
                  strokeDasharray="6 6"
                  fill="none"
                  opacity="0.45"
                />
                <text
                  x="610"
                  y="485"
                  fill="#563C40"
                  fontSize="16"
                  fontStyle="italic"
                  fontFamily="Cormorant Garamond, serif"
                  opacity="0.75"
                >
                  Lake Pichola
                </text>
              </svg>

              {/* Interactive Event Markers */}
              {weddingConfig.events.map((ev) => {
                const isActive = activeEvent?.id === ev.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setActiveEvent(ev)}
                    aria-label={`Select ${ev.name}`}
                    style={{ left: `${ev.mapX}%`, top: `${ev.mapY}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
                  >
                    <span
                      className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-transform ${
                        isActive
                          ? "scale-110 border-royal-pearl bg-royal-wine text-royal-pearl shadow-lg"
                          : "border-royal-gold bg-royal-pearl/95 text-royal-ink hover:scale-105"
                      }`}
                    >
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span className="mt-1 block whitespace-nowrap rounded bg-royal-pearl/90 px-2 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider text-royal-ink shadow-sm">
                      {ev.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Location Details Plaque */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {activeEvent && (
                <motion.div
                  key={activeEvent.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="border border-royal-gold/45 bg-royal-ivory p-7 shadow-md"
                >
                  <p className="font-label text-[11px] uppercase tracking-[0.26em] text-royal-gold">
                    {activeEvent.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-royal-ink">
                    {activeEvent.name}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-royal-wine">
                    {activeEvent.mapNote}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-royal-gold/25 pt-4 font-sans text-sm text-royal-ink/85">
                    <p className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-royal-gold" />
                      <span>
                        {activeEvent.dateDisplay} · {activeEvent.time}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0 text-royal-gold" />
                      <span>{activeEvent.venue}</span>
                    </p>
                  </div>

                  <p className="mt-4 font-sans text-sm leading-relaxed text-royal-ink/75">
                    {activeEvent.description}
                  </p>

                  <a
                    href={weddingConfig.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 border border-royal-ink px-6 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-ink transition-colors hover:bg-royal-ink hover:text-royal-pearl"
                  >
                    <Navigation className="h-3.5 w-3.5 text-royal-gold" />
                    <span>View Directions</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
