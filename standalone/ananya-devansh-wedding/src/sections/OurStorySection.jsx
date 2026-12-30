import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "../data/weddingData";

gsap.registerPlugin(ScrollTrigger);

export default function OurStorySection() {
  const sectionRef = useRef(null);
  const coupleWrapRef = useRef(null);
  const chaptersRef = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        coupleWrapRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.to(coupleWrapRef.current, {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      chaptersRef.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: idx * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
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
      id="our-story"
      className="relative overflow-hidden bg-ivory py-24 sm:py-32"
    >
      {/* Botanical corners */}
      <img
        src="/to-ananya-devansh-wedding/assets/sprites/florals/florals-1.webp"
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="pointer-events-none absolute -left-8 top-4 w-44 opacity-60 sm:w-64"
      />
      <img
        src="/to-ananya-devansh-wedding/assets/sprites/florals/florals-2.webp"
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="pointer-events-none absolute -right-8 bottom-4 w-44 opacity-60 sm:w-64"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold">
            {weddingData.story.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal text-forest sm:text-5xl">
            {weddingData.story.title}
          </h2>
          <p className="mt-4 font-serif text-lg italic text-forest/80 sm:text-xl">
            {weddingData.story.subtitle}
          </p>
        </div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Illustrated couple arch composition */}
          <div
            ref={coupleWrapRef}
            className="relative flex justify-center lg:col-span-5"
          >
            <div className="relative flex w-full max-w-sm items-end justify-center overflow-hidden rounded-t-full border border-gold/40 bg-gradient-to-b from-blush/45 via-ivory to-[#EFE4D6] px-6 pt-12 shadow-[0_24px_60px_rgba(67,90,70,0.08)]">
              <div className="pointer-events-none absolute inset-3 rounded-t-full border border-gold/25" />
              <img
                src="/to-ananya-devansh-wedding/assets/couple/bride-and-groom.webp"
                alt={`${weddingData.couple.bride} and ${weddingData.couple.groom}`}
                className="relative z-10 h-80 w-auto object-contain drop-shadow-[0_12px_20px_rgba(67,90,70,0.16)] sm:h-96"
              />
            </div>
          </div>

          {/* Editorial Story Chapters */}
          <div className="space-y-10 lg:col-span-7">
            {weddingData.story.chapters.map((ch, idx) => (
              <div
                key={ch.year}
                ref={(el) => (chaptersRef.current[idx] = el)}
                className="group relative border-l border-gold/50 pl-6 sm:pl-8"
              >
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-gold bg-ivory transition-colors duration-300 group-hover:bg-gold" />
                <p className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
                  {ch.year}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-forest sm:text-3xl">
                  {ch.heading}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-forest/80 sm:text-base">
                  {ch.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
