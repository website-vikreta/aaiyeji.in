"use client";

import React, { useEffect, useRef, useState } from "react";
import { Drum, Music2, VolumeX } from "lucide-react";

const PETALS = [
  { left: "6%", delay: "0s", duration: "14s", size: 11, hue: "#FFBE2E" },
  { left: "18%", delay: "2.8s", duration: "17s", size: 10, hue: "#F9DCE7" },
  { left: "32%", delay: "1.1s", duration: "15s", size: 13, hue: "#FFBE2E" },
  { left: "48%", delay: "4.6s", duration: "18s", size: 10, hue: "#FFFAF0" },
  { left: "63%", delay: "1.9s", duration: "14s", size: 12, hue: "#FFBE2E" },
  { left: "77%", delay: "5.8s", duration: "16s", size: 11, hue: "#F9DCE7" },
  { left: "91%", delay: "3.3s", duration: "19s", size: 10, hue: "#FFBE2E" },
];

export function playDholAndTumbi(ctx: AudioContext) {
  const now = ctx.currentTime;
  const dholBeats = [0, 0.25, 0.5, 0.68, 0.95];
  dholBeats.forEach((offset, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    const startFreq = idx % 2 === 0 ? 118 : 165;
    osc.frequency.setValueAtTime(startFreq, now + offset);
    osc.frequency.exponentialRampToValueAtTime(52, now + offset + 0.16);
    gain.gain.setValueAtTime(0.14, now + offset);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + 0.2);
  });

  const tumbiNotes = [392.0, 440.0, 493.88, 587.33, 659.25];
  tumbiNotes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + 0.1 + idx * 0.2);
    gain.gain.setValueAtTime(0.045, now + 0.1 + idx * 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1 + idx * 0.2 + 0.65);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + 0.1 + idx * 0.2);
    osc.stop(now + 0.1 + idx * 0.2 + 0.7);
  });
}

export default function AmbientDholEffects() {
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
        playDholAndTumbi(audioCtxRef.current);
      }
    }, 3200);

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
        playDholAndTumbi(audioCtxRef.current);
        setMusicOn(true);
      }
    } catch {
      setMusicOn(false);
    }
  };

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        aria-hidden="true"
      >
        {PETALS.map((petal, idx) => (
          <span
            key={idx}
            className="animate-petal-drop absolute -top-8 block opacity-0"
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 1.25)}px`,
              backgroundColor: petal.hue,
              borderRadius: "70% 30% 70% 30%",
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          />
        ))}
      </div>

      {/* Emerald & Marigold Top Ticker */}
      <div className="bg-bagh text-marigold overflow-hidden py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] border-b border-marigold/45">
        <div className="flex whitespace-nowrap animate-marquee">
          <span className="mx-8">
            ✦ Sat Sri Akal · Wedding of Meher &amp; Zorawar · 21–23 November 2027 · Amritsar ✦ Chooda, Jago, Anand Karaj &amp; Dhol ✦
          </span>
          <span className="mx-8">
            ✦ Sat Sri Akal · Wedding of Meher &amp; Zorawar · 21–23 November 2027 · Amritsar ✦ Chooda, Jago, Anand Karaj &amp; Dhol ✦
          </span>
        </div>
      </div>

      {/* Rich Deep Falsa-Plum Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-marigold/35 bg-phulkari-deep/95 backdrop-blur-md text-khaddar">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-3">
          <a href="#" className="flex items-center gap-2 text-marigold">
            <Drum className="h-4 w-4 text-marigold" />
            <span className="font-festive text-lg tracking-wide text-khaddar">
              Meher &amp; Zorawar
            </span>
          </a>

          <nav
            aria-label="Punjabi wedding sections"
            className="hidden md:flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-khaddar/85"
          >
            <a href="#rituals" className="hover:text-marigold transition-colors">
              Rituals
            </a>
            <a href="#events" className="hover:text-marigold transition-colors">
              Celebrations
            </a>
            <a href="#story" className="hover:text-marigold transition-colors">
              Love Story
            </a>
            <a href="#feast" className="hover:text-marigold transition-colors">
              Feast &amp; Venue
            </a>
            <a href="#gallery" className="hover:text-marigold transition-colors">
              Gallery
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={musicOn ? "Stop Dhol and Tumbi beat" : "Play Dhol and Tumbi beat"}
              className="inline-flex items-center gap-1.5 rounded-full border border-marigold/50 bg-phulkari px-3 py-1.5 text-[11px] font-semibold text-marigold hover:bg-bagh transition-colors cursor-pointer"
            >
              {musicOn ? <Music2 className="h-3.5 w-3.5 text-marigold" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{musicOn ? "Dhol On" : "Play Dhol"}</span>
            </button>
            <a
              href="#rsvp"
              className="rounded-full bg-marigold px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink shadow-sm hover:bg-khaddar transition-colors"
            >
              Shagun RSVP
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
