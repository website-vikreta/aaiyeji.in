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
    alt: 'Midnight navy embroidered lehenga, kundan necklace and crescent brooch',
    caption: 'शाही परिधान · Velvet & Kundan',
  },
  {
    id: 'mood',
    image: moodImg,
    alt: 'Sky lanterns rising under the Milky Way in Jaipur',
    caption: 'आकाशदीप · Sky Lanterns',
  },
  {
    id: 'venue',
    image: venueImg,
    alt: 'Marble lakeside pavilion under the full moon',
    caption: 'चंद्रमहल · Lakeside Pavilion',
  },
  {
    id: 'mandap',
    image: mandapImg,
    alt: 'Navy and white orchid wedding mandap under fairy lights',
    caption: 'मंडप · Starlit Mandap',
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
    target?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <section id="gallery" className="relative py-16 bg-transparent">
      <div className="text-center px-5 mb-8">
        <p className="font-hi text-base text-[#E3C98B]">{SITE_CONTENT.copy.galleryHeadingHindi}</p>
        <h2 className="mt-1 font-en text-[clamp(2rem,8vw,2.75rem)] text-[#F4F1E8] font-semibold">
          {SITE_CONTENT.copy.galleryHeading}
        </h2>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="snap-carousel flex gap-4 overflow-x-auto px-6 pb-4"
      >
        {GALLERY_SLIDES.map((slide) => (
          <figure
            key={slide.id}
            className="snap-center shrink-0 w-[82%] bg-[#1B2A6B]/45 backdrop-blur-md border border-[#C9D1E6]/40 p-2.5"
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
            <figcaption className="pt-3 pb-1 text-center font-hi text-sm text-[#E3C98B]">
              {slide.caption}
            </figcaption>
          </figure>
        ))}
      </div>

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
                activeIndex === idx ? 'w-5 h-2 bg-[#E3C98B]' : 'w-2 h-2 bg-[#C9D1E6]/35'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
