import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";

gsap.registerPlugin(ScrollTrigger);

export default function OurStory() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            delay: (i % 2) * 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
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
      id="story"
      className="paper-texture relative overflow-hidden bg-gradient-to-b from-ivory via-[#EFE3DA] to-ivory py-24 text-earthy sm:py-32"
    >
      {/* Botanical Border Ornaments */}
      <img
        src="/to-aadhya-arjun-wedding/images/flowers/blush-roses.webp"
        alt=""
        className="pointer-events-none absolute -left-14 top-12 w-56 opacity-45 sm:w-72"
      />
      <img
        src="/to-aadhya-arjun-wedding/images/flowers/fern-leaves.webp"
        alt=""
        className="pointer-events-none absolute -right-14 bottom-10 w-64 opacity-35 sm:w-80"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.34em] text-forestSecondary">
            {weddingConfig.story.eyebrow}
          </p>
          <h2 className="mt-3 font-playfair text-3xl font-normal leading-snug text-forestPrimary sm:text-5xl">
            {weddingConfig.story.heading}
          </h2>
          <p className="mt-4 font-allura text-2xl text-earthy/80 sm:text-3xl">
            {weddingConfig.couple.brideNickname} ({weddingConfig.couple.brideCity}) &amp;{" "}
            {weddingConfig.couple.groomNickname} ({weddingConfig.couple.groomCity})
          </p>
        </div>

        {/* Staggered Polaroid Memory Gallery */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:gap-14">
          {weddingConfig.story.chapters.map((chapter, idx) => (
            <motion.article
              key={chapter.id}
              ref={(el) => (cardsRef.current[idx] = el)}
              whileHover={{ y: -8, rotate: 0, scale: 1.015 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{ rotate: `${chapter.rotation}deg` }}
              className={`group relative mx-auto w-full max-w-md rounded-sm border border-gold/40 bg-cream p-4 pb-8 shadow-[0_20px_50px_rgba(74,59,56,0.12)] ${
                idx % 2 === 1 ? "sm:mt-12" : ""
              }`}
            >
              <div className="overflow-hidden rounded-sm">
                <img
                  src={chapter.image}
                  alt={chapter.title}
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-72"
                />
              </div>

              <div className="mt-5 px-2 text-center">
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
                  0{chapter.id} &middot; {chapter.date}
                </p>
                <h3 className="mt-1.5 font-cormorant text-3xl font-semibold text-forestPrimary">
                  {chapter.title}
                </h3>
                <p className="mt-1 font-allura text-2xl text-earthy/90">
                  {chapter.caption}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-earthy/75 sm:text-sm">
                  {chapter.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
