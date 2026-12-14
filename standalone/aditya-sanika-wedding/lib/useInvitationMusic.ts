"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type AudioGraph = {
  context: AudioContext;
  master: GainNode;
  droneGain: GainNode;
  reverb: ConvolverNode;
  reverbGain: GainNode;
  timers: number[];
};

const SA = 146.83;
const PA = 220;
const SA_HIGH = 293.66;

function makeImpulse(context: AudioContext, seconds = 3.4): AudioBuffer {
  const length = Math.floor(context.sampleRate * seconds);
  const buffer = context.createBuffer(2, length, context.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      const decay = Math.pow(1 - i / length, 2.6);
      data[i] = (Math.random() * 2 - 1) * decay;
    }
  }
  return buffer;
}

function pluck(
  graph: AudioGraph,
  frequency: number,
  when: number,
  volume = 0.035,
  length = 3.2,
): void {
  const { context, droneGain, reverbGain, reverb } = graph;
  const oscillator = context.createOscillator();
  const overtone = context.createOscillator();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();
  const send = context.createGain();

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(frequency, when);
  overtone.type = "sine";
  overtone.frequency.setValueAtTime(frequency * 2.01, when);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1800, when);
  filter.Q.value = 0.7;

  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(volume, when + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + length);

  send.gain.value = 0.55;

  oscillator.connect(filter);
  overtone.connect(filter);
  filter.connect(gain);
  gain.connect(droneGain);
  gain.connect(send);
  send.connect(reverb);
  reverb.connect(reverbGain);
  reverbGain.connect(graph.master);

  oscillator.start(when);
  overtone.start(when);
  oscillator.stop(when + length + 0.1);
  overtone.stop(when + length + 0.1);
}

function bell(graph: AudioGraph, frequency: number, when: number): void {
  const { context, master } = graph;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, when);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.022, when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 4.5);
  oscillator.connect(gain);
  gain.connect(master);
  oscillator.start(when);
  oscillator.stop(when + 4.6);
}

function buildGraph(): AudioGraph {
  const AudioCtor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtor) throw new Error("Web Audio is not supported");

  const context = new AudioCtor();
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);

  const reverb = context.createConvolver();
  reverb.buffer = makeImpulse(context);
  const reverbGain = context.createGain();
  reverbGain.gain.value = 0.26;

  const droneGain = context.createGain();
  droneGain.gain.value = 0.5;
  const lowpass = context.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 1300;
  lowpass.Q.value = 0.4;
  droneGain.connect(lowpass);
  lowpass.connect(master);

  // A soft, breathing tanpura bed.
  const droneFrequencies = [SA / 2, SA, PA, SA_HIGH];
  droneFrequencies.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const lfo = context.createOscillator();
    const lfoGain = context.createGain();

    oscillator.type = index === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    oscillator.detune.value = index % 2 === 0 ? -4 : 4;
    gain.gain.value = index === 0 ? 0.024 : 0.012;

    lfo.type = "sine";
    lfo.frequency.value = 0.045 + index * 0.017;
    lfoGain.gain.value = 0.005;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);

    oscillator.connect(gain);
    gain.connect(droneGain);
    oscillator.start();
    lfo.start();
  });

  const graph: AudioGraph = {
    context,
    master,
    droneGain,
    reverb,
    reverbGain,
    timers: [],
  };

  const pluckPattern = [SA, PA, SA_HIGH, SA, PA / 2];
  let step = 0;
  const pluckLoop = () => {
    if (graph.context.state !== "running") return;
    const now = graph.context.currentTime + 0.05;
    pluck(graph, pluckPattern[step % pluckPattern.length], now, 0.028, 4);
    step += 1;
  };
  graph.timers.push(window.setInterval(pluckLoop, 1550));

  const bellPattern = [587.33, 659.25, 739.99, 880, 987.77];
  const bellLoop = () => {
    if (graph.context.state !== "running") return;
    const note = bellPattern[Math.floor(Math.random() * bellPattern.length)];
    bell(graph, note, graph.context.currentTime + 0.1);
  };
  graph.timers.push(window.setInterval(bellLoop, 7400));

  return graph;
}

export function useInvitationMusic() {
  const graphRef = useRef<AudioGraph | null>(null);
  const fadingRef = useRef<number | null>(null);
  const mutedByUserRef = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [supported, setSupported] = useState(true);

  const ensureGraph = useCallback(() => {
    if (graphRef.current) return graphRef.current;
    try {
      const graph = buildGraph();
      graphRef.current = graph;
      return graph;
    } catch {
      setSupported(false);
      return null;
    }
  }, []);

  const fadeTo = useCallback((target: number, duration = 2.8) => {
    const graph = graphRef.current;
    if (!graph) return;
    if (fadingRef.current) cancelAnimationFrame(fadingRef.current);
    const now = graph.context.currentTime;
    const from = graph.master.gain.value;
    graph.master.gain.cancelScheduledValues(now);
    graph.master.gain.setValueAtTime(from, now);
    graph.master.gain.linearRampToValueAtTime(target, now + duration);
  }, []);

  /** Call inside the first pointerdown/keydown gesture to unlock mobile audio. */
  const prime = useCallback(() => {
    const graph = ensureGraph();
    if (!graph) return;
    if (graph.context.state === "suspended") {
      void graph.context.resume();
    }
  }, [ensureGraph]);

  const open = useCallback(() => {
    const graph = ensureGraph();
    if (!graph) return;
    void graph.context.resume();
    if (mutedByUserRef.current) return;
    setEnabled(true);
    setPlaying(true);
    fadeTo(0.22, 4.5);
  }, [ensureGraph, fadeTo]);

  const toggle = useCallback(() => {
    const graph = ensureGraph();
    if (!graph) return;
    if (playing) {
      mutedByUserRef.current = true;
      fadeTo(0, 0.5);
      setPlaying(false);
      setEnabled(false);
      window.setTimeout(() => {
        if (graph.context.state === "running") {
          void graph.context.suspend();
        }
      }, 560);
    } else {
      mutedByUserRef.current = false;
      void graph.context.resume();
      fadeTo(0.22, 2);
      setPlaying(true);
      setEnabled(true);
    }
  }, [ensureGraph, fadeTo, playing]);

  useEffect(() => {
    const onVisibility = () => {
      const graph = graphRef.current;
      if (!graph) return;
      if (document.hidden) {
        void graph.context.suspend();
      } else if (playing) {
        void graph.context.resume();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [playing]);

  useEffect(() => {
    return () => {
      if (fadingRef.current) cancelAnimationFrame(fadingRef.current);
      const graph = graphRef.current;
      if (!graph) return;
      graph.timers.forEach((timer) => window.clearInterval(timer));
      void graph.context.close();
      graphRef.current = null;
    };
  }, []);

  return { enabled, playing, supported, prime, open, toggle };
}
