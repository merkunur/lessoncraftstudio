/**
 * _sv-last-art.js: the drawings of batch sv-units-last (bild, årskurs 2 and 3, 2026-12-22): tools of the art room, the four
 * ways to photograph a thing, pictures from then and now, a collage and near-and-far. They are added to OWN (100 x 100) and
 * OSC (160 x 120) of _sv-world-3-art.js under names that start with «l-»; no name of an older batch is touched.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const B1 = require('./_sv-world-1-art.js');
const ART = require('./_sv-world-3-art.js');
const R3 = require('../../../image-cache/resolve.js');
const { R, E, L, F, G, TX, person, sun, cloud, spruce, OUT } = A;
const { house, win, BIG, LOOKS } = B1;
const RED = '#D9534F', WOOD = '#B07A48', GREY = '#9AA4AE', WATER = '#8CC7E8', GOLD = '#F4C542', GREEN = '#5FAF5B';
/** the curly hair closes under the chin at small size and reads as a beard: short black hair instead */
const L3 = LOOKS.map((l) => (l.hair === 'curly' ? { ...l, hair: 'short' } : l));
const kid = (v, x, o = {}) => person({ age: 'child', ...L3[((v % 7) + 7) % 7], x, y: 112, s: 1, ...o }).svg;
const big = (v, x, o = {}) => person({ ...BIG[v % BIG.length], x, y: 112, s: 1, ...o }).svg;

/* ---------------------------------------------------------------- tools and materials */
const OWN = {
  'l-pensel': () => `<g transform="rotate(45 50 50)">${R(45, -8, 10, 66, '#D9A05B', 4, 2)}${R(43, 58, 14, 16, '#C6CFD6', 1, 2)}${F('M43,74 Q38,92 50,106 Q62,92 57,74 Z', '#5F8FB8', 2)}</g>`,
  'l-vattenfarg': () => R(8, 26, 84, 50, '#F7F9FA', 6, 2.2) + ['#D9534F', '#F2944B', '#F4C542', '#5FAF5B', '#5F8FB8', '#8B6BB1', '#8B5E3C', '#33302B'].map((c, i) => E(21 + (i % 4) * 19.4, 40 + Math.floor(i / 4) * 21, 7.6, 7.6, c, 1.6)).join('') + R(8, 76, 84, 8, '#C6CFD6', 3, 1.8),
  'l-palett': () => F('M50,16 Q92,16 92,50 Q92,64 76,62 Q62,60 64,72 Q66,86 48,86 Q8,86 8,50 Q8,16 50,16 Z', '#D9A05B', 2.2) + [[30, 34, '#D9534F'], [50, 28, '#F4C542'], [70, 36, '#5FAF5B'], [24, 54, '#5F8FB8'], [36, 70, '#FFFFFF']].map(([x, y, c]) => E(x, y, 8, 7, c, 1.5)).join(''),
  'l-lera': () => F('M10,80 Q8,58 28,54 Q34,34 54,36 Q80,36 84,58 Q96,66 90,80 Q50,90 10,80 Z', '#B9806A', 2.2) + L('M30,56 Q44,50 54,58 M58,44 Q70,46 74,56', '#8E5C49', 2.4),
  'l-pinne': () => `<g transform="rotate(38 50 50)">${F('M50,-2 Q36,-2 36,12 Q36,22 46,26 L54,26 Q64,22 64,12 Q64,-2 50,-2 Z', 'none', 4)}${R(44, 24, 12, 48, '#D9A05B', 3, 2)}${F('M43,72 L57,72 L57,86 L43,100 Z', '#E8C9A0', 2)}</g>`,
  'l-kamera': () => R(8, 32, 84, 50, '#4A5560', 8, 2.2) + R(34, 22, 32, 14, '#4A5560', 3, 2) + E(50, 57, 19, 19, '#C6CFD6', 2) + E(50, 57, 13, 13, '#3F6A8C', 1.8) + E(45, 52, 4, 4, '#FFFFFF', 0) + R(74, 38, 11, 7, '#F6D77A', 1, 1.3) + E(20, 30, 6, 3, RED, 1.4),
  'l-stativ': () => L('M50,44 L22,94 M50,44 L78,94 M50,44 L50,92', '#4A5560', 5) + R(44, 34, 12, 14, '#7A8590', 2, 1.8) + R(26, 12, 48, 24, '#4A5560', 4, 2) + E(50, 24, 8, 8, '#C6CFD6', 1.6) + E(50, 24, 4.6, 4.6, '#3F6A8C', 1.2),
  'l-kol': () => `<g transform="rotate(-24 50 50)">${F('M12,44 Q40,38 88,45 L88,57 Q46,62 12,56 Z', '#3A3530', 1.8)}</g>` + L('M14,86 q8,-9 16,0 t16,0 t16,0 t16,0', '#6B6B73', 5),
  'l-fargpenna': () => `<g transform="rotate(45 50 50)">${R(42, 2, 16, 66, '#5FAF5B', 1, 2)}${F('M42,68 L58,68 L50,94 Z', '#F0D3A8', 2)}${F('M46.6,83 L53.4,83 L50,94 Z', '#2F6B3A', 1)}</g>`,
};

/* ---------------------------------------------------------------- one thing, four photographs */
const petal = (x, y, r, c) => Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return E(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.62, r * 0.62, c, 1.3); }).join('') + E(x, y, r * 0.6, r * 0.6, GOLD, 1.3);
/** side(): the thing from the side, standing at 0,0, about 60 high · top(): from above, round 0,0 */
const THING = {
  blomkruka: { side: () => L('M0,-30 L0,-46', GREEN, 4) + F('M0,-34 Q-16,-36 -18,-48 Q-4,-48 0,-34 Z', GREEN, 1.4) + petal(0, -54, 8.5, '#E88BA8') + F('M-16,-30 L16,-30 L11,0 L-11,0 Z', '#C8705A', 1.8) + R(-18, -34, 36, 7, '#D98A72', 1, 1.7), top: () => E(0, 0, 33, 33, '#C8705A', 2) + E(0, 0, 27, 27, '#6B4A3A', 1.6) + [20, 140, 260].map((a) => `<g transform="rotate(${a})">${F('M0,0 Q16,-10 30,0 Q16,10 0,0 Z', GREEN, 1.4)}</g>`).join('') + petal(0, 0, 12, '#E88BA8') },
  snogubbe: { side: () => E(0, -14, 19, 15, '#FFFFFF', 1.8) + E(0, -37, 14, 12, '#FFFFFF', 1.8) + E(0, -55, 9.5, 9, '#FFFFFF', 1.8) + E(-3, -57, 1.1, 1.1, OUT, 0) + E(3, -57, 1.1, 1.1, OUT, 0) + F('M0,-55 L10,-53 L0,-52 Z', '#F2944B', 1) + L('M-13,-40 L-25,-50 M13,-40 L25,-50', '#7A5230', 2.4) + E(0, -40, 1.4, 1.4, OUT, 0) + E(0, -34, 1.4, 1.4, OUT, 0), top: () => L('M-24,0 L-44,-8 M24,0 L44,-8', '#7A5230', 3.4) + E(0, 0, 33, 33, '#FFFFFF', 2) + E(0, 0, 24, 24, '#FFFFFF', 1.8) + E(0, 0, 15, 15, '#FFFFFF', 1.8) + F('M-4,12 L4,12 L0,30 Z', '#F2944B', 1.3) },
  mugg: { side: () => L('M16,-32 Q34,-32 32,-18 Q30,-8 15,-8', '#3F72B8', 5) + F('M-19,-42 L19,-42 L16,0 L-16,0 Z', '#5F8FB8', 1.8) + E(0, -42, 19, 4.5, '#DCE9F3', 1.6) + E(-6, -22, 3.4, 3.4, '#FFFFFF', 0) + E(6, -14, 3.4, 3.4, '#FFFFFF', 0) + E(6, -30, 3.4, 3.4, '#FFFFFF', 0), top: () => R(28, -6, 20, 12, '#3F72B8', 5, 2) + E(0, 0, 33, 33, '#5F8FB8', 2) + E(0, 0, 28, 28, '#8B5A3C', 1.7) + L('M-14,-10 Q0,-20 14,-10', '#C79A78', 2.4) },
  hink: { side: () => L('M-20,-42 Q0,-68 20,-42', '#7A8590', 2.6) + F('M-21,-42 L21,-42 L15,0 L-15,0 Z', RED, 1.8) + E(0, -42, 21, 5, '#A93832', 1.7) + L('M-19,-26 L19,-26', GOLD, 4), top: () => E(0, 0, 33, 33, RED, 2) + E(0, 0, 28, 28, '#A93832', 1.6) + E(0, 0, 20, 20, '#8A2C27', 1.4) + L('M-33,0 Q-20,-46 0,-44 Q20,-46 33,0', '#7A8590', 3) },
  stovel: { side: () => F('M-14,-56 L6,-56 L6,-18 Q24,-16 24,0 L-14,0 Z', '#4E9A5B', 1.9) + R(-15, -60, 22, 7, '#F4C542', 1, 1.6) + R(-15, -4, 40, 5, '#33302B', 1, 1.2), top: () => F('M-17,28 Q-20,-22 0,-34 Q20,-22 17,28 Z', '#4E9A5B', 2) + E(0, 18, 16, 14, '#F4C542', 2) + E(0, 18, 11, 9.5, '#2F4A35', 1.6) },
};
const GROUND = { blomkruka: ['#F3E7D0', '#D3B48C', '#C9A06A'], snogubbe: ['#D5E5F2', '#FFFFFF', '#F1F7FB'], mugg: ['#E7EEF0', '#C9A06A', '#C9A06A'], hink: ['#CFE6F5', '#EAD39B', '#EAD39B'], stovel: ['#DDEBD8', '#A9C98F', '#A9C98F'] };
const back = (t, y = 82) => R(0, 0, 160, 120, GROUND[t][0], 0, 0) + R(0, y, 160, 120 - y, GROUND[t][1], 0, 0);
const far = (t) => R(0, 0, 160, 120, '#CFE6F5', 0, 0) + (t === 'snogubbe' ? '' : sun(136, 22, 9)) + cloud(48, 24, 0.8) + F('M0,66 Q40,54 80,64 T160,60 L160,120 L0,120 Z', t === 'snogubbe' ? '#FFFFFF' : t === 'hink' ? '#EAD39B' : '#A9C98F', 1.2) + house(116, 72, 26, 16, '#C8504A', '#5B5148', { rh: 12 }) + R(112, 62, 7, 10, '#FFFFFF', 0, 1) + spruce(146, 78, 0.5) + spruce(24, 72, 0.46);
const VIEW = {
  nara: (t) => back(t, 104) + G(80, t === 'stovel' ? 152 : t === 'hink' ? 150 : t === 'mugg' ? 142 : 172, 2.65, THING[t].side()),
  hel: (t) => back(t) + G(80, 104, 1.42, THING[t].side()),
  langt: (t) => far(t) + G(66, 100, 0.34, THING[t].side()),
  upp: (t) => R(0, 0, 160, 120, GROUND[t][2], 0, 0) + G(80, 60, 1.3, THING[t].top()),
};
const OSC = {};
for (const t of Object.keys(THING)) for (const v of Object.keys(VIEW)) OSC[`l-${t}-${v}`] = () => VIEW[v](t);

/* ---------------------------------------------------------------- pictures from then and now */
/** every colour of a drawing as brown of the same lightness: an old photograph */
const sepia = (s) => s.replace(/#([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})\b/g, (_, a, b, c) => { const y = (0.3 * parseInt(a, 16) + 0.59 * parseInt(b, 16) + 0.11 * parseInt(c, 16)) / 255, m = (lo, hi) => Math.round(lo + (hi - lo) * y).toString(16).padStart(2, '0'); return '#' + m(52, 250) + m(36, 238) + m(22, 212); });
const oldFrame = (s) => R(0, 0, 160, 120, '#EFE3C8', 0, 0) + `<g transform="translate(6 5) scale(0.925 0.917)">${sepia(s)}</g>` + `<rect x="6" y="5" width="148" height="110" fill="none" stroke="#7A5230" stroke-width="1.6"/>`;
const still = { la: [-1.5, 9, -2, 18], ra: [1.5, 9, 2, 18], mood: 'calm' };
const farm = R(0, 0, 160, 120, '#DCE6EC', 0, 0) + F('M0,90 Q80,82 160,90 L160,120 L0,120 Z', '#B8B29A', 0) + house(92, 92, 108, 50, '#A9524A', '#4A4038', { rh: 26 }) + [50, 122].map((x) => win(x, 54, 14)).join('') + R(84, 58, 18, 34, '#EDE4D0', 0, 1.5);
/** a girl in a Swedish school about 1900: plaits, a dark top and a skirt down to the ankles */
const girlOld = (v, x, y, top) => kid(v, x, { ...still, y, s: 0.84, hair: 'braids', hairColor: ['brown', 'blond', 'dark'][x % 3], top, bottomColor: 'dark' }) + F(`M${x - 5.4},${y - 25} L${x + 5.4},${y - 25} L${x + 8.6},${y - 4} L${x - 8.6},${y - 4} Z`, top === 'grey' ? '#7A756E' : '#4A4540', 1.3);
const boyOld = (v, x, y, top) => kid(v, x, { ...still, y, s: 0.84, hair: 'short', top, bottomColor: 'dark' });
const skirt = (x, w, c) => F(`M${x - 6},60 L${x + 6},60 L${x + w},112 L${x - w},112 Z`, c, 1.4);
const ROCK = R(0, 0, 160, 120, '#A7A39B', 0, 0) + [[20, 22, 30, 6], [110, 100, 34, 7], [130, 26, 20, 4], [44, 100, 24, 5]].map(([x, y, a, b]) => E(x, y, a, b, '#B5B1A8', 0)).join('') + L('M0,74 Q40,66 74,78 T160,70 M92,0 Q98,18 88,34', '#8C8880', 1.6);
const RC = '#A8322A';
const carved = (x, y, s, n) => G(x, y, s, L('M-44,4 Q-50,-6 -54,-16 M-44,4 L44,4 Q50,-4 56,-14 M-36,13 L38,13 L52,6 M-36,13 L-44,4', RC, 4) + Array.from({ length: n }, (_, i) => { const px = -34 + i * (68 / (n - 1)); return L(`M${px.toFixed(1)},4 L${px.toFixed(1)},-7`, RC, 3); }).join(''));
const manC = (x, y, s) => G(x, y, s, E(0, -26, 4.4, 4.4, RC, 0) + L('M0,-22 L0,-6 L-6,6 M0,-6 L6,6 M0,-18 L-10,-26 M0,-18 L10,-26', RC, 3.4));
const seaPhoto = R(0, 0, 160, 120, '#BFE0F2', 0, 0) + cloud(34, 24, 1) + cloud(122, 18, 0.8) + R(0, 74, 160, 46, '#5F9CC4', 0, 0);
const waves = L('M8,104 q7,-5 14,0 t14,0 M66,110 q7,-5 14,0 t14,0 M116,102 q7,-5 14,0 t14,0', '#DDF0FA', 2.2);
Object.assign(OSC, {
  'l-famda': () => oldFrame(farm + big(5, 40, { ...still, s: 0.9, glasses: false, top: 'navy', bottomColor: 'dark' }) + skirt(40, 12, '#4A4540') + big(0, 66, { ...still, s: 0.92, top: 'navy', bottomColor: 'dark' }) + kid(0, 92, { ...still, top: 'grey', bottomColor: 'dark' }) + girlOld(2, 112, 112, 'grey') + kid(4, 132, { ...still, top: 'navy', bottomColor: 'dark', s: 0.78 })),
  'l-famnu': () => R(0, 0, 160, 120, '#CBE7F6', 0, 0) + sun(140, 18, 9) + R(0, 62, 160, 20, '#6FB3DC', 0, 0) + R(0, 80, 160, 40, '#F0DCA6', 0, 0) + big(3, 34, { s: 0.94, mood: 'smile', ra: [8, -6, 12, -16] }) + kid(1, 62, { mood: 'smile', la: [-7, -7, -9, -17] }) + kid(5, 88, { mood: 'smile', ra: [7, -7, 9, -17] }) + big(1, 122, { s: 0.94, mood: 'smile', la: [-9, 2, -18, -4] }) + G(144, 108, 1, E(0, 0, 8, 8, RED, 1.5) + L('M-8,0 Q0,-7 8,0', '#FFFFFF', 1.5)),
  'l-klassda': () => oldFrame(R(0, 0, 160, 120, '#D9D2C2', 0, 0) + R(18, 10, 60, 32, '#3B4A42', 0, 1.8) + win(110, 12, 26) + R(0, 96, 160, 24, '#A08C6C', 0, 0) + big(5, 146, { ...still, s: 0.84, top: 'navy', bottomColor: 'dark' }) + skirt(146, 12, '#4A4540') + [[0, 20, 1], [2, 44, 0], [4, 68, 1], [5, 92, 0], [6, 116, 1]].map(([v, x, g]) => (g ? girlOld : boyOld)(v, x, 100, 'grey')).join('') + [[1, 32, 0], [3, 56, 1], [0, 80, 0], [2, 104, 1]].map(([v, x, g]) => (g ? girlOld : boyOld)(v, x, 116, 'navy')).join('')),
  'l-klassnu': () => R(0, 0, 160, 120, '#CDE9F8', 0, 0) + cloud(36, 20, 0.9) + F('M0,84 Q80,76 160,84 L160,120 L0,120 Z', '#A9D08E', 0) + spruce(12, 88, 0.8) + spruce(150, 88, 0.8) + [[0, 30, 104], [3, 56, 92], [1, 82, 104], [5, 108, 92], [2, 132, 104]].map(([v, x, y]) => kid(v, x, { y, s: 0.9, mood: 'smile', la: [-7, -7, -9, -17], ra: [7, -7, 9, -17] })).join('') + [30, 82, 132].map((x) => E(x, 114, 11, 2.4, '#86AE6C', 0)).join('') + [56, 108].map((x) => E(x, 112, 11, 2.4, '#86AE6C', 0)).join(''),
  'l-ristning': () => ROCK + carved(74, 40, 1.05, 9) + carved(92, 92, 0.86, 7) + manC(28, 78, 0.95) + manC(138, 56, 0.8),
  'l-farja': () => seaPhoto + F('M14,72 L148,72 L138,94 L26,94 Z', '#FFFFFF', 2) + F('M18,82 L144,82 L138,94 L26,94 Z', '#2F6B9A', 1.6) + R(34, 52, 92, 20, '#FFFFFF', 2, 2) + R(48, 36, 60, 16, '#FFFFFF', 2, 2) + [42, 56, 70, 84, 98, 112].map((x) => R(x, 58, 8, 7, '#8CC7E8', 1, 1.2)).join('') + [54, 68, 82, 96].map((x) => R(x, 41, 7, 6, '#8CC7E8', 1, 1.2)).join('') + R(86, 20, 14, 16, GOLD, 1, 1.8) + waves,
  'l-bildsten': () => R(0, 0, 160, 120, '#CFE0C4', 0, 0) + F('M0,98 Q80,90 160,98 L160,120 L0,120 Z', '#93B878', 0) + F('M46,106 L52,56 Q34,52 40,28 Q80,-8 120,28 Q126,52 108,56 L114,106 Z', '#C9C2B4', 2.2) + L('M52,72 L58,84 Q80,92 102,84 L108,72', '#8A3A30', 3) + L('M80,86 L80,38', '#8A3A30', 2.6) + F('M58,40 L102,40 L98,66 L62,66 Z', '#D9B9A8', 1.8) + L('M62,40 L98,66 M76,40 L99,57 M90,40 L101,49 M102,40 L62,66 M88,40 L61,57 M74,40 L59,49', '#8A3A30', 1.3) + [62, 70, 90, 98].map((x) => E(x, 80, 2.4, 2.4, '#8A3A30', 0) + L(`M${x},82 L${x},88`, '#8A3A30', 2.2)).join('') + L('M50,99 q5,-4 10,0 t10,0 t10,0 t10,0 t10,0 t8,0', '#8A3A30', 1.8),
  'l-segelbat': () => seaPhoto + F('M44,84 L122,84 Q112,102 82,102 Q54,102 44,84 Z', '#C8504A', 2) + L('M82,84 L82,20', '#7A5230', 3.4) + F('M86,22 L86,78 L122,78 Z', '#FFFFFF', 1.9) + F('M78,30 L78,78 L50,78 Z', '#F6EBD2', 1.9) + kid(1, 102, { y: 90, s: 0.36, mood: 'smile' }) + F('M44,84 L122,84 Q112,102 82,102 Q54,102 44,84 Z', '#C8504A', 2) + waves,
  'l-malning': () => R(0, 0, 160, 120, '#B5863C', 0, 0) + R(4, 4, 152, 112, '#D9AE5C', 0, 1.8) + R(12, 11, 136, 98, '#2E3F78', 0, 1.6) + ['M12,34 Q44,16 78,36 T148,28', 'M12,46 Q40,30 70,46 T148,42', 'M12,22 Q50,6 90,22 T148,16'].map((d, i) => L(d, ['#5D7FC4', '#7A9AD9', '#4A66AB'][i], 4)).join('') + E(124, 30, 10, 10, '#F9E27A', 0) + E(124, 30, 14, 14, 'none', 1) + [[34, 26], [62, 20], [92, 44], [28, 52]].map(([x, y]) => E(x, y, 2.6, 2.6, '#F9E27A', 0)).join('') + F('M12,84 Q50,66 88,80 T148,74 L148,109 L12,109 Z', '#5B3F8C', 0) + F('M12,98 Q60,84 148,96 L148,109 L12,109 Z', '#7B57B0', 0) + F('M58,90 L58,66 L78,50 L98,64 L98,90 Z', '#E0463C', 0) + R(66, 70, 9, 10, '#F9E27A', 0, 0) + R(82, 74, 9, 16, '#F2944B', 0, 0),
  'l-husfoto': () => R(0, 0, 160, 120, '#C6D2DA', 0, 0) + cloud(40, 22, 1.1, '#E3E8EB') + cloud(118, 18, 1, '#E3E8EB') + F('M0,82 Q50,72 90,80 T160,78 L160,120 L0,120 Z', '#9DB48A', 0) + spruce(132, 86, 0.8) + house(76, 90, 48, 28, '#B5473F', '#5B5148', { rh: 18 }) + win(60, 68, 11) + R(82, 70, 11, 20, '#F1EADA', 0, 1.4) + L('M88,90 Q92,104 80,120', '#C9BFA6', 7),
});
/** two of them side by side with their captions; [scene, caption] */
const pair = (a, b, W, esc, h = 214) => { const w = Math.floor(h * 4 / 3); return `<div style="display:flex;justify-content:space-between;width:${W}px">${[a, b].map(([s, t]) => `<div style="width:${Math.floor(W / 2) - 6}px;display:flex;flex-direction:column;align-items:center;gap:5px">${ART.scene(s, w, h)}<div class="w3-cap" data-dk-box style="width:${Math.floor(W / 2) - 10}px;font-size:16px">${esc(t)}</div></div>`).join('')}</div>`; };

/* ---------------------------------------------------------------- near and far */
const pic = (id, w, x, y) => `<img src="${R3.fileUri(...id.split('/'))}" alt="" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px;object-fit:contain">`;
/** near = large and low on the paper, far = small and higher up; L = the two letters [near, far]; flip = near on the right */
function depth([near, distant], letters, flip, w = 420, h = 200) {
  const n = 124, s = 50, nx = flip ? w - n - 40 : 40, fx = flip ? 70 : w - s - 70, tag = (t, x, y) => `<div data-dk-box style="position:absolute;left:${x}px;top:${y}px;width:28px;height:28px;border-radius:14px;background:#FFFFFF;border:2px solid #33302B;box-sizing:border-box;text-align:center;font-family:'Baloo 2',cursive;font-weight:800;font-size:17px;line-height:25px;color:#33302B">${t}</div>`;
  return `<div style="position:relative;width:${w}px;height:${h}px;border-radius:10px;overflow:hidden;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block" data-lcs-prim="ns-art"><rect width="${w}" height="${h}" fill="#D8ECF7"/><path d="M0,86 Q${w * 0.25},66 ${w / 2},80 T${w},74 L${w},${h} L0,${h} Z" fill="#B9DDA0"/><path d="M0,132 Q${w * 0.3},112 ${w * 0.6},128 T${w},122 L${w},${h} L0,${h} Z" fill="#9CCB80"/></svg>${pic(near, n, nx, h - n - 6)}${pic(distant, s, fx, 46)}${tag(letters[0], flip ? nx - 32 : nx + n + 4, h - 62)}${tag(letters[1], flip ? fx + s + 6 : fx - 34, 54)}</div>`;
}
/** a library picture on another ground: what a collage does */
const GROUNDS = {
  rymd: () => R(0, 0, 160, 120, '#23294F', 0, 0) + [[20, 20], [52, 12], [140, 24], [122, 60], [14, 66]].map(([x, y]) => E(x, y, 2, 2, '#F9E27A', 0)).join('') + F('M0,98 Q80,66 160,98 L160,120 L0,120 Z', '#C9C6D9', 1.6) + E(40, 104, 9, 3.4, '#A9A5BE', 0) + E(118, 106, 12, 4, '#A9A5BE', 0),
  hav: () => R(0, 0, 160, 120, '#4F9CC8', 0, 0) + F('M0,104 Q80,94 160,104 L160,120 L0,120 Z', '#EAD39B', 0) + L('M20,104 q-6,-14 0,-26 t0,-24 M140,104 q6,-14 0,-26 t0,-20', '#2F7A5B', 5) + [[34, 30, 4], [42, 20, 3], [124, 26, 4]].map(([x, y, r]) => E(x, y, r, r, 'none', 1.4)).join(''),
  stad: () => R(0, 0, 160, 120, '#F6D9B8', 0, 0) + [[4, 40, 30, '#8AA0B8'], [36, 58, 26, '#C98F7A'], [100, 52, 26, '#A9B88A'], [128, 34, 28, '#8AA0B8']].map(([x, y, w, c]) => R(x, y, w, 104 - y, c, 0, 1.4) + [0, 1].map((i) => win(x + 5 + i * 11, y + 8, 7) + win(x + 5 + i * 11, y + 22, 7)).join('')).join('') + R(0, 102, 160, 18, '#8D97A0', 0, 0),
  sno: () => R(0, 0, 160, 120, '#CFE1EE', 0, 0) + F('M0,88 L34,40 L62,84 L96,30 L160,92 L160,120 L0,120 Z', '#FFFFFF', 1.6) + [[20, 20], [70, 16], [120, 22], [142, 50], [52, 40]].map(([x, y]) => E(x, y, 2.2, 2.2, '#FFFFFF', 0)).join(''),
  himmel: () => R(0, 0, 160, 120, '#A9D6F0', 0, 0) + cloud(32, 28, 1.1) + cloud(128, 34, 1.2) + cloud(80, 100, 2) + cloud(28, 104, 1.5) + cloud(134, 104, 1.6),
};
const pasted = (id, g, w = 150) => { const h = Math.round(w * 0.75), s = Math.round(h * 0.66); return `<div style="position:relative;width:${w}px;height:${h}px;border-radius:8px;overflow:hidden;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 160 120" style="display:block" data-lcs-prim="ns-art">${GROUNDS[g]()}</svg>${pic(id, s, Math.round((w - s) / 2), h - s - 6)}</div>`; };

/* ---------------------------------------------------------------- pieces for a collage */
/** papers a class finds: a newspaper, a map, a sheet of music, squared paper, a gift paper, a seed catalogue */
const PAPER = {
  tidning: () => `<rect width="60" height="60" fill="#F2EFE6"/>` + [8, 16, 24, 32, 40, 48, 56].map((y, i) => `<path d="M4,${y} H27 M33,${y} H${i % 3 ? 56 : 48}" stroke="#6B6B73" stroke-width="2.6"/>`).join(''),
  karta: () => `<rect width="60" height="60" fill="#DCEBC8"/><path d="M0,42 Q20,28 34,40 T60,34 L60,60 L0,60 Z" fill="#A9D3EA"/><path d="M0,14 L60,26 M22,0 L30,60" stroke="#D9534F" stroke-width="3"/><path d="M0,30 L60,8" stroke="#F4C542" stroke-width="2.4"/>`,
  noter: () => `<rect width="60" height="60" fill="#FFFFFF"/>` + [10, 15, 20, 25, 30, 42, 47, 52, 57].map((y) => `<path d="M0,${y} H60" stroke="#5B5B5B" stroke-width="1"/>`).join('') + [[14, 25], [34, 20], [50, 28]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.4" ry="3.2" fill="#33302B"/><path d="M${x + 4},${y} V${y - 15}" stroke="#33302B" stroke-width="1.8"/>`).join(''),
  rutor: () => `<rect width="60" height="60" fill="#FFFFFF"/><path d="M0,0 H60 M0,15 H60 M0,30 H60 M0,45 H60 M0,0 V60 M15,0 V60 M30,0 V60 M45,0 V60" stroke="#6FA8D8" stroke-width="1.6"/>`,
  present: () => `<rect width="60" height="60" fill="#D9534F"/>` + [[10, 12], [40, 12], [25, 32], [55, 32], [10, 52], [40, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#F4C542"/>`).join(''),
  blommor: () => `<rect width="60" height="60" fill="#CFE8C0"/>` + [[14, 16, '#E88BA8'], [44, 22, '#F4C542'], [20, 46, '#8B6BB1'], [50, 50, '#E88BA8']].map(([x, y, c]) => [0, 1, 2, 3, 4].map((i) => { const a = i * 1.2566; return `<circle cx="${(x + Math.cos(a) * 5).toFixed(1)}" cy="${(y + Math.sin(a) * 5).toFixed(1)}" r="3.4" fill="${c}"/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="2.6" fill="#FFFFFF"/>`).join(''),
};
const pattern = (p, id, s = 1) => `<pattern id="${id}" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="scale(${s})">${PAPER[p]()}</pattern>`;
const SHAPE = { cirkel: 'M50,8 A42,42 0 1 1 49.9,8 Z', halva: 'M6,72 A44,44 0 0 1 94,72 Z', triangel: 'M50,10 L94,88 L6,88 Z', ruta: 'M10,14 L90,10 L92,88 L8,90 Z', remsa: 'M4,34 L96,30 L96,68 L4,72 Z', lov: 'M6,50 Q30,8 94,50 Q30,92 6,50 Z', vag: 'M4,42 Q20,18 36,40 T68,40 T96,34 L96,74 Q78,86 64,74 T34,74 T4,78 Z', bit: 'M14,22 L60,8 L92,40 L76,88 L24,80 Z' };
const cut = (shape, paper, px) => { const id = `lp-${shape}-${paper}`; return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100" style="display:block" data-lcs-prim="ns-art" data-l-piece="${shape} ${paper}"><defs>${pattern(paper, id, 0.9)}</defs><path d="${SHAPE[shape]}" fill="url(#${id})" stroke="#33302B" stroke-width="1.6" stroke-linejoin="round"/></svg>`; };
/** a collage of four papers; m = { a, b, c, d }: which paper each part is of; L = the letters of the parts */
const COLLAGE = {
  fisk: { a: ['M40,100 Q110,20 220,92 Q110,176 40,100 Z', 120, 82], b: ['M206,92 L286,40 L270,94 L290,150 Z', 262, 88], c: ['M96,58 L136,10 L172,60 Q136,46 96,58 Z', 136, 34], d: ['M92,126 L118,182 L158,130 Q130,140 92,126 Z', 121, 152], x: '<circle cx="76" cy="88" r="9" fill="#FFFFFF" stroke="#33302B" stroke-width="2"/><circle cx="74" cy="88" r="4" fill="#33302B"/>' },
  fagel: { a: ['M70,110 Q90,50 168,66 Q226,86 214,130 Q150,176 70,110 Z', 172, 134], b: ['M120,96 Q170,60 212,20 Q224,86 160,118 Z', 172, 74], c: ['M206,116 L288,96 L280,150 L208,136 Z', 254, 124], d: ['M44,70 A34,34 0 1 1 112,70 A34,34 0 1 1 44,70 Z', 84, 60], x: '<circle cx="66" cy="62" r="5" fill="#33302B"/><path d="M46,70 L16,78 L48,86 Z" fill="#F2944B" stroke="#33302B" stroke-width="2"/><path d="M140,152 L136,186 M166,152 L166,186" stroke="#33302B" stroke-width="4"/>' },
  hus: { a: ['M70,84 L230,84 L230,182 L70,182 Z', 96, 108], b: ['M50,86 L150,14 L250,86 Z', 150, 58], c: ['M170,114 L208,114 L208,182 L170,182 Z', 189, 150], d: ['M116,110 L154,110 L154,146 L116,146 Z', 135, 128], x: '<path d="M10,184 H290" stroke="#5FAF5B" stroke-width="6"/>' },
};
function collage(kind, m, L, h = 190) {
  const C = COLLAGE[kind], id = ['lc', kind, m.a, m.b, m.c, m.d, ''].join('-'), w = Math.round(h * 300 / 194);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 300 194" style="display:block;background:#EAF4F6;border-radius:10px" data-lcs-prim="ns-art" data-l-collage="${kind}"><defs>${'abcd'.split('').map((k) => pattern(m[k], id + k, 0.8)).join('')}</defs>${'acbd'.split('').map((k) => `<path d="${C[k][0]}" fill="url(#${id + k})" stroke="#33302B" stroke-width="2.4" stroke-linejoin="round"/>`).join('')}${C.x}${'abcd'.split('').map((k) => `<circle cx="${C[k][1]}" cy="${C[k][2]}" r="12" fill="#FFFFFF" stroke="#33302B" stroke-width="2"/><text x="${C[k][1]}" y="${C[k][2] + 6}" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="800" font-size="17" fill="#33302B">${L[k]}</text>`).join('')}</svg>`;
}

/* ---------------------------------------------------------------- toy advertisements (made up) */
const im = (id, x, y, w) => `<image href="${R3.fileUri(...id.split('/'))}" x="${x}" y="${y}" width="${w}" height="${w}" preserveAspectRatio="xMidYMid meet"/>`;
const ad = (bg, band, slogan, toy, kids, ink = '#FFFFFF') => R(0, 0, 160, 120, bg, 0, 0) + kids + im(toy, 53, 40, 54) + R(0, 94, 160, 26, band, 0, 0) + TX(80, 112, slogan, 14, ink) + `<rect x="1" y="1" width="158" height="118" rx="5" fill="none" stroke="#33302B" stroke-width="2"/>`;
const up = { mood: 'smile', y: 96, la: [-7, -7, -9, -17], ra: [7, -7, 9, -17] }, calm = { mood: 'smile', y: 96 };
const two = (a, b, o) => kid(a, 27, o) + kid(b, 133, o);
Object.assign(OSC, {
  'l-ad-bil': () => ad('#9CC4EA', '#274B86', 'För snabba killar!', 'toys/car', two(0, 2, up)),
  'l-ad-robot': () => ad('#B9C3CE', '#33404D', 'Bara för grabbar!', 'toys/robot', two(2, 1, up)),
  'l-ad-dino': () => ad('#B7D9A5', '#2F5E3A', 'För tuffa pojkar!', 'toys/dinosaur', two(1, 0, up)),
  'l-ad-docka': () => ad('#F7C6D8', '#B5447A', 'För söta flickor!', 'toys/doll', two(3, 5, calm)),
  'l-ad-nalle': () => ad('#E3D2F0', '#7A559E', 'För snälla tjejer!', 'toys/teddy_bear', two(5, 3, calm)),
  'l-ad-klossar': () => ad('#FBD9D0', '#C2586A', 'Rosa lek för tjejer!', 'toys/blocks', two(3, 5, calm)),
  'l-ad-lego': () => ad('#FBE7A8', '#2A7F79', 'Bygg tillsammans!', 'toys/lego', two(5, 0, up)),
  'l-ad-drake': () => ad('#CDE9F8', '#C8651E', 'Ut och lek allihop!', 'toys/kite', two(2, 3, up)),
  'l-ad-tag': () => ad('#D8ECC8', '#4A4F9A', 'Alla ombord!', 'toys/train', two(3, 1, up)),
});
/** three advertisements beside each other with their letters */
const annonser = (names, W) => `<div style="display:flex;justify-content:space-between;width:${W}px">${names.map((n, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${ART.scene(n, 216, 162)}<div class="w3-cap" data-dk-box style="width:200px">Reklam ${'ABC'[i]}</div></div>`).join('')}</div>`;
/** the papers as a small sample */
for (const p of Object.keys({ tidning: 1, karta: 1, noter: 1, rutor: 1, present: 1, blommor: 1 })) OWN['l-p-' + p] = () => { const id = `ls-${p}`; return `<defs>${pattern(p, id, 0.9)}</defs><rect x="6" y="6" width="88" height="88" fill="url(#${id})" stroke="#33302B" stroke-width="2"/>`; };
for (const [o, n] of [[ART.OWN, OWN], [ART.OSC, OSC]]) for (const k of Object.keys(n)) { if (o[k]) throw new Error('sv-last-art: the name ' + k + ' is taken'); o[k] = n[k]; }
module.exports = { ART, OWN, OSC, THING, pair, depth, pasted, PAPER, SHAPE, cut, COLLAGE, collage, sepia, annonser };
