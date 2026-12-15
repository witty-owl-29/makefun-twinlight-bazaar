// The 8 worlds of Twinlight Bazaar. Each world owns its sky, ground,
// architecture, props, costumes and held items, so a scene is recognisable
// from its palette alone. 8 scenes per world = 64 scenes, 12 diffs each.
export const PANEL_W = 620;
export const PANEL_H = 584;
export const DIFFS_PER_SCENE = 12;
export const TIER_NAMES = ['EASY', 'MEDIUM', 'HARD', 'EXPERT'];
export const TIER_COLORS = ['#4fd18b', '#f6c453', '#ff9d5c', '#e8452c'];

export const WORLDS = [
  {
    id: 'harbor', name: 'Harbor Market', backdrop: 'harbor', night: false,
    sky: ['#ffe3ae', '#ffd08a', '#8fd3e8'], sun: '#fff3c4', sunPos: [0.82, 0.14],
    far: '#5d8fb0', ground: '#e8c890', groundDark: '#d9b478', plaza: '#f0d5a0',
    walls: ['#fff1d6', '#ffd9c2', '#cdeeda', '#d6ecff', '#ffe9ec'],
    roofs: ['#c65b3f', '#a84a34', '#2e7f86', '#d98a4b'],
    roofStyle: 'gable', awnings: ['#e8452c', '#2e9e8f', '#f2a03d', '#3f7fbf'],
    props: ['crate', 'barrel', 'lantern', 'basket', 'jar', 'balloons'],
    trees: ['palm', 'round'], hats: ['straw', 'cap', 'bandana', 'none'],
    held: ['bag', 'cup', 'fish', 'book', 'flower'],
    shirts: ['#e8452c', '#2e9e8f', '#f2a03d', '#3f7fbf', '#ef6aa5', '#7ac74f', '#fff1d6'],
    signs: ['fish', 'star', 'cup', 'sun', 'anchor'],
  },
  {
    id: 'alpine', name: 'Alpine Village', backdrop: 'alpine', night: false,
    sky: ['#cfeaff', '#a8d8f8', '#eaf7ff'], sun: '#ffffff', sunPos: [0.16, 0.13],
    far: '#7fa8c9', ground: '#f4faff', groundDark: '#dceefb', plaza: '#ffffff',
    walls: ['#fff6e8', '#f3e2c8', '#e8d5b8', '#fdfdfd', '#f6e8dd'],
    roofs: ['#8a5a3b', '#6e4630', '#a06a42', '#7a4a3a'],
    roofStyle: 'steep', awnings: ['#c0392b', '#2e7f5b', '#d98a2b', '#5b7fbf'],
    props: ['snowman', 'sled', 'lantern', 'crate', 'basket', 'skis'],
    trees: ['pine', 'pine'], hats: ['beanie', 'earmuff', 'cap', 'none'],
    held: ['cup', 'bag', 'book', 'lantern', 'flower'],
    shirts: ['#c0392b', '#2e7f5b', '#d98a2b', '#5b7fbf', '#8e5bb5', '#ef6aa5', '#3fa7a0'],
    signs: ['star', 'moon', 'heart', 'sun', 'bell'],
  },
  {
    id: 'desert', name: 'Desert Caravan', backdrop: 'desert', night: false,
    sky: ['#ffe9b8', '#ffcf87', '#ffb36b'], sun: '#fff7d6', sunPos: [0.5, 0.12],
    far: '#d99a5b', ground: '#f2cf96', groundDark: '#e3b978', plaza: '#f7dcab',
    walls: ['#f7e3c0', '#f2d3a4', '#eed9b8', '#e8c491', '#fbf0d8'],
    roofs: ['#c97b4a', '#b5653a', '#a8542f', '#d98a4b'],
    roofStyle: 'dome', awnings: ['#b03a5b', '#2e8f86', '#e07b39', '#7a4a9e'],
    props: ['jar', 'basket', 'carpet', 'lantern', 'crate', 'balloons'],
    trees: ['palm', 'palm'], hats: ['turban', 'straw', 'bandana', 'none'],
    held: ['jar', 'bag', 'cup', 'book', 'flower'],
    shirts: ['#b03a5b', '#2e8f86', '#e07b39', '#7a4a9e', '#c9a227', '#ef6aa5', '#4a7fbf'],
    signs: ['sun', 'star', 'moon', 'cup', 'gem'],
  },
  {
    id: 'neon', name: 'Neon Night City', backdrop: 'neon', night: true,
    sky: ['#1b1440', '#2c1e5e', '#4a2a7a'], sun: '#f4f0ff', sunPos: [0.86, 0.11],
    far: '#241a4d', ground: '#3a3266', groundDark: '#2e2854', plaza: '#453b78',
    walls: ['#4a3f78', '#3c3468', '#574a8a', '#463a72', '#52448a'],
    roofs: ['#2c2450', '#241c44', '#332a5c', '#2a2150'],
    roofStyle: 'flat', awnings: ['#ff4fa3', '#22d3ee', '#facc15', '#a78bfa'],
    props: ['lamp', 'crate', 'balloons', 'basket', 'lantern', 'barrel'],
    trees: ['round', 'round'], hats: ['cap', 'bow', 'beanie', 'none'],
    held: ['cup', 'bag', 'book', 'umbrella', 'flower'],
    shirts: ['#ff4fa3', '#22d3ee', '#facc15', '#a78bfa', '#34d399', '#fb7185', '#f8fafc'],
    signs: ['star', 'heart', 'moon', 'gem', 'bell'],
  },
  {
    id: 'sakura', name: 'Sakura Garden', backdrop: 'sakura', night: false,
    sky: ['#ffeef4', '#ffd9e8', '#cdeffd'], sun: '#fff8e0', sunPos: [0.2, 0.14],
    far: '#b8d8c8', ground: '#bfe3b0', groundDark: '#a5d194', plaza: '#f2e4c8',
    walls: ['#fff8ee', '#fdeeda', '#f6e8d8', '#fff2f2', '#fdf6e3'],
    roofs: ['#b03a3a', '#8a4a5b', '#5b7a6e', '#a8542f'],
    roofStyle: 'pagoda', awnings: ['#ef6aa5', '#e8452c', '#7ac74f', '#f2a03d'],
    props: ['stone-lantern', 'basket', 'jar', 'lantern', 'crate', 'balloons'],
    trees: ['sakura', 'sakura'], hats: ['bow', 'straw', 'cap', 'none'],
    held: ['flower', 'book', 'cup', 'bag', 'lantern'],
    shirts: ['#ef6aa5', '#e8452c', '#7ac74f', '#f2a03d', '#8e5bb5', '#3fa7a0', '#fff1d6'],
    signs: ['flower', 'moon', 'heart', 'star', 'bell'],
  },
  {
    id: 'beach', name: 'Coral Beach', backdrop: 'beach', night: false,
    sky: ['#b8f1ff', '#7fd8f2', '#e8fbff'], sun: '#fff7c4', sunPos: [0.78, 0.13],
    far: '#2ea8c9', ground: '#fbe3ae', groundDark: '#f2d194', plaza: '#fdf0c4',
    walls: ['#fff6e0', '#ffe9d6', '#d6f5ee', '#ffe3ec', '#e3f2ff'],
    roofs: ['#e07b39', '#2e9e8f', '#ef6aa5', '#c65b3f'],
    roofStyle: 'hut', awnings: ['#ef6aa5', '#22b8cf', '#f6c453', '#ff7a59'],
    props: ['umbrella', 'surfboard', 'basket', 'crate', 'balloons', 'jar'],
    trees: ['palm', 'palm'], hats: ['straw', 'cap', 'bow', 'none'],
    held: ['cup', 'flower', 'bag', 'book', 'fish'],
    shirts: ['#ef6aa5', '#22b8cf', '#f6c453', '#ff7a59', '#7ac74f', '#8e5bb5', '#ffffff'],
    signs: ['sun', 'fish', 'star', 'heart', 'anchor'],
  },
  {
    id: 'farm', name: 'Autumn Farm', backdrop: 'farm', night: false,
    sky: ['#ffe8c2', '#ffd9a0', '#bfe3f2'], sun: '#fff3c4', sunPos: [0.24, 0.15],
    far: '#c98a5b', ground: '#d9b978', groundDark: '#c4a25e', plaza: '#ecd9a8',
    walls: ['#c0392b', '#f2e2c4', '#a84a34', '#f7ecd4', '#b5653a'],
    roofs: ['#7a4a3a', '#8a5a3b', '#6e4630', '#9c6a42'],
    roofStyle: 'barn', awnings: ['#e07b39', '#7ac74f', '#c0392b', '#f6c453'],
    props: ['pumpkin', 'hay', 'crate', 'basket', 'barrel', 'jar'],
    trees: ['apple', 'round'], hats: ['straw', 'cap', 'bandana', 'none'],
    held: ['basket', 'bag', 'cup', 'flower', 'book'],
    shirts: ['#e07b39', '#7ac74f', '#c0392b', '#f6c453', '#5b7fbf', '#ef6aa5', '#fff1d6'],
    signs: ['sun', 'heart', 'star', 'flower', 'bell'],
  },
  {
    id: 'fair', name: 'Moonlit Fair', backdrop: 'fair', night: true,
    sky: ['#241448', '#3a2168', '#5a3390'], sun: '#fdf6d8', sunPos: [0.12, 0.12],
    far: '#2c1e5e', ground: '#4a3578', groundDark: '#3c2a66', plaza: '#5a448c',
    walls: ['#f2e2c4', '#ffe3ec', '#d6ecff', '#e6dcff', '#fff1d6'],
    roofs: ['#e8452c', '#8e5bb5', '#2e9e8f', '#ef6aa5'],
    roofStyle: 'tent', awnings: ['#f6c453', '#ef6aa5', '#22d3ee', '#7ac74f'],
    props: ['balloons', 'lantern', 'crate', 'basket', 'lamp', 'jar'],
    trees: ['round', 'sakura'], hats: ['crown', 'bow', 'tophat', 'cap'],
    held: ['balloon', 'cup', 'flower', 'bag', 'lantern'],
    shirts: ['#f6c453', '#ef6aa5', '#22d3ee', '#7ac74f', '#e8452c', '#a78bfa', '#ffffff'],
    signs: ['star', 'moon', 'heart', 'gem', 'bell'],
  },
];

export const SKIN_TONES = ['#ffd9b3', '#f2c094', '#d99a68', '#b87a4e', '#8a5a3b', '#6e4630'];
export const HAIR_COLORS = ['#3a2a1e', '#6e4630', '#a86f3a', '#d9a84e', '#2c2c34', '#8a8a96', '#c0392b', '#5b3a8a'];
export const PANTS = ['#3f5a8a', '#5b4632', '#2e7f6e', '#7a3a5b', '#4a4a5e', '#a8542f', '#2c4a6e'];
export const ACCENTS = ['#e8452c', '#f6c453', '#2e9e8f', '#3f7fbf', '#ef6aa5', '#7ac74f', '#8e5bb5', '#ff7a59', '#22b8cf', '#facc15'];

export const sceneWorld = (sceneId) => WORLDS[Math.floor(sceneId / 8)];
export const sceneTier = (sceneId) => Math.floor((sceneId % 8) / 2); // 2 scenes per tier
export const sceneTitle = (sceneId) => `${sceneWorld(sceneId).name} ${sceneId % 8 + 1}`;
