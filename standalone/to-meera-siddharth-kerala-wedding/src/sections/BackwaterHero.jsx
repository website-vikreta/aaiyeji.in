import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function BackwaterHero() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 10,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full items-center overflow-hidden bg-kerala-sand pt-20 pb-16"
    >
      {/* Full-bleed Kerala Backwater Photograph */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={weddingConfig.assets.keralaHero}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        {/* Soft atmospheric gradient for clean typography contrast without a box */}
        <div className="absolute inset-0 bg-gradient-to-r from-kerala-ink/60 via-kerala-ink/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-kerala-ivory via-kerala-ivory/30 to-transparent" />
      </div>

      {/* Editorial Typography integrated into the scene */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="max-w-xl text-kerala-ivory">
          <p className="font-serif text-lg italic tracking-wide text-kerala-ivory/95 sm:text-xl">
            {weddingConfig.hero.overline}
          </p>

          <h1
            className="mt-4 font-serif font-normal leading-[0.98] tracking-tight drop-shadow-[0_2px_18px_rgba(0,0,0,0.28)]"
            style={{ fontSize: "clamp(3rem, 7.5vw, 5.4rem)" }}
          >
            <span className="block">{weddingConfig.couple.bride}</span>
            <span className="my-1 block font-script text-4xl text-kerala-champagne sm:text-5xl">
              &amp;
            </span>
            <span className="block">{weddingConfig.couple.groom}</span>
          </h1>

          <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-kerala-ivory/90 sm:text-base">
            {weddingConfig.hero.invitationLine}
          </p>

          <div className="mt-6 inline-flex items-center gap-3 border-t border-kerala-champagne/60 pt-4">
            <span className="font-sans text-xs font-medium uppercase tracking-[0.26em] text-kerala-champagne">
              {weddingConfig.weddingDateDisplay} · {weddingConfig.locationShort}
            </span>
          </div>
        </div>
      </div>

      <a
        href="#story"
        aria-label="Scroll to Our Story"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 font-sans text-[10px] uppercase tracking-[0.26em] text-kerala-backwater transition-opacity hover:opacity-75"
      >
        <span>{weddingConfig.hero.scrollHint}</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
