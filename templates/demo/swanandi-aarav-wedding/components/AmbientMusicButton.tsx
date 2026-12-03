"use client";

import React, { useEffect, useRef } from "react";

interface Props {
  playing: boolean;
  onToggle: () => void;
  visible: boolean;
}

/**
 * Self-contained Raag Yaman gentle santoor/tanpura Web Audio synthesizer
 * so wedding ambience plays reliably with zero external audio assets.
 */
export default function AmbientMusicButton({ playing, onToggle, visible }: Props) {
  const ctxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (!playing) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.25);
      }
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    if (!gainRef.current) {
      const master = ctx.createGain();
      master.gain.value = 0.08;
      master.connect(ctx.destination);
      gainRef.current = master;
    } else {
      gainRef.current.gain.setTargetAtTime(0.08, ctx.currentTime, 0.35);
    }

    // Raag Yaman notes (Sa, Re, Ga, Ma#, Pa, Dha, Ni, Sa')
    const notes = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25];
    const pattern = [0, 2, 4, 6, 7, 4, 2, 1, 2, 4, 3, 2, 0];
    let step = 0;

    const pluckNote = () => {
      if (!ctxRef.current || !gainRef.current) return;
      const now = ctxRef.current.currentTime;
      const osc = ctxRef.current.createOscillator();
      const noteGain = ctxRef.current.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(notes[pattern[step % pattern.length]], now);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.35, now + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);

      osc.connect(noteGain);
      noteGain.connect(gainRef.current);

      osc.start(now);
      osc.stop(now + 1.5);
      step += 1;
    };

    pluckNote();
    intervalRef.current = setInterval(pluckNote, 950);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [playing]);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Pause wedding music" : "Play wedding music"}
      aria-pressed={playing}
      className={`music-fab ${playing ? "playing" : ""} ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
      }`}
    >
      <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none">
        <path
          d="M10 16.5V5.2l9-1.8v11.3"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="7.6" cy="17.1" rx="2.6" ry="2.1" fill="currentColor" />
        <ellipse cx="16.6" cy="15.3" rx="2.6" ry="2.1" fill="currentColor" />
        {!playing && (
          <line
            x1="4"
            y1="4"
            x2="20"
            y2="20"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}
      </svg>
    </button>
  );
}
