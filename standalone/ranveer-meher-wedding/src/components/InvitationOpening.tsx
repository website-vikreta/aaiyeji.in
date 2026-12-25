import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { dholAudio } from '../audio/dholAudio';
import { WEDDING_CONFIG } from '../data/wedding';

interface InvitationOpeningProps {
  onOpened?: () => void;
}

/** Delicate botanical burgundy & muted-rose floral sprig for envelope corners */
const BotanicalSprig: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 140 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Stems & Sage Leaves */}
    <path d="M72 168 C68 124, 66 78, 70 28" stroke="#6E7C5B" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M70 138 C52 126, 36 112, 26 96" stroke="#7A8867" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M68 106 C86 92, 102 82, 114 68" stroke="#7A8867" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M56 168 C52 146, 46 132, 38 122" stroke="#8F9B7A" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M84 168 C86 146, 92 132, 98 120" stroke="#8F9B7A" strokeWidth="1.3" strokeLinecap="round" />

    {/* Soft Sage Foliage */}
    <ellipse cx="42" cy="112" rx="12" ry="5" transform="rotate(-32 42 112)" fill="#7E8C6B" opacity="0.82" />
    <ellipse cx="98" cy="84" rx="13" ry="5" transform="rotate(28 98 84)" fill="#7E8C6B" opacity="0.82" />
    <ellipse cx="52" cy="64" rx="10" ry="4.5" transform="rotate(-48 52 64)" fill="#8B9978" opacity="0.76" />

    {/* Calla Lily Top */}
    <path
      d="M70 14 C60 20, 56 38, 68 50 C78 42, 84 26, 70 14 Z"
      fill="#5E1D31"
    />
    <path d="M70 18 C65 26, 65 36, 70 46" stroke="#E8D9BE" strokeWidth="1.2" opacity="0.65" />

    {/* Main Deep Burgundy Ranunculus */}
    <circle cx="64" cy="96" r="22" fill="#451B27" />
    <circle cx="64" cy="96" r="16" fill="#5D2334" />
    <circle cx="63" cy="95" r="10" fill="#763045" />
    <circle cx="63" cy="95" r="4.5" fill="#2E0E17" />

    {/* Muted Dusty Rose Blossom */}
    <circle cx="94" cy="108" r="14" fill="#B88A86" />
    <circle cx="94" cy="108" r="9" fill="#CFA6A2" />
    <circle cx="94" cy="108" r="4" fill="#7D494E" />

    {/* Upper Blush Bud */}
    <circle cx="84" cy="56" r="11" fill="#8C4A58" />
    <circle cx="84" cy="56" r="6" fill="#B88A86" />

    {/* Tiny Baby's Breath Ivory Pearls */}
    {[
      [30, 86],
      [22, 98],
      [34, 128],
      [112, 62],
      [118, 76],
      [108, 124],
      [44, 52],
    ].map(([cx, cy], idx) => (
      <circle key={idx} cx={cx} cy={cy} r="2.6" fill="#F5F0E7" opacity="0.92" />
    ))}
  </svg>
);

export const InvitationOpening: React.FC<InvitationOpeningProps> = ({ onOpened }) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLButtonElement | null>(null);
  const insertCardRef = useRef<HTMLDivElement | null>(null);

  const isOpeningRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);
  const [dismissed, setDismissed] = useState(false);

  const triggerOpen = (withAudio: boolean) => {
    if (isOpeningRef.current || dismissed) return;
    isOpeningRef.current = true;

    if (withAudio) {
      dholAudio.playGhungroo();
      dholAudio.playDagga(0.45);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDismissed(true);
      onOpened?.();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setDismissed(true);
        onOpened?.();
      },
    });

    // 1. Wax seal gently releases
    if (sealRef.current) {
      tl.to(sealRef.current, {
        scale: 1.18,
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
      });
    }

    // 2. Top burgundy envelope flap swings open upward in 3D
    if (flapRef.current) {
      tl.to(
        flapRef.current,
        {
          rotateX: 176,
          duration: 0.72,
          ease: 'power3.inOut',
        },
        '-=0.15'
      );
    }

    // 3. Ivory inner letterpress card glides upward out of the pocket
    if (insertCardRef.current) {
      tl.to(
        insertCardRef.current,
        {
          y: -76,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
        },
        '-=0.32'
      );
    }

    // 4. Whole envelope & painterly mist part with parallax reveal into the live hero
    if (stageRef.current) {
      tl.to(
        stageRef.current,
        {
          y: 70,
          scale: 1.07,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.inOut',
        },
        '+=0.1'
      );
    }

    if (backdropRef.current) {
      tl.to(
        backdropRef.current,
        {
          scale: 1.06,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        '<'
      );
    }
  };

  useEffect(() => {
    if (dismissed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 18) {
        e.preventDefault();
        triggerOpen(false);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      if (touchStartYRef.current - currentY > 24) {
        triggerOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        triggerOpen(true);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div
      ref={overlayRef}
      className="envelope-opening-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Tap the wax seal to open Ranveer and Meher's wedding invitation"
    >
      {/* Painterly Soft Palace Garden Mist Background */}
      <div ref={backdropRef} className="envelope-painterly-bg" aria-hidden="true">
        <img src={WEDDING_CONFIG.heroPhoto} alt="" />
        <div className="envelope-painterly-wash" />
      </div>

      {/* Centered Invitation Composition */}
      <div ref={stageRef} className="envelope-composition">
        <p className="envelope-eyebrow">We&apos;re Getting Married · Shubh Vivah</p>

        <h2 className="envelope-couple-script">
          {WEDDING_CONFIG.groom.firstName} &amp; {WEDDING_CONFIG.bride.firstName}
        </h2>

        {/* Deep Burgundy Envelope with 3D Flap & Wax Seal */}
        <div className="envelope-wrapper">
          {/* Top-left Floral Sprig */}
          <BotanicalSprig className="envelope-sprig envelope-sprig-tl" />

          {/* Bottom-right Floral Sprig */}
          <BotanicalSprig className="envelope-sprig envelope-sprig-br" />

          <div className="envelope-pocket">
            {/* Inner Ivory Letterpress Card sliding out on open */}
            <div ref={insertCardRef} className="envelope-inner-card">
              <span className="eyebrow" style={{ fontSize: '0.62rem', color: '#AD8951' }}>
                {WEDDING_CONFIG.dateRangeLabel}
              </span>
              <span
                className="font-display"
                style={{ fontSize: '1.15rem', color: '#451B27', marginTop: '0.25rem' }}
              >
                {WEDDING_CONFIG.venue.name}
              </span>
            </div>

            {/* Diagonal Side & Bottom Pocket Folds */}
            <div className="envelope-fold-left" aria-hidden="true" />
            <div className="envelope-fold-right" aria-hidden="true" />
            <div className="envelope-fold-bottom" aria-hidden="true" />

            {/* 3D Animated Top Triangular Flap */}
            <div ref={flapRef} className="envelope-top-flap" aria-hidden="true">
              <div className="envelope-top-flap-inner" />
            </div>

            {/* Tactile Antique Gold Wax Seal */}
            <button
              ref={sealRef}
              type="button"
              onClick={() => triggerOpen(true)}
              className="envelope-wax-seal"
              aria-label="Tap wax seal to open wedding invitation"
            >
              <span className="envelope-seal-monogram">R&amp;M</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => triggerOpen(true)}
          className="envelope-tap-caption"
        >
          Tap Seal to Open
        </button>
      </div>
    </div>
  );
};
