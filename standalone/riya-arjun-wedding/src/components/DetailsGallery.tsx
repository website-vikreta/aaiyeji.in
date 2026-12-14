"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/content/site";

export function DetailsGallery() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.85;
    if (cardWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / cardWidth);
    const clamped = Math.max(
      0,
      Math.min(SITE_CONFIG.gallerySection.slides.length - 1, idx)
    );
    setActiveIndex(clamped);
  };

  const scrollToSlide = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.85;
    el.scrollTo({ left: idx * cardWidth, behavior: "smooth" });
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-cinema-black via-[#170912] to-cinema-black py-16"
      aria-label="Details Gallery"
    >
      <div className="px-5 text-center">
        <p className="font-poppins text-xs uppercase tracking-[0.28em] text-cinema-gold">
          {SITE_CONFIG.gallerySection.overline}
        </p>
        <h2
          className="mt-2 font-bebas tracking-wider text-cinema-cream"
          style={{ fontSize: "clamp(2.1rem, 8vw, 2.8rem)" }}
        >
          {SITE_CONFIG.gallerySection.title}
        </h2>
        <p className="mt-1 font-playfair text-base italic text-cinema-cream/80">
          {SITE_CONFIG.gallerySection.subtitle}
        </p>
      </div>

      {/* Native touch scroll-snap carousel */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2"
      >
        {SITE_CONFIG.gallerySection.slides.map((slide) => (
          <figure
            key={slide.id}
            className="w-[85%] shrink-0 snap-center overflow-hidden rounded-2xl border-2 border-cinema-gold/55 bg-cinema-black shadow-[0_12px_32px_rgba(0,0,0,0.7)]"
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                loading="lazy"
                placeholder="blur"
                sizes="(max-width: 480px) 85vw, 390px"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t border-cinema-gold/25 px-4 py-3.5">
              <h3 className="font-bebas text-2xl tracking-wide text-cinema-cream">
                {slide.title}
              </h3>
              <p className="font-playfair text-sm italic text-cinema-gold/90">
                {slide.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Dot indicators (min 44px tap targets) */}
      <div className="mt-4 flex items-center justify-center gap-1">
        {SITE_CONFIG.gallerySection.slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`View slide ${idx + 1}: ${slide.title}`}
            onClick={() => scrollToSlide(idx)}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center"
          >
            <span
              className={`block h-2.5 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-7 bg-cinema-gold shadow-[0_0_8px_rgba(255,200,61,0.7)]"
                  : "w-2.5 bg-cinema-cream/35"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
