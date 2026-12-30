/**
 * Optional warm vintage Bollywood orchestral chord pad built with Web Audio API.
 * Zero external MP3 dependency, never autoplays, starts only on explicit click.
 */
class CinemaScorePlayer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private oscs: OscillatorNode[] = [];
  private timer: number | null = null;
  private playing = false;

  public start() {
    if (this.playing) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    if (this.ctx.state === "suspended") void this.ctx.resume();

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    master.connect(this.ctx.destination);
    this.master = master;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(640, this.ctx.currentTime);
    filter.connect(master);

    // Warm romantic C# minor / E major vintage string chord
    const tones = [164.81, 207.65, 246.94, 329.63, 415.3];
    this.oscs = tones.map((f, i) => {
      const o = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      o.type = i % 2 === 0 ? "triangle" : "sine";
      o.frequency.setValueAtTime(f, this.ctx!.currentTime);
      o.detune.setValueAtTime((i - 2) * 4, this.ctx!.currentTime);
      g.gain.setValueAtTime(i === 0 ? 0.14 : 0.065, this.ctx!.currentTime);
      o.connect(g);
      g.connect(filter);
      o.start();
      return o;
    });

    // Gentle arpeggiated harp-like shimmer every few seconds
    const melody = [329.63, 369.99, 415.3, 493.88, 659.25];
    const chime = () => {
      if (!this.ctx || !this.playing) return;
      const now = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(melody[Math.floor(Math.random() * melody.length)], now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.04, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);
      o.connect(g);
      g.connect(filter);
      o.start(now);
      o.stop(now + 3.8);
    };

    this.timer = window.setInterval(chime, 4200);
    window.setTimeout(chime, 800);
    master.gain.exponentialRampToValueAtTime(0.16, this.ctx.currentTime + 2.0);
    this.playing = true;
  }

  public stop() {
    if (!this.playing || !this.ctx || !this.master) {
      this.playing = false;
      return;
    }
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    const ctx = this.ctx;
    const master = this.master;
    const oscs = this.oscs;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      void ctx.close();
    }, 950);
    this.ctx = null;
    this.master = null;
    this.oscs = [];
  }
}

export const cinemaScore = new CinemaScorePlayer();
