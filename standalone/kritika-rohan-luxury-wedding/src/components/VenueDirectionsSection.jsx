import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ExternalLink, MapPin } from 'lucide-react';
import { weddingData } from '../config/weddingData';

export default function VenueDirectionsSection({ reducedMotion = false }) {
  return (
    <section
      id="venue"
      className="relative py-20 sm:py-24 px-6 bg-gradient-to-b from-champagne via-ivory/85 to-champagne overflow-hidden"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
      >
        <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
          <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-gold font-semibold">
            Venue &amp; Directions
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-burgundy font-semibold leading-tight">
            {weddingData.venue.name}
          </h2>
          <p className="inline-flex items-start justify-center lg:justify-start gap-2 font-sans text-sm sm:text-base text-espresso/85">
            <MapPin className="w-4 h-4 text-vermilion shrink-0 mt-1" />
            <span>{weddingData.venue.address}</span>
          </p>
          <p className="font-sans text-sm text-espresso/75 leading-relaxed">
            {weddingData.venue.note}
          </p>
          <div className="pt-2">
            <a
              href={weddingData.venue.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3 bg-burgundy text-ivory font-sans text-xs tracking-[0.22em] uppercase hover:bg-vermilion transition-colors shadow-md"
            >
              <Compass className="w-4 h-4" />
              Get Directions
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="border border-gold/60 p-2 bg-ivory shadow-[0_18px_45px_rgba(58,26,30,0.1)]">
            <iframe
              title="Wedding Venue Location Map"
              src="https://www.google.com/maps?q=Rambagh+Palace+Jaipur+Rajasthan+India&output=embed"
              loading="lazy"
              className="w-full h-72 sm:h-80 border-0 grayscale-[20%] sepia-[15%]"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
