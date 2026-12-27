// Lightweight Web Audio API sound engine for interactive case-study audio previews & UI ticks

class PortfolioSoundEngine {
  private ctx: AudioContext | null = null;
  private activeOscillators: OscillatorNode[] = [];
  private activeGain: GainNode | null = null;
  private loopTimer: number | null = null;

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
    return this.ctx;
  }

  public playTick(freq = 540): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + 0.055);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  public stopAmbient(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.activeGain && this.ctx) {
      try {
        this.activeGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.15);
      } catch {
        // Ignore ramp errors if already stopped
      }
    }
    const oscs = this.activeOscillators;
    this.activeOscillators = [];
    window.setTimeout(() => {
      oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      });
    }, 180);
    this.activeGain = null;
  }

  public playCaseStudyAmbient(chordIndex: number): void {
    this.stopAmbient();
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Curated warm ambient chords for each of the 4 case studies
    const chords: number[][] = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7 (Varniko AI)
      [220.0, 261.63, 329.63, 392.0], // Am7 (TradersMaverick)
      [293.66, 369.99, 440.0, 554.37], // Dmaj7 (Newmaaw)
      [246.94, 311.13, 369.99, 466.16], // Bmaj7 (Xtudio AI)
    ];

    const notes = chords[chordIndex % chords.length];

    const playArpeggio = () => {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(0.045, now + 0.25);
      master.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);
      master.connect(ctx.destination);
      this.activeGain = master;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);

        noteGain.gain.setValueAtTime(0.0001, now + idx * 0.14);
        noteGain.gain.linearRampToValueAtTime(0.28 / notes.length, now + idx * 0.14 + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 2.1);

        osc.connect(noteGain);
        noteGain.connect(master);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 2.2);
        this.activeOscillators.push(osc);
      });
    };

    playArpeggio();
    this.loopTimer = window.setInterval(playArpeggio, 2600);
  }
}

export const soundEngine = new PortfolioSoundEngine();
