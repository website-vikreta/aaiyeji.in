'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import detailsImg from '@/../public/images/details.webp';
import moodImg from '@/../public/images/mood.webp';
import venueImg from '@/../public/images/venue.webp';
import mandapImg from '@/../public/images/mandap.webp';
import { SITE_CONTENT } from '@/../content/site';

const GALLERY_SLIDES = [
  {
    id: 'details',
    image: detailsImg,
    alt: 'Kanjeevaram silk saree, temple gold jewellery and jasmine',
    caption: 'பட்டு & நகைகள் · Kanjeevaram & Temple Gold',
  },
  {
    id: 'mood',
    image: moodImg,
    alt: 'Traditional South Indian floor kolam with brass lamps',
    caption: 'கோலம் · Sacred Courtyard Kolam',
  },
  {
    id: 'venue',
    image: venueImg,
    alt: 'Traditional banana leaf wedding feast',
    caption: 'கல்யாண விருந்து · Banana Leaf Feast',
  },
  {
    id: 'mandap',
    image: mandapImg,
    alt: 'Decorated temple wedding mandapam with oonjal swing',
    caption: 'திருமண மண்டபம் · The Oonjal Mandapam',
  },
];

export default function DetailsGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.82;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(GALLERY_SLIDES.length - 1, idx)));
  };

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = el.children[idx] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section id="gallery" className="relative py-16 bg-[#5A0F1E]">
      <div className="text-center px-5 mb-8">
        <p className="font-ta text-sm text-[#D4A537]">{SITE_CONTENT.copy.galleryHeadingTamil}</p>
        <h2 className="mt-1 font-en text-[clamp(2rem,8vw,2.75rem)] text-[#FFF8E7] font-semibold">
          {SITE_CONTENT.copy.galleryHeading}
        </h2>
      </div>

      {/* Native Touch Scroll-Snap Carousel */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="snap-carousel flex gap-4 overflow-x-auto px-6 pb-4"
      >
        {GALLERY_SLIDES.map((slide) => (
          <figure
            key={slide.id}
            className="snap-center shrink-0 w-[82%] bg-[#3A0A14] border border-[#D4A537]/55 p-2.5"
          >
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                placeholder="blur"
                sizes="(max-width: 480px) 82vw, 380px"
                className="object-cover"
              />
            </div>
            <figcaption className="pt-3 pb-1 text-center font-ta text-sm text-[#D4A537]">
              {slide.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Dot Indicators */}
      <div className="mt-3 flex items-center justify-center gap-2.5">
        {GALLERY_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => scrollToSlide(idx)}
            aria-label={`View slide ${idx + 1}`}
            className="min-w-[24px] min-h-[24px] flex items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all ${
                activeIndex === idx
                  ? 'w-5 h-2 bg-[#D4A537]'
                  : 'w-2 h-2 bg-[#FFF8E7]/35'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
