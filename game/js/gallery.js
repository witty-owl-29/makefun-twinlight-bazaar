// Scene gallery: all 64 scenes as live-rendered thumbnails, grouped by
// world with a tier dot (green easy → red expert). Click one to play it.
import { buildScene } from './scene-builder.js';
import { composeScene } from './draw-scene.js';
import { sceneTitle, sceneTier, TIER_COLORS, PANEL_W, PANEL_H } from './worlds.js';

let built = false;

export function buildGallery(onPick) {
  if (built) return;
  built = true;
  const grid = document.getElementById('gallery-grid');
  for (let sceneId = 0; sceneId < 64; sceneId++) {
    const cell = document.createElement('div');
    cell.className = 'gallery-cell';
    cell.title = sceneTitle(sceneId);
    const thumb = document.createElement('canvas');
    thumb.width = 300;
    thumb.height = 176;
    const ctx = thumb.getContext('2d');
    ctx.scale(300 / PANEL_W, 176 / PANEL_H);
    composeScene(ctx, buildScene(sceneId).model, 2400);
    const label = document.createElement('div');
    label.className = 'gallery-label';
    label.textContent = `${sceneId + 1}. ${sceneTitle(sceneId)}`;
    const tierDot = document.createElement('div');
    tierDot.className = 'gallery-tier';
    tierDot.style.background = TIER_COLORS[sceneTier(sceneId)];
    cell.append(thumb, label, tierDot);
    cell.addEventListener('click', () => onPick(sceneId));
    grid.appendChild(cell);
  }
}

export function toggleGallery(show) {
  document.getElementById('gallery-overlay').classList.toggle('hidden', !show);
}
export const galleryOpen = () => !document.getElementById('gallery-overlay').classList.contains('hidden');
