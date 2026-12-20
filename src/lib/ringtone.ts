class RingtoneController {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private mode: 'incoming' | 'outgoing' | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playPulse(freqs: number[], durationSec: number, volume: number) {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    master.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    master.connect(ctx.destination);

    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(master);
      osc.start(now);
      osc.stop(now + durationSec + 0.02);
    });
  }

  public start(mode: 'incoming' | 'outgoing') {
    if (this.mode === mode) return;
    this.stop();
    this.mode = mode;

    const ringOnce = () => {
      if (this.mode === 'incoming') {
        this.playPulse([523.25, 659.25], 0.35, 0.08);
        window.setTimeout(() => {
          if (this.mode === 'incoming') {
            this.playPulse([659.25, 783.99], 0.4, 0.08);
          }
        }, 420);
      } else if (this.mode === 'outgoing') {
        this.playPulse([440, 480], 0.9, 0.045);
      }
    };

    ringOnce();
    this.timer = window.setInterval(ringOnce, mode === 'incoming' ? 2400 : 3200);
  }

  public stop() {
    this.mode = null;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }
}

export const ringtone = new RingtoneController();
