import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import { downloadEventIcs } from "../utils/calendar";
import { SectionTransition } from "../components/SectionTransition";

export function EventSection({ event, coupleNames, variant }) {
  const isHaldi = variant === 0;
  const isSangeet = variant === 1;

  const wrapperClass = isHaldi
    ? "bg-champagne text-obsidian"
    : isSangeet
      ? "burgundy-fabric text-ivory"
      : "bg-obsidian text-ivory";

  const accentText = isHaldi ? "text-amber" : "text-gold";
  const mutedText = isHaldi ? "text-muted-brown" : "text-champagne/80";
  const btnClass = isHaldi
    ? "border-obsidian/40 text-obsidian hover:bg-obsidian hover:text-ivory"
    : "border-gold/50 text-champagne hover:bg-gold hover:text-obsidian";

  return (
    <article className={`relative overflow-hidden py-20 md:py-28 ${wrapperClass}`}>
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {isSangeet ? (
          /* Chapter 02: Full-width cinematic frame above split typography */
          <SectionTransition>
            <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-gold/25 pb-6">
              <div>
                <span className={`font-sans text-[11px] uppercase tracking-[0.32em] ${accentText}`}>
                  CHAPTER {event.chapterNumber} · {event.subtitle}
                </span>
                <h3
                  className="mt-2 font-display font-normal leading-none"
                  style={{ fontSize: "clamp(2.6rem, 6vw, 4.8rem)" }}
                >
                  {event.name}
                </h3>
              </div>
              <span className="font-display text-5xl italic text-gold/30 md:text-7xl">
                {event.chapterNumber}
              </span>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="overflow-hidden lg:col-span-8">
                <img
                  src={event.image}
                  alt={`${event.name} — ${event.subtitle}`}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="space-y-5 lg:col-span-4">
                <p className={`font-serif text-xl italic leading-relaxed ${mutedText}`}>
                  {event.description}
                </p>
                <div className="space-y-2.5 border-t border-gold/20 pt-5 font-sans text-sm">
                  <p className="flex items-center gap-2.5">
                    <Clock className={`h-4 w-4 shrink-0 ${accentText}`} />
                    <span>{event.dateDisplay} · {event.time}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <MapPin className={`h-4 w-4 shrink-0 ${accentText}`} />
                    <span>{event.venue}, {event.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Sparkles className={`h-4 w-4 shrink-0 ${accentText}`} />
                    <span>Dress Code: {event.dressCode}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => downloadEventIcs(event, coupleNames)}
                  className={`inline-flex min-h-[44px] items-center gap-2.5 border px-6 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors ${btnClass}`}
                >
                  <CalendarPlus className="h-4 w-4" />
                  <span>Add to Calendar</span>
                </button>
              </div>
            </div>
          </SectionTransition>
        ) : (
          /* Chapter 01 (Haldi) & Chapter 03 (Wedding): Alternating editorial split */
          <SectionTransition className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className={isHaldi ? "lg:col-span-7" : "lg:order-2 lg:col-span-7"}>
              <div className="overflow-hidden">
                <img
                  src={event.image}
                  alt={`${event.name} — ${event.subtitle}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className={isHaldi ? "lg:col-span-5" : "lg:order-1 lg:col-span-5"}>
              <div className="flex items-baseline justify-between">
                <span className={`font-sans text-[11px] font-semibold uppercase tracking-[0.32em] ${accentText}`}>
                  CHAPTER {event.chapterNumber} · {event.subtitle}
                </span>
              </div>

              <h3
                className="mt-3 font-display font-normal leading-[0.98]"
                style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)" }}
              >
                {event.name}
              </h3>

              <p className={`mt-4 font-sans text-sm leading-relaxed sm:text-base ${mutedText}`}>
                {event.description}
              </p>

              <dl className="mt-6 space-y-2.5 border-t border-current/15 pt-5 font-sans text-sm">
                <div className="flex items-center gap-2.5">
                  <Clock className={`h-4 w-4 shrink-0 ${accentText}`} />
                  <span>{event.dateDisplay} · {event.time}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className={`h-4 w-4 shrink-0 ${accentText}`} />
                  <span>{event.venue}, {event.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Sparkles className={`h-4 w-4 shrink-0 ${accentText}`} />
                  <span>Dress Code: {event.dressCode}</span>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => downloadEventIcs(event, coupleNames)}
                className={`mt-7 inline-flex min-h-[44px] items-center gap-2.5 border px-6 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors ${btnClass}`}
              >
                <CalendarPlus className="h-4 w-4" />
                <span>Add to Calendar</span>
              </button>
            </div>
          </SectionTransition>
        )}
      </div>
    </article>
  );
}
