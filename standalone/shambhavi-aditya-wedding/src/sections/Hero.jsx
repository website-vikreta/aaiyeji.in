import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function Hero() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { scale: 1.06 },
        {
          scale: 1,
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full items-end overflow-hidden bg-obsidian pb-14 pt-28 md:items-center md:pb-16"
    >
      {/* Edge-to-edge Hero Photograph */}
      <div
        ref={photoRef}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <img
          src={weddingConfig.assets.heroEditorial}
          alt=""
          className="h-full w-full object-cover object-[28%_center] md:object-left"
        />
        {/* Subtle dark gradient on right (desktop) and bottom (mobile) for crisp legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent md:bg-gradient-to-r md:from-transparent md:via-obsidian/35 md:to-obsidian/90" />
      </div>

      {/* Asymmetric Magazine Cover Typography (positioned on right dark canvas) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="ml-auto max-w-xl text-left md:text-right">
          <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-gold">
            {weddingConfig.editorialIssue}
          </p>

          <h1
            className="mt-4 font-display font-normal leading-[0.95] tracking-tight text-ivory"
            style={{ fontSize: "clamp(2.8rem, 6.8vw, 5.5rem)" }}
          >
            <span className="block">{weddingConfig.couple.bride}</span>
            <span className="my-1 block font-serif text-3xl italic text-gold md:text-4xl">
              &amp;
            </span>
            <span className="block">{weddingConfig.couple.groom}</span>
          </h1>

          <p className="mt-5 font-serif text-lg italic text-champagne/90 md:ml-auto md:max-w-md md:text-xl">
            {weddingConfig.hero.subtitle}
          </p>

          <div className="mt-6 inline-flex items-center gap-4 border-t border-gold/40 pt-4">
            <span className="font-sans text-xs uppercase tracking-[0.28em] text-gold">
              {weddingConfig.weddingDateDisplay}
            </span>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <a
        href="#story"
        aria-label="Scroll to Our Story"
        className="absolute bottom-6 left-6 z-10 flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.28em] text-champagne/75 transition-colors hover:text-gold sm:left-10"
      >
        <span>{weddingConfig.hero.scrollLabel}</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
