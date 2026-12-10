import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const gainRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const startAmbientChime = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 1.2);
    masterGain.connect(ctx.destination);

    // Gentle Raag Yaman-inspired warm pentatonic chime notes (Sa Ga Pa Dha Ni)
    const freqs = [261.63, 329.63, 392.0, 440.0, 493.88, 523.25];
    let step = 0;

    const playNote = () => {
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freqs[step % freqs.length], now);
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.35, now + 0.4);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
      osc.connect(noteGain);
      noteGain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 3.3);
      step += 1;
    };

    playNote();
    timerRef.current = setInterval(playNote, 2400);
    audioCtxRef.current = ctx;
    gainRef.current = masterGain;
  };

  const toggleMusic = () => {
    if (!playing) {
      startAmbientChime();
      setPlaying(true);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      setPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      title={playing ? 'Mute ambient music' : 'Play ambient music'}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ivory/90 backdrop-blur-md border border-gold/60 text-burgundy shadow-lg hover:bg-burgundy hover:text-ivory transition-colors"
    >
      {playing ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      <span className="font-sans text-[11px] tracking-[0.18em] uppercase hidden sm:inline">
        {playing ? 'Sound On' : 'Music'}
      </span>
    </button>
  );
}
