// Composes one panel from a scene model, then paints the game layer:
// numbered markers on found differences, the hint pulse, miss ripples
// and score floaters. The same compose() renders panels and gallery thumbs.
import { drawSky, drawFar, drawGround, drawBunting, drawFlowerStrip } from './draw-backdrop.js';
import { drawBuilding, drawTree } from './draw-buildings.js';
import { drawPerson } from './draw-people.js';
import { drawProp } from './draw-props.js';
import { circle } from './shapes.js';
import { PANEL_W, PANEL_H } from './worlds.js';

export function composeScene(ctx, model, time) {
  drawSky(ctx, model, time);
  drawFar(ctx, model, time);
  drawGround(ctx, model);
  model.buildings.forEach((b) => drawBuilding(ctx, model, b, time));
  model.trees.forEach((tree) => drawTree(ctx, model, tree, time));
  const actors = [
    ...model.props.map((prop) => ({ y: prop.y, draw: () => drawProp(ctx, prop, time) })),
    ...model.people.map((person) => ({ y: person.y, draw: () => drawPerson(ctx, person, time) })),
  ].sort((a, b) => a.y - b.y);
  actors.forEach((actor) => actor.draw());
  drawFlowerStrip(ctx, model);
  drawBunting(ctx, model, time);
  // Warm vignette unifies both panels into one illustrated style.
  const vig = ctx.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42, PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.86);
  vig.addColorStop(0, 'rgba(40,20,60,0)');
  vig.addColorStop(1, 'rgba(40,20,60,0.20)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function drawMarkers(ctx, diffs, foundAt, time) {
  diffs.forEach((diff, i) => {
    if (!foundAt.has(diff.id)) return;
    const age = time - foundAt.get(diff.id);
    const pop = age < 320 ? 1 + Math.sin((age / 320) * Math.PI) * 0.45 : 1;
    const r = 17 * pop;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 6;
    ctx.lineWidth = 4.2;
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#e8452c';
    ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    const bx = diff.x + r * 0.78, by = diff.y - r * 0.78;
    circle(ctx, bx, by, 10, '#e8452c');
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 12.5px "Trebuchet MS", Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), bx, by + 0.5);
  });
}

export function drawHintPulse(ctx, diff, startedAt, time) {
  const age = time - startedAt;
  if (age > 2400) return false;
  const phase = (age % 800) / 800;
  const fade = age > 1900 ? 1 - (age - 1900) / 500 : 1;
  [0, 0.45].forEach((offset) => {
    const p = (phase + offset) % 1;
    ctx.lineWidth = 7 - p * 3;
    ctx.strokeStyle = `rgba(255,255,255,${(0.85 * (1 - p) * fade).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, 14 + p * 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 4.6 - p * 2;
    ctx.strokeStyle = `rgba(246,170,40,${(0.98 * (1 - p) * fade).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, 14 + p * 34, 0, Math.PI * 2);
    ctx.stroke();
  });
  circle(ctx, diff.x, diff.y, 5, `rgba(246,196,83,${(0.95 * fade).toFixed(2)})`);
  return true;
}

export function drawEffects(ctx, effects, time) {
  for (let i = effects.length - 1; i >= 0; i--) {
    const fx = effects[i];
    const age = time - fx.at;
    if (fx.kind === 'miss') {
      if (age > 620) { effects.splice(i, 1); continue; }
      const p = age / 620;
      ctx.strokeStyle = `rgba(232,69,44,${(1 - p).toFixed(2)})`;
      ctx.lineWidth = 4.4;
      ctx.lineCap = 'round';
      const r = 9 + p * 7;
      ctx.beginPath();
      ctx.moveTo(fx.x - r, fx.y - r); ctx.lineTo(fx.x + r, fx.y + r);
      ctx.moveTo(fx.x + r, fx.y - r); ctx.lineTo(fx.x - r, fx.y + r);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, 12 + p * 26, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(232,69,44,${(0.55 * (1 - p)).toFixed(2)})`;
      ctx.stroke();
    } else if (fx.kind === 'sparkle') {
      if (age > 700) { effects.splice(i, 1); continue; }
      const p = age / 700;
      for (let k = 0; k < 10; k++) {
        const a = (k * Math.PI * 2) / 10 + fx.seed;
        const d = 8 + p * 36;
        const sx = fx.x + Math.cos(a) * d, sy = fx.y + Math.sin(a) * d - p * 10;
        circle(ctx, sx, sy, 3.4 * (1 - p) + 0.6, k % 2 ? `rgba(246,196,83,${(1 - p).toFixed(2)})` : `rgba(79,209,139,${(1 - p).toFixed(2)})`);
      }
    } else if (fx.kind === 'floater') {
      if (age > 1100) { effects.splice(i, 1); continue; }
      const p = age / 1100;
      ctx.font = '900 25px "Trebuchet MS", Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 5;
      ctx.strokeStyle = `rgba(30,18,40,${(0.75 * (1 - p)).toFixed(2)})`;
      const y = fx.y - 26 - p * 42;
      ctx.strokeText(fx.text, fx.x, y);
      ctx.fillStyle = fx.color;
      ctx.globalAlpha = 1 - p * p;
      ctx.fillText(fx.text, fx.x, y);
      ctx.globalAlpha = 1;
    }
  }
}
