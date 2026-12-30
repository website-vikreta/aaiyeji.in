/**
 * Optional zero-dependency ambient royal palace soundscape built with Web Audio API.
 * Inspired by a warm nocturnal tanpura drone in Raga Yaman (D2 - A2 - D3 - F#3).
 * Never autoplays; only starts after explicit visitor interaction.
 */

class RoyalAmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscNodes: OscillatorNode[] = [];
  private lfoTimer: number | null = null;
  private playing = false;

  public start() {
    if (this.playing) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    // Gentle warm low-pass filter so tones feel velvety and far-off like courtyard echoes
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(520, this.ctx.currentTime);
    filter.Q.setValueAtTime(0.8, this.ctx.currentTime);
    filter.connect(master);

    // Subtle tanpura harmonic drone (Sa - Pa - Sa - Ga)
    const freqs = [
      { f: 73.42, gain: 0.24, type: "sine" as OscillatorType },      // D2
      { f: 110.0, gain: 0.14, type: "triangle" as OscillatorType },  // A2
      { f: 146.83, gain: 0.11, type: "sine" as OscillatorType },     // D3
      { f: 185.0, gain: 0.06, type: "sine" as OscillatorType },      // F#3
      { f: 220.0, gain: 0.035, type: "sine" as OscillatorType },     // A3 shimmer
    ];

    this.oscNodes = freqs.map(({ f, gain, type }, i) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f, this.ctx!.currentTime);
      osc.detune.setValueAtTime((i - 2) * 3.5, this.ctx!.currentTime);
      g.gain.setValueAtTime(gain, this.ctx!.currentTime);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return osc;
    });

    // Soft periodic plucked harmonic note (evoking distant sitar/santoor chime)
    const scale = [293.66, 329.63, 369.99, 440.0, 554.37, 587.33];
    const pluck = () => {
      if (!this.ctx || !this.playing) return;
      const now = this.ctx.currentTime;
      const freq = scale[Math.floor(Math.random() * scale.length)];
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 4.8);
      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      osc.stop(now + 5.0);
    };

    this.lfoTimer = window.setInterval(pluck, 5400);
    window.setTimeout(pluck, 900);

    // Velvety fade-in
    master.gain.exponentialRampToValueAtTime(0.18, this.ctx.currentTime + 2.4);
    this.playing = true;
  }

  public stop() {
    if (!this.playing || !this.ctx || !this.masterGain) {
      this.playing = false;
      return;
    }
    this.playing = false;
    if (this.lfoTimer !== null) {
      window.clearInterval(this.lfoTimer);
      this.lfoTimer = null;
    }
    const ctx = this.ctx;
    const gain = this.masterGain;
    const oscs = this.oscNodes;
    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9);
    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // already stopped
        }
      });
      void ctx.close();
    }, 1050);
    this.ctx = null;
    this.masterGain = null;
    this.oscNodes = [];
  }

  public isPlaying() {
    return this.playing;
  }
}

export const ambientAudio = new RoyalAmbientAudio();
