import { useCallback, useEffect, useRef, useState } from 'react';
import { wedding } from '../config/wedding';

/**
 * Ambient music: uses an optional configured audio URL, otherwise creates a gentle
 * Web Audio drone (tanpura-like) + soft bell tones. Starts ONLY after a user gesture.
 */
export function useAmbientAudio() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false); // user has interacted / primed
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ stop: () => void } | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  const stopNodes = useCallback(() => {
    nodesRef.current?.stop();
    nodesRef.current = null;
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
  }, []);

  const startAmbient = useCallback(async () => {
    if (wedding.audioUrl) {
      if (!audioElRef.current) {
        const a = new Audio(wedding.audioUrl);
        a.loop = true;
        a.volume = 0.55;
        a.preload = 'auto';
        audioElRef.current = a;
      }
      try { await audioElRef.current.play(); } catch { /* autoplay blocked until gesture */ }
      return;
    }
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!ctxRef.current) ctxRef.current = new Ctx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') await ctx.resume();
    if (nodesRef.current) return;

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    // gentle fade in
    master.gain.setTargetAtTime(0.11, ctx.currentTime, 1.2);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1800;
    filter.Q.value = 0.4;
    filter.connect(master);

    const makeOsc = (freq: number, type: OscillatorType, gain: number, detune = 0) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.value = freq;
      o.detune.value = detune;
      g.gain.value = gain;
      o.connect(g).connect(filter);
      o.start();
      return { o, g };
    };

    // warm drone (D-ish / Sa-Pa feel), very soft
    const oscs = [
      makeOsc(146.83, 'sine', 0.22),      // D3
      makeOsc(220.0, 'sine', 0.16),       // A3
      makeOsc(293.66, 'sine', 0.07),      // D4
      makeOsc(146.83, 'triangle', 0.02, -6),
      makeOsc(220.0, 'triangle', 0.015, 5),
    ];

    // slow shimmer LFO on filter
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();

    // occasional soft bell
    const bellTimer = window.setInterval(() => {
      if (ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(880, t);
      o.frequency.exponentialRampToValueAtTime(660, t + 1.8);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
      o.connect(g).connect(filter);
      o.start(t);
      o.stop(t + 2.5);
    }, 6500);

    nodesRef.current = {
      stop: () => {
        window.clearInterval(bellTimer);
        try { master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15); } catch {}
        setTimeout(() => {
          try { lfo.stop(); } catch {}
          oscs.forEach(({ o }) => { try { o.stop(); } catch {} });
        }, 500);
      },
    };
  }, []);

  const prime = useCallback(async () => {
    setReady(true);
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (enabled) startAmbient();
    else stopNodes();
  }, [enabled, ready, startAmbient, stopNodes]);

  useEffect(() => () => { stopNodes(); ctxRef.current?.close().catch(() => {}); }, [stopNodes]);

  const toggle = useCallback(() => setEnabled((v) => !v), []);
  return { enabled, ready, prime, toggle, setEnabled };
}

export function chime() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(988, t);
    o.frequency.exponentialRampToValueAtTime(1318, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.08, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.9);
    setTimeout(() => ctx.close().catch(() => {}), 1200);
  } catch { /* no audio */ }
}

export function sparkleSound() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const t = ctx.currentTime;
    [1760, 2093, 2637].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + i * 0.05);
      g.gain.exponentialRampToValueAtTime(0.03, t + i * 0.05 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.05 + 0.35);
      o.connect(g).connect(ctx.destination);
      o.start(t + i * 0.05);
      o.stop(t + i * 0.05 + 0.4);
    });
    setTimeout(() => ctx.close().catch(() => {}), 1000);
  } catch { /* no audio */ }
}
