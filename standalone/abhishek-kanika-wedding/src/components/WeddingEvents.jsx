import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';

const EVENTS = [
  {
    name: 'Mehendi by the Palms',
    dateTime: '14th November 2027 • 11:30 AM',
    location: 'The Coconut Grove Lawn',
    description:
      'Henna artistry, floral bangles, coastal mocktails, and acoustic folk melodies beneath swaying palms.',
    image: '/assets/wedding/mehendi.webp',
    alt: 'Vibrant marigold-draped Mehendi lounge on white sand beneath swaying palms',
  },
  {
    name: 'Haldi & Sea Breeze',
    dateTime: '14th November 2027 • 4:00 PM',
    location: 'Turquoise Poolside Courtyard',
    description:
      'Sunlit turmeric blessings, marigold showers, and joyful dhol beats as the afternoon light softens.',
    image: '/assets/wedding/haldi.webp',
    alt: 'Yellow floral Haldi arch with brass urli bowls of marigold petals by the beach',
  },
  {
    name: 'Sangeet Under the Lanterns',
    dateTime: '14th November 2027 • 7:30 PM',
    location: 'Coral Sands Amphitheatre',
    description:
      'An evening of choreographed dances, glowing sky lanterns, and seaside dining under the stars.',
    image: '/assets/wedding/sangeet.webp',
    alt: 'Illuminated magenta and gold Sangeet stage with fairy lights overlooking the sunset ocean',
  },
  {
    name: 'The Beach Wedding Ceremony',
    dateTime: '15th November 2027 • 5:00 PM',
    location: 'Majorda Shorefront Mandap',
    description:
      'Sacred pheras inside a floral coastal mandap as the sun dips into the turquoise Arabian Sea.',
    image: '/assets/wedding/beach-mandap.webp',
    alt: 'Floral Indian beach wedding mandap overlooking the turquoise ocean at sunset',
  },
  {
    name: 'Sunset Reception & Toasts',
    dateTime: '15th November 2027 • 8:00 PM',
    location: 'The Oceanfront Pavilion',
    description:
      'Candlelit toasts, live jazz and Sufi fusion, and dancing beside the gentle night tide.',
    image: '/assets/wedding/reception.webp',
    alt: 'Candlelit coastal reception tables with woven pendant lanterns beside the evening sea',
  },
];

export default function WeddingEvents({ reducedMotion = false }) {
  return (
    <section
      id="events"
      className="relative py-20 sm:py-28 px-6 bg-ivory overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-magenta mb-3">
            Wedding Celebrations
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-ink font-normal">
            Five Moments by the Tide
          </h2>
          <p className="font-sans text-sm sm:text-base text-ink/70 mt-3">
            Two days of coastal warmth, vibrant traditions, and twilight festivities in South Goa.
          </p>
        </div>

        <div className="space-y-14 sm:space-y-20">
          {EVENTS.map((event, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={event.name}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="overflow-hidden shadow-[0_18px_45px_rgba(49,27,30,0.12)]">
                    <img
                      src={event.image}
                      alt={event.alt}
                      loading="lazy"
                      className="w-full h-64 sm:h-80 object-cover hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-4 ${
                    isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <span className="font-sans text-[11px] tracking-[0.28em] uppercase text-lanternOrange">
                    0{idx + 1} • Celebration
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-ink font-normal">
                    {event.name}
                  </h3>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-deepOcean font-sans">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-coral" />
                      {event.dateTime.split('•')[0].trim()}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-coral" />
                      {event.dateTime.split('•')[1].trim()}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-magenta" />
                      {event.location}
                    </span>
                  </div>

                  <p className="font-sans text-sm sm:text-base text-ink/75 leading-relaxed pt-1">
                    {event.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
