// Twinlight Bazaar boot and orchestration: builds the scene pair, runs the
// render loop, resolves clicks against the 12 hidden accents, and wires
// HUD, gallery, zoom lens, confetti and sound together.
// Screenshot presets (?shot=cover|timed|gallery|expert) freeze a real
// mid-hunt frame of the game's own code for the entry screenshots.
import { buildScene } from './scene-builder.js';
import { composeScene, drawMarkers, drawHintPulse, drawEffects } from './draw-scene.js';
import { createRun, registerFind, registerMiss, tickRun, starRating, leftCount, MODES } from './game-state.js';
import { buildFoundDots, updateHud, updateTimer, setMessage, showWin, hideWin } from './hud.js';
import { buildGallery, toggleGallery, galleryOpen } from './gallery.js';
import { burstConfetti, drawConfetti, stopConfetti } from './confetti.js';
import { attachInput } from './input.js';
import { ensureAudio, playFind, playMiss, playHint, playClick, playWin, playLose } from './audio.js';
import { PANEL_W, PANEL_H, sceneTier, TIER_NAMES } from './worlds.js';

const SCALE = 2; // canvas backing store is 2x the logical panel
const leftCanvas = document.getElementById('panel-left');
const rightCanvas = document.getElementById('panel-right');
const leftCtx = leftCanvas.getContext('2d');
const rightCtx = rightCanvas.getContext('2d');
const confettiCtx = document.getElementById('confetti').getContext('2d');
const lens = document.getElementById('zoom-lens');
const lensCtx = document.getElementById('zoom-canvas').getContext('2d');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let scene = null;
let run = null;
let effects = { left: [], right: [] };
let hint = null; // { diff, at }
let zoomOn = false;
let frozenTime = shot ? 2400 : null;
let winShownAt = 0;

function startScene(sceneId, modeId, carry = null) {
  scene = buildScene(((sceneId % 64) + 64) % 64);
  run = createRun(scene.model.sceneId, modeId, carry);
  effects = { left: [], right: [] };
  hint = null;
  winShownAt = 0;
  hideWin();
  stopConfetti();
  confettiCtx.clearRect(0, 0, 1280, 800);
  setMessage(`${TIER_NAMES[sceneTier(run.sceneId)]} hunt — the twin hides 12 small changes. ${run.mode.blurb}`);
  updateHud(run);
}

function panelClick(side, x, y) {
  ensureAudio();
  if (!run || run.finished || galleryOpen()) return;
  const now = frozenTime ?? performance.now();
  const nearest = scene.diffs
    .map((diff) => ({ diff, dist: Math.hypot(diff.x - x, diff.y - y) }))
    .sort((a, b) => a.dist - b.dist)[0];
  if (nearest && nearest.dist <= Math.max(32, nearest.diff.r)) {
    const { diff } = nearest;
    if (run.found.has(diff.id)) {
      setMessage(`Already found #${diff.id + 1} — ${leftCount(run)} still hiding.`);
      return;
    }
    const points = registerFind(run, diff.id, now);
    playFind(run.streak);
    ['left', 'right'].forEach((s) => {
      effects[s].push({ kind: 'sparkle', x: diff.x, y: diff.y, at: now, seed: diff.id * 1.3 });
    });
    effects[side].push({ kind: 'floater', x: diff.x, y: diff.y, at: now, text: `+${points}`, color: '#8fe388' });
    if (hint && hint.diff.id === diff.id) hint = null;
    setMessage(run.won
      ? 'That was the last one — scene cleared!'
      : `Found #${diff.id + 1}: the ${diff.label} changed. ${leftCount(run)} left, streak ×${run.streak}.`);
    if (run.won) finishRun(now);
  } else {
    registerMiss(run);
    playMiss();
    effects[side].push({ kind: 'miss', x, y, at: now });
    effects[side].push({ kind: 'floater', x, y, at: now, text: '-30', color: '#ff9d5c' });
    setMessage(`Not there — miss ${run.misses}. Look for one small accent that moved.`);
    if (run.finished && !run.won) finishRun(now);
  }
  updateHud(run);
}

function finishRun(now) {
  winShownAt = now;
  if (run.won) {
    playWin();
    burstConfetti(now);
  } else {
    playLose();
    setMessage('Time up! The remaining differences stay hidden... this time.');
  }
  setTimeout(() => { if (run.finished) showWin(run, starRating(run)); }, shot ? 0 : 950);
}

function useHint() {
  ensureAudio();
  if (!run || run.finished || galleryOpen() || run.hintsLeft <= 0) return;
  const unfound = scene.diffs.filter((d) => !run.found.has(d.id));
  if (!unfound.length) return;
  run.hintsLeft -= 1;
  run.hintsUsed += 1;
  run.score = Math.max(0, run.score - 50);
  const now = frozenTime ?? performance.now();
  hint = { diff: unfound[Math.floor(Math.random() * unfound.length)], at: now };
  playHint();
  setMessage('Hint pulse — watch the golden rings on both pictures.');
  updateHud(run);
}

function setZoom(on) {
  zoomOn = on;
  document.getElementById('btn-zoom').classList.toggle('active', on);
  if (!on) lens.style.display = 'none';
  if (on) setMessage('Zoom lens on — glide over either picture to inspect it ×2.2.');
}

function moveLens(side, x, y) {
  if (!zoomOn) return;
  const stage = document.getElementById('stage');
  const wrap = document.getElementById(side === 'left' ? 'wrap-left' : 'wrap-right');
  const stageRect = stage.getBoundingClientRect();
  const wrapRect = wrap.getBoundingClientRect();
  const cx = wrapRect.left - stageRect.left + x;
  const cy = wrapRect.top - stageRect.top + y;
  lens.style.display = 'block';
  lens.style.left = `${cx - 95}px`;
  lens.style.top = `${cy - 95}px`;
  const source = side === 'left' ? leftCanvas : rightCanvas;
  const crop = (190 / 2.2) * SCALE;
  lensCtx.clearRect(0, 0, 360, 360);
  lensCtx.drawImage(source, x * SCALE - crop / 2, y * SCALE - crop / 2, crop, crop, 0, 0, 360, 360);
}

function cycleMode() {
  ensureAudio();
  playClick();
  const idx = MODES.findIndex((m) => m.id === run.mode.id);
  startScene(run.sceneId, MODES[(idx + 1) % MODES.length].id);
}
function stepScene(delta) {
  ensureAudio();
  playClick();
  const carry = run.mode.id === 'marathon' && !run.finished
    ? { score: run.score, bestStreak: run.bestStreak, hintsLeft: run.hintsLeft, clockLeft: run.clockLeft }
    : null;
  startScene(run.sceneId + delta, run.mode.id, carry);
}
function winNext() {
  if (!run.finished) return;
  ensureAudio();
  playClick();
  if (!run.won) { startScene(run.sceneId, run.mode.id); return; }
  const carry = run.mode.id === 'marathon'
    ? { score: run.score, bestStreak: run.bestStreak, hintsLeft: run.hintsLeft + 1, clockLeft: Math.max(run.clockLeft, 60) }
    : null;
  startScene(run.sceneId + 1, run.mode.id, carry);
}

function renderPanel(ctx, model, side, time) {
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  composeScene(ctx, model, time);
  drawMarkers(ctx, scene.diffs, run.foundAt, time);
  if (hint && !drawHintPulse(ctx, hint.diff, hint.at, time)) hint = null;
  drawEffects(ctx, effects[side], time);
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  const time = frozenTime ?? now;
  if (!frozenTime && run && !galleryOpen()) {
    const wasFinished = run.finished;
    tickRun(run, dt);
    if (run.finished && !wasFinished) finishRun(now);
    updateTimer(run);
    if (run.mode.clock > 0 && run.clockLeft < 30 && !run.finished) updateHud(run);
  }
  renderPanel(leftCtx, scene.model, 'left', time);
  renderPanel(rightCtx, scene.twin, 'right', time);
  drawConfetti(confettiCtx, time, frozenTime ? 0 : dt);
  if (!frozenTime) requestAnimationFrame(frame);
}

// --- Screenshot presets: real mid-hunt frames, frozen on one clock tick. ---
function preFind(ids, score, streak, elapsed) {
  ids.forEach((id, i) => {
    run.found.add(id);
    run.foundAt.set(id, frozenTime - 4000 + i * 700);
  });
  run.score = score;
  run.streak = streak;
  run.bestStreak = streak;
  run.elapsed = elapsed;
  updateHud(run);
}
function applyShotPreset() {
  if (shot === 'cover') {
    startScene(2, 'classic'); // Harbor Market 3, MEDIUM
    preFind([0, 2, 5, 7], 560, 4, 74);
    const d = scene.diffs[7];
    effects.right.push({ kind: 'sparkle', x: d.x, y: d.y, at: frozenTime - 220, seed: 2.1 });
    effects.right.push({ kind: 'floater', x: d.x, y: d.y, at: frozenTime - 220, text: '+160', color: '#8fe388' });
    setMessage('Found #8 — 8 still hiding in the twin!');
  } else if (shot === 'timed') {
    startScene(26, 'timed'); // Neon Night City 3, MEDIUM
    preFind([1, 3, 4, 6, 8], 720, 5, 133);
    run.clockLeft = 47;
    run.hintsLeft = 2;
    const target = scene.diffs.find((d) => !run.found.has(d.id) && d.y > 300) || scene.diffs[9];
    hint = { diff: target, at: frozenTime - 330 };
    setZoom(true);
    updateHud(run);
    setMessage('TIMED — 0:47 left! Hint ringing, zoom ×2.2.');
    setTimeout(() => moveLens('right', 405, 425), 420);
  } else if (shot === 'gallery') {
    startScene(2, 'classic');
    preFind([0, 2, 5, 7], 560, 4, 74);
    buildGallery((id) => { toggleGallery(false); startScene(id, run.mode.id); });
    toggleGallery(true);
  } else if (shot === 'expert') {
    startScene(62, 'classic'); // Moonlit Fair 7, EXPERT
    preFind([0, 1, 3, 5, 7, 9], 1180, 6, 168);
    setMessage('EXPERT — accents shift by a whisper. 6 left!');
  }
}

buildFoundDots();
attachInput({
  onPanelClick: panelClick,
  onPanelMove: moveLens,
  onPanelLeave: () => { lens.style.display = 'none'; },
  onHint: useHint,
  onZoomToggle: () => { ensureAudio(); playClick(); setZoom(!zoomOn); },
  onGalleryToggle: () => {
    ensureAudio(); playClick();
    if (galleryOpen()) toggleGallery(false);
    else {
      buildGallery((id) => { toggleGallery(false); startScene(id, run.mode.id); });
      toggleGallery(true);
    }
  },
  onModeCycle: cycleMode,
  onSceneStep: stepScene,
  onRestart: () => { ensureAudio(); playClick(); startScene(run.sceneId, run.mode.id); },
  onWinNext: winNext,
});

if (shot) applyShotPreset();
else startScene(Number(params.get('scene') || 2), params.get('mode') || 'classic');
requestAnimationFrame(frame);

// Hooks for the maker's playtest: drive the real game, read real state.
window.__game = {
  get scene() { return scene; },
  get run() { return run; },
  buildScene,
  composeScene,
  startScene,
  panelClick,
  useHint,
  setZoom,
  moveLens,
  openGallery: () => {
    buildGallery((id) => { toggleGallery(false); startScene(id, run.mode.id); });
    toggleGallery(true);
  },
  panelSize: { w: PANEL_W, h: PANEL_H },
};
