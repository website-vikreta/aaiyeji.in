import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Language } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './BackgroundMusic.module.css';

export interface BackgroundMusicHandle {
  startPlayback: () => void;
}

interface BackgroundMusicProps {
  lang: Language;
  visible: boolean;
}

const TARGET_VOLUME = 0.63;

/**
 * Ambient Radha-Krishna background music controller.
 * Starts seamlessly on the user's peacock-feather opening tap (compliant with
 * mobile autoplay policies), fades volume in gently, pauses when tab is hidden,
 * and offers a minimal translucent cobalt toggle pill.
 */
export const BackgroundMusic = forwardRef<BackgroundMusicHandle, BackgroundMusicProps>(
  ({ lang, visible }, ref) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const fadeTimerRef = useRef<number | null>(null);
    const userPausedRef = useRef(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const clearFade = () => {
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };

    const fadeVolumeTo = (audio: HTMLAudioElement, target: number, durationMs = 1300) => {
      clearFade();
      const startVol = audio.volume;
      const steps = 22;
      const stepTime = Math.max(25, Math.round(durationMs / steps));
      let currentStep = 0;

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        const progress = Math.min(1, currentStep / steps);
        audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * progress));
        if (progress >= 1) {
          clearFade();
        }
      }, stepTime);
    };

    const startPlayback = () => {
      const audio = audioRef.current;
      if (!audio) return;
      userPausedRef.current = false;
      audio.volume = 0.04;
      const playPromise = audio.play();
      if (playPromise) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            fadeVolumeTo(audio, TARGET_VOLUME, 1400);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    };

    useImperativeHandle(ref, () => ({
      startPlayback,
    }));

    const handleToggle = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (isPlaying && !audio.paused) {
        userPausedRef.current = true;
        clearFade();
        audio.pause();
        setIsPlaying(false);
      } else {
        userPausedRef.current = false;
        audio.volume = TARGET_VOLUME;
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    useEffect(() => {
      const onVisibilityChange = () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (document.hidden) {
          if (!audio.paused) {
            clearFade();
            audio.pause();
          }
        } else if (!userPausedRef.current && visible && isPlaying) {
          audio.volume = TARGET_VOLUME;
          audio.play().catch(() => {});
        }
      };

      document.addEventListener('visibilitychange', onVisibilityChange);
      return () => {
        document.removeEventListener('visibilitychange', onVisibilityChange);
        clearFade();
      };
    }, [visible, isPlaying]);

    const ariaLabel = isPlaying
      ? lang === 'mr'
        ? 'पार्श्वसंगीत बंद करा'
        : 'Mute background music'
      : lang === 'mr'
        ? 'पार्श्वसंगीत सुरू करा'
        : 'Play background music';

    return (
      <>
        <audio
          ref={audioRef}
          src={MASTER_ASSETS.backgroundMusic}
          loop
          preload="metadata"
          playsInline
        />

        {visible && (
          <button
            type="button"
            onClick={handleToggle}
            className={`${styles.toggleBtn} ${isPlaying ? styles.playing : ''}`}
            aria-label={ariaLabel}
            aria-pressed={isPlaying}
            title={ariaLabel}
          >
            {isPlaying ? (
              <span className={styles.barsWrap} aria-hidden="true">
                <span className={styles.bar} />
                <span className={styles.bar} />
                <span className={styles.bar} />
              </span>
            ) : (
              <VolumeX size={18} strokeWidth={2} aria-hidden="true" />
            )}
            <span className={styles.srOnly}>
              {isPlaying ? (
                <Volume2 size={14} aria-hidden="true" />
              ) : null}
              {ariaLabel}
            </span>
          </button>
        )}
      </>
    );
  }
);

BackgroundMusic.displayName = 'BackgroundMusic';
