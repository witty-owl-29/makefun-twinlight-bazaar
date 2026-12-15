// Sky, far skyline and plaza floor: the layered depth behind the twins.
// Animation (cloud drift, star twinkle, ferris turn) runs on the same clock
// for both panels, so the pair stays identical apart from the 12 accents.
import { circle, ellipse, poly, rr } from './shapes.js';
import { shade } from './color.js';
import { makeRng } from './rng.js';
import { HORIZON } from './scene-builder.js';
import { PANEL_W, PANEL_H } from './worlds.js';

export function drawSky(ctx, model, time) {
  const { world } = model;
  const grad = ctx.createLinearGradient(0, 0, 0, HORIZON + 30);
  grad.addColorStop(0, world.sky[2]);
  grad.addColorStop(0.55, world.sky[1]);
  grad.addColorStop(1, world.sky[0]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, HORIZON + 30);

  const [sx, sy] = [world.sunPos[0] * PANEL_W, world.sunPos[1] * PANEL_H];
  const glow = ctx.createRadialGradient(sx, sy, 8, sx, sy, 110);
  glow.addColorStop(0, world.night ? 'rgba(253,246,216,0.5)' : 'rgba(255,243,196,0.75)');
  glow.addColorStop(1, 'rgba(255,243,196,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sx - 110, sy - 110, 220, 220);
  circle(ctx, sx, sy, world.night ? 30 : 36, world.sun);
  if (world.night) {
    circle(ctx, sx - 10, sy - 6, 6, 'rgba(190,180,150,0.55)');
    circle(ctx, sx + 12, sy + 12, 4.5, 'rgba(190,180,150,0.5)');
    circle(ctx, sx + 6, sy - 16, 3.6, 'rgba(190,180,150,0.45)');
  }

  model.stars.forEach((star) => {
    const a = 0.45 + 0.55 * Math.abs(Math.sin(time * 0.0016 + star.tw));
    circle(ctx, star.x, star.y, star.r, `rgba(255,250,220,${a.toFixed(2)})`);
  });
  model.clouds.forEach((cloud) => {
    const x = ((cloud.x + time * 0.004 * cloud.drift) % (PANEL_W + 160)) - 80;
    const fill = world.night ? 'rgba(90,70,140,0.55)' : 'rgba(255,255,255,0.88)';
    ellipse(ctx, x, cloud.y, 44 * cloud.s, 15 * cloud.s, fill);
    ellipse(ctx, x - 26 * cloud.s, cloud.y + 5 * cloud.s, 30 * cloud.s, 12 * cloud.s, fill);
    ellipse(ctx, x + 28 * cloud.s, cloud.y + 5 * cloud.s, 32 * cloud.s, 12 * cloud.s, fill);
    ellipse(ctx, x + 2 * cloud.s, cloud.y - 10 * cloud.s, 30 * cloud.s, 14 * cloud.s, fill);
  });
  ctx.strokeStyle = 'rgba(60,50,80,0.65)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  model.birds.forEach((bird) => {
    const flap = Math.sin(time * 0.006 + bird.ph) * 4 * bird.s;
    ctx.beginPath();
    ctx.moveTo(bird.x - 11 * bird.s, bird.y + flap);
    ctx.quadraticCurveTo(bird.x - 4 * bird.s, bird.y - 5 * bird.s, bird.x, bird.y);
    ctx.quadraticCurveTo(bird.x + 4 * bird.s, bird.y - 5 * bird.s, bird.x + 11 * bird.s, bird.y + flap);
    ctx.stroke();
  });
}

function drawFarItem(ctx, model, item, time) {
  const { world } = model;
  if (item.kind === 'peak') {
    poly(ctx, [[item.x - item.w / 2, HORIZON], [item.x, HORIZON - item.h], [item.x + item.w / 2, HORIZON]], world.far);
    poly(ctx, [[item.x, HORIZON - item.h], [item.x + item.w / 2, HORIZON], [item.x + item.w * 0.08, HORIZON]], shade(world.far, -0.07));
    if (item.snow) poly(ctx, [[item.x - 26, HORIZON - item.h + 34], [item.x, HORIZON - item.h], [item.x + 26, HORIZON - item.h + 34], [item.x + 10, HORIZON - item.h + 26], [item.x, HORIZON - item.h + 38], [item.x - 12, HORIZON - item.h + 25]], '#ffffff');
  } else if (item.kind === 'tower') {
    ctx.fillStyle = world.far;
    ctx.fillRect(item.x - item.w / 2, HORIZON - item.h, item.w, item.h);
    const rng = makeRng(item.seed);
    for (let wy = HORIZON - item.h + 14; wy < HORIZON - 16; wy += 20) {
      for (let wx = item.x - item.w / 2 + 8; wx < item.x + item.w / 2 - 10; wx += 15) {
        ctx.fillStyle = rng.chance(0.55) ? 'rgba(255,217,122,0.9)' : 'rgba(140,130,200,0.35)';
        ctx.fillRect(wx, wy, 8, 11);
      }
    }
  } else if (item.kind === 'dune') {
    ctx.beginPath();
    ctx.ellipse(item.x, HORIZON + 6, item.w / 2, item.h, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = world.far; ctx.fill();
    ctx.beginPath();
    ctx.ellipse(item.x + item.w * 0.14, HORIZON + 6, item.w * 0.36, item.h * 0.8, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = shade(world.far, 0.05); ctx.fill();
  } else if (item.kind === 'far-dome') {
    ctx.fillStyle = shade(world.far, 0.06);
    ctx.fillRect(item.x - 34 * item.s, HORIZON - 44 * item.s, 68 * item.s, 44 * item.s);
    ctx.beginPath();
    ctx.ellipse(item.x, HORIZON - 44 * item.s, 38 * item.s, 34 * item.s, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = shade(world.far, -0.04); ctx.fill();
  } else if (item.kind === 'boat') {
    const bob = Math.sin(time * 0.0016 + item.x) * 2.2;
    ctx.strokeStyle = 'rgba(90,60,40,0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(item.x, item.y + bob); ctx.lineTo(item.x, item.y - 52 * item.s + bob); ctx.stroke();
    poly(ctx, [[item.x + 3, item.y - 50 * item.s + bob], [item.x + 3, item.y - 8 + bob], [item.x + 34 * item.s, item.y - 8 + bob]], item.sail);
    poly(ctx, [[item.x - 3, item.y - 42 * item.s + bob], [item.x - 3, item.y - 8 + bob], [item.x - 26 * item.s, item.y - 8 + bob]], '#fff6e8');
    poly(ctx, [[item.x - 30 * item.s, item.y + bob], [item.x + 36 * item.s, item.y + bob], [item.x + 24 * item.s, item.y + 12 * item.s + bob], [item.x - 20 * item.s, item.y + 12 * item.s + bob]], '#8a5a3b');
  } else if (item.kind === 'lighthouse') {
    const x = item.x, base = HORIZON + 4;
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? '#e8452c' : '#fff6e8';
      const wBot = 30 - i * 2.4, wTop = 30 - (i + 1) * 2.4;
      poly(ctx, [[x - wBot / 2, base - i * 34], [x + wBot / 2, base - i * 34], [x + wTop / 2, base - (i + 1) * 34], [x - wTop / 2, base - (i + 1) * 34]], ctx.fillStyle);
    }
    rr(ctx, x - 13, base - 196, 26, 22, 5); ctx.fillStyle = '#ffd97a'; ctx.fill();
    poly(ctx, [[x - 17, base - 196], [x + 17, base - 196], [x, base - 218]], '#3a2a4e');
  } else if (item.kind === 'torii') {
    const x = item.x, base = HORIZON + 4;
    ctx.fillStyle = '#b03a3a';
    ctx.fillRect(x - 44, base - 118, 11, 118);
    ctx.fillRect(x + 33, base - 118, 11, 118);
    rr(ctx, x - 62, base - 140, 124, 15, 6); ctx.fill();
    rr(ctx, x - 50, base - 104, 100, 11, 5); ctx.fill();
    ctx.fillRect(x - 5, base - 125, 10, 22);
  } else if (item.kind === 'windmill') {
    const x = item.x, base = HORIZON + 4;
    poly(ctx, [[x - 30, base], [x + 30, base], [x + 17, base - 128], [x - 17, base - 128]], '#f2e2c4');
    poly(ctx, [[x - 22, base - 128], [x + 22, base - 128], [x, base - 158]], '#8a5a3b');
    ctx.save();
    ctx.translate(x, base - 140);
    ctx.rotate(time * 0.00022);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      rr(ctx, -6, -86, 15, 80, 6); ctx.fillStyle = 'rgba(255,246,232,0.92)'; ctx.fill();
      ctx.strokeStyle = 'rgba(120,84,50,0.7)'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.restore();
    circle(ctx, x, base - 140, 8, '#8a5a3b');
  } else if (item.kind === 'ferris') {
    const { x, y, r } = item;
    ctx.strokeStyle = 'rgba(220,200,255,0.75)';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - r * 0.55, HORIZON + 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + r * 0.55, HORIZON + 6); ctx.stroke();
    ctx.lineWidth = 4;
    circle(ctx, x, y, r, null); ctx.strokeStyle = 'rgba(255,217,122,0.85)'; ctx.stroke();
    circle(ctx, x, y, r * 0.62, null); ctx.strokeStyle = 'rgba(220,200,255,0.5)'; ctx.stroke();
    const turn = time * 0.00012;
    item.cabins.forEach((color, i) => {
      const a = turn + (i * Math.PI) / 4;
      const cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r;
      ctx.strokeStyle = 'rgba(255,217,122,0.6)';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(cx, cy); ctx.stroke();
      rr(ctx, cx - 13, cy - 4, 26, 22, 8); ctx.fillStyle = color; ctx.fill();
      poly(ctx, [[cx - 15, cy - 4], [cx + 15, cy - 4], [cx, cy - 17]], shade(color, -0.12));
      circle(ctx, cx, cy + 6, 4.5, 'rgba(255,255,255,0.85)');
    });
    circle(ctx, x, y, 11, '#ffd97a');
  } else if (item.kind === 'far-tent') {
    const base = HORIZON + 6;
    poly(ctx, [[item.x - item.w / 2, base], [item.x, base - item.h], [item.x + item.w / 2, base]], shade(item.color, -0.16));
    poly(ctx, [[item.x - item.w / 4, base], [item.x, base - item.h], [item.x + item.w / 4, base]], item.color);
  }
}

export function drawFar(ctx, model, time) {
  const { world } = model;
  if (world.backdrop === 'harbor' || world.backdrop === 'beach') {
    const sea = ctx.createLinearGradient(0, HORIZON - 78, 0, HORIZON + 10);
    sea.addColorStop(0, '#3fb8d9');
    sea.addColorStop(1, '#1e7fa8');
    ctx.fillStyle = sea;
    ctx.fillRect(0, HORIZON - 78, PANEL_W, 88);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 9; i++) {
      const y = HORIZON - 64 + i * 9;
      const off = Math.sin(time * 0.0012 + i * 1.7) * 9;
      ctx.beginPath();
      for (let x = -10; x <= PANEL_W + 10; x += 26) {
        const yy = y + Math.sin((x + off) * 0.05 + i) * 1.8;
        x === -10 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
  }
  model.far.forEach((item) => drawFarItem(ctx, model, item, time));
}

export function drawGround(ctx, model) {
  const { world } = model;
  const grad = ctx.createLinearGradient(0, HORIZON, 0, PANEL_H);
  grad.addColorStop(0, world.groundDark);
  grad.addColorStop(0.25, world.ground);
  grad.addColorStop(1, shade(world.ground, -0.05));
  ctx.fillStyle = grad;
  ctx.fillRect(0, HORIZON, PANEL_W, PANEL_H - HORIZON);

  // Plaza trapezoid with perspective paving: depth the eye can walk into.
  poly(ctx, [[86, HORIZON + 8], [534, HORIZON + 8], [612, PANEL_H], [8, PANEL_H]], world.plaza);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(86, HORIZON + 8); ctx.lineTo(534, HORIZON + 8); ctx.lineTo(612, PANEL_H); ctx.lineTo(8, PANEL_H);
  ctx.closePath(); ctx.clip();
  ctx.strokeStyle = world.night ? 'rgba(255,240,210,0.16)' : 'rgba(140,100,60,0.20)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i <= 10; i++) {
    const topX = 86 + i * 44.8, botX = 8 + i * 60.4;
    ctx.beginPath(); ctx.moveTo(topX, HORIZON + 8); ctx.lineTo(botX, PANEL_H); ctx.stroke();
  }
  [0.1, 0.24, 0.42, 0.64, 0.9].forEach((t) => {
    const y = HORIZON + 8 + t * (PANEL_H - HORIZON - 8);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(PANEL_W, y); ctx.stroke();
  });
  // Checker medallion at the plaza heart.
  const mx = PANEL_W / 2, my = 478;
  for (let ring = 3; ring >= 1; ring--) {
    ellipse(ctx, mx, my, ring * 34, ring * 11, ring % 2 ? shade(world.plaza, -0.1) : shade(world.plaza, 0.05));
  }
  ctx.restore();

  model.strip.speckles.forEach((s) => {
    circle(ctx, s.x, s.y, s.r, world.night ? 'rgba(255,240,210,0.20)' : 'rgba(120,84,50,0.18)');
  });
  if (world.backdrop === 'neon') {
    // Wet-street neon reflections.
    const rng = makeRng(4242);
    for (let i = 0; i < 26; i++) {
      const x = rng.range(20, 600), y = rng.range(HORIZON + 30, PANEL_H - 16);
      ctx.fillStyle = ['rgba(255,79,163,0.20)', 'rgba(34,211,238,0.20)', 'rgba(250,204,21,0.18)'][i % 3];
      rr(ctx, x, y, rng.range(14, 44), 4.5, 2.2); ctx.fill();
    }
  }
}

export function drawBunting(ctx, model, time) {
  model.bunting.forEach((str) => {
    const pointAt = (t) => [
      str.x1 + (str.x2 - str.x1) * t,
      str.y1 + (str.y2 - str.y1) * t + Math.sin(t * Math.PI) * str.sag + Math.sin(time * 0.0016 + t * 5) * 1.6,
    ];
    ctx.strokeStyle = 'rgba(70,48,30,0.75)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const [x, y] = pointAt(i / 24);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    str.pennants.forEach((color, i) => {
      const t0 = i / str.pennants.length, t1 = (i + 0.82) / str.pennants.length;
      const [x0, y0] = pointAt(t0), [x1, y1] = pointAt(t1);
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + 25;
      poly(ctx, [[x0, y0], [x1, y1], [mx, my]], color);
      poly(ctx, [[mx, my], [x1, y1], [(mx + x1) / 2, (my + y1) / 2]], shade(color, -0.1));
    });
  });
}

export function drawFlowerStrip(ctx, model) {
  model.strip.flowers.forEach((f) => {
    ctx.strokeStyle = model.world.night ? '#3f7a56' : '#4a8f57';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(f.x, f.y + 12); ctx.lineTo(f.x, f.y + 2); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      circle(ctx, f.x + Math.cos(a) * 4.6 * f.s, f.y + Math.sin(a) * 4.6 * f.s, 3.6 * f.s, f.color);
    }
    circle(ctx, f.x, f.y, 2.8 * f.s, '#fff3c4');
  });
}
