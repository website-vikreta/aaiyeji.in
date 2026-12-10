"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Gentle Raag Yaman pentatonic notes (Hz)
const YAMAN_PHRASE = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 392.0];

export function AmbientAudio({
  autoTrigger = false,
}: {
  autoTrigger?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const autoStartedRef = useRef(false);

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

  const playNote = useCallback((ctx: AudioContext, freq: number) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.03, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 2.5);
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

      playNote(ctx, YAMAN_PHRASE[0]);
      stepRef.current = 1;

      intervalRef.current = window.setInterval(() => {
        if (!ctxRef.current) return;
        const freq = YAMAN_PHRASE[stepRef.current % YAMAN_PHRASE.length];
        playNote(ctxRef.current, freq);
        stepRef.current += 1;
      }, 1550);

      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }, [playNote]);

  useEffect(() => {
    if (autoTrigger && !autoStartedRef.current) {
      autoStartedRef.current = true;
      void startAudio();
    }
  }, [autoTrigger, startAudio]);

  useEffect(() => {
    const onVisChange = () => {
      if (document.hidden && ctxRef.current) {
        stopAudio();
      }
    };
    document.addEventListener("visibilitychange", onVisChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisChange);
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, [stopAudio]);

  const toggle = () => {
    if (playing) {
      stopAudio();
    } else {
      void startAudio();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Mute ambient wedding chime" : "Play ambient wedding chime"}
      title={playing ? "Pause Raag Yaman chime" : "Play Raag Yaman chime"}
      className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A36A]/55 bg-[#24162D]/90 text-[#C5A36A] shadow-lg backdrop-blur-md transition-transform hover:scale-105"
    >
      {playing ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}
