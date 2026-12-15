import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';

export default function Location({ reducedMotion = false }) {
  return (
    <section
      id="location"
      className="relative py-20 sm:py-28 px-6 bg-gradient-to-b from-ivory via-turquoise/10 to-ivory overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="overflow-hidden shadow-[0_24px_60px_rgba(8,123,167,0.18)]">
            <img
              src="/assets/wedding/beach-mandap.webp"
              alt="Floral Indian beach wedding mandap on white sand overlooking a turquoise ocean at sunset"
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5 space-y-6"
        >
          <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-deepOcean">
            The Wedding Location
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-tight">
            Alila Diwa Shorefront
          </h2>

          <div className="space-y-3 pt-1 font-sans text-sm sm:text-base text-ink/80">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-magenta shrink-0 mt-1" />
              <span>
                48/10 Adao Waddo, Majorda Beach, Salcete, South Goa 403713, India
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-lanternOrange shrink-0" />
              <span>14th &amp; 15th November 2027</span>
            </p>
          </div>

          <p className="font-sans text-sm text-ink/70 leading-relaxed">
            Set along the soft sands of Majorda Beach, just 25 minutes from Goa International
            Airport (Dabolim), where warm sea breezes meet sunset skies.
          </p>

          <div className="pt-2">
            <a
              href="https://maps.google.com/?q=Majorda+Beach+South+Goa+India"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-deepOcean text-ivory font-sans text-xs tracking-[0.22em] uppercase hover:bg-turquoise transition-colors shadow-md"
            >
              Get Directions
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
