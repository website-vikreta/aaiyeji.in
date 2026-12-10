import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { Countdown } from "../components/Countdown";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function Hero() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const vinesRef = useRef(null);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(vinesRef.current, {
        y: -24,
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
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-peshwa-forest pt-24 pb-12"
    >
      {/* Background Palace Arch */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 scale-105"
        aria-hidden="true"
      >
        <img
          src={weddingConfig.assets.heroBackground}
          alt=""
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-peshwa-forest/70 via-peshwa-forest/40 to-peshwa-forest" />
      </div>

      {/* Mogra Vines framing top corners */}
      <div
        ref={vinesRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 z-10 flex justify-between opacity-80"
      >
        <img
          src={weddingConfig.assets.mograVines}
          alt=""
          className="w-40 -translate-x-6 object-contain sm:w-64"
        />
        <img
          src={weddingConfig.assets.mograVines}
          alt=""
          className="w-40 translate-x-6 -scale-x-100 object-contain sm:w-64"
        />
      </div>

      {/* Main Layered Composition */}
      <div className="relative z-20 mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left/Top Editorial Title */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <p className="font-devanagari text-base text-peshwa-gold sm:text-lg">
            {weddingConfig.couple.marathiBlessing}
          </p>
          <p className="mt-2 font-sans text-xs uppercase tracking-[0.28em] text-peshwa-parchment/80">
            {weddingConfig.hero.overline}
          </p>

          <h1
            className="mt-4 font-serif font-medium leading-[0.98] tracking-tight text-peshwa-parchment"
            style={{ fontSize: "clamp(2.8rem, 7vw, 5.2rem)" }}
          >
            <span className="block">{weddingConfig.couple.bride}</span>
            <span className="my-1 block font-serif text-2xl italic text-peshwa-gold sm:text-3xl">
              &amp;
            </span>
            <span className="block">{weddingConfig.couple.groom}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-md font-sans text-sm leading-relaxed text-peshwa-parchment/85 sm:text-base lg:mx-0">
            {weddingConfig.hero.invitationLine}
          </p>

          <div className="mt-6 inline-flex flex-col items-center border-y border-peshwa-gold/40 px-6 py-3 lg:items-start lg:px-0">
            <span className="font-serif text-xl tracking-wide text-peshwa-gold sm:text-2xl">
              {weddingConfig.weddingDateDisplay} · {weddingConfig.city}
            </span>
            <span className="mt-0.5 font-devanagari text-xs text-peshwa-rose">
              {weddingConfig.couple.marathiSubtitle}
            </span>
          </div>

          <div className="lg:flex lg:justify-start">
            <Countdown />
          </div>
        </div>

        {/* Right Layered Couple Illustration + Ornamental Frame */}
        <div className="relative mx-auto flex w-full max-w-[340px] items-center justify-center sm:max-w-[400px] lg:col-span-6">
          <img
            src={weddingConfig.assets.ornamentalFrame}
            alt="Carved Peshwa-era peacock arch frame"
            className="pointer-events-none relative z-10 h-auto w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
          />
          <img
            src={weddingConfig.assets.weddingCoupleHero}
            alt={`${weddingConfig.couple.displayNames} in traditional Maharashtrian wedding attire`}
            className="absolute bottom-[6%] z-20 h-[78%] w-auto object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#story"
        aria-label="Scroll to Our Story"
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-peshwa-gold/80 transition-colors hover:text-peshwa-gold"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.24em]">
          {weddingConfig.hero.scrollHint}
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
