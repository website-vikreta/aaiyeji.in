"use client";

import { Volume2, VolumeX } from "lucide-react";
import { INVITE_CONFIG, type Lang } from "@/content/invite.config";

interface MusicToggleProps {
  lang: Lang;
  visible: boolean;
  hasAudio: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  onToggle: () => void;
}

export function MusicToggle({
  lang,
  visible,
  hasAudio,
  isPlaying,
  isMuted,
  onToggle,
}: MusicToggleProps) {
  if (!visible || !hasAudio) return null;

  const labels = INVITE_CONFIG.locales[lang].music;
  const active = isPlaying && !isMuted;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={active ? labels.muteLabel : labels.unmuteLabel}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex h-11 w-11 items-center justify-center rounded-full border border-puneri-gold/60 bg-puneri-surface/80 text-puneri-gold shadow-[0_6px_20px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puneri-gold"
    >
      {active ? (
        <Volume2 className="h-5 w-5" />
      ) : (
        <VolumeX className="h-5 w-5" />
      )}
    </button>
  );
}
