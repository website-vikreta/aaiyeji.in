'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, Share2, Volume2, VolumeX, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PalaceControls() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [copied, setCopied] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!isPlaying) {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioCtx();
          const masterGain = ctx.createGain();
          masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
          masterGain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 1.5);
          masterGain.connect(ctx.destination);

          // Warm tanpura-inspired fifth harmonic drone (Sa - Pa - Sa)
          const freqs = [130.81, 196.0, 261.63];
          freqs.forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const oscGain = ctx.createGain();
            osc.type = idx === 1 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(f, ctx.currentTime);
            oscGain.gain.setValueAtTime(idx === 0 ? 0.45 : 0.25, ctx.currentTime);
            osc.connect(oscGain);
            oscGain.connect(masterGain);
            osc.start();
          });

          audioCtxRef.current = ctx;
          gainRef.current = masterGain;
        } else {
          audioCtxRef.current.resume();
          if (gainRef.current) {
            gainRef.current.gain.setTargetAtTime(0.06, audioCtxRef.current.currentTime, 0.4);
          }
        }
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      if (audioCtxRef.current && gainRef.current) {
        gainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.3);
      }
      setIsPlaying(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Aarohi & Arjun — 11 October 2026 | Royal Heritage Wedding',
      text: 'Together with their families, Aarohi & Arjun invite you to celebrate their wedding in Jaipur.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share unavailable; fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="px-3 py-1.5 bg-[#401313] border border-[#C9A45C]/60 text-[#F5EAD5] font-sans text-[11px] tracking-[0.14em] uppercase shadow-lg"
          >
            Invitation link copied
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share wedding invitation"
          title="Share invitation"
          className="w-10 h-10 flex items-center justify-center bg-[#291010]/90 border border-[#C9A45C]/55 text-[#E5C994] hover:bg-[#401313] hover:border-[#C9A45C] transition-colors shadow-lg backdrop-blur-sm"
        >
          {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Mute heritage music' : 'Play heritage music'}
          title={isPlaying ? 'Mute music' : 'Play ambient tanpura'}
          className="w-10 h-10 flex items-center justify-center bg-[#291010]/90 border border-[#C9A45C]/55 text-[#E5C994] hover:bg-[#401313] hover:border-[#C9A45C] transition-colors shadow-lg backdrop-blur-sm"
        >
          {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              title="Return to palace entrance"
              className="w-10 h-10 flex items-center justify-center bg-[#401313]/95 border border-[#C9A45C]/70 text-[#E5C994] hover:bg-[#C9A45C] hover:text-[#291010] transition-colors shadow-lg"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
