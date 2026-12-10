"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { INVITE_CONFIG, type Lang } from "@/content/invite.config";
import { Gate } from "@/components/Gate";
import { Hero } from "@/components/Hero";
import { Blessing } from "@/components/Blessing";
import { Events } from "@/components/Events";
import { Message } from "@/components/Message";
import { JoinUs } from "@/components/JoinUs";
import { ThankYou } from "@/components/ThankYou";
import { LangToggle } from "@/components/LangToggle";
import { MusicToggle } from "@/components/MusicToggle";
import { MarigoldPetals } from "@/components/MarigoldPetals";

interface InviteShellProps {
  lang: Lang;
}

export function InviteShell({ lang }: InviteShellProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [gateOpened, setGateOpened] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const fontClass = lang === "mr" ? "font-serifMr" : "font-serifEn";

  useEffect(() => {
    document.documentElement.lang = lang;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [lang]);

  useEffect(() => {
    if (!INVITE_CONFIG.audio.src) return;
    let active = true;
    fetch(INVITE_CONFIG.audio.src, { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) setHasAudio(true);
      })
      .catch(() => {
        if (active) setHasAudio(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onVis = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden && !audio.paused) {
        audio.pause();
        setIsPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const handleStartMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !hasAudio) return;
    audio.volume = INVITE_CONFIG.audio.volume;
    audio.muted = false;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setIsMuted(false);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [hasAudio]);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !hasAudio) return;

    if (!isPlaying) {
      audio.volume = INVITE_CONFIG.audio.volume;
      audio.muted = false;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
        })
        .catch(() => {});
      return;
    }

    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [hasAudio, isMuted, isPlaying]);

  return (
    <div
      lang={lang}
      className={`paithani-backdrop relative min-h-[100dvh] w-full ${fontClass}`}
    >
      {hasAudio && (
        <audio
          ref={audioRef}
          src={INVITE_CONFIG.audio.src}
          loop
          preload="none"
        />
      )}

      <LangToggle lang={lang} />
      <MusicToggle
        lang={lang}
        visible={gateOpened}
        hasAudio={hasAudio}
        isPlaying={isPlaying}
        isMuted={isMuted}
        onToggle={handleToggleMusic}
      />

      <main className="relative mx-auto min-h-[100dvh] w-full max-w-[480px] bg-puneri-bg shadow-[0_0_80px_rgba(0,0,0,0.9)] sm:border-x sm:border-puneri-gold/20">
        <Gate
          lang={lang}
          onStartMusic={handleStartMusic}
          onOpened={() => setGateOpened(true)}
        />
        <MarigoldPetals />
        <Hero lang={lang} gateOpened={gateOpened} />
        <Blessing lang={lang} />
        <Events lang={lang} />
        <Message lang={lang} />
        <JoinUs lang={lang} />
        <ThankYou lang={lang} />
      </main>
    </div>
  );
}
