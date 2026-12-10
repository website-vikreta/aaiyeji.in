"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Volume2, VolumeX } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";

export interface FloatingMusicHandle {
  startWithFade: () => void;
}

const STORAGE_KEY = "aaiyeji9-music-muted";

export const FloatingMusic = forwardRef<FloatingMusicHandle>(
  function FloatingMusic(_, ref) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const fadeTimerRef = useRef<number | null>(null);
    const [hasAudioFile, setHasAudioFile] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
      let active = true;
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "true") {
        setIsMuted(true);
      }

      if (!SITE_CONFIG.music.audioSrc) return;

      fetch(SITE_CONFIG.music.audioSrc, { method: "HEAD" })
        .then((res) => {
          if (active && res.ok) {
            setHasAudioFile(true);
          }
        })
        .catch(() => {
          if (active) setHasAudioFile(false);
        });

      return () => {
        active = false;
      };
    }, []);

    const fadeVolumeIn = useCallback((audio: HTMLAudioElement) => {
      if (fadeTimerRef.current) {
        window.clearInterval(fadeTimerRef.current);
      }
      audio.volume = 0;
      const target = 0.5;
      const steps = 20;
      const intervalMs = 2000 / steps;
      let currentStep = 0;

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        const nextVol = Math.min(target, (currentStep / steps) * target);
        audio.volume = nextVol;
        if (currentStep >= steps && fadeTimerRef.current) {
          window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
      }, intervalMs);
    }, []);

    const startWithFade = useCallback(() => {
      const audio = audioRef.current;
      if (!audio || !hasAudioFile) return;

      const savedMuted = window.localStorage.getItem(STORAGE_KEY) === "true";
      audio.muted = savedMuted;
      setIsMuted(savedMuted);

      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          if (!savedMuted) {
            fadeVolumeIn(audio);
          }
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }, [fadeVolumeIn, hasAudioFile]);

    useImperativeHandle(ref, () => ({ startWithFade }), [startWithFade]);

    useEffect(() => {
      const onVisibilityChange = () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (document.hidden) {
          audio.pause();
          setIsPlaying(false);
        }
      };

      document.addEventListener("visibilitychange", onVisibilityChange);
      return () => {
        document.removeEventListener("visibilitychange", onVisibilityChange);
        if (fadeTimerRef.current) {
          window.clearInterval(fadeTimerRef.current);
        }
      };
    }, []);

    const toggleMute = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (!isPlaying) {
        const nextMuted = false;
        setIsMuted(nextMuted);
        window.localStorage.setItem(STORAGE_KEY, "false");
        audio.muted = false;
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            fadeVolumeIn(audio);
          })
          .catch(() => {});
        return;
      }

      const nextMuted = !isMuted;
      audio.muted = nextMuted;
      setIsMuted(nextMuted);
      window.localStorage.setItem(STORAGE_KEY, String(nextMuted));
    };

    if (!hasAudioFile) {
      return null;
    }

    return (
      <>
        <audio
          ref={audioRef}
          src={SITE_CONFIG.music.audioSrc}
          loop
          preload="none"
        />
        <button
          type="button"
          onClick={toggleMute}
          aria-label={
            isMuted || !isPlaying
              ? `Play ${SITE_CONFIG.music.title}`
              : `Mute ${SITE_CONFIG.music.title}`
          }
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-cinema-gold bg-cinema-black/90 text-cinema-gold shadow-[0_4px_20px_rgba(0,0,0,0.75)] backdrop-blur-sm"
        >
          {isPlaying && !isMuted && (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full border border-cinema-gold/50"
            />
          )}
          {isMuted || !isPlaying ? (
            <VolumeX className="h-5 w-5" />
          ) : (
            <Volume2 className="h-5 w-5" />
          )}
        </button>
      </>
    );
  }
);
