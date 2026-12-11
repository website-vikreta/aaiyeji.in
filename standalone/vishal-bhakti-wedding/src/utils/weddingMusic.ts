/**
 * Wedding music player for "Sar Sukhachi Shravani", starting cleanly at 1:54 (114s)
 * with a gentle volume fade-in and seamless looping back to 1:54.
 */
const AUDIO_SRC = `${import.meta.env.BASE_URL}audio/sar-sukhachi-shravani.mp3`;
const START_TIME_SECONDS = 114; // 1 min 54 sec
const TARGET_VOLUME = 0.6;

class WeddingMusicPlayer {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private isPlaying = false;
  private hasSeekedInitial = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;

    if (!this.audio) {
      const audio = new Audio(AUDIO_SRC);
      audio.preload = 'auto';
      audio.volume = 0;

      audio.addEventListener('loadedmetadata', () => {
        if (!this.hasSeekedInitial && audio.duration > START_TIME_SECONDS) {
          audio.currentTime = START_TIME_SECONDS;
          this.hasSeekedInitial = true;
        }
      });

      audio.addEventListener('ended', () => {
        if (!this.isPlaying) return;
        audio.currentTime = START_TIME_SECONDS;
        void audio.play();
      });

      this.audio = audio;
    }

    return this.audio;
  }

  private clearFade() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeIn(audio: HTMLAudioElement) {
    this.clearFade();
    audio.volume = 0.02;
    const stepMs = 60;
    const increment = TARGET_VOLUME / (1400 / stepMs);

    this.fadeTimer = window.setInterval(() => {
      if (!this.isPlaying) {
        this.clearFade();
        return;
      }
      const next = Math.min(TARGET_VOLUME, audio.volume + increment);
      audio.volume = next;
      if (next >= TARGET_VOLUME) {
        this.clearFade();
      }
    }, stepMs);
  }

  public start(): boolean {
    const audio = this.ensureAudio();
    if (!audio) return false;
    if (this.isPlaying) return true;

    try {
      if (!this.hasSeekedInitial && audio.readyState >= 1) {
        audio.currentTime = START_TIME_SECONDS;
        this.hasSeekedInitial = true;
      } else if (audio.currentTime < START_TIME_SECONDS) {
        // Set on play as well; loadedmetadata listener covers unbuffered Safari/iOS
        try {
          audio.currentTime = START_TIME_SECONDS;
        } catch {
          // Will seek in loadedmetadata
        }
      }

      this.isPlaying = true;
      this.fadeIn(audio);
      void audio.play().catch(() => {
        this.isPlaying = false;
        this.clearFade();
      });
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  public stop() {
    this.isPlaying = false;
    this.clearFade();
    if (this.audio) {
      this.audio.pause();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

export const weddingMusic = new WeddingMusicPlayer();
