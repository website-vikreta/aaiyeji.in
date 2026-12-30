import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";
import { weddingData } from "../data/weddingData";

gsap.registerPlugin(ScrollTrigger);

export default function WeddingEventsSection() {
  const sectionRef = useRef(null);
  const rowsRef = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      rowsRef.current.forEach((row) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="events"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-[#F4E6DD] to-ivory py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold">
            {weddingData.events.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal text-forest sm:text-5xl">
            {weddingData.events.title}
          </h2>
          <p className="mt-4 font-serif text-lg italic text-forest/80">
            {weddingData.events.subtitle}
          </p>
        </div>

        {/* Mandap Hero Illustration */}
        <div className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-2xl border border-gold/35 shadow-[0_24px_60px_rgba(67,90,70,0.1)]">
          <img
            src="/to-ananya-devansh-wedding/assets/scenes/wedding-mandap.webp"
            alt="Royal Jaipur Wedding Mandap"
            className="h-64 w-full object-cover sm:h-80 md:h-96"
          />
        </div>

        {/* Editorial Wedding Diary Itinerary */}
        <div className="mx-auto mt-16 max-w-4xl divide-y divide-gold/30 border-y border-gold/30">
          {weddingData.events.items.map((ev, idx) => (
            <div
              key={ev.id}
              ref={(el) => (rowsRef.current[idx] = el)}
              className="grid gap-6 py-8 sm:grid-cols-12 sm:items-center sm:py-10"
            >
              <div className="sm:col-span-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-dustyRose">
                  0{idx + 1} &middot; Celebration
                </span>
                <h3 className="mt-1 font-display text-3xl text-forest sm:text-4xl">
                  {ev.name}
                </h3>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-forest/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    {ev.day}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-gold" />
                    {ev.time}
                  </span>
                </div>
              </div>

              <div className="sm:col-span-7">
                <p className="text-sm leading-relaxed text-forest/85 sm:text-base">
                  {ev.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-forest/75">
                  <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    {ev.venue}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/50 bg-sage/15 px-3 py-1 text-[11px] text-forest">
                    <Sparkles className="h-3 w-3 text-gold" />
                    Attire: {ev.dressCode}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
