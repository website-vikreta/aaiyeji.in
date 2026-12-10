"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Petals, Starfield } from "@/components/Ornaments";
import { wedding } from "@/lib/wedding";

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const x = clamp((value - edge0) / (edge1 - edge0));
  return x * x * (3 - 2 * x);
}

function ShivaSymbol() {
  return (
    <svg viewBox="0 0 220 220" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="union-moon" x1="60" y1="40" x2="145" y2="175">
          <stop offset="0%" stopColor="#f3f4ff" />
          <stop offset="55%" stopColor="#d5dcff" />
          <stop offset="100%" stopColor="#aeb8ef" />
        </linearGradient>
        <linearGradient id="union-trident" x1="100" y1="20" x2="150" y2="190">
          <stop offset="0%" stopColor="#f8e7b8" />
          <stop offset="45%" stopColor="#d8b56a" />
          <stop offset="100%" stopColor="#a3772e" />
        </linearGradient>
        <radialGradient id="union-disc" cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#2d3b79" stopOpacity=".7" />
          <stop offset="100%" stopColor="#0a102e" stopOpacity=".18" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="104" fill="url(#union-disc)" stroke="#d8b56a" strokeOpacity=".32" />
      <circle cx="110" cy="110" r="96" fill="none" stroke="#d8b56a" strokeOpacity=".15" />
      <path
        d="M89 44c-31 18-46 57-33 91 12 30 44 48 76 40-30 2-56-18-64-46-9-29 3-59 28-77 3-2 2-7-1-8Z"
        fill="url(#union-moon)"
      />
      <path
        d="M89 44c-31 18-46 57-33 91 12 30 44 48 76 40-30 2-56-18-64-46-9-29 3-59 28-77 3-2 2-7-1-8Z"
        fill="none"
        stroke="#ffffff"
        strokeOpacity=".22"
        strokeWidth="1"
      />
      <circle cx="75" cy="58" r="2.4" fill="#f8e7b8" opacity=".8" />
      <g
        stroke="url(#union-trident)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        style={{ filter: "drop-shadow(0 0 8px rgba(216,181,106,.45))" }}
      >
        <path d="M127 48v124" />
        <path d="M127 90v58" strokeWidth="6" />
        <path d="M127 90c-16 0-27-8-31-22-3-10 1-20 8-27" />
        <path d="M127 90c16 0 27-8 31-22 3-10-1-20-8-27" />
        <path d="M127 90V33" />
      </g>
      <g fill="url(#union-trident)">
        <path d="M127 24l6 12h-12l6-12Z" />
        <path d="M96 45l9 5-8 8-4-10 3-3Z" />
        <path d="M158 45l-9 5 8 8 4-10-3-3Z" />
        <path d="M127 164l7 14-7 15-7-15 7-14Z" />
      </g>
      <circle cx="127" cy="90" r="4.5" fill="#f8e7b8" />
    </svg>
  );
}

function ShaktiSymbol() {
  return (
    <svg viewBox="0 0 220 220" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="shakti-disc" cx="42%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#5b243f" stopOpacity=".7" />
          <stop offset="100%" stopColor="#190a20" stopOpacity=".25" />
        </radialGradient>
        <linearGradient id="shakti-gold" x1="60" y1="50" x2="170" y2="180">
          <stop offset="0%" stopColor="#f8e7b8" />
          <stop offset="50%" stopColor="#d8b56a" />
          <stop offset="100%" stopColor="#a3772e" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="104" fill="url(#shakti-disc)" stroke="#d8b56a" strokeOpacity=".32" />
      <circle cx="110" cy="110" r="96" fill="none" stroke="#d8b56a" strokeOpacity=".15" />
      <g
        stroke="url(#shakti-gold)"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="rgba(216,181,106,.085)"
        style={{ filter: "drop-shadow(0 0 10px rgba(216,181,106,.3))" }}
      >
        <path d="M110 50c19 28 20 56 0 86-20-30-19-58 0-86Z" />
        <path d="M72 70c24 12 36 35 33 69-29-8-44-31-33-69Z" />
        <path d="M148 70c-24 12-36 35-33 69 29-8 44-31 33-69Z" />
        <path d="M43 99c21-1 40 10 51 35-24 12-48 4-51-35Z" />
        <path d="M177 99c-21-1-40 10-51 35 24 12 48 4 51-35Z" />
        <path d="M60 136c21-8 43 0 59 20-22 16-48 11-59-20Z" />
        <path d="M160 136c-21-8-43 0-59 20 22 16 48 11 59-20Z" />
      </g>
      <path d="M110 83v72" stroke="#d8b56a" strokeOpacity=".55" strokeWidth="1" />
      <circle cx="110" cy="84" r="3.5" fill="#f8e7b8" />
      <circle cx="110" cy="132" r="2" fill="#f8e7b8" opacity=".7" />
      <circle cx="80" cy="146" r="1.7" fill="#f8e7b8" opacity=".55" />
      <circle cx="140" cy="146" r="1.7" fill="#f8e7b8" opacity=".55" />
    </svg>
  );
}

export default function Union() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const shivaRef = useRef<HTMLDivElement | null>(null);
  const shaktiRef = useRef<HTMLDivElement | null>(null);
  const mandalaRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const lineTwoRef = useRef<HTMLParagraphElement | null>(null);
  const blessingRef = useRef<HTMLDivElement | null>(null);
  const sparkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    let frame = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = (progress: number) => {
      const close = smoothstep(0.2, 0.78, progress);
      const merge = smoothstep(0.65, 0.96, progress);
      const width = stage.clientWidth || 340;
      const offset = width * (0.3 - 0.125 * close);
      const scale = 0.92 + 0.08 * close;
      const mandalaScale = 0.8 + 0.2 * close;

      section.style.setProperty("--union-progress", progress.toFixed(4));

      if (shivaRef.current) {
        shivaRef.current.style.transform = `translate3d(calc(-50% - ${offset}px), -50%, 0) scale(${scale})`;
      }
      if (shaktiRef.current) {
        shaktiRef.current.style.transform = `translate3d(calc(-50% + ${offset}px), -50%, 0) scale(${scale})`;
      }
      if (mandalaRef.current) {
        mandalaRef.current.style.transform = `translate(-50%, -50%) rotate(${progress * 120}deg) scale(${mandalaScale})`;
        mandalaRef.current.style.opacity = String(0.14 + close * 0.68);
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = String(merge * 0.95);
        glowRef.current.style.transform = `translate(-50%, -50%) scale(${0.5 + close * 0.55})`;
      }
      if (lineTwoRef.current) {
        lineTwoRef.current.style.opacity = String(smoothstep(0.2, 0.42, progress));
        lineTwoRef.current.style.transform = `translateY(${(1 - smoothstep(0.2, 0.42, progress)) * 14}px)`;
      }
      if (blessingRef.current) {
        const visible = smoothstep(0.68, 0.94, progress);
        blessingRef.current.style.opacity = String(visible);
        blessingRef.current.style.transform = `translateY(${(1 - visible) * 24}px)`;
      }
      if (sparkRef.current) {
        const spark = smoothstep(0.58, 0.88, progress);
        sparkRef.current.style.opacity = String(spark);
        sparkRef.current.style.transform = `translate(-50%, -50%) scale(${0.4 + spark * 0.9})`;
      }
    };

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const range = Math.max(1, rect.height - window.innerHeight);
      apply(clamp(-rect.top / range));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    if (reduced) {
      apply(0.98);
      if (lineTwoRef.current) lineTwoRef.current.style.opacity = "1";
      if (blessingRef.current) {
        blessingRef.current.style.opacity = "1";
        blessingRef.current.style.transform = "translateY(0)";
      }
      return;
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      className="union"
      id="union"
      ref={sectionRef}
      aria-labelledby="union-title"
    >
      <div className="union__bg" aria-hidden="true">
        <Starfield count={46} seed={22} />
        <span className="union__glow union__glow--blue" />
        <span className="union__glow union__glow--rose" />
        <Petals count={12} seed={44} />
      </div>

      <div className="union__sticky">
        <header className="union__head">
          <p className="union__mantra" lang="hi">
            ॥ ॐ नमः शिवाय ॥
          </p>
          <h2 className="union__title" id="union-title" lang="hi">
            जहाँ शिव हैं...
          </h2>
          <p className="union__line-two" lang="hi" ref={lineTwoRef}>
            ... वहीं शक्ति हैं
          </p>
        </header>

        <div className="union__stage" ref={stageRef} aria-hidden="true">
          <div className="union__mandala" ref={mandalaRef}>
            <Image
              src="/assets/mandala.webp"
              alt=""
              fill
              sizes="(max-width: 700px) 80vw, 560px"
              className="union__mandala-image"
            />
          </div>
          <span className="union__spark" ref={sparkRef} />
          <span className="union__core-glow" ref={glowRef} />
          <div className="union__symbol union__symbol--shiva" ref={shivaRef}>
            <ShivaSymbol />
          </div>
          <div className="union__symbol union__symbol--shakti" ref={shaktiRef}>
            <ShaktiSymbol />
          </div>
          <span className="union__orbit" />
        </div>

        <div className="union__blessing" ref={blessingRef}>
          <p className="union__blessing-mantra" lang="hi">
            ॥ शिव-शक्ति का पावन मिलन ॥
          </p>
          <p className="union__blessing-copy">
            As Shiva and Parvati are one,
            <br />
            may <em>{wedding.groom.name}</em> &amp; <em>{wedding.bride.name}</em> be united
            forever.
          </p>
        </div>
      </div>
    </section>
  );
}
