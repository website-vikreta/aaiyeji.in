"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Bright festive Raag Bhupali pentatonic notes (Hz)
const BHUPALI_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0];

export function AmbientAudio({
  autoTrigger = false,
}: {
  autoTrigger?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const startedRef = useRef(false);

  const stopAudio = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setPlaying(false);
  }, []);

  const playChime = useCallback((ctx: AudioContext, freq: number) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 2.2);
  }, []);

  const startAudio = useCallback(async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      playChime(ctx, BHUPALI_NOTES[0]);
      stepRef.current = 1;

      intervalRef.current = window.setInterval(() => {
        if (!ctxRef.current) return;
        const freq = BHUPALI_NOTES[stepRef.current % BHUPALI_NOTES.length];
        playChime(ctxRef.current, freq);
        stepRef.current += 1;
      }, 1450);

      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }, [playChime]);

  useEffect(() => {
    if (autoTrigger && !startedRef.current) {
      startedRef.current = true;
      void startAudio();
    }
  }, [autoTrigger, startAudio]);

  useEffect(() => {
    const onVis = () => {
      if (document.hidden && ctxRef.current) {
        stopAudio();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
      if (ctxRef.current) ctxRef.current.close().catch(() => {});
    };
  }, [stopAudio]);

  return (
    <button
      type="button"
      onClick={() => (playing ? stopAudio() : void startAudio())}
      aria-label={playing ? "Mute festive melody" : "Play festive melody"}
      title={playing ? "Pause Raag Bhupali" : "Play Raag Bhupali"}
      className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#EE9B00]/75 bg-gradient-to-br from-[#E04826] to-[#C2185B] text-[#FFF7EC] shadow-lg transition-transform hover:scale-105"
    >
      {playing ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}
