'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import { SITE_CONTENT } from '@/../content/site';

interface FloatingMusicProps {
  triggerStart: boolean;
}

export default function FloatingMusic({ triggerStart }: FloatingMusicProps) {
  const [hasAudioFile, setHasAudioFile] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem('aaiyeji7_muted') === 'true';
    setMuted(saved);

    if (!SITE_CONTENT.music.src) return;

    fetch(SITE_CONTENT.music.src, { method: 'HEAD' })
      .then((res) => {
        if (res.ok) {
          setHasAudioFile(true);
          const audio = new Audio(SITE_CONTENT.music.src);
          audio.loop = true;
          audio.volume = 0;
          audioRef.current = audio;
        }
      })
      .catch(() => {
        setHasAudioFile(false);
      });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!triggerStart || !hasAudioFile || !audioRef.current || muted) return;
    const audio = audioRef.current;
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setPlaying(true);
        gsap.to(audio, { volume: SITE_CONTENT.music.volume, duration: 2 });
      })
      .catch(() => setPlaying(false));
  }, [triggerStart, hasAudioFile, muted]);

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        audio.pause();
        setPlaying(false);
      } else if (triggerStart && !muted && hasAudioFile) {
        audio
          .play()
          .then(() => setPlaying(true))
          .catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [triggerStart, muted, hasAudioFile]);

  // Hide button cleanly if /audio/song.mp3 is missing
  if (!hasAudioFile) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !muted;
    setMuted(nextMuted);
    sessionStorage.setItem('aaiyeji7_muted', String(nextMuted));

    if (nextMuted) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setPlaying(true);
          gsap.to(audio, { volume: SITE_CONTENT.music.volume, duration: 2 });
        })
        .catch(() => {});
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? `Mute ${SITE_CONTENT.music.title}` : `Play ${SITE_CONTENT.music.title}`}
      aria-pressed={playing}
      className="fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-40 w-12 h-12 rounded-full border border-[#D4A537] bg-[#3A0A14]/90 text-[#D4A537] flex items-center justify-center shadow-lg"
    >
      {playing && (
        <span className="absolute -inset-1 rounded-full border border-[#D4A537] animate-ping opacity-60 pointer-events-none" />
      )}
      {playing ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
    </button>
  );
}
