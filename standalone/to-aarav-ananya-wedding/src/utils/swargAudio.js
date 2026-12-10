/**
 * Persistent Application-Level MP3 Audio Controller
 * - Plays `/music/bole-chudiyan.mp3` in a continuous loop at 18% volume.
 * - Default state: ON (attempts autoplay on load; if blocked by browser policy,
 *   starts automatically on the visitor's first interaction unless turned off).
 * - If explicitly turned off by the user, stays off until turned back on.
 */
class SwargAudio {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.userDisabled = false;
    this.awaitingInteraction = false;
    this.trackUrl = '/music/bole-chudiyan.mp3';
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getState());
    return () => this.listeners.delete(fn);
  }

  notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      userDisabled: this.userDisabled,
      awaitingInteraction: this.awaitingInteraction,
    };
  }

  getAudio() {
    if (!this.audio && typeof window !== 'undefined') {
      this.audio = new Audio(this.trackUrl);
      this.audio.loop = true;
      this.audio.volume = 0.18;
      this.audio.preload = 'auto';
      this.audio.addEventListener('ended', () => {
        // Redundant safety for loop
        if (this.isPlaying && !this.userDisabled) {
          this.audio.currentTime = 0;
          this.audio.play().catch(() => {});
        }
      });
    }
    return this.audio;
  }

  async play({ fromUserToggle = false } = {}) {
    if (fromUserToggle) {
      this.userDisabled = false;
    }
    if (this.userDisabled) return false;

    const audio = this.getAudio();
    if (!audio) return false;

    try {
      audio.muted = this.isMuted;
      await audio.play();
      this.isPlaying = true;
      this.awaitingInteraction = false;
      this.notify();
      return true;
    } catch {
      this.isPlaying = false;
      this.awaitingInteraction = true;
      this.notify();
      return false;
    }
  }

  pause() {
    this.userDisabled = true;
    this.awaitingInteraction = false;
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
    this.notify();
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.audio) {
      this.audio.muted = muted;
    }
    this.notify();
  }
}

export const swargAudio = new SwargAudio();
