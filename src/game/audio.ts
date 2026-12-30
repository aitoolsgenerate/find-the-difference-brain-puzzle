// Pure Web Audio API sound effects and gentle background music engine.
// Zero external audio assets needed — works cleanly offline on GitHub Pages.

class GameAudio {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private musicEnabled = true;
  private musicVolume = 0.28;
  private musicTimer: number | null = null;
  private noteIndex = 0;
  private unlocked = false;

  // Cheerful warm pentatonic marimba/kalimba melody loop
  private readonly melody = [
    523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46,
    523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33,
    493.88, 587.33, 739.99, 587.33, 523.25, 659.25, 783.99, 659.25,
    440.0, 523.25, 659.25, 783.99, 698.46, 659.25, 587.33, 523.25,
  ];
  private readonly bass = [
    261.63, 293.66, 261.63, 220.0, 196.0, 261.63, 220.0, 196.0,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    if (this.unlocked) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.unlocked = true;
    if (this.musicEnabled) {
      this.startMusicLoop();
    }
  }

  public configure(sfx: boolean, music: boolean, volume: number) {
    this.sfxEnabled = sfx;
    this.musicEnabled = music;
    this.musicVolume = Math.max(0, Math.min(1, volume));
    if (music && this.unlocked) {
      this.startMusicLoop();
    } else if (!music) {
      this.stopMusicLoop();
    }
  }

  public startMusicLoop() {
    if (this.musicTimer !== null || !this.musicEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const freq = this.melody[this.noteIndex % this.melody.length];
      const vol = 0.045 * this.musicVolume;

      if (vol > 0.001) {
        this.playTone(freq, 'sine', now, 0.34, vol);
        this.playTone(freq * 2, 'triangle', now, 0.14, vol * 0.22);

        if (this.noteIndex % 4 === 0) {
          const bassFreq = this.bass[Math.floor(this.noteIndex / 4) % this.bass.length];
          this.playTone(bassFreq, 'triangle', now, 0.65, vol * 0.75);
        }
      }

      this.noteIndex = (this.noteIndex + 1) % this.melody.length;
    }, 360);
  }

  public stopMusicLoop() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    startTime: number,
    duration: number,
    gainPeak: number,
    endFreq?: number,
  ) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playClick() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(540, 'sine', now, 0.065, 0.09, 720);
  }

  public playCorrect(combo = 1) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const boost = Math.min(combo - 1, 5) * 45;
    this.playTone(587.33 + boost, 'triangle', now, 0.14, 0.16);
    this.playTone(880 + boost * 1.2, 'sine', now + 0.065, 0.24, 0.18);
    this.playTone(1174.66 + boost * 1.4, 'sine', now + 0.12, 0.28, 0.1);
  }

  public playWrong() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(230, 'sawtooth', now, 0.12, 0.08, 165);
    this.playTone(175, 'triangle', now + 0.06, 0.18, 0.1, 130);
  }

  public playHint() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [659.25, 830.61, 987.77, 1318.5];
    notes.forEach((f, i) => {
      this.playTone(f, 'sine', now + i * 0.055, 0.25, 0.11);
    });
  }

  public playCoin() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(987.77, 'sine', now, 0.11, 0.13);
    this.playTone(1318.51, 'sine', now + 0.07, 0.24, 0.14);
  }

  public playVictory() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.09, 0.18, 0.27, 0.42, 0.52];
    const durs = [0.16, 0.16, 0.16, 0.28, 0.14, 0.52];
    fanfare.forEach((f, i) => {
      this.playTone(f, 'triangle', now + times[i], durs[i], 0.15);
      this.playTone(f * 1.5, 'sine', now + times[i], durs[i] * 0.85, 0.055);
    });
  }

  public playGameOver() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(392, 'triangle', now, 0.2, 0.12);
    this.playTone(349.23, 'triangle', now + 0.18, 0.2, 0.11);
    this.playTone(311.13, 'triangle', now + 0.36, 0.35, 0.11, 240);
  }
}

export const gameAudio = new GameAudio();
