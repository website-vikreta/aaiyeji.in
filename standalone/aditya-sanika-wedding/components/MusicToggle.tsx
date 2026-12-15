"use client";

import { Icon } from "@/components/Ornaments";

export default function MusicToggle({
  playing,
  supported,
  onToggle,
}: {
  playing: boolean;
  supported: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={`music-toggle ${playing ? "is-playing" : ""}`}
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? "Pause the invitation music" : "Play the invitation music"}
      title={supported ? (playing ? "Pause music" : "Play music") : "Audio is not supported"}
      disabled={!supported}
    >
      <span className="music-toggle__ring" aria-hidden="true" />
      <span className="music-toggle__bars" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <Icon name="music" size={17} className="music-toggle__note" />
    </button>
  );
}
