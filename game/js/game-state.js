// Modes, scoring and the run state for one scene hunt.
// Classic: relaxed, 3 hints. Timed: 3:00, +5s per find, time pressure.
// No-Hint: double points, no hints at all. Marathon: scenes chain with a
// shared score and a 2:30 clock that refills a little on every find.
import { DIFFS_PER_SCENE } from './worlds.js';

export const MODES = [
  { id: 'classic', name: 'CLASSIC', hints: 3, clock: 0, scoreMul: 1, blurb: 'Relaxed hunt, 3 hints.' },
  { id: 'timed', name: 'TIMED', hints: 3, clock: 180, scoreMul: 1, blurb: '3:00 on the clock, +5s per find.' },
  { id: 'nohint', name: 'NO-HINT', hints: 0, clock: 0, scoreMul: 2, blurb: 'No hints, double points.' },
  { id: 'marathon', name: 'MARATHON', hints: 5, clock: 150, scoreMul: 1, blurb: 'Chain scenes, shared score and clock.' },
];

export function createRun(sceneId, modeId, carry = null) {
  const mode = MODES.find((m) => m.id === modeId) || MODES[0];
  return {
    sceneId,
    mode,
    found: new Set(),
    foundAt: new Map(),
    score: carry ? carry.score : 0,
    streak: 0,
    bestStreak: carry ? carry.bestStreak : 0,
    misses: 0,
    hintsLeft: carry && mode.id === 'marathon' ? carry.hintsLeft : mode.hints,
    hintsUsed: 0,
    elapsed: 0,
    clockLeft: carry && mode.id === 'marathon' ? carry.clockLeft : mode.clock,
    finished: false,
    won: false,
    startedAt: performance.now(),
  };
}

export const leftCount = (run) => DIFFS_PER_SCENE - run.found.size;

export function registerFind(run, diffId, now) {
  run.found.add(diffId);
  run.foundAt.set(diffId, now);
  run.streak += 1;
  run.bestStreak = Math.max(run.bestStreak, run.streak);
  const points = Math.round((100 + (run.streak - 1) * 20) * run.mode.scoreMul);
  run.score += points;
  if (run.mode.id === 'timed') run.clockLeft += 5;
  if (run.mode.id === 'marathon') run.clockLeft += 4;
  if (run.found.size >= DIFFS_PER_SCENE) {
    run.finished = true;
    run.won = true;
    if (run.mode.clock > 0) run.score += Math.round(run.clockLeft) * 5;
  }
  return points;
}

export function registerMiss(run) {
  run.misses += 1;
  run.streak = 0;
  run.score = Math.max(0, run.score - 30);
  if (run.mode.clock > 0) run.clockLeft = Math.max(0, run.clockLeft - 3);
  return -30;
}

export function tickRun(run, dtSeconds) {
  if (run.finished) return;
  run.elapsed += dtSeconds;
  if (run.mode.clock > 0) {
    run.clockLeft -= dtSeconds;
    if (run.clockLeft <= 0) {
      run.clockLeft = 0;
      run.finished = true;
      run.won = false;
    }
  }
}

export function starRating(run) {
  if (!run.won) return 0;
  if (run.misses === 0 && run.hintsUsed === 0) return 3;
  if (run.misses <= 3 && run.hintsUsed <= 1) return 2;
  return 1;
}

export const formatClock = (seconds) => {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};
