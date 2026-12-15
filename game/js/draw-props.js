// Ground props that dress each plaza: crates, lanterns, snowmen, carpets,
// surfboards... Every prop wears a main colour and an accent colour, and
// either one can be the accent that changes on the twin.
import { circle, ellipse, poly, rr, contactShadow, drawSymbol } from './shapes.js';
import { shade } from './color.js';

export function drawProp(ctx, prop, time) {
  const { x, y, s, color, accent } = prop;
  contactShadow(ctx, x, y + 3, 27 * s, 0.2);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  if (prop.kind === 'crate') {
    poly(ctx, [[18, -44], [30, -54], [30, -10], [18, 0]], shade('#b5824e', -0.18));
    poly(ctx, [[-22, -44], [-10, -54], [30, -54], [18, -44]], shade('#b5824e', 0.1));
    rr(ctx, -22, -44, 40, 44, 4); ctx.fillStyle = '#c4915c'; ctx.fill();
    ctx.strokeStyle = 'rgba(110,70,40,0.65)'; ctx.lineWidth = 3;
    ctx.strokeRect(-18, -40, 32, 36);
    ctx.beginPath(); ctx.moveTo(-18, -40); ctx.lineTo(14, -4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, -40); ctx.lineTo(-18, -4); ctx.stroke();
    rr(ctx, -22, -44, 40, 9, 4); ctx.fillStyle = color; ctx.fill();
    drawSymbol(ctx, prop.symbol, -2, -22, 10, accent);
  } else if (prop.kind === 'barrel') {
    ctx.beginPath();
    ctx.moveTo(-17, -46);
    ctx.quadraticCurveTo(-23, -22, -16, 0);
    ctx.lineTo(16, 0);
    ctx.quadraticCurveTo(23, -22, 17, -46);
    ctx.closePath();
    ctx.fillStyle = '#a87448'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = shade('#a87448', -0.13); ctx.fillRect(7, -48, 16, 50);
    ctx.fillStyle = color; ctx.fillRect(-23, -36, 46, 7);
    ctx.fillStyle = accent; ctx.fillRect(-23, -14, 46, 7);
    ctx.restore();
    ellipse(ctx, 0, -46, 17, 5.4, '#c4915c');
    ellipse(ctx, 0, -46, 11, 3.4, '#a87448');
  } else if (prop.kind === 'lantern' || prop.kind === 'lamp') {
    ctx.strokeStyle = '#4a3a5e'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -62); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -62); ctx.quadraticCurveTo(12, -68, 17, -58); ctx.stroke();
    const glow = ctx.createRadialGradient(17, -44, 2, 17, -44, 42);
    glow.addColorStop(0, 'rgba(255,217,122,0.6)');
    glow.addColorStop(1, 'rgba(255,217,122,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-25, -86, 84, 84);
    rr(ctx, 6, -60, 22, 30, 9); ctx.fillStyle = color; ctx.fill();
    rr(ctx, 6, -60, 22, 8, 4); ctx.fillStyle = accent; ctx.fill();
    ellipse(ctx, 17, -44, 6.4, 9, 'rgba(255,243,196,0.95)');
    ellipse(ctx, 0, 1, 13, 4.4, '#3a2c50');
  } else if (prop.kind === 'stone-lantern') {
    rr(ctx, -13, -16, 26, 16, 4); ctx.fillStyle = '#9aa4ae'; ctx.fill();
    rr(ctx, -6, -40, 12, 26, 4); ctx.fillStyle = '#aab4be'; ctx.fill();
    rr(ctx, -15, -58, 30, 20, 5); ctx.fillStyle = '#9aa4ae'; ctx.fill();
    rr(ctx, -9, -53, 18, 11, 3); ctx.fillStyle = color; ctx.fill();
    ellipse(ctx, 0, -47.5, 5, 4, 'rgba(255,243,196,0.95)');
    poly(ctx, [[-20, -58], [20, -58], [0, -74]], shade(accent, -0.08));
    circle(ctx, 0, -76, 4.4, accent);
    ctx.fillStyle = accent; ctx.fillRect(-13, -20, 26, 5);
  } else if (prop.kind === 'basket') {
    poly(ctx, [[-21, -20], [21, -20], [15, 2], [-15, 2]], '#b5824e');
    ctx.fillStyle = color; ctx.fillRect(-20, -13, 40, 6);
    ctx.fillStyle = accent; ctx.fillRect(-17.5, -3, 35, 5);
    circle(ctx, -11, -25, 8.4, color);
    circle(ctx, 1, -29, 9, accent);
    circle(ctx, 13, -24, 7.8, shade(color, 0.1));
    circle(ctx, -13, -28, 2.4, 'rgba(255,255,255,0.6)');
    ctx.strokeStyle = '#8a5f36'; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.arc(0, -20, 17, Math.PI, Math.PI * 2); ctx.stroke();
  } else if (prop.kind === 'jar') {
    ellipse(ctx, 0, -20, 18, 22, color);
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, -20, 18, 22, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = shade(color, -0.11); ctx.fillRect(7, -44, 12, 46);
    ctx.fillStyle = accent; ctx.fillRect(-18, -27, 36, 7);
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (let i = 0; i < 5; i++) circle(ctx, -13 + i * 6.6, -23.5, 2.1, 'rgba(255,255,255,0.75)');
    ctx.restore();
    rr(ctx, -10, -47, 20, 10, 4); ctx.fillStyle = shade(color, -0.18); ctx.fill();
    ellipse(ctx, -7, -28, 4.4, 10, 'rgba(255,255,255,0.32)');
  } else if (prop.kind === 'balloons') {
    const sway = Math.sin(time * 0.0018 + prop.seed) * 3.4;
    const bunch = [[-15, -72, color], [13, -80, accent], [0, -58, shade(color, 0.12)], [-4, -90, shade(accent, 0.1)]];
    ctx.strokeStyle = 'rgba(90,70,60,0.75)'; ctx.lineWidth = 1.9;
    bunch.forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.quadraticCurveTo(dx * 0.4 + sway * 0.5, dy * 0.55, dx + sway, dy + 17);
      ctx.stroke();
    });
    bunch.forEach(([dx, dy, c]) => {
      ellipse(ctx, dx + sway, dy, 15.5, 18.5, c);
      ellipse(ctx, dx + sway - 5, dy - 7, 4.6, 7.4, 'rgba(255,255,255,0.5)');
    });
    rr(ctx, -9, -12, 18, 13, 4); ctx.fillStyle = '#8a5f36'; ctx.fill();
  } else if (prop.kind === 'snowman') {
    circle(ctx, 0, -17, 21, '#ffffff');
    circle(ctx, 0, -47, 15.5, '#ffffff');
    circle(ctx, 0, -70, 11.5, '#ffffff');
    ellipse(ctx, -6, -74, 5, 7, 'rgba(190,220,245,0.6)');
    ctx.strokeStyle = '#7a4f33'; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-13, -50); ctx.lineTo(-30, -64); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(13, -50); ctx.lineTo(30, -60); ctx.stroke();
    rr(ctx, -12, -63, 24, 8.4, 4); ctx.fillStyle = color; ctx.fill();
    rr(ctx, 3, -57, 9, 20, 4); ctx.fillStyle = shade(color, -0.09); ctx.fill();
    poly(ctx, [[0, -70], [17, -66.5], [0, -63.5]], '#e07b39');
    circle(ctx, -4, -73, 1.9, '#2c2430');
    circle(ctx, 4.6, -73, 1.9, '#2c2430');
    circle(ctx, 0, -47, 2.6, accent);
    circle(ctx, 0, -38, 2.6, accent);
    rr(ctx, -11, -88, 22, 9, 4); ctx.fillStyle = accent; ctx.fill();
    rr(ctx, -8, -102, 16, 16, 4); ctx.fillStyle = shade(accent, -0.12); ctx.fill();
  } else if (prop.kind === 'sled') {
    ctx.strokeStyle = '#8a5f36'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, -4); ctx.lineTo(24, -4); ctx.quadraticCurveTo(33, -4, 33, -13); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-20, -4); ctx.lineTo(-20, -14); ctx.moveTo(16, -4); ctx.lineTo(16, -14); ctx.stroke();
    rr(ctx, -27, -22, 56, 9, 4); ctx.fillStyle = color; ctx.fill();
    rr(ctx, -27, -22, 56, 4, 2); ctx.fillStyle = accent; ctx.fill();
    rr(ctx, -14, -38, 26, 17, 5); ctx.fillStyle = accent; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-14, -29.5); ctx.lineTo(12, -29.5); ctx.stroke();
  } else if (prop.kind === 'skis') {
    [-9, 9].forEach((dx, i) => {
      ctx.save();
      ctx.translate(dx, 0);
      ctx.rotate(i === 0 ? -0.1 : 0.08);
      rr(ctx, -4.4, -72, 8.8, 70, 4.4); ctx.fillStyle = i === 0 ? color : accent; ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillRect(-4.4, -52, 8.8, 6);
      ctx.fillRect(-4.4, -30, 8.8, 6);
      poly(ctx, [[-4.4, -72], [4.4, -72], [0, -82]], i === 0 ? shade(color, -0.12) : shade(accent, -0.12));
      ctx.restore();
    });
    circle(ctx, 0, -40, 5.4, '#4a3428');
  } else if (prop.kind === 'carpet') {
    poly(ctx, [[-30, 2], [30, 2], [22, -26], [-22, -26]], color);
    poly(ctx, [[-23, -2], [23, -2], [17, -22], [-17, -22]], accent);
    poly(ctx, [[-12, -5], [12, -5], [8, -19], [-8, -19]], shade(color, 0.1));
    drawSymbol(ctx, 'gem', 0, -12, 6.4, '#fff6e8');
    ctx.strokeStyle = 'rgba(255,246,232,0.8)'; ctx.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.moveTo(-27 + i * 9, 2); ctx.lineTo(-29 + i * 9, 8); ctx.stroke();
    }
    rr(ctx, -24, -44, 48, 15, 7); ctx.fillStyle = shade(accent, -0.06); ctx.fill();
    ellipse(ctx, -24, -36.5, 5, 7.5, shade(accent, 0.14));
    ellipse(ctx, -24, -36.5, 2.6, 4, shade(accent, -0.16));
  } else if (prop.kind === 'umbrella') {
    ctx.strokeStyle = '#6e5540'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(4, 2); ctx.lineTo(-4, -58); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a0 = Math.PI + (i * Math.PI) / 8, a1 = Math.PI + ((i + 1) * Math.PI) / 8;
      ctx.beginPath();
      ctx.moveTo(-4, -58);
      ctx.arc(-4, -58, 42, a0, a1);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? accent : color;
      ctx.fill();
    }
    circle(ctx, -4, -102, 4, shade(color, -0.12));
    ellipse(ctx, 16, -6, 15, 8, '#f7dcab');
    circle(ctx, 16, -10, 6, accent);
  } else if (prop.kind === 'surfboard') {
    ctx.save();
    ctx.rotate(0.24);
    ctx.beginPath();
    ctx.moveTo(0, -86);
    ctx.quadraticCurveTo(17, -50, 15, -4);
    ctx.quadraticCurveTo(0, 4, -15, -4);
    ctx.quadraticCurveTo(-17, -50, 0, -86);
    ctx.fillStyle = color; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = accent;
    ctx.fillRect(-17, -58, 34, 11);
    ctx.fillRect(-17, -30, 34, 8);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(-13, -86, 6, 90);
    ctx.restore();
    ctx.restore();
    ellipse(ctx, 12, -3, 16, 6, 'rgba(180,140,90,0.55)');
  } else if (prop.kind === 'pumpkin') {
    ellipse(ctx, 0, -17, 24, 19, color);
    ctx.strokeStyle = shade(color, -0.16); ctx.lineWidth = 3;
    [-14, -7, 0, 7, 14].forEach((dx) => {
      ctx.beginPath();
      ctx.ellipse(dx * 0.7, -17, Math.abs(dx) * 0.72 + 5, 18, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    rr(ctx, -3.4, -42, 7, 11, 3); ctx.fillStyle = '#5b7a3a'; ctx.fill();
    ellipse(ctx, 20, -9, 13, 10.5, accent);
    rr(ctx, 17.6, -24, 5, 8, 2.4); ctx.fillStyle = '#5b7a3a'; ctx.fill();
    ellipse(ctx, -8, -26, 7, 4.6, 'rgba(255,255,255,0.3)');
  } else if (prop.kind === 'hay') {
    circle(ctx, 0, -21, 23, '#e8c96a');
    ctx.strokeStyle = 'rgba(170,130,60,0.75)'; ctx.lineWidth = 3;
    [17, 11.5, 6].forEach((r) => {
      ctx.beginPath(); ctx.arc(0, -21, r, 0.4, Math.PI * 1.75); ctx.stroke();
    });
    ctx.strokeStyle = color; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-22, -30); ctx.lineTo(22, -12); ctx.stroke();
    ctx.strokeStyle = accent;
    ctx.beginPath(); ctx.moveTo(-22, -12); ctx.lineTo(22, -30); ctx.stroke();
    circle(ctx, 0, -21, 4.4, '#c9a24e');
  }
  ctx.restore();
}
