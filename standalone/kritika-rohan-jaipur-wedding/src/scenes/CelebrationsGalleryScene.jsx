import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

const FRAME_OFFSETS = [
  'lg:col-span-5 lg:mt-0',
  'lg:col-span-7 lg:mt-10',
  'lg:col-span-7 lg:mt-0',
  'lg:col-span-5 lg:mt-12',
  'lg:col-span-8 lg:col-start-3 lg:mt-4',
];

export default function CelebrationsGalleryScene({ reducedMotion = false }) {
  return (
    <section
      id="celebrations"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-ivory overflow-hidden"
    >
      {/* Subtle antique gallery wall texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09] bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/architecture/antique-gallery-wall.webp')" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-deepRose mb-3">
            The Wedding Celebrations
          </p>
          <h2 className="font-cormorant text-4xl sm:text-5xl font-semibold text-ink">
            Gallery of Festivities
          </h2>
          <img
            src="/assets/decorations/divider.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="w-44 sm:w-56 mx-auto mt-4 pointer-events-none select-none"
          />
        </div>

        {/* Asymmetrical Antique Picture-Frame Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {weddingConfig.events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: idx * 0.06, ease: 'easeOut' }}
              className={FRAME_OFFSETS[idx]}
            >
              {/* Ornate Vintage Gold Frame */}
              <div className="p-3 sm:p-4 bg-ivory border-2 border-antiqueGold shadow-[0_20px_48px_rgba(58,29,36,0.13)]">
                <div className="border border-antiqueGold/60 p-2 sm:p-3 bg-peach/15">
                  <div className="overflow-hidden aspect-[16/10] bg-ink/5">
                    <img
                      src={event.image}
                      alt={event.alt}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>

                  <div className="pt-4 pb-1 px-1 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-cormorant text-3xl font-semibold text-ink">
                        {event.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 font-sans text-xs text-deepRose font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        {event.date}
                      </span>
                    </div>

                    <p className="inline-flex items-center gap-1.5 font-sans text-xs tracking-wide uppercase text-forest">
                      <MapPin className="w-3.5 h-3.5 text-antiqueGold" />
                      {event.venue}
                    </p>

                    <p className="font-sans text-sm text-ink/80 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
