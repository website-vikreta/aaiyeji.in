"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { LotusMark, Starfield } from "@/components/Ornaments";
import { wedding, weddingDateParts } from "@/lib/wedding";

type IntroState = "sealed" | "holding" | "opening" | "open";

const HOLD_MS = 1250;
const RING_RADIUS = 55;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function WaxSeal() {
  return (
    <svg className="wax-seal" viewBox="0 0 140 140" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="seal-gold" cx="34%" cy="26%" r="78%">
          <stop offset="0%" stopColor="#fdf0c4" />
          <stop offset="24%" stopColor="#f1d590" />
          <stop offset="48%" stopColor="#d4a94f" />
          <stop offset="72%" stopColor="#a5772e" />
          <stop offset="100%" stopColor="#6c4815" />
        </radialGradient>
        <radialGradient id="seal-glow" cx="35%" cy="25%" r="70%">
          <stop offset="0%" stopColor="#fff6d5" stopOpacity=".75" />
          <stop offset="55%" stopColor="#f0d18a" stopOpacity=".15" />
          <stop offset="100%" stopColor="#57360d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="seal-rim" x1="15" y1="15" x2="125" y2="125">
          <stop offset="0%" stopColor="#f9e7b0" />
          <stop offset="42%" stopColor="#c99a43" />
          <stop offset="100%" stopColor="#f2dc9b" />
        </linearGradient>
        <filter id="seal-shadow" x="-35%" y="-35%" width="170%" height="180%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#02030c" floodOpacity=".65" />
        </filter>
        <filter id="seal-noise">
          <feTurbulence baseFrequency=".9" numOctaves="3" result="noise" seed="7" />
          <feColorMatrix in="noise" type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".13" />
          </feComponentTransfer>
          <feComposite operator="in" in2="SourceGraphic" />
        </filter>
      </defs>
      <ellipse cx="70" cy="73" rx="58" ry="57" fill="#3c280c" opacity=".55" />
      <circle
        cx="70"
        cy="70"
        r="63"
        fill="url(#seal-gold)"
        stroke="url(#seal-rim)"
        strokeWidth="1.5"
        filter="url(#seal-shadow)"
      />
      <circle cx="70" cy="70" r="63" fill="url(#seal-noise)" />
      <circle cx="70" cy="70" r="63" fill="url(#seal-glow)" />
      <circle cx="70" cy="70" r="57.5" fill="none" stroke="#5d3e12" strokeOpacity=".48" />
      <circle cx="70" cy="70" r="53.5" fill="none" stroke="#f8e7b8" strokeOpacity=".38" />
      <circle
        cx="70"
        cy="70"
        r="59.5"
        fill="none"
        stroke="#f8e7b8"
        strokeOpacity=".55"
        strokeWidth="1"
        strokeDasharray="1 6.5"
        strokeLinecap="round"
      />
      <path
        d="M43 33.5c9-7.5 20-10.5 31-8.5M99 34c8 7 12 16 13 26"
        fill="none"
        stroke="#fbedbd"
        strokeOpacity=".45"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <text
        x="70"
        y="77"
        textAnchor="middle"
        fill="#5c3a0c"
        fontSize="35"
        style={{ fontFamily: "var(--font-script)" }}
      >
        A&amp;S
      </text>
      <text
        x="70"
        y="75.4"
        textAnchor="middle"
        fill="#fdf0c4"
        fillOpacity=".32"
        fontSize="35"
        style={{ fontFamily: "var(--font-script)" }}
      >
        A&amp;S
      </text>
      <text
        x="70"
        y="96"
        textAnchor="middle"
        fill="#5a390a"
        fillOpacity=".62"
        fontSize="6.2"
        letterSpacing="2.1"
        style={{ fontFamily: "var(--font-caps)" }}
      >
        DECEMBER 2026
      </text>
    </svg>
  );
}

export default function Intro({
  guestName,
  onPrime,
  onOpening,
  onOpened,
}: {
  guestName: string;
  onPrime: () => void;
  onOpening: () => void;
  onOpened: () => void;
}) {
  const [state, setState] = useState<IntroState>("sealed");
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const circleRef = useRef<SVGCircleElement | null>(null);
  const sealButtonRef = useRef<HTMLButtonElement | null>(null);
  const lockedRef = useRef(false);

  const lanterns = useMemo(() => {
    // Deterministic so server and client markup agree.
    const values = [8, 74, 21, 88, 42, 64, 13, 52, 83, 32, 68, 95, 4, 57, 78, 38];
    return values.map((left, index) => ({
      left,
      size: 28 + ((index * 13) % 42),
      delay: -(index * 2.7),
      duration: 16 + ((index * 5) % 14),
      sway: (index % 2 === 0 ? 1 : -1) * (8 + (index % 5) * 4),
      opacity: 0.5 + ((index * 7) % 35) / 100,
    }));
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  function setRing(progress: number) {
    if (circleRef.current) {
      circleRef.current.style.strokeDashoffset = String(
        RING_CIRCUMFERENCE * (1 - progress),
      );
    }
    sealButtonRef.current?.style.setProperty("--hold-progress", progress.toFixed(3));
  }

  function finishOpening(reduced: boolean) {
    if (lockedRef.current) return;
    lockedRef.current = true;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    setRing(1);
    setState("opening");
    onOpening();

    const openDelay = reduced ? 120 : 1500;
    const unlockDelay = reduced ? 380 : 2150;
    timersRef.current.push(
      window.setTimeout(() => setState("open"), openDelay),
      window.setTimeout(() => onOpened(), unlockDelay),
    );
  }

  function beginHold(event?: React.PointerEvent<HTMLButtonElement>) {
    if (state !== "sealed" || lockedRef.current) return;
    if (event && event.button !== 0) return;
    if (event) event.preventDefault();
    onPrime();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      finishOpening(true);
      return;
    }

    setState("holding");
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / HOLD_MS);
      setRing(progress);
      if (progress >= 1) {
        finishOpening(false);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }

  function cancelHold() {
    if (!rafRef.current) return;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (!lockedRef.current) {
      setRing(0);
      setState("sealed");
    }
  }

  const instruction =
    state === "holding"
      ? "Keep holding…"
      : state === "opening" || state === "open"
        ? "The doors are opening…"
        : "Press & hold the seal to open";

  return (
    <div
      className="intro"
      data-state={state}
      aria-hidden={state === "open" ? true : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Open the wedding invitation"
    >
      <div className="intro__sky" aria-hidden="true">
        <Starfield count={54} seed={12} />
        <div className="intro__aurora intro__aurora--one" />
        <div className="intro__aurora intro__aurora--two" />
        <div className="intro__lanterns">
          {lanterns.map((lantern, index) => (
            <span
              key={index}
              className="intro__lantern"
              style={
                {
                  left: `${lantern.left}%`,
                  width: `${lantern.size}px`,
                  height: `${lantern.size}px`,
                  opacity: lantern.opacity,
                  animationDelay: `${lantern.delay}s`,
                  animationDuration: `${lantern.duration}s`,
                  "--lantern-sway": `${lantern.sway}px`,
                } as React.CSSProperties
              }
            >
              <Image
                src="/assets/lantern.webp"
                alt=""
                fill
                sizes="72px"
                className="intro__lantern-image"
              />
            </span>
          ))}
        </div>
      </div>

      <div className="intro__content">
        <div className="intro__emblem" aria-hidden="true">
          <span className="intro__emblem-ring">
            <Image
              src="/assets/mandala.webp"
              alt=""
              fill
              sizes="132px"
              className="intro__emblem-mandala"
              priority
            />
            <span className="intro__shri" lang="hi">
              श्री
            </span>
          </span>
        </div>

        <p className="intro__shloka" lang="hi">
          ॥ श्री गणेशाय नमः ॥
        </p>

        <h1 className="intro__greeting">
          Dear <span>{guestName}</span>,
        </h1>

        <p className="intro__invite">
          <span>You are warmly invited</span>
          <span>to the wedding celebrations of</span>
        </p>

        <div className="envelope-scene">
          <div className="envelope" aria-hidden="true">
            <div className="envelope__body">
              <div className="envelope__card">
                <div className="envelope__card-inner">
                  <span className="envelope__card-mandala">
                    <Image
                      src="/assets/mandala.webp"
                      alt=""
                      fill
                      sizes="110px"
                    />
                  </span>
                  <span className="envelope__card-caps">The wedding of</span>
                  <span className="envelope__card-names">
                    {wedding.groom.name} &amp; {wedding.bride.name}
                  </span>
                  <span className="envelope__card-date">
                    {weddingDateParts.day} · {weddingDateParts.month.slice(0, 3).toUpperCase()} ·{" "}
                    {weddingDateParts.year}
                  </span>
                  <span className="envelope__card-place">Udaipur, Rajasthan</span>
                </div>
              </div>
            </div>
            <span className="envelope__pocket envelope__pocket--left" />
            <span className="envelope__pocket envelope__pocket--right" />
            <span className="envelope__pocket envelope__pocket--bottom" />
            <span className="envelope__flap">
              <span className="envelope__flap-inner" />
              <span className="envelope__flap-liner" />
            </span>
            <span className="envelope__edge" />
          </div>

          <div className="seal-wrap">
            <svg
              className="seal-progress"
              viewBox="0 0 120 120"
              aria-hidden="true"
              focusable="false"
            >
              <circle className="seal-progress__track" cx="60" cy="60" r={RING_RADIUS} />
              <circle
                ref={circleRef}
                className="seal-progress__value"
                cx="60"
                cy="60"
                r={RING_RADIUS}
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE}
              />
            </svg>

            <button
              ref={sealButtonRef}
              type="button"
              className="seal-button"
              aria-label="Press and hold the seal to open the invitation"
              aria-describedby="seal-instruction"
              onPointerDown={beginHold}
              onPointerUp={cancelHold}
              onPointerCancel={cancelHold}
              onPointerLeave={cancelHold}
              onContextMenu={(event) => event.preventDefault()}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onPrime();
                  finishOpening(false);
                }
              }}
              onClick={(event) => {
                // Keyboard or assistive-technology activation has no pointer hold.
                if (event.detail === 0) {
                  onPrime();
                  finishOpening(false);
                }
              }}
            >
              <WaxSeal />
            </button>
          </div>

          <div className="intro__burst" aria-hidden="true">
            {Array.from({ length: 18 }, (_, index) => {
              const angle = (index / 18) * Math.PI * 2;
              const distance = 110 + (index % 4) * 38;
              return (
                <span
                  key={index}
                  className="intro__burst-petal"
                  style={
                    {
                      backgroundImage: `url(/assets/petal-${(index % 4) + 1}.webp)`,
                      "--burst-x": `${(Math.cos(angle) * distance).toFixed(2)}px`,
                      "--burst-y": `${(Math.sin(angle) * distance - 60).toFixed(2)}px`,
                      "--burst-r": `${index * 47}deg`,
                      animationDelay: `${(index % 5) * 0.04}s`,
                    } as React.CSSProperties
                  }
                />
              );
            })}
          </div>
        </div>

        <p className="intro__hint" id="seal-instruction">
          <span className="intro__hint-line" aria-hidden="true" />
          {instruction}
          <span className="intro__hint-line" aria-hidden="true" />
        </p>

        <div className="intro__hosts">
          <LotusMark className="intro__hosts-lotus" />
          <p>
            With love · <span>{wedding.hosts}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
