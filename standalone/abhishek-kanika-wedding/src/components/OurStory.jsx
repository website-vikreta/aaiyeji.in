import React from 'react';
import { motion } from 'framer-motion';

const STORY_MOMENTS = [
  {
    year: '2023 • Mumbai',
    title: 'An Unhurried Monsoon Coffee',
    text: 'What began as a chance conversation while waiting out a July downpour quickly turned into hours of effortless laughter and shared playlists.',
  },
  {
    year: '2025 • Udaipur & Goa',
    title: 'Chasing Horizons Together',
    text: 'From late-night drives along Konkan cliffs to quiet mornings by the water, every journey felt like coming home.',
  },
  {
    year: '2026 • By the Sea',
    title: 'Beneath a Lantern-Lit Sky',
    text: 'As the tide turned coral and gold at dusk, a single glowing lantern rose above the waves — and with it, a lifelong yes.',
  },
];

export default function OurStory({ reducedMotion = false }) {
  return (
    <section
      id="story"
      className="relative py-20 sm:py-28 px-6 bg-gradient-to-b from-ivory via-peach/15 to-ivory overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Asymmetrical Editorial Photo Composition */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="lg:col-span-6 relative"
        >
          <div className="relative overflow-hidden shadow-[0_24px_60px_rgba(49,27,30,0.14)]">
            <img
              src="/assets/wedding/couple-photo.webp"
              alt="Abhishek and Kanika walking hand in hand along the sunset shoreline"
              loading="lazy"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </div>

          {/* Overlapping subtle caption frame */}
          <div className="sm:absolute sm:-bottom-6 sm:-right-6 mt-4 sm:mt-0 bg-ivory/95 backdrop-blur-sm border border-coral/30 px-6 py-4 shadow-lg max-w-xs">
            <p className="font-serif italic text-xl text-ink">
              “Two tides, one horizon.”
            </p>
            <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-magenta mt-1">
              Abhishek &amp; Kanika
            </p>
          </div>
        </motion.div>

        {/* Romantic Editorial Timeline */}
        <div className="lg:col-span-6 space-y-10">
          <div>
            <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-deepOcean mb-3">
              Our Story
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-ink font-normal leading-tight">
              From a Rainy Hello to the Ocean Shore
            </h2>
          </div>

          <div className="space-y-8 border-l border-coral/40 pl-6 sm:pl-8">
            {STORY_MOMENTS.map((item, idx) => (
              <motion.article
                key={item.year}
                initial={reducedMotion ? false : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: 'easeOut' }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-lanternOrange ring-4 ring-ivory"
                />
                <p className="font-sans text-[11px] tracking-[0.24em] uppercase text-magenta">
                  {item.year}
                </p>
                <h3 className="font-serif text-2xl text-ink mt-1">{item.title}</h3>
                <p className="font-sans text-sm sm:text-base text-ink/75 leading-relaxed mt-2">
                  {item.text}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
