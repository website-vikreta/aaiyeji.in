'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '@/data/wedding';

interface AudioControllerProps {
  started: boolean;
  muted: boolean;
  onToggleMute: () => void;
}

export default function AudioController({
  started,
  muted,
  onToggleMute,
}: AudioControllerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hasAudio, setHasAudio] = useState(false);
  const mutedRef = useRef(muted);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    const src = weddingConfig.audioPath;
    if (!src) return;
    let active = true;
    fetch(src, { method: 'HEAD' })
      .then((res) => {
        if (active && res.ok) setHasAudio(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!started || !hasAudio) return;
    const audio = new Audio(weddingConfig.audioPath);
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;

    audio.play().catch(() => {
      // Silently ignore if /audio/song.mp3 is not added yet
    });

    let vol = 0;
    const fadeTimer = setInterval(() => {
      vol = Math.min(0.65, vol + 0.05);
      if (audioRef.current) audioRef.current.volume = mutedRef.current ? 0 : vol;
      if (vol >= 0.65) clearInterval(fadeTimer);
    }, 115);

    return () => {
      clearInterval(fadeTimer);
      audio.pause();
      audioRef.current = null;
    };
  }, [started, hasAudio]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
      audioRef.current.volume = muted ? 0 : 0.65;
    }
  }, [muted]);

  if (!started || !hasAudio) return null;

  return (
    <button
      type="button"
      onClick={onToggleMute}
      aria-label={muted ? 'Unmute wedding music' : 'Mute wedding music'}
      className="fixed bottom-5 right-5 z-50 w-10 h-10 rounded-full bg-cream/90 border border-gold/70 text-plum flex items-center justify-center shadow-lg hover:bg-plum hover:text-cream transition-colors"
    >
      {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
    </button>
  );
}
