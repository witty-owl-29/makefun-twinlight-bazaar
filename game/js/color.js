// Color helpers: shading for the chunky 3D look, and the fair-difference
// shift whose size shrinks as the tier rises (Easy loud, Expert a whisper).
export function hexToHsl(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return [h, s, l];
}
export function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.min(1, Math.max(0, s));
  l = Math.min(0.94, Math.max(0.06, l));
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const seg = Math.floor(h / 60) % 6;
  const rgb = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][seg];
  const to = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
  return `#${to(rgb[0])}${to(rgb[1])}${to(rgb[2])}`;
}
export const shade = (hex, dl) => { const [h, s, l] = hexToHsl(hex); return hslToHex(h, s, l + dl); };
export const saturate = (hex, ds) => { const [h, s, l] = hexToHsl(hex); return hslToHex(h, s + ds, l); };

// One fair change: the object stays, only its accent moves. Tier 0..3.
export function shiftedColor(hex, tier, rng) {
  const [h, s, l] = hexToHsl(hex);
  const dir = rng.chance(0.5) ? 1 : -1;
  if (tier === 0) return hslToHex(h + dir * rng.range(95, 170), Math.max(s, 0.55), l);
  if (tier === 1) return hslToHex(h + dir * rng.range(48, 85), Math.max(s, 0.5), l + rng.range(-0.03, 0.03));
  if (tier === 2) return ensureDistance(hex, hslToHex(h + dir * rng.range(24, 42), s, l + dir * rng.range(0.02, 0.06)), 46);
  // Expert: a small but real step — visible when studied, invisible at a glance.
  return ensureDistance(hex, hslToHex(h + dir * rng.range(13, 22), s, l + dir * rng.range(0.055, 0.085)), 36);
}

// Near-white and near-black accents wash a hue step out; push saturation and
// lightness until the change is honestly visible on the object itself.
function ensureDistance(from, to, minDistance) {
  if (colorDistance(from, to) >= minDistance) return to;
  const [h, s, l] = hexToHsl(to);
  const away = l > 0.72 ? -0.09 : l < 0.28 ? 0.09 : 0.07;
  const pushed = hslToHex(h, Math.min(1, s + 0.22), l + away);
  if (colorDistance(from, pushed) >= minDistance) return pushed;
  return hslToHex(h + 26, Math.min(1, s + 0.3), l + away * 1.6);
}
export function colorDistance(a, b) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const dr = ((pa >> 16) & 255) - ((pb >> 16) & 255);
  const dg = ((pa >> 8) & 255) - ((pb >> 8) & 255);
  const db = (pa & 255) - (pb & 255);
  return Math.sqrt(dr * dr + dg * dg + db * db);
}
