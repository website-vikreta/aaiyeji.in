import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, MapPin } from "lucide-react";
import { weddingData } from "../data/weddingData";

gsap.registerPlugin(ScrollTrigger);

export default function VenueSection() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="venue"
      className="relative flex min-h-[78vh] items-center justify-center overflow-hidden py-24 sm:py-32"
    >
      {/* Architectural Palace Background */}
      <img
        src="/to-ananya-devansh-wedding/assets/scenes/jaipur-palace.webp"
        alt={weddingData.venue.title}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ivory/85 via-ivory/65 to-ivory/90" />

      <div
        ref={cardRef}
        className="relative z-10 mx-6 max-w-xl rounded-t-[160px] rounded-b-2xl border border-gold/55 bg-ivory/92 px-8 py-14 text-center shadow-[0_28px_70px_rgba(67,90,70,0.14)] backdrop-blur-sm sm:px-14 sm:py-16"
      >
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-blush/35 text-forest">
          <MapPin className="h-5 w-5 text-gold" />
        </div>

        <p className="mt-5 text-xs font-medium uppercase tracking-[0.32em] text-gold">
          {weddingData.venue.eyebrow}
        </p>

        <h2 className="mt-3 font-display text-3xl font-normal text-forest sm:text-5xl">
          {weddingData.venue.title}
        </h2>

        <p className="mt-4 font-serif text-lg text-forest/90">
          {weddingData.venue.addressLine1}
          <br />
          {weddingData.venue.addressLine2}
        </p>

        <p className="mt-4 text-xs leading-relaxed text-forest/75 sm:text-sm">
          {weddingData.venue.note}
        </p>

        <a
          href={weddingData.venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-forest/80 bg-forest px-7 py-3 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-all duration-300 hover:bg-forest/90 hover:shadow-md"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5 text-blush" />
        </a>
      </div>
    </section>
  );
}
