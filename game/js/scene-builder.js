// Builds one scene as plain data, then chooses its 12 fair differences.
// Fair means: nothing vanishes and nobody is swapped — an object that is
// present on the left is present on the right with one accent changed
// (a colour step, a sign symbol, a stripe count, a flag direction).
// The right panel is a deep clone of the left with those accents mutated,
// so everything else stays pixel-identical between the twins.
import { makeRng, sceneSeed } from './rng.js';
import { shiftedColor } from './color.js';
import { WORLDS, SKIN_TONES, HAIR_COLORS, PANTS, ACCENTS, DIFFS_PER_SCENE } from './worlds.js';

export const HORIZON = 336;

function buildSky(rng, world) {
  const clouds = [];
  for (let i = 0; i < 7; i++) clouds.push({ x: rng.range(20, 600), y: rng.range(24, 150), s: rng.range(0.6, 1.5), drift: rng.range(0.4, 1.1) });
  const stars = [];
  if (world.night) for (let i = 0; i < 90; i++) stars.push({ x: rng.range(4, 616), y: rng.range(4, 250), r: rng.range(0.8, 2.1), tw: rng.range(0, 6.28) });
  const birds = [];
  if (!world.night) for (let i = 0; i < 5; i++) birds.push({ x: rng.range(40, 580), y: rng.range(46, 140), s: rng.range(0.7, 1.2), ph: rng.range(0, 6.28) });
  return { clouds, stars, birds };
}

function buildFar(rng, world) {
  const items = [];
  const kind = world.backdrop;
  if (kind === 'alpine' || kind === 'farm' || kind === 'sakura') {
    for (let i = 0; i < 6; i++) items.push({ kind: 'peak', x: i * 118 + rng.range(-24, 24), w: rng.range(150, 230), h: rng.range(105, 175), snow: kind === 'alpine' });
  } else if (kind === 'neon') {
    for (let i = 0; i < 9; i++) items.push({ kind: 'tower', x: i * 72 + rng.range(-8, 8), w: rng.range(46, 66), h: rng.range(120, 235), seed: rng.int(1, 99999) });
  } else if (kind === 'desert') {
    for (let i = 0; i < 5; i++) items.push({ kind: 'dune', x: i * 140 + rng.range(-30, 30), w: rng.range(190, 280), h: rng.range(46, 86) });
    items.push({ kind: 'far-dome', x: rng.range(70, 150), s: 1 });
    items.push({ kind: 'far-dome', x: rng.range(450, 540), s: 0.8 });
  } else if (kind === 'harbor' || kind === 'beach') {
    for (let i = 0; i < 4; i++) items.push({ kind: 'boat', x: rng.range(50, 570), y: rng.range(268, 306), s: rng.range(0.7, 1.25), sail: rng.pick(ACCENTS) });
    if (kind === 'harbor') items.push({ kind: 'lighthouse', x: rng.pick([36, 578]), s: 1 });
  } else if (kind === 'fair') {
    items.push({ kind: 'ferris', x: rng.pick([104, 516]), y: 196, r: 104, cabins: Array.from({ length: 8 }, () => rng.pick(ACCENTS)) });
    for (let i = 0; i < 4; i++) items.push({ kind: 'far-tent', x: 60 + i * 150 + rng.range(-18, 18), w: rng.range(96, 130), h: rng.range(70, 96), color: rng.pick(world.roofs) });
  }
  if (kind === 'sakura') items.push({ kind: 'torii', x: rng.pick([86, 500]), s: 1 });
  if (kind === 'farm') items.push({ kind: 'windmill', x: rng.pick([92, 512]), s: 1 });
  return items;
}

function buildBuildings(rng, world) {
  const buildings = [];
  const slots = [8, 160, 312, 464];
  slots.forEach((slotX, i) => {
    const w = rng.range(128, 148);
    const h = rng.range(138, 196);
    const windows = [];
    const cols = rng.int(2, 3), rows = h > 172 ? 3 : 2;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      windows.push({ dx: 18 + c * ((w - 36) / Math.max(1, cols - 1 || 1)) - 11, dy: 58 + r * 40, lit: rng.chance(world.night ? 0.72 : 0.34) });
    }
    buildings.push({
      x: slotX + rng.range(-4, 4), w, h, baseY: HORIZON + 6,
      wall: rng.pick(world.walls), roof: rng.pick(world.roofs),
      roofStyle: world.roofStyle,
      door: rng.pick(ACCENTS), doorSide: rng.chance(0.5) ? 0.24 : 0.68,
      windows,
      awning: rng.chance(0.82) ? { c1: rng.pick(world.awnings), c2: '#fff6e8', stripes: rng.pick([6, 8, 10]) } : null,
      sign: rng.chance(0.88) ? { symbol: rng.pick(world.signs), color: rng.pick(ACCENTS) } : null,
      flag: rng.chance(0.62) ? { color: rng.pick(ACCENTS), dir: rng.chance(0.5) ? 1 : -1 } : null,
      chimney: rng.chance(0.5),
      trim: rng.pick(ACCENTS),
      index: i,
    });
  });
  return buildings;
}

function buildTrees(rng, world) {
  const trees = [];
  [146, 298, 450, 596].forEach((x) => {
    if (!rng.chance(0.86)) return;
    const kind = rng.pick(world.trees);
    trees.push({
      x: x + rng.range(-12, 12), baseY: HORIZON + rng.range(2, 14), s: rng.range(0.85, 1.18),
      kind,
      leaf: kind === 'sakura' ? rng.pick(['#f6a8c8', '#f28bb4', '#f2a4c4'])
        : kind === 'pine' ? rng.pick(['#2e6e4e', '#357a56', '#275e44'])
        : rng.pick(['#4a9e57', '#5cb368', '#3f8f6e', '#7ab648']),
      fruit: rng.pick(['#e8452c', '#f6c453', '#ef6aa5', '#ff7a59']),
      fruitCount: rng.int(5, 9),
      seed: rng.int(1, 99999),
    });
  });
  return trees;
}

function buildPeople(rng, world) {
  const people = [];
  const rows = [
    { y: 404, s: 0.8, xs: [64, 172, 284, 398, 512] },
    { y: 466, s: 0.97, xs: [96, 212, 330, 446, 552] },
    { y: 532, s: 1.15, xs: [120, 262, 404, 528] },
  ];
  rows.forEach((row) => row.xs.forEach((slotX) => {
    const hat = rng.pick(world.hats);
    const shirt = rng.pick(world.shirts);
    let patternColor = rng.pick(ACCENTS);
    while (patternColor === shirt) patternColor = rng.pick(ACCENTS);
    people.push({
      x: slotX + rng.range(-16, 16), y: row.y + rng.range(-5, 5),
      s: row.s * rng.range(0.94, 1.06),
      skin: rng.pick(SKIN_TONES), hair: rng.pick(HAIR_COLORS),
      hairStyle: rng.pick(['cap-hair', 'bun', 'spiky', 'long', 'curly']),
      shirt,
      pattern: rng.pick(['plain', 'dots', 'stripes', 'plain', 'dots']),
      patternColor,
      patternDots: rng.int(5, 8),
      pants: rng.pick(PANTS),
      hat, hatColor: rng.pick(ACCENTS),
      scarf: rng.chance(0.55) ? rng.pick(ACCENTS) : null,
      held: rng.pick(world.held), heldColor: rng.pick(ACCENTS),
      flip: rng.chance(0.5) ? 1 : -1,
      bobPhase: rng.range(0, 6.28),
      smile: rng.chance(0.82),
    });
  }));
  return people;
}

function buildProps(rng, world) {
  const props = [];
  const spots = [
    [36, 428], [150, 442], [262, 430], [376, 444], [488, 430], [584, 442],
    [58, 498], [196, 506], [330, 496], [464, 508], [576, 500],
    [104, 562], [322, 566], [520, 560],
  ];
  spots.forEach(([x, y]) => {
    if (!rng.chance(0.9)) return;
    props.push({
      kind: rng.pick(world.props),
      x: x + rng.range(-14, 14), y: y + rng.range(-6, 6),
      s: rng.range(0.85, 1.15),
      color: rng.pick(ACCENTS), accent: rng.pick(ACCENTS),
      symbol: rng.pick(['star', 'heart', 'sun', 'moon', 'flower', 'gem']),
      seed: rng.int(1, 99999),
    });
  });
  return props;
}

function buildBunting(rng) {
  const strings = [];
  const defs = [[-6, 6, 318, 52], [626, 6, 302, 52], [60, -4, 560, 40]];
  defs.forEach(([x1, y1, x2, y2], si) => {
    const pennants = [];
    const n = 11;
    for (let i = 0; i < n; i++) pennants.push(rng.pick(ACCENTS));
    strings.push({ x1, y1, x2, y2, pennants, sag: 26 + si * 6 });
  });
  return strings;
}

function buildFlowerStrip(rng, world) {
  const flowers = [];
  for (let x = 14; x < 612; x += rng.range(17, 27)) {
    flowers.push({ x, y: rng.range(562, 578), color: rng.pick(ACCENTS), s: rng.range(0.8, 1.25) });
  }
  const speckles = [];
  for (let i = 0; i < 130; i++) speckles.push({ x: rng.range(6, 614), y: rng.range(HORIZON + 8, 578), r: rng.range(1, 2.6) });
  return { flowers, speckles, night: world.night };
}

// Every candidate accent that could become one of the 12 differences.
function diffCandidates(model, rng) {
  const tier = model.tier;
  const list = [];
  const add = (group, x, y, r, label, mutate, owner = -1) => list.push({ group, x, y, r, label, mutate, owner });

  model.people.forEach((p, i) => {
    const headY = p.y - 96 * p.s, bodyY = p.y - 52 * p.s;
    add('people', p.x, bodyY, 34, 'shirt colour', (m) => { m.people[i].shirt = shiftedColor(p.shirt, tier, rng); }, i);
    if (p.hat !== 'none') add('people', p.x, headY - 14 * p.s, 30, 'hat colour', (m) => { m.people[i].hatColor = shiftedColor(p.hatColor, tier, rng); }, i);
    if (p.scarf) add('people', p.x, p.y - 74 * p.s, 28, 'scarf colour', (m) => { m.people[i].scarf = shiftedColor(p.scarf, tier, rng); }, i);
    const heldLift = { balloon: 50, umbrella: 40, flower: 14, lantern: 4 }[p.held] || 0;
    add('people', p.x + 30 * p.s * p.flip, p.y - (46 + heldLift) * p.s, 30, 'held item colour', (m) => { m.people[i].heldColor = shiftedColor(p.heldColor, tier, rng); }, i);
    if (p.pattern === 'dots') add('people', p.x, bodyY, 32, 'shirt dot count', (m) => { m.people[i].patternDots = p.patternDots + 4; }, i);
    if (p.pattern !== 'plain') add('people', p.x, bodyY, 32, 'shirt pattern colour', (m) => { m.people[i].patternColor = shiftedColor(p.patternColor, tier, rng); }, i);
  });

  model.buildings.forEach((b, i) => {
    const topY = b.baseY - b.h;
    if (b.awning) {
      add('building', b.x + b.w / 2, b.baseY - 58, 36, 'awning stripe colour', (m) => { m.buildings[i].awning.c1 = shiftedColor(b.awning.c1, tier, rng); });
      add('building', b.x + b.w / 2, b.baseY - 58, 36, 'awning stripe count', (m) => { m.buildings[i].awning.stripes = b.awning.stripes + 4; });
    }
    add('building', b.x + b.w * b.doorSide + 15, b.baseY - 26, 32, 'door colour', (m) => { m.buildings[i].door = shiftedColor(b.door, tier, rng); });
    if (b.sign) {
      add('building', b.x + b.w / 2, topY + 30, 32, 'shop sign symbol', (m) => {
        const others = ['star', 'moon', 'heart', 'sun', 'flower', 'gem', 'bell', 'fish', 'cup', 'anchor'].filter((s) => s !== b.sign.symbol);
        m.buildings[i].sign.symbol = rng.pick(others);
      });
      add('building', b.x + b.w / 2, topY + 30, 32, 'shop sign colour', (m) => { m.buildings[i].sign.color = shiftedColor(b.sign.color, tier, rng); });
    }
    add('building', b.x + b.w / 2, topY + 8, 36, 'roof colour', (m) => { m.buildings[i].roof = shiftedColor(b.roof, tier, rng); });
    if (b.flag) {
      add('building', b.x + b.w / 2, topY - 44, 30, 'flag direction', (m) => { m.buildings[i].flag.dir = -b.flag.dir; });
      add('building', b.x + b.w / 2, topY - 44, 30, 'flag colour', (m) => { m.buildings[i].flag.color = shiftedColor(b.flag.color, tier, rng); });
    }
    const win = b.windows[Math.floor(b.windows.length / 2)];
    if (win) add('building', b.x + win.dx + 11, topY + win.dy + 14, 30, 'window light', (m) => {
      const idx = Math.floor(m.buildings[i].windows.length / 2);
      m.buildings[i].windows[idx].lit = !win.lit;
    });
    add('building', b.x + 17, b.baseY - 96, 34, 'wall trim colour', (m) => { m.buildings[i].trim = shiftedColor(b.trim, tier, rng); });
  });

  model.trees.forEach((t, i) => {
    const fruity = t.kind !== 'palm' && t.kind !== 'pine';
    const anchorX = Math.min(578, Math.max(42, t.x));
    if (fruity) {
      add('nature', anchorX, t.baseY - 100 * t.s, 36, 'tree fruit colour', (m) => { m.trees[i].fruit = shiftedColor(t.fruit, tier, rng); });
      add('nature', anchorX, t.baseY - 100 * t.s, 36, 'tree fruit count', (m) => { m.trees[i].fruitCount = t.fruitCount + 4; });
    }
    if (t.kind !== 'palm') {
      add('nature', anchorX, t.baseY - 104 * t.s, 38, 'leaf colour', (m) => { m.trees[i].leaf = shiftedColor(t.leaf, tier, rng); });
    }
  });

  const propAnchor = {
    balloons: [0, -74], lantern: [17, -46], lamp: [17, -46], 'stone-lantern': [0, -48],
    snowman: [0, -52], skis: [0, -46], umbrella: [-4, -62], surfboard: [0, -48],
    carpet: [0, -30], sled: [0, -26], hay: [0, -21], pumpkin: [0, -18],
    jar: [0, -24], basket: [0, -22], crate: [-2, -22], barrel: [0, -24],
  };
  model.props.forEach((p, i) => {
    const [ax, ay] = propAnchor[p.kind] || [0, -22];
    add('prop', p.x + ax * p.s, p.y + ay * p.s, 34, `${p.kind} colour`, (m) => { m.props[i].color = shiftedColor(p.color, tier, rng); }, i);
    add('prop', p.x + ax * p.s, p.y + ay * p.s, 34, `${p.kind} accent`, (m) => { m.props[i].accent = shiftedColor(p.accent, tier, rng); }, i);
    if (p.kind === 'crate') add('prop', p.x - 2 * p.s, p.y - 22 * p.s, 32, 'crate stencil', (m) => {
      m.props[i].symbol = rng.pick(['star', 'heart', 'sun', 'moon', 'flower', 'gem'].filter((s) => s !== p.symbol));
    }, i);
  });

  model.bunting.forEach((str, si) => {
    const mid = Math.floor(str.pennants.length / 2);
    const t = (mid + 0.5) / str.pennants.length;
    const x = str.x1 + (str.x2 - str.x1) * t;
    const y = str.y1 + (str.y2 - str.y1) * t + Math.sin(t * Math.PI) * str.sag;
    add('sky', x, y + 10, 30, 'bunting pennant colour', (m) => { m.bunting[si].pennants[mid] = shiftedColor(str.pennants[mid], tier, rng); });
  });

  return list;
}

// An anchor hidden behind a nearer person or a tree canopy would make an
// unfair difference, so occluded candidates never enter the draw.
function isOccluded(model, cand) {
  for (let i = 0; i < model.people.length; i++) {
    if (cand.group === 'people' && i === cand.owner) continue;
    const p = model.people[i];
    if (p.y < cand.y - 6) continue; // person behind the anchor cannot cover it
    if (Math.abs(p.x - cand.x) < 43 * p.s && cand.y > p.y - 124 * p.s && cand.y < p.y + 4) return true;
  }
  if (cand.group === 'building') {
    for (const t of model.trees) {
      const dx = (cand.x - t.x) / (64 * t.s);
      const dy = (cand.y - (t.baseY - 104 * t.s)) / (60 * t.s);
      if (dx * dx + dy * dy < 1) return true;
    }
  }
  for (let i = 0; i < model.props.length; i++) {
    if (cand.group === 'prop' && cand.owner === i) continue;
    const p = model.props[i];
    if (p.y < cand.y - 6) continue;
    const tall = p.kind === 'balloons' || p.kind === 'umbrella' || p.kind === 'lantern' || p.kind === 'lamp' ? 108 : 62;
    if (Math.abs(p.x - cand.x) < 36 * p.s && cand.y > p.y - tall * p.s && cand.y < p.y + 4) return true;
  }
  return false;
}

// Greedy spread: 12 anchors, far apart, mixed groups, mixed heights.
function chooseDiffs(model, candidates, rng) {
  candidates = candidates.filter((cand) => !isOccluded(model, cand));
  const caps = { people: 5, building: 5, prop: 4, nature: 3, sky: 2 };
  const chosen = [];
  const counts = {};
  for (const minDist of [86, 72, 58, 44, 0]) {
    for (const cand of rng.shuffle(candidates)) {
      if (chosen.length >= DIFFS_PER_SCENE) break;
      if (chosen.includes(cand)) continue;
      if ((counts[cand.group] || 0) >= caps[cand.group]) continue;
      if (chosen.some((c) => Math.hypot(c.x - cand.x, c.y - cand.y) < minDist)) continue;
      chosen.push(cand);
      counts[cand.group] = (counts[cand.group] || 0) + 1;
    }
    if (chosen.length >= DIFFS_PER_SCENE) break;
  }
  return chosen.slice(0, DIFFS_PER_SCENE);
}

export function buildScene(sceneId) {
  const world = WORLDS[Math.floor(sceneId / 8)];
  const tier = Math.floor((sceneId % 8) / 2);
  const rng = makeRng(sceneSeed(sceneId));
  const model = {
    sceneId, world, tier,
    ...buildSky(rng, world),
    far: buildFar(rng, world),
    buildings: buildBuildings(rng, world),
    trees: buildTrees(rng, world),
    people: buildPeople(rng, world),
    props: buildProps(rng, world),
    bunting: buildBunting(rng),
    strip: buildFlowerStrip(rng, world),
  };
  const diffs = chooseDiffs(model, diffCandidates(model, rng), rng)
    .sort((a, b) => a.y - b.y)
    .map((d, i) => ({ ...d, id: i }));
  const twin = structuredClone(model);
  diffs.forEach((d) => d.mutate(twin));
  return { model, twin, diffs };
}
