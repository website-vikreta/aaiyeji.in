"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { ambientAudio } from "@/lib/ambientAudio";
import { cn } from "@/lib/utils";

const PREF_KEY = "aaiyeji_25_audio_pref";

export function AudioControl({ className }: { className?: string }) {
  const [playing, setPlaying] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    // Remember preference label only — NEVER autoplay audio without explicit click!
    try {
      const pref = window.localStorage.getItem(PREF_KEY);
      if (pref === "on") setHint("Resume score");
    } catch {
      // ignore storage errors
    }
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const toggle = () => {
    if (playing) {
      ambientAudio.stop();
      setPlaying(false);
      setHint(null);
      try {
        window.localStorage.setItem(PREF_KEY, "off");
      } catch {
        // ignore
      }
    } else {
      ambientAudio.start();
      setPlaying(true);
      setHint(null);
      try {
        window.localStorage.setItem(PREF_KEY, "on");
      } catch {
        // ignore
      }
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause ambient palace music" : "Play ambient palace music"}
      aria-pressed={playing}
      className={cn(
        "fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-champagne/40 bg-navy-deep/85 px-4 py-2.5 font-sans text-[10px] uppercase tracking-[0.22em] text-ivory backdrop-blur-md transition hover:border-champagne hover:bg-navy-royal/90 sm:bottom-6 sm:right-6",
        className
      )}
    >
      {playing ? (
        <span className="flex items-end gap-[2px]" aria-hidden="true">
          <span className="h-2.5 w-[2px] animate-pulse bg-champagne" />
          <span className="h-3.5 w-[2px] animate-pulse bg-champagne [animation-delay:0.2s]" />
          <span className="h-2 w-[2px] animate-pulse bg-champagne [animation-delay:0.4s]" />
        </span>
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-champagne" />
      )}
      <span className="hidden sm:inline">
        {playing ? "Score On" : hint ?? "Play Score"}
      </span>
      {playing && <Volume2 className="h-3.5 w-3.5 text-champagne sm:hidden" />}
    </button>
  );
}
