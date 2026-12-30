/**
 * Gentle Ambient Romantic Piano / Harp Synthesizer (Web Audio API)
 * Works 100% offline with zero broken external MP3 dependencies.
 * Plays a warm, reverb-kissed Chopin/Debussy-inspired arpeggio progression.
 */

window.WeddingApp = window.WeddingApp || {};
window.WeddingApp.RomanticAudioEngine = class RomanticAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.loopTimer = null;
    this.stepIndex = 0;

    // Warm Fmaj7 -> Dm9 -> Bbmaj7 -> C6sus4 progression in Hz
    this.chords = [
      [174.61, 220.00, 261.63, 329.63, 440.00, 523.25], // Fmaj7
      [146.83, 220.00, 261.63, 329.63, 349.23, 440.00], // Dm9
      [116.54, 174.61, 220.00, 293.66, 349.23, 440.00], // Bbmaj7
      [130.81, 196.00, 261.63, 293.66, 329.63, 392.00], // C6add9
    ];
    this.pattern = [0, 1, 2, 3, 4, 5, 4, 2];
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();

    // Master warm filter + gain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.24;

    this.lowpass = this.ctx.createBiquadFilter();
    this.lowpass.type = "lowpass";
    this.lowpass.frequency.value = 1850;

    // Simple stereo delay for concert-hall warmth
    this.delay = this.ctx.createDelay(1.0);
    this.delay.delayTime.value = 0.34;
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.value = 0.32;

    this.lowpass.connect(this.masterGain);
    this.lowpass.connect(this.delay);
    this.delay.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delay);
    this.delay.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
  }

  playNote(freq, duration = 2.6, volume = 0.16) {
    if (!this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.value = 0.08;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(noteGain);
    osc2.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.lowpass);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  playSealChime() {
    this.initContext();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playNote(freq, 2.2, 0.12), idx * 95);
    });
  }

  start() {
    this.initContext();
    if (!this.ctx) return false;
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const tick = () => {
      if (!this.isPlaying) return;
      const chordIdx = Math.floor(this.stepIndex / this.pattern.length) % this.chords.length;
      const noteIdx = this.pattern[this.stepIndex % this.pattern.length];
      const freq = this.chords[chordIdx][noteIdx];
      this.playNote(freq, 2.8, noteIdx === 0 ? 0.18 : 0.12);
      this.stepIndex += 1;
      this.loopTimer = setTimeout(tick, 560);
    };
    tick();
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}
