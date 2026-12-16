import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function MusicControl() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(weddingConfig.music.enabledByDefault);
  const hasSource = Boolean(weddingConfig.music.audioSrc);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  if (!hasSource) return null;

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.volume = 0.45;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingConfig.music.audioSrc}
        loop
        preload="none"
      />
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={playing ? "Mute wedding music" : "Play wedding music"}
        className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-peshwa-gold/50 bg-peshwa-plum/90 text-peshwa-gold shadow-lg backdrop-blur-md transition-transform hover:scale-105"
      >
        {playing ? (
          <Volume2 className="h-5 w-5" />
        ) : (
          <VolumeX className="h-5 w-5" />
        )}
      </button>
    </>
  );
}
