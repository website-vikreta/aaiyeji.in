import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function MusicControl() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(weddingConfig.music.enabledByDefault);

  useEffect(() => {
    const onVis = () => {
      if (document.hidden && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (!weddingConfig.music.audioSrc) return null;

  const toggle = () => {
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
      <audio ref={audioRef} src={weddingConfig.music.audioSrc} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Mute background music" : "Play background music"}
        className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-obsidian/85 text-champagne shadow-lg backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
      >
        {playing ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>
    </>
  );
}
