"use client";

import { useEffect, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { cinemaScore } from "@/lib/cinemaScore";

export function ScoreToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    return () => cinemaScore.stop();
  }, []);

  const toggle = () => {
    if (on) {
      cinemaScore.stop();
      setOn(false);
    } else {
      cinemaScore.start();
      setOn(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={on ? "Pause background music" : "Play background music"}
      aria-pressed={on}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-gold/45 bg-cinema/90 px-4 py-2.5 font-condensed text-[11px] uppercase tracking-[0.2em] text-champagne backdrop-blur-md transition hover:border-gold hover:bg-burgundy sm:bottom-6 sm:right-6"
    >
      {on ? <Music className="h-3.5 w-3.5 text-gold" /> : <VolumeX className="h-3.5 w-3.5 text-gold/80" />}
      <span className="hidden sm:inline">{on ? "Score Playing" : "Sound Off"}</span>
    </button>
  );
}
