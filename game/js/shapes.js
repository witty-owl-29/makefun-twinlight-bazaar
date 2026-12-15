// Small canvas vocabulary shared by every painter: rounded chunky shapes,
// soft contact shadows and the sign symbols used on shops and crates.
import { shade } from './color.js';

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}
export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function poly(ctx, points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function contactShadow(ctx, x, y, rx, alpha = 0.22) {
  ellipse(ctx, x, y, rx, rx * 0.24, `rgba(30,18,40,${alpha})`);
}
// One soft light from the top-left: a lit face, a shaded side, a rim of light.
export function litBox(ctx, x, y, w, h, r, color) {
  rr(ctx, x, y, w, h, r); ctx.fillStyle = color; ctx.fill();
  ctx.save(); rr(ctx, x, y, w, h, r); ctx.clip();
  ctx.fillStyle = shade(color, -0.09);
  ctx.fillRect(x + w * 0.68, y, w * 0.32, h);
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
  ctx.fillRect(x, y, w, Math.max(3, h * 0.1));
  ctx.restore();
}
export function drawSymbol(ctx, symbol, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  if (symbol === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : r * 0.45;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  } else if (symbol === 'heart') {
    ctx.beginPath();
    ctx.moveTo(0, r * 0.85);
    ctx.bezierCurveTo(-r * 1.25, -r * 0.1, -r * 0.55, -r * 1.05, 0, -r * 0.35);
    ctx.bezierCurveTo(r * 0.55, -r * 1.05, r * 1.25, -r * 0.1, 0, r * 0.85);
    ctx.fill();
  } else if (symbol === 'moon') {
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI * 0.42, Math.PI * 1.58);
    ctx.quadraticCurveTo(r * 0.95, 0, Math.cos(Math.PI * 0.42) * r, Math.sin(Math.PI * 0.42) * r);
    ctx.closePath(); ctx.fill();
  } else if (symbol === 'sun') {
    circle(ctx, 0, 0, r * 0.58, color);
    ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78);
      ctx.lineTo(Math.cos(a) * r * 1.05, Math.sin(a) * r * 1.05);
      ctx.stroke();
    }
  } else if (symbol === 'flower') {
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      circle(ctx, Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.48, color);
    }
    circle(ctx, 0, 0, r * 0.34, '#fff3c4');
  } else if (symbol === 'gem') {
    poly(ctx, [[-r, -r * 0.4], [-r * 0.45, -r], [r * 0.45, -r], [r, -r * 0.4], [0, r]], color);
    poly(ctx, [[-r, -r * 0.4], [r, -r * 0.4], [0, r]], 'rgba(255,255,255,0.28)');
  } else if (symbol === 'bell') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.8, r * 0.55);
    ctx.quadraticCurveTo(-r * 0.75, -r * 0.7, 0, -r * 0.85);
    ctx.quadraticCurveTo(r * 0.75, -r * 0.7, r * 0.8, r * 0.55);
    ctx.closePath(); ctx.fill();
    circle(ctx, 0, r * 0.78, r * 0.24, color);
  } else if (symbol === 'fish') {
    ellipse(ctx, -r * 0.1, 0, r * 0.85, r * 0.5, color);
    poly(ctx, [[r * 0.55, 0], [r * 1.1, -r * 0.55], [r * 1.1, r * 0.55]], color);
    circle(ctx, -r * 0.5, -r * 0.12, r * 0.11, '#ffffff');
  } else if (symbol === 'cup') {
    rr(ctx, -r * 0.75, -r * 0.7, r * 1.3, r * 1.35, r * 0.25); ctx.fill();
    ctx.lineWidth = r * 0.2;
    ctx.beginPath(); ctx.arc(r * 0.72, 0, r * 0.42, -1.2, 1.2); ctx.stroke();
  } else if (symbol === 'anchor') {
    ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(0, r * 0.8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.15); ctx.lineTo(r * 0.6, -r * 0.15); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, r * 0.1, r * 0.78, 0.35, Math.PI - 0.35); ctx.stroke();
    circle(ctx, 0, -r * 0.78, r * 0.24, color);
  }
  ctx.restore();
}
