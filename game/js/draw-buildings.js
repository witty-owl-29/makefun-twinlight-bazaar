// Shops, houses and trees: extruded walls with a shaded side face give the
// isometric chunky-3D read; awnings, signs, flags and lit windows carry
// several of each scene's fair differences.
import { circle, ellipse, poly, rr, contactShadow, drawSymbol } from './shapes.js';
import { shade } from './color.js';
import { makeRng } from './rng.js';

function drawRoof(ctx, b, topY, time) {
  const { x, w } = b;
  const depth = 15;
  if (b.roofStyle === 'dome') {
    ctx.beginPath();
    ctx.ellipse(x + w / 2, topY + 16, w * 0.52, 52, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = b.roof; ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + w * 0.66, topY + 16, w * 0.34, 44, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = shade(b.roof, -0.08); ctx.fill();
    circle(ctx, x + w / 2, topY - 38, 6, shade(b.roof, 0.14));
    ctx.fillStyle = shade(b.roof, -0.14);
    ctx.fillRect(x - 4, topY + 12, w + 8, 9);
  } else if (b.roofStyle === 'flat') {
    poly(ctx, [[x - 5, topY + 12], [x + 12, topY - 8], [x + w + 12, topY - 8], [x + w + 5, topY + 12]], shade(b.roof, 0.1));
    ctx.fillStyle = b.roof;
    ctx.fillRect(x - 5, topY + 12, w + 10, 12);
    rr(ctx, x + w * 0.62, topY - 26, 30, 20, 4); ctx.fillStyle = shade(b.roof, 0.16); ctx.fill();
  } else if (b.roofStyle === 'tent') {
    const apex = topY - 52;
    for (let i = 0; i < 6; i++) {
      const x0 = x - 8 + (i * (w + 16)) / 6, x1 = x - 8 + ((i + 1) * (w + 16)) / 6;
      poly(ctx, [[x0, topY + 14], [x1, topY + 14], [x + w / 2, apex]], i % 2 ? '#fff6e8' : b.roof);
    }
    circle(ctx, x + w / 2, apex - 2, 6, '#ffd97a');
  } else if (b.roofStyle === 'pagoda') {
    poly(ctx, [[x - 14, topY + 18], [x + w / 2, topY - 34], [x + w + 14, topY + 18], [x + w + 4, topY + 26], [x + w / 2, topY - 16], [x - 4, topY + 26]], b.roof);
    poly(ctx, [[x + w * 0.22, topY - 12], [x + w / 2, topY - 52], [x + w * 0.78, topY - 12]], shade(b.roof, 0.07));
    circle(ctx, x + w / 2, topY - 54, 5, '#ffd97a');
  } else {
    // gable / steep / barn / hut: two sloped faces plus a shaded side.
    const peak = b.roofStyle === 'steep' ? 62 : b.roofStyle === 'hut' ? 40 : 50;
    poly(ctx, [[x - 8, topY + 16], [x + w / 2, topY - peak + 16], [x + w / 2, topY + 16]], shade(b.roof, 0.06));
    poly(ctx, [[x + w / 2, topY - peak + 16], [x + w + 8 + depth * 0.4, topY + 8], [x + w + 8, topY + 16], [x + w / 2, topY + 16]], shade(b.roof, -0.13));
    ctx.strokeStyle = 'rgba(0,0,0,0.14)';
    ctx.lineWidth = 2;
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      ctx.beginPath();
      ctx.moveTo(x - 8 + (w / 2 + 8) * t, topY + 16 - peak * t);
      ctx.lineTo(x + w / 2 + (w / 2 + 8) * t, topY + 16 - peak * t + 4);
      ctx.stroke();
    }
    if (b.roofStyle === 'hut') {
      ctx.strokeStyle = 'rgba(120,84,50,0.5)';
      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        ctx.moveTo(x + 6 + i * (w / 6), topY + 15);
        ctx.lineTo(x + 2 + i * (w / 6), topY + 26);
        ctx.stroke();
      }
    }
  }
  if (b.chimney && b.roofStyle !== 'tent' && b.roofStyle !== 'dome') {
    const cx = x + w * 0.78;
    rr(ctx, cx, topY - 34, 17, 40, 3); ctx.fillStyle = '#a86a52'; ctx.fill();
    rr(ctx, cx - 2, topY - 40, 21, 9, 3); ctx.fillStyle = '#8a5540'; ctx.fill();
    for (let i = 0; i < 3; i++) {
      const rise = ((time * 0.012 + i * 26) % 78);
      circle(ctx, cx + 8 + Math.sin((time * 0.001 + i) * 2) * 4, topY - 48 - rise, 5 + rise * 0.09, `rgba(255,255,255,${(0.5 - rise / 170).toFixed(2)})`);
    }
  }
  if (b.flag) {
    const fx = x + w / 2, fy = topY - (b.roofStyle === 'tent' ? 56 : b.roofStyle === 'dome' ? 42 : 40);
    ctx.strokeStyle = '#6e5540';
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(fx, fy + 34); ctx.lineTo(fx, fy - 16); ctx.stroke();
    const wave = Math.sin(time * 0.005 + fx) * 3;
    poly(ctx, [
      [fx, fy - 16],
      [fx + 30 * b.flag.dir, fy - 9 + wave],
      [fx, fy + 1],
    ], b.flag.color);
    circle(ctx, fx, fy - 18, 3.6, '#ffd97a');
  }
}

export function drawBuilding(ctx, model, b, time) {
  const topY = b.baseY - b.h;
  const depth = 15;
  contactShadow(ctx, b.x + b.w / 2 + 6, b.baseY + 5, b.w * 0.58, 0.18);
  // Shaded side face (the 3D extrusion) then the lit front.
  poly(ctx, [[b.x + b.w, topY + 14], [b.x + b.w + depth, topY + 2], [b.x + b.w + depth, b.baseY - 10], [b.x + b.w, b.baseY]], shade(b.wall, -0.16));
  const wallGrad = ctx.createLinearGradient(b.x, topY, b.x, b.baseY);
  wallGrad.addColorStop(0, shade(b.wall, 0.045));
  wallGrad.addColorStop(1, shade(b.wall, -0.05));
  ctx.fillStyle = wallGrad;
  ctx.fillRect(b.x, topY + 12, b.w, b.h - 12);
  // Corner posts and the trim band that carries one possible difference.
  ctx.fillStyle = shade(b.trim, -0.05);
  ctx.fillRect(b.x, topY + 12, 7, b.h - 12);
  ctx.fillRect(b.x + b.w - 7, topY + 12, 7, b.h - 12);
  ctx.fillRect(b.x, b.baseY - 100, b.w, 9);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(b.x, b.baseY - 100, b.w, 3);

  b.windows.forEach((win) => {
    const wx = b.x + win.dx, wy = topY + win.dy;
    rr(ctx, wx - 3, wy - 3, 28, 34, 7); ctx.fillStyle = shade(b.trim, -0.1); ctx.fill();
    rr(ctx, wx, wy, 22, 28, 5);
    ctx.fillStyle = win.lit ? '#ffd97a' : (model.world.night ? '#2c2450' : '#9fd4e8');
    ctx.fill();
    if (win.lit) {
      const glow = ctx.createRadialGradient(wx + 11, wy + 14, 2, wx + 11, wy + 14, 30);
      glow.addColorStop(0, 'rgba(255,217,122,0.4)');
      glow.addColorStop(1, 'rgba(255,217,122,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(wx - 20, wy - 18, 62, 64);
    }
    ctx.strokeStyle = 'rgba(90,60,40,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(wx + 11, wy); ctx.lineTo(wx + 11, wy + 28); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx, wy + 14); ctx.lineTo(wx + 22, wy + 14); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    poly(ctx, [[wx + 3, wy + 24], [wx + 10, wy + 3], [wx + 15, wy + 3], [wx + 8, wy + 24]], 'rgba(255,255,255,0.30)');
  });

  // Door with an arched top, knob and step.
  const doorX = b.x + b.w * b.doorSide, doorY = b.baseY - 54;
  rr(ctx, doorX - 3, doorY - 12, 36, 66, 16); ctx.fillStyle = shade(b.trim, -0.12); ctx.fill();
  rr(ctx, doorX, doorY - 9, 30, 63, 14); ctx.fillStyle = b.door; ctx.fill();
  ctx.save();
  rr(ctx, doorX, doorY - 9, 30, 63, 14); ctx.clip();
  ctx.fillStyle = shade(b.door, -0.1);
  ctx.fillRect(doorX + 19, doorY - 9, 11, 63);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(doorX, doorY - 9, 30, 7);
  ctx.restore();
  circle(ctx, doorX + 23, doorY + 22, 3.4, '#ffd97a');
  ellipse(ctx, doorX + 15, b.baseY + 3, 24, 5, 'rgba(90,60,40,0.35)');

  // Striped shop awning over the door side.
  if (b.awning) {
    const aw = b.w * 0.86, ax = b.x + (b.w - aw) / 2, ay = b.baseY - 72;
    poly(ctx, [[ax, ay], [ax + aw, ay], [ax + aw + 8, ay + 24], [ax - 8, ay + 24]], shade(b.awning.c1, -0.16));
    const stripeW = aw / b.awning.stripes;
    for (let i = 0; i < b.awning.stripes; i++) {
      const x0 = ax + i * stripeW;
      poly(ctx, [[x0, ay], [x0 + stripeW, ay], [x0 + stripeW + (i / b.awning.stripes - 0.5) * 14, ay + 24], [x0 + ((i + 1) / b.awning.stripes - 0.5) * 14, ay + 24]], i % 2 ? b.awning.c2 : b.awning.c1);
      circle(ctx, x0 + stripeW / 2 + (i / b.awning.stripes - 0.5) * 14, ay + 25, stripeW * 0.34, i % 2 ? shade(b.awning.c2, -0.06) : shade(b.awning.c1, -0.1));
    }
  }

  drawRoof(ctx, b, topY, time);

  // Hanging shop sign: board, chains, symbol.
  if (b.sign) {
    const sx = b.x + b.w / 2, sy = topY + 30;
    ctx.strokeStyle = 'rgba(70,48,30,0.8)';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(sx - 16, sy - 20); ctx.lineTo(sx - 20, sy - 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx + 16, sy - 20); ctx.lineTo(sx + 20, sy - 6); ctx.stroke();
    rr(ctx, sx - 27, sy - 18, 54, 38, 10);
    ctx.fillStyle = model.world.night ? '#2c2450' : '#fff6e8'; ctx.fill();
    ctx.lineWidth = 3.4;
    ctx.strokeStyle = b.sign.color;
    rr(ctx, sx - 27, sy - 18, 54, 38, 10); ctx.stroke();
    drawSymbol(ctx, b.sign.symbol, sx, sy + 1, 13, b.sign.color);
  }
}

export function drawTree(ctx, model, tree, time) {
  const { x, baseY, s, kind } = tree;
  const rng = makeRng(tree.seed);
  contactShadow(ctx, x + 4, baseY + 4, 34 * s, 0.18);
  if (kind === 'palm') {
    ctx.strokeStyle = '#8a5a3b';
    ctx.lineWidth = 11 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + 8 * s, baseY - 62 * s, x + 20 * s, baseY - 104 * s);
    ctx.stroke();
    const topX = x + 20 * s, topY = baseY - 104 * s;
    ctx.strokeStyle = tree.leaf;
    ctx.lineWidth = 7 * s;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.08 + i * 0.15) + Math.sin(time * 0.0012 + i) * 0.02;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(topX + Math.cos(a) * 40 * s, topY - Math.sin(a) * 34 * s - 8, topX + Math.cos(a) * 62 * s, topY - Math.sin(a) * 30 * s + 22 * s);
      ctx.stroke();
    }
    circle(ctx, topX - 7 * s, topY + 8 * s, 7 * s, '#a86f3a');
    circle(ctx, topX + 8 * s, topY + 9 * s, 7 * s, '#96602f');
  } else if (kind === 'pine') {
    rr(ctx, x - 6 * s, baseY - 34 * s, 12 * s, 36 * s, 4); ctx.fillStyle = '#6e4630'; ctx.fill();
    for (let i = 0; i < 4; i++) {
      const w = (86 - i * 17) * s, y = baseY - 26 * s - i * 34 * s;
      poly(ctx, [[x - w / 2, y], [x + w / 2, y], [x, y - 52 * s]], shade(tree.leaf, i * 0.03));
      poly(ctx, [[x, y - 52 * s], [x + w / 2, y], [x, y]], shade(tree.leaf, -0.07 + i * 0.03));
      if (model.world.id === 'alpine') poly(ctx, [[x - w * 0.2, y - 34 * s], [x, y - 52 * s], [x + w * 0.2, y - 34 * s]], 'rgba(255,255,255,0.9)');
    }
  } else {
    rr(ctx, x - 7 * s, baseY - 52 * s, 14 * s, 54 * s, 6); ctx.fillStyle = '#7a4f33'; ctx.fill();
    ctx.strokeStyle = '#7a4f33';
    ctx.lineWidth = 8 * s;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, baseY - 44 * s); ctx.lineTo(x - 26 * s, baseY - 74 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, baseY - 48 * s); ctx.lineTo(x + 27 * s, baseY - 78 * s); ctx.stroke();
    const cy = baseY - 104 * s;
    const blobs = [[0, -16, 42], [-34, 4, 32], [34, 4, 32], [-16, -34, 30], [18, -36, 31], [0, 10, 34]];
    blobs.forEach(([dx, dy, r], i) => {
      circle(ctx, x + dx * s, cy + dy * s, r * s, shade(tree.leaf, (i % 3) * 0.035 - 0.02));
    });
    circle(ctx, x - 14 * s, cy - 30 * s, 22 * s, 'rgba(255,255,255,0.16)');
    // Fruit dots clustered near the canopy heart (a difference anchor).
    const fruitRng = makeRng(tree.seed + 7);
    const fruitCx = Math.min(578, Math.max(42, x));
    for (let i = 0; i < tree.fruitCount; i++) {
      const a = fruitRng.range(0, Math.PI * 2), d = fruitRng.range(4, 30) * s;
      const fx = fruitCx + Math.cos(a) * d, fy = cy + Math.sin(a) * d * 0.8;
      circle(ctx, fx, fy, 6 * s, tree.fruit);
      circle(ctx, fx - 2 * s, fy - 2 * s, 2 * s, 'rgba(255,255,255,0.55)');
    }
    if (kind === 'sakura') {
      for (let i = 0; i < 8; i++) {
        const px = x + rng.range(-52, 52) * s;
        const py = baseY - ((time * 0.014 + i * 23) % 110) * s;
        ellipse(ctx, px + Math.sin(time * 0.002 + i * 2) * 7, py, 4.4, 2.8, 'rgba(246,168,200,0.85)');
      }
    }
  }
}
