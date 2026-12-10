'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT } from '@/../content/site';

// 14 bright stars forming a symmetric heart constellation
const HEART_STARS: Array<{ x: number; y: number }> = [
  { x: 160, y: 122 }, // 0: top center dip
  { x: 126, y: 92 },  // 1
  { x: 86, y: 92 },   // 2
  { x: 58, y: 120 },  // 3
  { x: 58, y: 158 },  // 4
  { x: 82, y: 196 },  // 5
  { x: 118, y: 230 }, // 6
  { x: 160, y: 262 }, // 7: bottom tip
  { x: 202, y: 230 }, // 8
  { x: 238, y: 196 }, // 9
  { x: 262, y: 158 }, // 10
  { x: 262, y: 120 }, // 11
  { x: 234, y: 92 },  // 12
  { x: 194, y: 92 },  // 13
];

export default function HeartConstellation() {
  const sectionRef = useRef<HTMLElement>(null);
  const moonShadowRef = useRef<SVGCircleElement>(null);
  const heartPathRef = useRef<SVGPathElement>(null);
  const insideTextRef = useRef<SVGGElement>(null);

  const heartPathD =
    HEART_STARS.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ') + ' Z';

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const starEls = gsap.utils.toArray<SVGCircleElement>('.constellation-star');
      const pathEl = heartPathRef.current;

      if (prefersReduced) {
        gsap.set(starEls, { opacity: 1, scale: 1 });
        if (pathEl) gsap.set(pathEl, { strokeDashoffset: 0 });
        if (moonShadowRef.current) gsap.set(moonShadowRef.current, { attr: { cx: 315 } });
        gsap.set(insideTextRef.current, { opacity: 1 });
        return;
      }

      if (pathEl) {
        const len = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
      }
      gsap.set(starEls, { opacity: 0.18, scale: 0.6, transformOrigin: 'center center' });
      gsap.set(insideTextRef.current, { opacity: 0, y: 8 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 1.6)}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // 1. Stars light up one by one
      tl.to(starEls, { opacity: 1, scale: 1.15, stagger: 0.04, duration: 0.35 }, 0);
      // 2. Thin silver constellation lines draw between them
      if (pathEl) {
        tl.to(pathEl, { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 0.1);
      }
      // 3. Single moon mask animates from thin crescent to full moon
      if (moonShadowRef.current) {
        tl.to(moonShadowRef.current, { attr: { cx: 318 }, duration: 0.85, ease: 'none' }, 0.05);
      }
      // 4. Initials & date fade in inside the completed heart
      tl.to(insideTextRef.current, { opacity: 1, y: 0, duration: 0.3 }, 0.78);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="constellation"
      className="relative h-[100svh] w-full flex flex-col items-center justify-center px-4 overflow-hidden bg-transparent"
    >
      <p className="mb-2 text-xs tracking-[0.26em] uppercase text-[#C9D1E6]/80">
        {SITE_CONTENT.copy.constellationCaption}
      </p>

      {/* Single SVG Sky: Corner Moon + 14-Star Heart Constellation + Inner Text */}
      <svg
        viewBox="0 0 320 320"
        className="w-full max-w-[350px] aspect-square"
        aria-label="Heart constellation and rising moon"
      >
        <defs>
          <mask id="constellation-moon-mask">
            <rect width="320" height="320" fill="white" />
            <circle ref={moonShadowRef} cx="268" cy="40" r="21" fill="black" />
          </mask>
        </defs>

        {/* Single Moon Object in top-right corner */}
        <circle
          cx="260"
          cy="44"
          r="22"
          fill="#F4F1E8"
          mask="url(#constellation-moon-mask)"
        />

        {/* Silver Constellation Lines */}
        <path
          ref={heartPathRef}
          d={heartPathD}
          fill="none"
          stroke="#C9D1E6"
          strokeOpacity="0.85"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* 14 Heart Stars */}
        {HEART_STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r="3.6"
            fill="#E3C98B"
            className="constellation-star"
          />
        ))}

        {/* Couple Initials & Wedding Date inside the Heart */}
        <g ref={insideTextRef}>
          <text
            x="160"
            y="168"
            textAnchor="middle"
            fill="#F4F1E8"
            fontSize="30"
            fontFamily="var(--font-cormorant), Georgia, serif"
            fontWeight="600"
          >
            {SITE_CONTENT.couple.initials}
          </text>
          <text
            x="160"
            y="194"
            textAnchor="middle"
            fill="#E3C98B"
            fontSize="11"
            letterSpacing="2"
            fontFamily="var(--font-inter), sans-serif"
          >
            {SITE_CONTENT.couple.weddingDate.toUpperCase()}
          </text>
        </g>
      </svg>
    </section>
  );
}
