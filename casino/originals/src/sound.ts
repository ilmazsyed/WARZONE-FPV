/** Small synthesised sound set: no audio files. */
const KEY = 'warzone.casino.sound';
let on = true;
try {
  on = localStorage.getItem(KEY) !== '0';
} catch {
  /* ignore */
}
let ctx: AudioContext | null = null;

function tone(freq: number, type: OscillatorType, dur: number, at = 0, vol = 0.07, to?: number) {
  if (!on) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const t = ctx.currentTime + at;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0006, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + dur);
  } catch {
    /* no audio device */
  }
}

export const sfx = {
  isOn: () => on,
  toggle() {
    on = !on;
    try {
      localStorage.setItem(KEY, on ? '1' : '0');
    } catch {
      /* ignore */
    }
    if (on) sfx.click();
    return on;
  },
  click: () => tone(620, 'sine', 0.05, 0, 0.04),
  chip: () => {
    tone(1900, 'triangle', 0.035, 0, 0.05);
    tone(2600, 'triangle', 0.05, 0.03, 0.035);
  },
  bet: () => {
    tone(340, 'triangle', 0.07, 0, 0.05);
    tone(510, 'sine', 0.08, 0.035, 0.05);
  },
  card: () => tone(900, 'triangle', 0.05, 0, 0.05, 300),
  tick: (v = 0.03) => tone(1250, 'square', 0.018, 0, v),
  gem: (n: number) => {
    const p = Math.min(1500, 440 * 1.07 ** n);
    tone(p, 'sine', 0.16, 0, 0.07);
    tone(p * 1.5, 'triangle', 0.12, 0.03, 0.04);
  },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i === 3 ? 'triangle' : 'sine', 0.2 + i * 0.05, i * 0.07, 0.07)),
  lose: () => {
    tone(210, 'triangle', 0.18, 0, 0.06);
    tone(140, 'sine', 0.26, 0.09, 0.06);
  },
  boom: () => {
    tone(160, 'sawtooth', 0.45, 0, 0.09, 32);
    tone(70, 'square', 0.5, 0, 0.06, 26);
  },
};
