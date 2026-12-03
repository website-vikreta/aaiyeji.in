'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SECTIONS = [
  { id: 'postcard-hero', label: 'Postcard' },
  { id: 'travel-journal', label: 'Journal' },
  { id: 'jaipur-itinerary', label: 'Itinerary' },
  { id: 'jaipur-city', label: 'Jaipur' },
  { id: 'film-gallery', label: 'Film' },
  { id: 'travel-ticket', label: 'Ticket' },
  { id: 'rsvp', label: 'RSVP' },
  { id: 'last-postcard', label: 'Closing' },
];

export default function FloatingNavAndAudio() {
  const [playing, setPlaying] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [activeId, setActiveId] = useState('postcard-hero');
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 500);
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= 240) {
          setActiveId(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const toggleMusic = () => {
    if (!playing) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioCtx();
          const master = ctx.createGain();
          master.gain.setValueAtTime(0.001, ctx.currentTime);
          master.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 1.4);
          master.connect(ctx.destination);

          [174.61, 261.63, 349.23].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = i === 1 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            g.gain.setValueAtTime(i === 0 ? 0.45 : 0.22, ctx.currentTime);
            osc.connect(g);
            g.connect(master);
            osc.start();
          });
          audioCtxRef.current = ctx;
          gainRef.current = master;
        } else {
          audioCtxRef.current.resume();
          gainRef.current?.gain.setTargetAtTime(0.055, audioCtxRef.current.currentTime, 0.3);
        }
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      if (audioCtxRef.current && gainRef.current) {
        gainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.25);
      }
      setPlaying(false);
    }
  };

  return (
    <>
      <nav
        aria-label="Section navigation"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-2.5"
      >
        {SECTIONS.map((s) => {
          const active = activeId === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              title={s.label}
              aria-label={`Jump to ${s.label}`}
              className="group flex items-center justify-end gap-2"
            >
              <span className="opacity-0 group-hover:opacity-100 transition-opacity font-sans text-[9px] tracking-[0.2em] uppercase text-[#354B3A] bg-[#FFF5ED]/90 px-2 py-0.5 border border-[#C5A36A]/40">
                {s.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  active
                    ? 'w-2.5 h-2.5 bg-[#A76B78] ring-2 ring-[#C5A36A]/50'
                    : 'w-1.5 h-1.5 bg-[#71866A]/50 group-hover:bg-[#354B3A]'
                }`}
              />
            </a>
          );
        })}
      </nav>

      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={playing ? 'Mute background music' : 'Play background music'}
          title={playing ? 'Mute ambient sitar' : 'Play ambient sitar'}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-[#FFF5ED]/90 border border-[#C5A36A]/70 text-[#354B3A] hover:bg-[#F4D9DC] transition-colors shadow-md backdrop-blur-sm"
        >
          {playing ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              title="Back to top"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#354B3A] text-[#FFF5ED] hover:bg-[#A76B78] transition-colors shadow-md"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
