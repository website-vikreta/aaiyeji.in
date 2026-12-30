import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  isWeddingAudioMuted,
  subscribeWeddingAudioMute,
  toggleWeddingAudioMute,
} from '../../utils/weddingAudio';

/**
 * Discreet floating royal mute/unmute control covering the entire wedding audio
 * experience (envelope Reel intro + padharo main segment) without pausing or
 * restarting playback.
 */
export default function MusicMuteButton({ language = 'hi' }) {
  const isHi = language === 'hi';
  const [muted, setMuted] = useState(() => isWeddingAudioMuted());

  useEffect(() => {
    setMuted(isWeddingAudioMuted());
    return subscribeWeddingAudioMute(setMuted);
  }, []);

  const label = muted
    ? isHi
      ? 'संगीत चालू करें'
      : 'Unmute music'
    : isHi
      ? 'संगीत बंद करें'
      : 'Mute music';

  return (
    <button
      type="button"
      className={`vi-mute-btn ${muted ? 'is-muted' : ''}`}
      onClick={() => toggleWeddingAudioMute()}
      aria-label={label}
      aria-pressed={muted}
      title={label}
    >
      {muted ? <VolumeX size={18} strokeWidth={1.9} /> : <Volume2 size={18} strokeWidth={1.9} />}
    </button>
  );
}
