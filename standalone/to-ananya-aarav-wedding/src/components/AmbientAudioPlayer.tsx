"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export interface AmbientAudioHandle {
  startIfAllowed: () => void;
}

interface AmbientAudioPlayerProps {
  ref?: React.Ref<AmbientAudioHandle>;
}

/**
 * Self-contained classical chamber ambiance using Web Audio API.
 * Produces gentle harp/celesta arpeggios over warm low strings in D Lydian/Major,
 * avoiding any external audio URL dependencies or CORS/licensing failures.
 */
export function AmbientAudioPlayer({ ref }: AmbientAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMutedExplicitly, setUserMutedExplicitly] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);

  const stopAudio = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
      } catch {
        // Ignore teardown errors if audio context already closed
      }
    }
    setIsPlaying(false);
  };

  const startAudio = async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1850;
        filter.Q.value = 0.6;

        // Subtle museum hall echo
        const delay = ctx.createDelay(1.0);
        delay.delayTime.value = 0.42;
        const feedback = ctx.createGain();
        feedback.gain.value = 0.34;
        const wetGain = ctx.createGain();
        wetGain.gain.value = 0.28;

        master.connect(filter);
        filter.connect(ctx.destination);
        filter.connect(delay);
        delay.connect(feedback);
        feedback.connect(delay);
        delay.connect(wetGain);
        wetGain.connect(ctx.destination);

        ctxRef.current = ctx;
        masterGainRef.current = master;
      }

      const ctx = ctxRef.current;
      const master = masterGainRef.current;
      if (!ctx || !master) return;

      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.11, ctx.currentTime, 0.9);

      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      // Romantic museum chamber progression (Dmaj9 -> Bm7 -> Gmaj9 -> A6)
      const chords = [
        [146.83, 220.0, 277.18, 329.63, 440.0, 554.37], // Dmaj9
        [123.47, 185.0, 220.0, 293.66, 369.99, 440.0], // Bm7
        [98.0, 146.83, 246.94, 293.66, 369.99, 440.0],  // Gmaj9
        [110.0, 164.81, 220.0, 277.18, 329.63, 440.0], // A6
      ];

      const playChamberNote = () => {
        const currentCtx = ctxRef.current;
        const currentMaster = masterGainRef.current;
        if (!currentCtx || !currentMaster || currentCtx.state !== "running") return;

        const now = currentCtx.currentTime;
        const step = stepRef.current;
        const chordIdx = Math.floor(step / 6) % chords.length;
        const noteIdx = step % 6;
        const freq = chords[chordIdx][noteIdx];

        const osc = currentCtx.createOscillator();
        const noteGain = currentCtx.createGain();
        osc.type = noteIdx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(noteIdx === 0 ? 0.35 : 0.22, now + 0.06);
        noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 3.2);

        osc.connect(noteGain);
        noteGain.connect(currentMaster);
        osc.start(now);
        osc.stop(now + 3.3);

        if (noteIdx === 0) {
          const pad = currentCtx.createOscillator();
          const padGain = currentCtx.createGain();
          pad.type = "sine";
          pad.frequency.setValueAtTime(freq * 0.5, now);

          padGain.gain.setValueAtTime(0.0001, now);
          padGain.gain.linearRampToValueAtTime(0.18, now + 1.1);
          padGain.gain.exponentialRampToValueAtTime(0.0008, now + 5.2);

          pad.connect(padGain);
          padGain.connect(currentMaster);
          pad.start(now);
          pad.stop(now + 5.4);
        }

        stepRef.current = step + 1;
      };

      playChamberNote();
      timerRef.current = setInterval(playChamberNote, 820);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  useImperativeHandle(ref, () => ({
    startIfAllowed: () => {
      if (!userMutedExplicitly && !isPlaying) {
        void startAudio();
      }
    },
  }));

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleAudio = () => {
    if (isPlaying) {
      setUserMutedExplicitly(true);
      stopAudio();
    } else {
      setUserMutedExplicitly(false);
      void startAudio();
    }
  };

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-label={isPlaying ? "Mute gallery chamber music" : "Play gallery chamber music"}
      aria-pressed={isPlaying}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#B49A70]/45 bg-[#24221F]/88 px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#E9DFC9] uppercase shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#B49A70] hover:bg-[#24221F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A70]"
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-[#B49A70]" />
          <span className="hidden sm:inline">Chamber Music · On</span>
          <span className="sm:hidden">Sound On</span>
          <span className="flex h-2 w-2 items-center justify-center">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B49A70]" />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#B49A70]/75" />
          <span className="hidden sm:inline">Chamber Music · Muted</span>
          <span className="sm:hidden">Sound Off</span>
        </>
      )}
    </button>
  );
}
