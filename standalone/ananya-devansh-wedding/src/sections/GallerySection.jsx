import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { weddingData } from "../data/weddingData";

gsap.registerPlugin(ScrollTrigger);

export default function GallerySection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.16,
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
      id="gallery"
      className="relative overflow-hidden bg-ivory py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold">
            {weddingData.gallery.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal text-forest sm:text-5xl">
            {weddingData.gallery.title}
          </h2>
          <p className="mt-4 font-serif text-lg italic text-forest/80">
            {weddingData.gallery.subtitle}
          </p>
        </div>

        {/* Asymmetrical Editorial Gallery */}
        <div className="mt-16 grid gap-8 md:grid-cols-12 md:items-start">
          {weddingData.gallery.frames.map((frame, idx) => {
            const colSpan =
              idx === 0
                ? "md:col-span-6"
                : idx === 1
                ? "md:col-span-6 md:mt-12"
                : "md:col-span-8 md:col-start-3";

            return (
              <motion.figure
                key={frame.title}
                ref={(el) => (cardsRef.current[idx] = el)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={`group overflow-hidden rounded-2xl border border-gold/40 bg-[#F9F3EB] p-3 shadow-[0_18px_45px_rgba(67,90,70,0.08)] ${colSpan}`}
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={frame.image}
                    alt={frame.title}
                    className="h-64 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-80"
                  />
                </div>
                <figcaption className="px-2 pb-2 pt-4 text-center">
                  <h3 className="font-serif text-2xl text-forest">
                    {frame.title}
                  </h3>
                  <p className="mt-1 text-xs text-forest/75 sm:text-sm">
                    {frame.caption}
                  </p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
