import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles, X } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-gradient-to-b from-forestPrimary via-forestSecondary to-forestPrimary py-24 text-ivory sm:py-32"
    >
      <img
        src="/to-aadhya-arjun-wedding/images/flowers/fern-leaves.webp"
        alt=""
        className="pointer-events-none absolute -left-16 top-0 w-72 opacity-25"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.34em] text-gold">
            {weddingConfig.events.eyebrow}
          </p>
          <h2 className="mt-3 font-playfair text-3xl font-normal text-cream sm:text-5xl">
            {weddingConfig.events.heading}
          </h2>
        </div>

        {/* 5 Editorial Celebration Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {weddingConfig.events.items.map((ev, idx) => (
            <motion.button
              key={ev.id}
              type="button"
              onClick={() => setSelectedEvent(ev)}
              whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className={`group relative flex flex-col overflow-hidden rounded-t-[110px] rounded-b-2xl border border-gold/40 bg-forestPrimary/70 text-left shadow-[0_24px_60px_rgba(0,0,0,0.3)] ${
                idx === 3 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="relative h-64 w-full overflow-hidden sm:h-72">
                <img
                  src={ev.image}
                  alt={ev.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forestPrimary via-forestPrimary/35 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold">
                    {ev.date} &middot; {ev.time}
                  </span>
                  <h3 className="mt-1 font-cormorant text-4xl font-medium text-cream">
                    {ev.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-allura text-2xl text-blush">{ev.tagline}</p>
                  <p className="mt-2 text-xs leading-relaxed text-mist/90 sm:text-sm">
                    {ev.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-gold/20 pt-4 text-xs text-ivory/85">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    {ev.venue}
                  </span>
                  <span className="uppercase tracking-[0.2em] text-gold">
                    Details &rarr;
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Detailed Event Panel Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-gold/55 bg-forestPrimary text-ivory shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close event details"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-forestPrimary/80 text-ivory hover:bg-gold hover:text-forestPrimary"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={selectedEvent.image}
                alt={selectedEvent.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-7">
                <p className="font-allura text-2xl text-blush">
                  {selectedEvent.tagline}
                </p>
                <h3 className="font-cormorant text-4xl font-medium text-cream">
                  {selectedEvent.name}
                </h3>

                <div className="mt-4 space-y-2 text-sm text-mist">
                  <p className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-gold" />
                    {selectedEvent.date}
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-gold" />
                    {selectedEvent.time}
                  </p>
                  <p className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-gold" />
                    {selectedEvent.venue}, {selectedEvent.location}
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4 text-gold" />
                    Dress Code: {selectedEvent.dressCode}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-ivory/85">
                  {selectedEvent.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
