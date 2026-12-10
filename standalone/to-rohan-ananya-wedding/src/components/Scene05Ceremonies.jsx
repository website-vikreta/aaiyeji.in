import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function Scene05Ceremonies() {
  const { heading, kanji, note, events } = weddingConfig.ceremonies;

  return (
    <section
      id="ceremonies"
      className="relative overflow-hidden border-t border-[#c6a769]/25 bg-[#0d0c0b]/45 py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-14 max-w-3xl border border-[#c6a769]/35 bg-[#100e0d]/94 px-6 py-8 text-center shadow-2xl"
        >
          <p className="font-jp text-xs tracking-[0.35em] text-[#c6a769]">
            第五幕 · {kanji} · THE WEDDING CEREMONIES
          </p>
          <h2 className="mt-3 font-serif-editorial text-3xl tracking-[0.12em] text-[#f7f3eb] uppercase sm:text-5xl">
            {heading}
          </h2>
          <p className="mt-3 text-xs tracking-[0.18em] text-[#c6a769]/85 uppercase">
            {note}
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.id}
              className="group flex flex-col overflow-hidden border border-[#c6a769]/30 bg-[#100e0d]/94 shadow-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0d0c0b]">
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#100e0d] via-[#100e0d]/25 to-transparent" />
                <div className="absolute top-4 right-4 border border-[#c6a769]/45 bg-[#0d0c0b]/90 px-3 py-1 font-jp text-sm text-[#c6a769]">
                  {event.kanji}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs tracking-[0.22em] text-[#c6a769] uppercase">
                    {event.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif-editorial text-2xl text-[#f7f3eb]">
                    {event.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#e6ded0]/90">
                    {event.description}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#c6a769]/20 pt-4 text-sm text-[#f7f3eb]/90">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-[#c6a769]" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#c6a769]" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-[#c6a769]" />
                    <span>{event.venue}</span>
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
