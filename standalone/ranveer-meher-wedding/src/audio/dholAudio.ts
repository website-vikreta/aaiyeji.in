// Procedural Web Audio API Punjabi Dhol & Ghungroo Synthesizer
// Produces authentic Dagga (bass barrel), Tilli (crisp bamboo stick), and Kalire chime sounds
// without relying on external MP3 URLs.

class PunjabiDholEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private intervalId: number | null = null;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.noiseBuffer && this.ctx) {
      const length = Math.floor(this.ctx.sampleRate * 0.25);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.045));
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  /** Deep resonant Dagga (left goat-skin bass head struck with curved wooden stick) */
  public playDagga(accent = 1): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Main barrel body pitch sweep
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(132 * (0.97 + Math.random() * 0.06), now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.34);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.68 * accent, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    // Warm wooden overtone
    const overtone = ctx.createOscillator();
    const overGain = ctx.createGain();
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(210, now);
    overtone.frequency.exponentialRampToValueAtTime(88, now + 0.12);
    overGain.gain.setValueAtTime(0.22 * accent, now);
    overGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);
    overtone.connect(overGain);
    overGain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.4);
    overtone.start(now);
    overtone.stop(now + 0.16);
  }

  /** Crisp high-pitched Tilli (right thin bamboo cane strike on tightened skin) */
  public playTilli(accent = 1): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Sharp skin transient noise
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1850, now);
      filter.Q.setValueAtTime(1.6, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.42 * accent, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.12);
    }

    // Tuned treble head resonance
    const tone = ctx.createOscillator();
    const tGain = ctx.createGain();
    tone.type = 'triangle';
    tone.frequency.setValueAtTime(440 + Math.random() * 25, now);
    tone.frequency.exponentialRampToValueAtTime(245, now + 0.085);

    tGain.gain.setValueAtTime(0.28 * accent, now);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    tone.connect(tGain);
    tGain.connect(ctx.destination);
    tone.start(now);
    tone.stop(now + 0.11);
  }

  /** Delicate metallic Ghungroo / Kalire shimmer */
  public playGhungroo(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [2637, 3136, 3520, 4186];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + idx * 0.022;
      osc.frequency.setValueAtTime(f + Math.random() * 35, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.055, start + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.37);
    });
  }

  /** 8-step Punjabi Bhangra Dhol Chaal ("Dha - Ge Na | Ti - Na Ke | Dhi Na") */
  public startGroove(onBeat?: (side: 'dagga' | 'tilli' | 'both') => void): void {
    if (this.intervalId !== null) return;
    this.ensureContext();
    this.step = 0;

    // 16th-note subdivisions at ~108 BPM (~138ms per step)
    const pattern: Array<'both' | 'dagga' | 'tilli' | null> = [
      'both',
      null,
      'tilli',
      'dagga',
      'tilli',
      null,
      'dagga',
      'tilli',
      'both',
      null,
      'tilli',
      'dagga',
      'tilli',
      'tilli',
      'dagga',
      null,
    ];

    const tick = () => {
      const hit = pattern[this.step % pattern.length];
      if (hit === 'both') {
        this.playDagga(1.0);
        this.playTilli(0.85);
        onBeat?.('both');
      } else if (hit === 'dagga') {
        this.playDagga(0.75);
        onBeat?.('dagga');
      } else if (hit === 'tilli') {
        this.playTilli(0.7);
        onBeat?.('tilli');
      }
      this.step++;
    };

    tick();
    this.intervalId = window.setInterval(tick, 142);
  }

  public stopGroove(): void {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public get isPlaying(): boolean {
    return this.intervalId !== null;
  }
}

export const dholAudio = new PunjabiDholEngine();
