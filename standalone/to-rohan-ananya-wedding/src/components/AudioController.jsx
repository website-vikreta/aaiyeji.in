import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// Gentle Hirajoshi pentatonic scale frequencies (D4, Eb4, G4, A4, Bb4, D5)
const HIRAJOSHI_NOTES = [293.66, 311.13, 392.0, 440.0, 466.16, 587.33];

export default function AudioController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);

  const playPluck = (freq) => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq * 0.5, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 3.2);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.18, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);

    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(master);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + 3.7);
    subOsc.stop(now + 3.7);
  };

  const startAmbience = async () => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.22, ctx.currentTime);
      master.connect(ctx.destination);
      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    if (ctxRef.current.state === 'suspended') {
      await ctxRef.current.resume();
    }

    let step = 0;
    const pattern = [0, 2, 3, 5, 4, 2, 1, 0];
    playPluck(HIRAJOSHI_NOTES[pattern[step % pattern.length]]);

    timerRef.current = window.setInterval(() => {
      step += 1;
      const noteIdx = pattern[step % pattern.length];
      playPluck(HIRAJOSHI_NOTES[noteIdx]);
    }, 2400);

    setIsPlaying(true);
  };

  const stopAmbience = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current && ctxRef.current.state === 'running') {
      ctxRef.current.suspend();
    }
    setIsPlaying(false);
  };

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
      stopAmbience();
    } else {
      startAmbience().catch(() => setIsPlaying(false));
    }
  };

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-label={isPlaying ? 'Pause ambient Japanese koto sound' : 'Play ambient Japanese koto sound'}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full border border-[#c6a769]/40 bg-[#14110f]/95 px-4 py-2.5 text-xs tracking-[0.18em] text-[#f4efe6] shadow-2xl transition-colors hover:border-[#c6a769] hover:bg-[#1f1a17]"
    >
      {isPlaying ? (
        <Volume2 className="h-4 w-4 text-[#c6a769]" />
      ) : (
        <VolumeX className="h-4 w-4 text-[#7d7972]" />
      )}
      <span className="hidden uppercase sm:inline">
        {isPlaying ? 'Koto Sound · On' : 'Koto Sound · Off'}
      </span>
    </button>
  );
}
