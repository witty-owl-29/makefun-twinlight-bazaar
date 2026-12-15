// DOM HUD: title card, the big LEFT counter, score, streak, timer bar,
// found dots and the message line. Canvas paints pictures; this paints words.
import { sceneTitle, sceneTier, TIER_NAMES } from './worlds.js';
import { leftCount, formatClock } from './game-state.js';

const el = (id) => document.getElementById(id);

export function buildFoundDots() {
  const wrap = el('found-dots');
  wrap.innerHTML = '';
  for (let i = 0; i < 12; i++) {
    const dot = document.createElement('div');
    dot.className = 'found-dot';
    dot.textContent = String(i + 1);
    wrap.appendChild(dot);
  }
}

export function updateHud(run) {
  el('scene-name').textContent = sceneTitle(run.sceneId);
  el('scene-meta').textContent =
    `SCENE ${run.sceneId + 1}/64 · ${TIER_NAMES[sceneTier(run.sceneId)]} · ${run.mode.name}`;
  el('left-count').textContent = String(leftCount(run));
  el('score-value').textContent = run.score.toLocaleString('en-US');
  el('streak-value').textContent = `×${run.streak}`;
  el('hint-count').textContent = String(run.hintsLeft);
  el('btn-hint').disabled = run.hintsLeft <= 0 || run.finished;
  el('btn-mode').textContent = `MODE: ${run.mode.name}`;
  const dots = el('found-dots').children;
  for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i < run.found.size);
  updateTimer(run);
}

export function updateTimer(run) {
  const value = el('timer-value');
  const fill = el('timer-fill');
  if (run.mode.clock > 0) {
    el('timer-label').textContent = run.mode.id === 'marathon' ? 'MARATHON CLOCK' : 'TIME LEFT';
    value.textContent = formatClock(run.clockLeft);
    const pct = Math.min(100, (run.clockLeft / run.mode.clock) * 100);
    fill.style.width = `${pct}%`;
    fill.classList.toggle('low', run.clockLeft < 30);
    value.style.color = run.clockLeft < 30 ? '#ff9d5c' : '';
  } else {
    el('timer-label').textContent = 'ELAPSED';
    value.textContent = formatClock(run.elapsed);
    fill.style.width = '100%';
    fill.classList.remove('low');
    value.style.color = '';
  }
}

export function setMessage(text) {
  el('message-line').textContent = text;
}

export function showWin(run, stars) {
  el('win-title').textContent = run.won ? 'ALL 12 FOUND!' : 'TIME UP!';
  el('win-stats').textContent =
    `Time ${formatClock(run.elapsed)} · Score ${run.score.toLocaleString('en-US')} · Best streak ×${run.bestStreak} · Misses ${run.misses}`;
  el('win-stars').textContent = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
  el('win-next').textContent = run.won ? 'NEXT SCENE ▶' : 'TRY AGAIN ↻';
  el('win-overlay').classList.remove('hidden');
}
export function hideWin() {
  el('win-overlay').classList.add('hidden');
}
