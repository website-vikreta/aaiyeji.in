"use client";

import React, { useEffect, useRef, useState } from "react";
import { Heart, Music2, VolumeX } from "lucide-react";

const PETALS = [
  { left: "7%", delay: "0s", duration: "16s", size: 11, hue: "#f4d9df" },
  { left: "19%", delay: "3.2s", duration: "19s", size: 9, hue: "#e7cfa8" },
  { left: "31%", delay: "1.5s", duration: "15s", size: 13, hue: "#d87c8e" },
  { left: "44%", delay: "5.2s", duration: "18s", size: 10, hue: "#e6d8ea" },
  { left: "58%", delay: "2.1s", duration: "14s", size: 12, hue: "#f4d9df" },
  { left: "71%", delay: "6.4s", duration: "17s", size: 9, hue: "#e7cfa8" },
  { left: "83%", delay: "0.9s", duration: "16s", size: 12, hue: "#d87c8e" },
  { left: "93%", delay: "4.6s", duration: "20s", size: 10, hue: "#e6d8ea" },
];

function playHarpArpeggio(ctx: AudioContext) {
  const notes = [293.66, 369.99, 440.0, 554.37, 659.25, 880.0];
  const now = ctx.currentTime;
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + idx * 0.24);
    gain.gain.setValueAtTime(0.0001, now + idx * 0.24);
    gain.gain.exponentialRampToValueAtTime(0.04, now + idx * 0.24 + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.24 + 2.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.24);
    osc.stop(now + idx * 0.24 + 2.4);
  });
}

export default function AmbientPetals() {
  const [musicOn, setMusicOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!musicOn) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      if (audioCtxRef.current && audioCtxRef.current.state === "running") {
        playHarpArpeggio(audioCtxRef.current);
      }
    }, 8200);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [musicOn]);

  const toggleMusic = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtor();
      }
      if (musicOn) {
        setMusicOn(false);
      } else {
        if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume();
        }
        playHarpArpeggio(audioCtxRef.current);
        setMusicOn(true);
      }
    } catch {
      setMusicOn(false);
    }
  };

  return (
    <>
      {/* Drifting Pastel Rose & Lavender Petals */}
      <div
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        aria-hidden="true"
      >
        {PETALS.map((petal, idx) => (
          <span
            key={idx}
            className="animate-petal-fall absolute -top-8 block opacity-0"
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 1.35)}px`,
              background: `radial-gradient(circle at 30% 30%, ${petal.hue}, rgba(216,124,142,0.35))`,
              borderRadius: "75% 25% 75% 25%",
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          />
        ))}
      </div>

      {/* Top Translucent Frosted Porcelain Header Bar */}
      <header className="sticky top-0 z-40 border-b border-champagne/25 bg-porcelain/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-3">
          <a href="#" className="flex items-center gap-2.5 text-amethyst">
            <Heart className="h-4 w-4 fill-petal text-petal" />
            <span className="font-display text-sm sm:text-base font-semibold tracking-wide">
              Ira &amp; Kabir
            </span>
          </a>

          <nav
            aria-label="Invitation sections"
            className="hidden md:flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70"
          >
            <a href="#couple" className="hover:text-amethyst transition-colors">
              The Couple
            </a>
            <a href="#story" className="hover:text-amethyst transition-colors">
              Love Timeline
            </a>
            <a href="#vows" className="hover:text-amethyst transition-colors">
              Seven Vows
            </a>
            <a href="#celebrations" className="hover:text-amethyst transition-colors">
              Weekend Ledger
            </a>
            <a href="#venue" className="hover:text-amethyst transition-colors">
              Palace &amp; Sky
            </a>
            <a href="#gallery" className="hover:text-amethyst transition-colors">
              Keepsakes
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={musicOn ? "Mute romantic chimes" : "Play romantic chimes"}
              className="inline-flex items-center gap-1.5 rounded-full border border-champagne/40 bg-white/80 px-3 py-1.5 text-[11px] font-medium text-amethyst hover:bg-rosewater transition-colors cursor-pointer"
            >
              {musicOn ? <Music2 className="h-3.5 w-3.5 text-petal" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{musicOn ? "Melody On" : "Chimes"}</span>
            </button>
            <a
              href="#rsvp"
              className="inline-flex items-center gap-1.5 rounded-full bg-amethyst px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-porcelain shadow-sm hover:bg-amethyst-deep transition-colors"
            >
              RSVP
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
