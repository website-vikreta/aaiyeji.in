class MetaverseSoundEngine {
  private isPlaying = false;
  private isMuted = true;
  private volume = 0;

  public startAmbient(): boolean {
    // Sound effects and ambient audio are switched off per user preference.
    return false;
  }

  public stopAmbient(): void {
    this.isPlaying = false;
  }

  public toggleAmbient(): boolean {
    this.isPlaying = false;
    return false;
  }

  public setMuted(_muted: boolean): void {
    this.isMuted = true;
  }

  public setVolume(_val: number): void {
    this.volume = 0;
  }

  public getState() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      volume: this.volume,
    };
  }

  public playPortalChime(): void {
    // Switched off
  }

  public playHoloTap(): void {
    // Switched off
  }
}

export const soundEngine = new MetaverseSoundEngine();
