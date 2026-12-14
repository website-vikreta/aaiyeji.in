'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import heroImg from '@/../public/images/hero.webp';
import { SITE_CONTENT } from '@/../content/site';

export default function TempleHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !petalsRef.current) return;

    const ctx = gsap.context(() => {
      const container = petalsRef.current;
      if (!container) return;
      const count = 10; // 10 jasmine petals on phones, crisp & 60fps
      const created: HTMLElement[] = [];

      for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'absolute -top-6 pointer-events-none';
        el.style.left = `${8 + ((i * 9) % 86)}%`;
        el.innerHTML =
          '<svg width="14" height="18" viewBox="0 0 14 18" fill="none"><path d="M7 1 C11 5, 13 11, 9 16 C7 18, 5 18, 3 15 C1 10, 3 5, 7 1 Z" fill="#FFF8E7" fill-opacity="0.88"/></svg>';
        container.appendChild(el);
        created.push(el);

        gsap.to(el, {
          y: '105svh',
          x: (i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 10),
          rotation: 120 + i * 25,
          duration: 8 + (i % 4) * 2,
          delay: i * 0.75,
          repeat: -1,
          ease: 'none',
        });
      }

      return () => {
        created.forEach((n) => n.remove());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#5A0F1E]"
    >
      <Image
        src={heroImg}
        alt="South Indian temple gopuram at dawn"
        fill
        priority
        sizes="(max-width: 480px) 100vw, 480px"
        className="object-cover object-center"
      />

      {/* Maroon gradient blending seamlessly into next section */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(58,10,20,0.28) 0%, rgba(58,10,20,0.18) 45%, rgba(90,15,30,0.94) 88%, #5A0F1E 100%)',
        }}
      />

      {/* Falling Jasmine Petals */}
      <div ref={petalsRef} className="absolute inset-0 z-10 overflow-hidden pointer-events-none" aria-hidden="true" />

      <div className="relative z-20 px-6 pb-14 text-center">
        <p className="font-ta text-sm tracking-wider text-[#D4A537]">
          {SITE_CONTENT.copy.openingLine}
        </p>
        <p className="mt-1 font-ta text-base text-[#FFF8E7]/90">
          {SITE_CONTENT.couple.tamilNames}
        </p>
        <h1 className="mt-2 font-en text-[clamp(2.5rem,11vw,3.4rem)] leading-[1.05] font-semibold text-[#FFF8E7]">
          {SITE_CONTENT.couple.namesCombined}
        </h1>
        <p className="mt-3 text-base text-[#FFF8E7]/90 leading-relaxed">
          {SITE_CONTENT.copy.tagline}
        </p>
        <p className="mt-4 inline-block px-4 py-1.5 border border-[#D4A537]/70 bg-[#3A0A14]/70 text-xs tracking-[0.22em] uppercase text-[#D4A537]">
          {SITE_CONTENT.couple.weddingDate} · {SITE_CONTENT.couple.city}
        </p>
      </div>
    </section>
  );
}
