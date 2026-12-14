import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { WeddingCountdown } from "./WeddingCountdown";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function HeroSection() {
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
      className="relative flex min-h-[100dvh] w-full items-center overflow-hidden bg-royal-beige pt-20 pb-16"
    >
      {/* Immersive Udaipur Hero Photograph */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={weddingConfig.assets.udaipurHero}
          alt=""
          className="h-full w-full object-cover object-left md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-ivory via-royal-ivory/35 to-transparent md:bg-gradient-to-l md:from-royal-ivory/90 md:via-royal-ivory/45 md:to-transparent" />
      </div>

      {/* Editorial Typography placed on right atmospheric space */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="ml-auto max-w-xl text-left md:text-right">
          <p className="font-serif text-lg italic text-royal-wine sm:text-xl">
            {weddingConfig.hero.overline}
          </p>

          <h1
            className="mt-4 font-serif font-normal leading-[0.96] tracking-tight text-royal-ink"
            style={{ fontSize: "clamp(3rem, 7.2vw, 5.4rem)" }}
          >
            <span className="block">{weddingConfig.couple.bride}</span>
            <span className="my-1 block font-script text-4xl text-royal-gold sm:text-5xl">
              &amp;
            </span>
            <span className="block">{weddingConfig.couple.groom}</span>
          </h1>

          <p className="mt-5 font-sans text-sm leading-relaxed text-royal-ink/85 sm:text-base md:ml-auto md:max-w-md">
            {weddingConfig.hero.invitationLine}
          </p>

          <p className="mt-4 font-label text-xs font-semibold uppercase tracking-[0.26em] text-royal-wine">
            {weddingConfig.weddingDateDisplay} · {weddingConfig.cityState}
          </p>

          <div className="md:flex md:justify-end">
            <WeddingCountdown />
          </div>
        </div>
      </div>

      <a
        href="#story"
        aria-label="Scroll to The Royal Chronicle"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 font-label text-[10px] uppercase tracking-[0.26em] text-royal-wine transition-opacity hover:opacity-75"
      >
        <span>{weddingConfig.hero.scrollLabel}</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
