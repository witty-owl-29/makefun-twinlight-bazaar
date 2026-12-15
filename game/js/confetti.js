// Win confetti: 160 paper pieces over the whole stage, gravity and flutter.
const COLORS = ['#e8452c', '#f6c453', '#2e9e8f', '#3f7fbf', '#ef6aa5', '#7ac74f', '#8e5bb5'];
let pieces = [];
let startedAt = 0;

export function burstConfetti(now) {
  startedAt = now;
  pieces = Array.from({ length: 170 }, (_, i) => ({
    x: (i * 613) % 1280,
    y: -30 - ((i * 389) % 260),
    vx: ((i * 71) % 90) - 45,
    vy: 130 + ((i * 53) % 150),
    w: 7 + (i % 5) * 2,
    h: 10 + (i % 4) * 3,
    rot: (i * 0.7) % 6.28,
    spin: ((i % 7) - 3) * 2.4,
    color: COLORS[i % COLORS.length],
  }));
}
export function stopConfetti() {
  pieces = [];
}
export function drawConfetti(ctx, now, dt) {
  if (!pieces.length) return;
  if (now - startedAt > 5200) { pieces = []; ctx.clearRect(0, 0, 1280, 800); return; }
  ctx.clearRect(0, 0, 1280, 800);
  pieces.forEach((p) => {
    p.x += (p.vx + Math.sin(now * 0.004 + p.rot) * 34) * dt;
    p.y += p.vy * dt;
    p.rot += p.spin * dt;
    if (p.y > 830) p.y = -24;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.sin(now * 0.006 + p.rot)));
    ctx.restore();
  });
}
