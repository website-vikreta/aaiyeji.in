'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT } from '@/../content/site';

// Procedurally generate symmetric diamond pulli grid + looping kolam paths
function buildKolamGeometry() {
  const cx = 160;
  const cy = 160;
  const step = 30;
  const dots: Array<{ x: number; y: number }> = [];

  // Diamond grid of pulli dots (Manhattan distance <= 3)
  for (let row = -3; row <= 3; row++) {
    for (let col = -3; col <= 3; col++) {
      if (Math.abs(row) + Math.abs(col) <= 3) {
        dots.push({ x: cx + col * step, y: cy + row * step });
      }
    }
  }

  // Symmetric looping paths around the pulli grid
  const loops: string[] = [
    // Outer diamond lotus loop
    `M ${cx} ${cy - 108} C ${cx + 52} ${cy - 86}, ${cx + 86} ${cy - 52}, ${cx + 108} ${cy} C ${cx + 86} ${cy + 52}, ${cx + 52} ${cy + 86}, ${cx} ${cy + 108} C ${cx - 52} ${cy + 86}, ${cx - 86} ${cy + 52}, ${cx - 108} ${cy} C ${cx - 86} ${cy - 52}, ${cx - 52} ${cy - 86}, ${cx} ${cy - 108} Z`,
    // Inner figure-8 horizontal infinity loop
    `M ${cx - 82} ${cy} C ${cx - 82} ${cy - 38}, ${cx - 26} ${cy - 38}, ${cx} ${cy} C ${cx + 26} ${cy + 38}, ${cx + 82} ${cy + 38}, ${cx + 82} ${cy} C ${cx + 82} ${cy - 38}, ${cx + 26} ${cy - 38}, ${cx} ${cy} C ${cx - 26} ${cy + 38}, ${cx - 82} ${cy + 38}, ${cx - 82} ${cy} Z`,
    // Inner figure-8 vertical infinity loop
    `M ${cx} ${cy - 82} C ${cx + 38} ${cy - 82}, ${cx + 38} ${cy - 26}, ${cx} ${cy} C ${cx - 38} ${cy + 26}, ${cx - 38} ${cy + 82}, ${cx} ${cy + 82} C ${cx + 38} ${cy + 82}, ${cx + 38} ${cy + 26}, ${cx} ${cy} C ${cx - 38} ${cy - 26}, ${cx - 38} ${cy - 82}, ${cx} ${cy - 82} Z`,
    // Diagonal corner petals
    `M ${cx - 56} ${cy - 56} Q ${cx} ${cy - 76} ${cx + 56} ${cy - 56} Q ${cx + 76} ${cy} ${cx + 56} ${cy + 56} Q ${cx} ${cy + 76} ${cx - 56} ${cy + 56} Q ${cx - 76} ${cy} ${cx - 56} ${cy - 56} Z`,
  ];

  return { dots, loops };
}

function GarlandString({ left }: { left: string }) {
  return (
    <svg
      style={{ left }}
      className="kolam-garland absolute top-0 w-7 h-28 pointer-events-none z-10 origin-top"
      viewBox="0 0 28 112"
      fill="none"
      aria-hidden="true"
    >
      <line x1="14" y1="0" x2="14" y2="100" stroke="#2F6B3A" strokeWidth="1.4" />
      {[16, 36, 56, 76].map((y) => (
        <g key={y}>
          <circle cx="14" cy={y} r="6.5" fill="#FFF8E7" />
          <circle cx="14" cy={y + 10} r="4.5" fill="#D4A537" />
        </g>
      ))}
      <circle cx="14" cy="98" r="5" fill="#5A0F1E" stroke="#D4A537" strokeWidth="1.2" />
    </svg>
  );
}

export default function SelfDrawingKolam() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const revealTextRef = useRef<HTMLDivElement>(null);
  const { dots, loops } = useMemo(() => buildKolamGeometry(), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Gentle sway on hanging jasmine strings
      if (!prefersReduced) {
        gsap.to('.kolam-garland', {
          rotation: 2.5,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.4,
        });
      }

      const paths = gsap.utils.toArray<SVGPathElement>('.kolam-loop');
      const dotEls = gsap.utils.toArray<SVGCircleElement>('.kolam-dot');

      if (prefersReduced) {
        gsap.set(dotEls, { opacity: 1 });
        paths.forEach((p) => gsap.set(p, { strokeDashoffset: 0 }));
        gsap.set(revealTextRef.current, { opacity: 1 });
        return;
      }

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(dotEls, { opacity: 0, scale: 0.5, transformOrigin: 'center center' });
      gsap.set(revealTextRef.current, { opacity: 0, y: 12 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 1.5)}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // 1. Pulli dots fade in
      tl.to(dotEls, { opacity: 0.9, scale: 1, stagger: 0.02, duration: 0.3 }, 0);
      // 2. Looping kolam curves draw themselves
      tl.to(paths, { strokeDashoffset: 0, stagger: 0.12, duration: 0.7, ease: 'none' }, 0.2);
      // 3. Soft gold glow & blessing reveal inside finished kolam
      tl.to(svgRef.current, { filter: 'drop-shadow(0 0 18px rgba(212,165,55,0.55))', duration: 0.3 }, 0.8);
      tl.to(revealTextRef.current, { opacity: 1, y: 0, duration: 0.35 }, 0.82);
    }, sectionRef);

    return () => ctx.revert();
  }, [dots, loops]);

  return (
    <section
      ref={sectionRef}
      id="kolam-ritual"
      className="relative h-[100svh] w-full bg-[#5A0F1E] flex flex-col items-center justify-center px-5 overflow-hidden"
    >
      {/* Hanging Jasmine & Gold Strings */}
      <GarlandString left="10%" />
      <GarlandString left="82%" />

      <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center">
        <svg
          ref={svgRef}
          viewBox="0 0 320 320"
          className="w-full h-full"
          aria-label="Sacred South Indian Pulli Kolam"
        >
          {dots.map((d, idx) => (
            <circle
              key={idx}
              cx={d.x}
              cy={d.y}
              r="2.6"
              fill="#FFF8E7"
              className="kolam-dot"
            />
          ))}
          {loops.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={idx % 2 === 0 ? '#D4A537' : '#FFF8E7'}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="kolam-loop"
            />
          ))}
        </svg>

        {/* Revealed Text Inside Finished Kolam */}
        <div
          ref={revealTextRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 pointer-events-none"
        >
          <div className="bg-[#3A0A14]/85 border border-[#D4A537]/60 px-4 py-3 backdrop-blur-sm">
            <p className="font-ta text-sm text-[#D4A537]">
              {SITE_CONTENT.copy.blessingTamil}
            </p>
            <p className="mt-1 font-en text-2xl font-semibold text-[#FFF8E7]">
              {SITE_CONTENT.couple.namesCombined}
            </p>
            <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#FFF8E7]/85">
              {SITE_CONTENT.couple.weddingDate}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
