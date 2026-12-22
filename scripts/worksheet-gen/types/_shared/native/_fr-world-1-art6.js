/**
 * _fr-world-1-art6.js: the drawings that the fix round of 2026-12-22 (native review) asked for in batch fr-world-1. Loaded after
 * art1 to art5: it adds to OWN and SC, or replaces a drawing of theirs. A pebble, an empty nest, a window pane, a flat laptop, an
 * arm in plaster above the elbow, the ice sheet of Greenland, objects at one common scale, balances, flags that are not coloured.
 */
'use strict';
const M = require('./_fr-world-1-art.js');
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-1-art.js');
const D = require('./_fr-world-1-art5.js');
const { OWN, SC, car, C } = M;
const { R, E, L, F, G, TX, person, sun, OUT, room } = A;
const { kid, big } = B;
const { GREEN, DG, TEAL, CORAL, GOLD, WOOD, GREY, BLUE, STONE, RED } = C;
const { smallFlag } = M;

Object.assign(OWN, {
  caillou: () => F('M14,66 Q12,44 34,36 Q54,26 74,38 Q92,48 88,66 Q84,80 52,80 Q18,80 14,66 Z', '#B9BDC2', 2.4) + F('M26,52 Q36,42 52,42 Q44,50 32,58 Z', '#D9DDE1', 0) + [[60, 58], [70, 66], [46, 68], [56, 48]].map(([x, y]) => E(x, y, 1.6, 1.3, '#7F868D', 0)).join(''),
  nidvide: () => F('M8,46 Q12,86 50,88 Q88,86 92,46 Z', '#A9783F', 2.4) + E(50, 46, 42, 13, '#8A5E3B', 2.2) + E(50, 48, 33, 8.5, '#5B3B22', 1.4) + L('M12,58 Q34,72 60,66 M18,70 Q44,82 78,74 M40,84 Q62,82 86,62 M20,52 Q30,62 44,62 M58,60 Q74,64 88,54 M28,78 Q38,74 50,78 M4,44 L20,52 M96,42 L82,54 M10,64 L26,60 M92,68 L76,64', '#D3A566', 2.2) + L('M14,42 Q30,34 50,34 Q70,34 86,42 M20,40 L12,32 M70,36 L82,28 M44,34 L38,26', '#7A5230', 2.4),
  vitre: () => R(10, 8, 80, 84, WOOD, 3, 2.4) + R(18, 16, 64, 68, '#D7EEF9', 1, 2) + F('M24,60 L52,20 L64,20 L24,78 Z', '#FFFFFF', 0) + F('M44,80 L76,34 L76,46 L54,80 Z', '#FFFFFF', 0) + L('M70,24 l6,-4 M74,30 l7,-1', '#FFFFFF', 2.4),
  portable: () => R(20, 20, 60, 42, '#3F4A56', 4, 2.4) + R(25, 25, 50, 32, '#CDE9F8', 1, 1.2) + L('M31,34 L58,34 M31,41 L66,41 M31,48 L50,48', BLUE, 2.4) + F('M14,64 L86,64 L96,80 Q96,84 92,84 L8,84 Q4,84 4,80 Z', '#C3CBD3', 2.4) + L('M20,69 L80,69 M18,74 L82,74', '#6B7480', 2) + R(42, 77, 16, 5, '#E4E9EE', 1, 1.2),
  // the French flag of a building without its colours: the child has to colour the flag on the same page
});
const gris = (s) => s.split('#1F4E9E').join('#D5D2CB').split('#D8323C').join('#A9A59D');
for (const k of ['mairie', 'ecole']) OWN[k + 'Gris'] = () => gris(OWN[k]());

/* ---------------------------------------------------------------- objects at one scale: 28 cm = 94 units, all standing on one line */
const CM = 94 / 28, TAILLE = { baudruche: [28, 8, 74], petanque: [7.5, 23, 85], essuietout: [23, 12, 88], sucre: [16, 8, 90], epongeseche: [3.4, 34, 74] };   // name: [real height in cm, top, bottom in its own drawing]
for (const [k, [cm, a, b]] of Object.entries(TAILLE)) { const s = cm * CM / (b - a); OWN['e_' + k] = () => (k === 'epongeseche' ? G(50 - 50 * 0.46, 96 - b * 0.46, 0.46, OWN[k]()) : G(50 - 50 * s, 96 - b * s, s, OWN[k]())); }
/** a balance (200 x 120): the heavier side is down */
const plateau = (x, y, k) => L(`M${x},${y - 34} L${x - 26},${y} M${x},${y - 34} L${x + 26},${y}`, OUT, 1.8) + F(`M${x - 31},${y} L${x + 31},${y} Q${x + 24},${y + 9} ${x},${y + 9} Q${x - 24},${y + 9} ${x - 31},${y} Z`, '#C3CBD3', 2) + G(x - 20, y - 40 * ({ epongeseche: 0.74, sucre: 0.9, essuietout: 0.88, petanque: 0.85, baudruche: 0.8 }[k]), 0.4, OWN[k]());
const balance = (g, d, lourd) => { const gy = lourd === 'g' ? 16 : -16; return R(94, 22, 12, 84, WOOD, 2, 2) + R(66, 104, 68, 12, WOOD, 3, 2) + L(`M44,${32 + gy * 0.6} L156,${32 - gy * 0.6}`, OUT, 7) + L(`M44,${32 + gy * 0.6} L156,${32 - gy * 0.6}`, GOLD, 4) + E(100, 32, 6, 6, CORAL, 2) + plateau(44, 66 + gy * 0.6, g) + plateau(156, 66 - gy * 0.6, d); };
/** L2 = [[left, right, heavy side]] */
const balances = (L2, px = 116) => `<div data-w1-big="balances" style="display:flex;justify-content:space-between;width:675px">${L2.map(([g, d, h]) => `<div class="l2-card" style="width:218px;height:${px}px;display:flex;align-items:center;justify-content:center"><svg width="${Math.round((px - 8) * 200 / 120)}" height="${px - 8}" viewBox="0 0 200 120" data-lcs-prim="ns-art">${balance(g, d, h)}</svg></div>`).join('')}</div>`;

/* ---------------------------------------------------------------- scenes */
/** the street of k:st1 to k:st4 with a car far away or a car that has stopped before the crossing */
const RUE = (more) => R(0, 0, 160, 120, '#E4F2FA', 0, 0) + F('M72,120 L72,84 L126,34 L150,34 L160,60 L160,120 Z', '#8E959C', 1) + R(0, 84, 72, 36, '#D8D3C8', 0, 0) + F('M72,84 L122,34 L126,34 L76,84 L76,120 L72,120 Z', '#F2F2F2', 0) + [82, 104, 126, 146].map((x) => R(x, 98, 12, 20, '#FFFFFF', 0, 0)).join('') + more;
const face = (x, y, s, c) => G(x, y, s, F('M-22,10 L-22,-4 L-16,-8 L-11,-22 L11,-22 L16,-8 L22,-4 L22,10 Z', c, 1.8) + F('M-12,-8 L-8,-19 L8,-19 L12,-8 Z', '#DDF1FA', 1.2) + E(-15, 0, 4, 3.4, '#FFF3B8', 1.2) + E(15, 0, 4, 3.4, '#FFF3B8', 1.2) + R(-20, 10, 9, 7, OUT, 1, 0) + R(11, 10, 9, 7, OUT, 1, 0));
Object.assign(SC, {
  regarde: (v) => RUE(face(137, 42, 0.42, RED) + L('M137,54 L133,66 M137,54 l-6,5 M133,66 l-5,-4 M133,66 l5,-3', CORAL, 0.1)) + kid(v, 38, { backpack: true, look: 1, y: 112 }) + L('M58,40 L76,40 M70,35 L76,40 L70,45', CORAL, 3) + L('M20,40 L4,40 M10,35 L4,40 L10,45', CORAL, 3),
  attend: (v) => RUE(face(118, 74, 1.15, RED)) + kid(v, 38, { backpack: true, y: 112, turn: 1, mood: 'calm' }),
  // the sheet of ice covers nearly everything; the houses are on the coast
  calotte: () => R(0, 0, 160, 120, '#CFE4F2', 0, 0) + F('M0,74 L0,44 Q46,20 92,30 Q132,34 160,48 L160,78 Z', '#FFFFFF', 2) + L('M12,52 q18,-8 34,-5 M62,42 q22,-4 40,4 M20,64 q30,-8 62,-4 M104,56 q20,0 38,8', '#C6D8E4', 2.2) + F('M0,74 Q40,66 80,74 Q124,66 160,78 L160,98 L0,98 Z', '#A79C8B', 1.8) + [[24, RED], [46, GOLD], [70, BLUE]].map(([x, c]) => R(x, 74, 15, 13, c, 0, 1.6) + F(`M${x - 2},74 L${x + 7.5},65 L${x + 17},74 Z`, '#5B4636', 1.6) + R(x + 5, 79, 5, 8, '#FFFFFF', 0, 1)).join('') + F('M0,96 Q24,90 50,96 T100,96 T160,94 L160,120 L0,120 Z', '#5B9FC4', 1.6) + F('M112,108 L122,96 L134,102 L142,110 Z', '#FFFFFF', 1.6),
  platre: () => room('#EEF3EA') + kid(1, 80, { s: 1.6, y: 116, mood: 'calm', ra: [14, 8, 1, 12], look: 0 }) + L('M96,60 L106,73 L82,82', OUT, 15) + L('M96,60 L106,73 L82,82', '#FFFFFF', 11.4) + L('M99,58 l-7,5 M104,66 l-7,6 M100,71 l3,8 M90,74 l3,8', '#C9CDD2', 1.6) + L('M72,50 Q70,66 82,86 M96,54 Q104,60 92,80', '#4A7BD0', 0.1),
  // to be treated: no red cross (a protected emblem)
  soin: () => room('#EAF3EE') + R(8, 10, 26, 26, '#FFFFFF', 3, 1.8) + R(18, 14, 6, 18, GREEN, 0, 0) + R(12, 20, 18, 6, GREEN, 0, 0) + R(88, 82, 60, 30, '#9DB6CC', 3, 1.8) + person({ age: 'adult', skin: 's3', hair: 'bun', hairColor: 'dark', top: 'white', coat: '#FFFFFF', bottomColor: 'navy', x: 54, y: 114, s: 1.06, ra: [12, 4, 27, 0] }).svg + L('M48,54 Q54,70 60,54 M54,64 L54,72', OUT, 2) + kid(1, 112, { s: 1.05, y: 100, mood: 'happy' }) + R(100, 66, 9, 6, '#F4C9A0', 2, 1.4),
  ceremonie: (v) => A.lawn('#DDE6EC') + R(88, 82, 38, 10, STONE, 0, 1.6) + F('M96,82 L98,36 L107,24 L116,36 L118,82 Z', '#DEDAD0', 1.8) + L('M102,54 L112,54 M102,60 L112,60 M102,66 L112,66', GREY, 1.5) + smallFlag(130, 98, 1.5) + big(5, 18, { y: 114, s: 0.86, mood: 'calm' }) + kid(v, 45, { y: 114, mood: 'calm', ra: [6, 6, 12, 2] }) + kid(v + 1, 70, { y: 114, mood: 'calm' }) + G(60, 82, 1, L('M0,6 L0,-4', DG, 1.6) + E(0, -6, 4, 4, BLUE, 1.2)),
});
SC.hymnematch = () => R(0, 0, 160, 120, '#E4F2FA', 0, 0) + R(0, 74, 160, 46, '#6FB668', 0, 0) + L('M0,86 L160,86', '#FFFFFF', 2) + smallFlag(5, 86, 2) + [56, 80, 104, 128].map((x, i) => person({ ...B.BIG[[0, 1, 3, 2][i]], top: 'blue', bottomColor: 'navy', x, y: 114, s: 0.82, mood: i % 2 ? 'open' : 'calm' }).svg).join('') + TX(148, 40, '♪', 20, OUT) + TX(150, 62, '♫', 18, OUT);
for (const k of ['monument', 'hymnematch', 'feuartifice']) SC[k + 'Gris'] = (v) => gris(SC[k](v));
module.exports = Object.assign(D, { balances, balance, TAILLE });
