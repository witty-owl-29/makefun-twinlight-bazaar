// Chunky townsfolk: big round heads, soft one-light shading, contact
// shadows, role hats and a held item each. Fourteen per scene, three depth
// rows, a gentle shared bob so the plaza feels alive on both panels.
import { circle, ellipse, poly, rr, contactShadow } from './shapes.js';
import { shade } from './color.js';
import { makeRng } from './rng.js';

function drawHeldItem(ctx, p, hx, hy, time) {
  const s = p.s, c = p.heldColor;
  ctx.save();
  ctx.translate(hx, hy);
  if (p.held === 'bag') {
    ctx.strokeStyle = shade(c, -0.18); ctx.lineWidth = 3.4 * s;
    ctx.beginPath(); ctx.arc(0, -8 * s, 9 * s, Math.PI, Math.PI * 2); ctx.stroke();
    rr(ctx, -13 * s, -8 * s, 26 * s, 28 * s, 6 * s); ctx.fillStyle = c; ctx.fill();
    rr(ctx, -13 * s, -8 * s, 26 * s, 8 * s, 4 * s); ctx.fillStyle = shade(c, -0.12); ctx.fill();
    circle(ctx, 0, 7 * s, 4.4 * s, 'rgba(255,255,255,0.75)');
  } else if (p.held === 'cup') {
    rr(ctx, -9 * s, -13 * s, 18 * s, 24 * s, 4 * s); ctx.fillStyle = c; ctx.fill();
    rr(ctx, -10 * s, -16 * s, 20 * s, 6 * s, 3 * s); ctx.fillStyle = shade(c, -0.16); ctx.fill();
    ctx.strokeStyle = '#e8452c'; ctx.lineWidth = 3.4 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(3 * s, -15 * s); ctx.lineTo(9 * s, -27 * s); ctx.stroke();
    circle(ctx, 0, 0, 4 * s, 'rgba(255,255,255,0.8)');
  } else if (p.held === 'fish') {
    ctx.rotate(-0.5);
    ellipse(ctx, 0, 0, 17 * s, 8.5 * s, c);
    poly(ctx, [[13 * s, 0], [25 * s, -10 * s], [25 * s, 10 * s]], shade(c, -0.1));
    circle(ctx, -9 * s, -2 * s, 2.4 * s, '#20303c');
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2 * s;
    ctx.beginPath(); ctx.arc(-2 * s, 0, 7 * s, -1.1, 1.1); ctx.stroke();
  } else if (p.held === 'book') {
    ctx.rotate(0.16 * p.flip);
    rr(ctx, -12 * s, -15 * s, 24 * s, 30 * s, 3 * s); ctx.fillStyle = c; ctx.fill();
    rr(ctx, -9 * s, -12 * s, 18 * s, 24 * s, 2 * s); ctx.fillStyle = '#fff6e8'; ctx.fill();
    ctx.fillStyle = shade(c, -0.05);
    ctx.fillRect(-6 * s, -8 * s, 12 * s, 3 * s);
    ctx.fillRect(-6 * s, -2 * s, 12 * s, 3 * s);
    ctx.fillRect(-6 * s, 4 * s, 8 * s, 3 * s);
  } else if (p.held === 'flower') {
    ctx.strokeStyle = '#4a8f57'; ctx.lineWidth = 3.4 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 14 * s); ctx.lineTo(2 * s, -8 * s); ctx.stroke();
    ellipse(ctx, -6 * s, 4 * s, 7 * s, 3.6 * s, '#5cb368');
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      circle(ctx, 2 * s + Math.cos(a) * 8 * s, -14 * s + Math.sin(a) * 8 * s, 6.4 * s, c);
    }
    circle(ctx, 2 * s, -14 * s, 5 * s, '#fff3c4');
  } else if (p.held === 'lantern') {
    const glow = ctx.createRadialGradient(0, 2 * s, 2, 0, 2 * s, 34 * s);
    glow.addColorStop(0, 'rgba(255,217,122,0.55)');
    glow.addColorStop(1, 'rgba(255,217,122,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-34 * s, -32 * s, 68 * s, 68 * s);
    ctx.strokeStyle = '#6e5540'; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(0, -16 * s); ctx.lineTo(0, -8 * s); ctx.stroke();
    rr(ctx, -11 * s, -9 * s, 22 * s, 26 * s, 9 * s); ctx.fillStyle = c; ctx.fill();
    rr(ctx, -11 * s, -9 * s, 22 * s, 6 * s, 3 * s); ctx.fillStyle = shade(c, -0.18); ctx.fill();
    ellipse(ctx, 0, 4 * s, 6 * s, 8 * s, 'rgba(255,243,196,0.95)');
  } else if (p.held === 'jar') {
    ellipse(ctx, 0, 2 * s, 13 * s, 16 * s, c);
    rr(ctx, -8 * s, -18 * s, 16 * s, 8 * s, 3 * s); ctx.fillStyle = shade(c, -0.16); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(-11 * s, -2 * s); ctx.quadraticCurveTo(0, 4 * s, 11 * s, -2 * s); ctx.stroke();
    ellipse(ctx, -5 * s, -4 * s, 3.4 * s, 7 * s, 'rgba(255,255,255,0.35)');
  } else if (p.held === 'basket') {
    poly(ctx, [[-16 * s, -6 * s], [16 * s, -6 * s], [12 * s, 16 * s], [-12 * s, 16 * s]], '#b5824e');
    ctx.strokeStyle = shade(c, -0.05); ctx.lineWidth = 4.4 * s;
    ctx.beginPath(); ctx.moveTo(-15 * s, 0); ctx.lineTo(15 * s, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-13.5 * s, 9 * s); ctx.lineTo(13.5 * s, 9 * s); ctx.stroke();
    circle(ctx, -8 * s, -10 * s, 6.4 * s, c);
    circle(ctx, 2 * s, -13 * s, 6.8 * s, shade(c, 0.1));
    circle(ctx, 11 * s, -9 * s, 5.8 * s, shade(c, -0.08));
    ctx.strokeStyle = '#8a5f36'; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.arc(0, -6 * s, 13 * s, Math.PI, Math.PI * 2); ctx.stroke();
  } else if (p.held === 'umbrella') {
    ctx.strokeStyle = '#4a3a5e'; ctx.lineWidth = 3.4 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 16 * s); ctx.lineTo(0, -34 * s); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a0 = Math.PI + (i * Math.PI) / 6, a1 = Math.PI + ((i + 1) * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(0, -34 * s);
      ctx.arc(0, -34 * s, 30 * s, a0, a1);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? '#fff6e8' : c;
      ctx.fill();
    }
    circle(ctx, 0, -66 * s, 3.4 * s, shade(c, -0.1));
  } else if (p.held === 'balloon') {
    const sway = Math.sin(time * 0.002 + p.bobPhase) * 4 * s;
    ctx.strokeStyle = 'rgba(90,70,60,0.8)'; ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(0, 6 * s);
    ctx.quadraticCurveTo(sway, -18 * s, sway * 1.6, -34 * s);
    ctx.stroke();
    ellipse(ctx, sway * 1.6, -50 * s, 15 * s, 18 * s, c);
    ellipse(ctx, sway * 1.6 - 5 * s, -57 * s, 4.6 * s, 7 * s, 'rgba(255,255,255,0.5)');
    poly(ctx, [[sway * 1.6 - 4 * s, -33 * s], [sway * 1.6 + 4 * s, -33 * s], [sway * 1.6, -28 * s]], shade(c, -0.14));
  }
  ctx.restore();
}

function drawHat(ctx, p, headX, headY) {
  const s = p.s, c = p.hatColor;
  if (p.hat === 'straw') {
    ellipse(ctx, headX, headY - 13 * s, 30 * s, 8.5 * s, '#f2d194');
    ctx.beginPath();
    ctx.ellipse(headX, headY - 13 * s, 17 * s, 15 * s, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = '#f7dcab'; ctx.fill();
    ctx.fillStyle = c;
    ctx.fillRect(headX - 17 * s, headY - 19 * s, 34 * s, 7 * s);
  } else if (p.hat === 'cap') {
    ctx.beginPath();
    ctx.ellipse(headX, headY - 10 * s, 22 * s, 17 * s, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill();
    ellipse(ctx, headX + 20 * s * p.flip, headY - 11 * s, 15 * s, 5.4 * s, shade(c, -0.14));
    circle(ctx, headX, headY - 27 * s, 4 * s, shade(c, 0.12));
  } else if (p.hat === 'beanie') {
    ctx.beginPath();
    ctx.ellipse(headX, headY - 9 * s, 23 * s, 19 * s, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill();
    rr(ctx, headX - 23 * s, headY - 15 * s, 46 * s, 10 * s, 5 * s);
    ctx.fillStyle = shade(c, -0.13); ctx.fill();
    circle(ctx, headX, headY - 30 * s, 7 * s, '#fff6e8');
  } else if (p.hat === 'earmuff') {
    ctx.strokeStyle = c; ctx.lineWidth = 6 * s;
    ctx.beginPath(); ctx.arc(headX, headY - 4 * s, 23 * s, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    circle(ctx, headX - 22 * s, headY + 2 * s, 9 * s, c);
    circle(ctx, headX + 22 * s, headY + 2 * s, 9 * s, c);
    circle(ctx, headX - 22 * s, headY + 2 * s, 4.6 * s, shade(c, 0.16));
    circle(ctx, headX + 22 * s, headY + 2 * s, 4.6 * s, shade(c, 0.16));
  } else if (p.hat === 'bandana') {
    ctx.beginPath();
    ctx.ellipse(headX, headY - 8 * s, 23 * s, 18 * s, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill();
    circle(ctx, headX - 9 * s, headY - 18 * s, 3 * s, 'rgba(255,255,255,0.8)');
    circle(ctx, headX + 6 * s, headY - 23 * s, 3 * s, 'rgba(255,255,255,0.8)');
    circle(ctx, headX + 13 * s, headY - 13 * s, 3 * s, 'rgba(255,255,255,0.8)');
    poly(ctx, [[headX + 20 * s, headY - 12 * s], [headX + 32 * s, headY - 2 * s], [headX + 19 * s, headY + 2 * s]], shade(c, -0.12));
  } else if (p.hat === 'turban') {
    ellipse(ctx, headX, headY - 15 * s, 24 * s, 16 * s, c);
    ellipse(ctx, headX - 4 * s, headY - 24 * s, 17 * s, 12 * s, shade(c, 0.07));
    ctx.strokeStyle = shade(c, -0.14); ctx.lineWidth = 3.4 * s;
    ctx.beginPath(); ctx.arc(headX, headY - 14 * s, 21 * s, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke();
    circle(ctx, headX, headY - 27 * s, 5 * s, '#ffd97a');
  } else if (p.hat === 'bow') {
    const bx = headX + 14 * s, by = headY - 20 * s;
    poly(ctx, [[bx, by], [bx - 17 * s, by - 10 * s], [bx - 17 * s, by + 10 * s]], c);
    poly(ctx, [[bx, by], [bx + 17 * s, by - 10 * s], [bx + 17 * s, by + 10 * s]], shade(c, -0.08));
    circle(ctx, bx, by, 5.4 * s, shade(c, -0.16));
  } else if (p.hat === 'crown') {
    poly(ctx, [
      [headX - 17 * s, headY - 14 * s], [headX - 17 * s, headY - 32 * s], [headX - 8 * s, headY - 21 * s],
      [headX, headY - 36 * s], [headX + 8 * s, headY - 21 * s], [headX + 17 * s, headY - 32 * s],
      [headX + 17 * s, headY - 14 * s],
    ], c);
    circle(ctx, headX, headY - 19 * s, 4 * s, '#e8452c');
    circle(ctx, headX - 11 * s, headY - 18 * s, 3.2 * s, '#22b8cf');
    circle(ctx, headX + 11 * s, headY - 18 * s, 3.2 * s, '#7ac74f');
  } else if (p.hat === 'tophat') {
    ellipse(ctx, headX, headY - 13 * s, 27 * s, 7.4 * s, shade(c, -0.2));
    rr(ctx, headX - 16 * s, headY - 46 * s, 32 * s, 34 * s, 5 * s);
    ctx.fillStyle = c; ctx.fill();
    ctx.fillStyle = shade(c, 0.22);
    ctx.fillRect(headX - 16 * s, headY - 23 * s, 32 * s, 9 * s);
  }
}

function drawHair(ctx, p, headX, headY) {
  const s = p.s;
  ctx.fillStyle = p.hair;
  if (p.hairStyle === 'bun') {
    circle(ctx, headX, headY - 25 * s, 10 * s, p.hair);
    ctx.beginPath();
    ctx.ellipse(headX, headY - 8 * s, 22.5 * s, 17 * s, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  } else if (p.hairStyle === 'spiky') {
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (1.08 + i * 0.17);
      const bx = headX + Math.cos(a) * 19 * s, by = headY + Math.sin(a) * 19 * s;
      poly(ctx, [[bx - 6 * s, by + 4 * s], [bx + 6 * s, by + 4 * s], [bx + Math.cos(a) * 10 * s, by + Math.sin(a) * 12 * s]], p.hair);
    }
    ctx.beginPath();
    ctx.ellipse(headX, headY - 9 * s, 22 * s, 15 * s, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  } else if (p.hairStyle === 'long') {
    rr(ctx, headX - 25 * s, headY - 16 * s, 13 * s, 52 * s, 6 * s); ctx.fill();
    rr(ctx, headX + 12 * s, headY - 16 * s, 13 * s, 52 * s, 6 * s); ctx.fill();
    ctx.beginPath();
    ctx.ellipse(headX, headY - 9 * s, 23 * s, 17 * s, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  } else if (p.hairStyle === 'curly') {
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (1.02 + i * 0.16);
      circle(ctx, headX + Math.cos(a) * 19 * s, headY + Math.sin(a) * 18 * s - 3 * s, 9.4 * s, p.hair);
    }
  } else {
    ctx.beginPath();
    ctx.ellipse(headX, headY - 9 * s, 22.5 * s, 16 * s, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ellipse(ctx, headX - 12 * s, headY - 17 * s, 11 * s, 6 * s, shade(p.hair, 0.12));
  }
}

export function drawPerson(ctx, p, time) {
  const s = p.s;
  const bob = Math.sin(time * 0.0026 + p.bobPhase) * 2.1 * s;
  const x = p.x, feetY = p.y;
  const bodyTop = feetY - 80 * s + bob;
  const headX = x, headY = feetY - 98 * s + bob;
  contactShadow(ctx, x, feetY + 3, 30 * s, 0.24);

  // Legs and shoes.
  [-1, 1].forEach((side) => {
    rr(ctx, x + side * 13 * s - 8.5 * s, feetY - 38 * s + bob * 0.4, 17 * s, 36 * s, 7 * s);
    ctx.fillStyle = side < 0 ? p.pants : shade(p.pants, -0.07);
    ctx.fill();
    ellipse(ctx, x + side * 13 * s + 3 * s, feetY - 1.5 * s, 12.5 * s, 5.6 * s, '#4a3428');
    ellipse(ctx, x + side * 13 * s + 3 * s, feetY - 4 * s, 12.5 * s, 4.6 * s, '#6e4f3a');
  });

  // Torso: rounded, wider at the hem, patterned, one-light shading.
  const torso = new Path2D();
  torso.moveTo(x - 21 * s, bodyTop + 6 * s);
  torso.quadraticCurveTo(x - 29 * s, bodyTop + 30 * s, x - 27 * s, bodyTop + 48 * s);
  torso.quadraticCurveTo(x, bodyTop + 56 * s, x + 27 * s, bodyTop + 48 * s);
  torso.quadraticCurveTo(x + 29 * s, bodyTop + 30 * s, x + 21 * s, bodyTop + 6 * s);
  torso.quadraticCurveTo(x, bodyTop - 3 * s, x - 21 * s, bodyTop + 6 * s);
  torso.closePath();
  ctx.fillStyle = p.shirt;
  ctx.fill(torso);
  ctx.save();
  ctx.clip(torso);
  ctx.fillStyle = shade(p.shirt, -0.1);
  ctx.fillRect(x + 12 * s, bodyTop - 4 * s, 20 * s, 64 * s);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(x - 28 * s, bodyTop - 2 * s, 56 * s, 8 * s);
  if (p.pattern === 'stripes') {
    ctx.fillStyle = p.patternColor;
    for (let i = 0; i < 3; i++) ctx.fillRect(x - 28 * s, bodyTop + (14 + i * 14) * s, 56 * s, 6.4 * s);
  } else if (p.pattern === 'dots') {
    const rng = makeRng(777);
    const spots = [];
    for (let i = 0; i < 15; i++) spots.push([rng.range(-17, 17), rng.range(14, 44)]);
    spots.slice(0, p.patternDots).forEach(([dx, dy]) => circle(ctx, x + dx * s, bodyTop + dy * s, 5.6 * s, p.patternColor));
  }
  ctx.restore();

  // Arms: far arm hangs, near arm reaches to the held item.
  const handX = x + 31 * s * p.flip, handY = feetY - 46 * s + bob;
  ctx.lineCap = 'round';
  ctx.strokeStyle = shade(p.shirt, -0.06);
  ctx.lineWidth = 13 * s;
  ctx.beginPath();
  ctx.moveTo(x - 22 * s * p.flip, bodyTop + 13 * s);
  ctx.quadraticCurveTo(x - 31 * s * p.flip, bodyTop + 30 * s, x - 28 * s * p.flip, feetY - 38 * s + bob);
  ctx.stroke();
  circle(ctx, x - 28 * s * p.flip, feetY - 36 * s + bob, 7 * s, p.skin);
  ctx.strokeStyle = p.shirt;
  ctx.beginPath();
  ctx.moveTo(x + 22 * s * p.flip, bodyTop + 13 * s);
  ctx.quadraticCurveTo(x + 33 * s * p.flip, bodyTop + 28 * s, handX, handY);
  ctx.stroke();

  drawHeldItem(ctx, p, handX, handY, time);
  circle(ctx, handX, handY, 7 * s, p.skin);

  // Scarf over the collar.
  if (p.scarf) {
    rr(ctx, x - 17 * s, feetY - 82 * s + bob, 34 * s, 12 * s, 6 * s);
    ctx.fillStyle = p.scarf; ctx.fill();
    rr(ctx, x + 6 * s, feetY - 74 * s + bob, 11 * s, 24 * s, 5 * s);
    ctx.fillStyle = shade(p.scarf, -0.09); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(x + 6 * s, feetY - 56 * s + bob, 11 * s, 3.4 * s);
  }

  // Head: ears, face, hair, hat.
  circle(ctx, headX - 22 * s, headY + 3 * s, 6.4 * s, shade(p.skin, -0.05));
  circle(ctx, headX + 22 * s, headY + 3 * s, 6.4 * s, shade(p.skin, -0.05));
  const faceGrad = ctx.createRadialGradient(headX - 8 * s, headY - 10 * s, 6 * s, headX, headY, 30 * s);
  faceGrad.addColorStop(0, shade(p.skin, 0.06));
  faceGrad.addColorStop(1, shade(p.skin, -0.05));
  circle(ctx, headX, headY, 23 * s, faceGrad);
  drawHair(ctx, p, headX, headY);
  const look = 2.4 * s * p.flip;
  circle(ctx, headX - 8 * s + look, headY + 2 * s, 2.9 * s, '#2c2430');
  circle(ctx, headX + 8 * s + look, headY + 2 * s, 2.9 * s, '#2c2430');
  circle(ctx, headX - 7 * s + look, headY + 0.8 * s, 1 * s, '#ffffff');
  circle(ctx, headX + 9 * s + look, headY + 0.8 * s, 1 * s, '#ffffff');
  ellipse(ctx, headX - 14.5 * s, headY + 9.5 * s, 5.4 * s, 3.4 * s, 'rgba(244,130,130,0.55)');
  ellipse(ctx, headX + 14.5 * s, headY + 9.5 * s, 5.4 * s, 3.4 * s, 'rgba(244,130,130,0.55)');
  ctx.strokeStyle = '#8a4a3a';
  ctx.lineWidth = 2.6 * s;
  ctx.beginPath();
  if (p.smile) ctx.arc(headX + look * 0.5, headY + 7.5 * s, 7.5 * s, 0.25, Math.PI - 0.25);
  else ctx.arc(headX + look * 0.5, headY + 13 * s, 4.6 * s, 0, Math.PI * 2);
  ctx.stroke();
  drawHat(ctx, p, headX, headY);
}
