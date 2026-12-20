/**
 * A soft, original music-box lullaby made with the Web Audio API.
 * Used only as a fallback when public/music/romantic.mp3 is missing,
 * so the music button always does something lovely.
 */
const NOTE = (semitonesFromA4: number) => 440 * Math.pow(2, semitonesFromA4 / 12);

// I – vi – IV – V in C major, as gentle 8-note arpeggios (semitones from A4).
const C = [-21, -9, -5, -2, 3, -2, -5, -9];
const Am = [-24, -12, -9, -5, 0, -5, -9, -12];
const F = [-28, -16, -12, -9, -4, -9, -12, -16];
const G = [-26, -14, -10, -7, -2, -7, -10, -14];
// A little top-line melody, one note per bar-half (null = rest).
const MELODY: (number | null)[] = [7, 3, 0, 3, 7, 5, 3, 2, 3, 0, -2, 0, 2, null, -2, null];

const PATTERN = [...C, ...Am, ...F, ...G];

export class MusicBox {
  private ctx: AudioContext;
  private master: GainNode;
  private timer: number | null = null;
  private step = 0;
  private nextTime = 0;
  private readonly stepDur = 0.3; // seconds per arpeggio note

  constructor() {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctor();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 3200;
    this.master.connect(lowpass);
    lowpass.connect(this.ctx.destination);
  }

  private pluck(freq: number, at: number, vol: number, length = 1.8) {
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc2.type = "triangle";
    osc.frequency.value = freq;
    osc2.frequency.value = freq * 2;
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.18;
    osc.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(this.master);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.start(at);
    osc2.start(at);
    osc.stop(at + length + 0.05);
    osc2.stop(at + length + 0.05);
  }

  private schedule = () => {
    while (this.nextTime < this.ctx.currentTime + 0.4) {
      const i = this.step % PATTERN.length;
      this.pluck(NOTE(PATTERN[i]), this.nextTime, i % 8 === 0 ? 0.22 : 0.13);
      if (i % 4 === 0) {
        const m = MELODY[(this.step / 4) % MELODY.length];
        if (m !== null && m !== undefined) this.pluck(NOTE(m + 12), this.nextTime, 0.12, 2.4);
      }
      this.nextTime += this.stepDur;
      this.step++;
    }
  };

  async start() {
    if (this.ctx.state !== "running") await this.ctx.resume();
    this.nextTime = this.ctx.currentTime + 0.05;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(0.5, this.ctx.currentTime, 0.4);
    this.schedule();
    this.timer = window.setInterval(this.schedule, 120);
  }

  stop() {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
  }

  /** Create/resume the audio context synchronously inside a user gesture (iOS). */
  unlock() {
    if (this.ctx.state !== "running") void this.ctx.resume();
  }
}
