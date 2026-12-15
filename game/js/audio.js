// Tiny WebAudio synth: no audio files, every sound is oscillators.
// A find climbs a pentatonic ladder with the streak, a miss thuds low,
// and clearing a scene plays a short fanfare.
let ctx = null;
let master = null;

export function ensureAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.32;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.5) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  env.gain.setValueAtTime(0, at);
  env.gain.linearRampToValueAtTime(gain, at + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(env).connect(master);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093, 2349.32];

export function playFind(streak) {
  if (!ensureAudio()) return;
  const now = ctx.currentTime;
  const note = LADDER[Math.min(streak, LADDER.length - 1)];
  tone(note, now, 0.34, 'triangle', 0.55);
  tone(note * 2, now + 0.05, 0.26, 'sine', 0.28);
  tone(note * 1.5, now + 0.1, 0.3, 'sine', 0.2);
}
export function playMiss() {
  if (!ensureAudio()) return;
  const now = ctx.currentTime;
  tone(164.81, now, 0.24, 'square', 0.16);
  tone(110, now + 0.07, 0.3, 'square', 0.14);
}
export function playHint() {
  if (!ensureAudio()) return;
  const now = ctx.currentTime;
  tone(1318.51, now, 0.4, 'sine', 0.3);
  tone(1760, now + 0.14, 0.45, 'sine', 0.26);
}
export function playClick() {
  if (!ensureAudio()) return;
  tone(880, ctx.currentTime, 0.09, 'triangle', 0.22);
}
export function playWin() {
  if (!ensureAudio()) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
    tone(freq, now + i * 0.13, 0.5, 'triangle', 0.42);
    tone(freq / 2, now + i * 0.13, 0.5, 'sine', 0.18);
  });
}
export function playLose() {
  if (!ensureAudio()) return;
  const now = ctx.currentTime;
  [392, 329.63, 261.63].forEach((freq, i) => tone(freq, now + i * 0.2, 0.45, 'triangle', 0.34));
}
