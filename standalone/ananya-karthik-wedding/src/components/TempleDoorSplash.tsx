'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import heroImg from '@/../public/images/hero.webp';
import { SITE_CONTENT } from '@/../content/site';

interface TempleDoorSplashProps {
  onOpenStart: () => void;
  onOpened: () => void;
}

function DoorStuds() {
  return (
    <div className="grid grid-cols-3 gap-3 w-full px-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className="w-2.5 h-2.5 mx-auto rounded-full bg-gradient-to-br from-[#F3D57A] via-[#D4A537] to-[#8C6516] shadow-[0_1px_3px_rgba(0,0,0,0.7)]"
        />
      ))}
    </div>
  );
}

export default function TempleDoorSplash({ onOpenStart, onOpened }: TempleDoorSplashProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onOpenStart();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.4,
        onComplete: onOpened,
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: onOpened });
      tl.to(ctaRef.current, { opacity: 0, scale: 0.94, duration: 0.3, ease: 'power2.out' })
        .to(glowRef.current, { opacity: 0.85, y: -20, duration: 1.0, ease: 'power2.out' }, 0.1)
        .to(leftDoorRef.current, { rotateY: -108, duration: 1.15, ease: 'power3.inOut' }, 0.15)
        .to(rightDoorRef.current, { rotateY: 108, duration: 1.15, ease: 'power3.inOut' }, 0.15)
        .to(rootRef.current, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 1.05);
    }, rootRef);

    return () => ctx.revert();
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Temple wedding invitation entrance"
      className="fixed inset-0 z-50 h-[100svh] w-full flex items-center justify-center bg-[#3A0A14] overflow-hidden"
    >
      {/* Dimmed full-screen hero backdrop */}
      <div className="absolute inset-0">
        <Image
          src={heroImg}
          alt="South Indian temple gopuram at dawn"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#3A0A14]/65" />
      </div>

      {/* Temple Door Container inside phone-first column */}
      <div className="relative z-10 w-full max-w-[420px] px-5 h-[78svh] max-h-[640px] flex flex-col items-center justify-center">
        {/* Top invitation eyebrow */}
        <p className="mb-3 font-ta text-sm tracking-wider text-[#D4A537]">
          {SITE_CONTENT.copy.openingLine}
        </p>

        {/* Outer Gold Frame + 3D Door Stage */}
        <div className="temple-door-stage relative w-full flex-1 border-2 border-[#D4A537]/80 bg-[#23050B] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden">
          {/* Rising warm temple glow behind doors */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 opacity-0 bg-gradient-to-t from-[#D4A537]/55 via-[#FFF8E7]/25 to-transparent"
          />

          <div className="relative w-full h-full flex">
            {/* Left Wooden Door Half */}
            <div
              ref={leftDoorRef}
              className="temple-door-left w-1/2 h-full border-r border-[#1A0408] bg-gradient-to-r from-[#2D0A10] via-[#48161E] to-[#360E15] flex flex-col justify-between py-6 border border-[#D4A537]/30 relative"
            >
              <DoorStuds />
              <div className="mx-3 flex-1 my-4 border border-[#D4A537]/35 flex items-center justify-end pr-3">
                <div className="w-5 h-5 rounded-full border-2 border-[#D4A537] shadow-md" />
              </div>
              <DoorStuds />
            </div>

            {/* Right Wooden Door Half */}
            <div
              ref={rightDoorRef}
              className="temple-door-right w-1/2 h-full border-l border-[#1A0408] bg-gradient-to-l from-[#2D0A10] via-[#48161E] to-[#360E15] flex flex-col justify-between py-6 border border-[#D4A537]/30 relative"
            >
              <DoorStuds />
              <div className="mx-3 flex-1 my-4 border border-[#D4A537]/35 flex items-center justify-start pl-3">
                <div className="w-5 h-5 rounded-full border-2 border-[#D4A537] shadow-md" />
              </div>
              <DoorStuds />
            </div>
          </div>

          {/* Centered Gold Button on the Door */}
          <div
            ref={ctaRef}
            className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
          >
            <div className="bg-[#3A0A14]/90 border border-[#D4A537]/70 px-5 py-4 mb-5 shadow-xl">
              <p className="font-en text-2xl text-[#FFF8E7] tracking-wide">
                {SITE_CONTENT.couple.namesCombined}
              </p>
              <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#D4A537]">
                {SITE_CONTENT.couple.weddingDate}
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpen}
              className="pointer-events-auto min-h-[48px] px-7 py-3 bg-[#D4A537] text-[#3A0A14] hover:bg-[#FFF8E7] font-sans font-semibold text-base tracking-wide shadow-[0_10px_30px_rgba(212,165,55,0.5)] border border-[#FFF8E7]/60 transition-colors"
            >
              {SITE_CONTENT.copy.splashButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
