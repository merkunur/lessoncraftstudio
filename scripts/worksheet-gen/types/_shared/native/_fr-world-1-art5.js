/**
 * _fr-world-1-art5.js: drawings of the « Histoire, géographie, EMC » pages of batch fr-world-1, units 6 to 10: six faces, the
 * street and the plan of the way to school, the body in bathing clothes, globes, planisphere, Europe. The coasts are those of
 * primitives/world-map.js and data/sach/fr-world-1-geo.js (Natural Earth), never drawn by hand.
 */
'use strict';
const M = require('./_fr-world-1-art.js');
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-1-art.js');
const D = require('./_fr-world-1-art4.js');
const GEO = require('../../../data/sach/fr-world-1-geo.js');
const { worldMap } = require('../../../primitives/world-map.js');
const { OWN, SC, tree, bare, car, crown, building, C } = M;
const { R, E, L, F, G, TX, person, sun, cloud, OUT, f1, room, lawn } = A;
const { kid, big } = B;
const { svg, limb, mark, lab } = D;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, GREY, BLUE, STONE, ROAD } = C;
const W = 675;

/* ---------------------------------------------------------------- six faces */
const face = (skin, hair, brows, eyes, mouth, more = '') => F('M12,48 Q10,8 50,8 Q90,8 88,48 L84,60 L16,60 Z', hair, 2.4) + E(50, 54, 36, 38, skin, 2.4) + F('M15,46 Q16,14 50,14 Q84,14 85,46 Q72,30 50,30 Q28,30 15,46 Z', hair, 2) + eyes + L(brows, OUT, 3.6) + mouth + more;
const oeil = (dy = 0, r = 4.6) => E(36, 54 + dy, r, r * 1.15, OUT, 0) + E(64, 54 + dy, r, r * 1.15, OUT, 0) + E(37.4, 52.4 + dy, 1.4, 1.4, '#FFFFFF', 0) + E(65.4, 52.4 + dy, 1.4, 1.4, '#FFFFFF', 0);
const grands = () => [36, 64].map((x) => E(x, 54, 9, 10, '#FFFFFF', 2) + E(x, 55, 3.6, 4, OUT, 0)).join('');
Object.assign(OWN, {
  joie: () => face('#F2C9A1', '#8B5E3C', 'M28,42 Q36,37 44,42 M56,42 Q64,37 72,42', L('M29,56 q7,-9 14,0 M57,56 q7,-9 14,0', OUT, 3.6), F('M32,66 Q50,70 68,66 Q64,84 50,84 Q36,84 32,66 Z', '#A33B3B', 2.4) + F('M36,68 Q50,71 64,68 L63,72 Q50,75 37,72 Z', '#FFFFFF', 0)),
  tristesse: () => face('#D9A578', '#2B2B2B', 'M27,46 Q36,40 44,38 M56,38 Q64,40 73,46', oeil(1), L('M37,80 Q50,68 63,80', OUT, 3.6), F('M34,62 Q28,74 34,76 Q40,74 34,62 Z', '#7EC8F0', 1.6)),
  colere: () => face('#F0A890', '#5B3B22', 'M26,38 L45,47 M74,38 L55,47', oeil(1), F('M34,72 L66,72 L63,82 L37,82 Z', '#FFFFFF', 2.6) + L('M42,72 L42,82 M50,72 L50,82 M58,72 L58,82', OUT, 1.8)),
  peur: () => face('#E8C3A0', '#3A3530', 'M26,40 Q36,32 45,36 M55,36 Q64,32 74,40', grands(), L('M34,78 q5,-8 10,0 t10,0 t12,0', OUT, 3.4), F('M82,34 Q77,43 82,45 Q87,43 82,34 Z', '#7EC8F0', 1.4)),
  degout: () => face('#DDD3A2', '#8B5E3C', 'M26,44 L45,46 M56,40 Q64,36 73,41', L('M29,55 L43,55', OUT, 3.6) + E(64, 55, 4.4, 5, OUT, 0), L('M34,72 Q44,66 52,73 Q60,79 67,70', OUT, 3.4) + F('M46,74 Q46,88 54,88 Q61,87 58,76 Z', '#E57F8B', 2), L('M45,60 L49,57 M55,60 L51,57', OUT, 2)),
  surprise: () => face('#8A5A3C', '#2B2B2B', 'M26,36 Q36,28 45,34 M55,34 Q64,28 74,36', grands(), E(50, 77, 8, 10, '#7A2E2E', 2.6)),
  cartablerefl: () => OWN.cartableF() + R(12, 66, 76, 9, '#F4F6C8', 0, 2) + [[8, 62, -10, -7], [92, 62, 10, -7], [50, 96, 0, 0]].slice(0, 2).map(([x, y, a, b]) => L(`M${x},${y} l${a * 0.7},${b} M${x},${y + 9} l${a * 0.8},0 M${x},${y + 18} l${a * 0.7},${-b}`, GOLD, 3)).join(''),
  stylo: () => `<g transform="rotate(38 50 50)">` + R(42, 14, 16, 58, '#CDE9F8', 3, 2.2) + R(47, 18, 6, 52, BLUE, 0, 0) + R(41, 6, 18, 24, BLUE, 4, 2.2) + F('M42,72 L58,72 L52,90 L48,90 Z', GOLD, 2) + '</g>',
  tni: () => R(8, 16, 84, 56, '#FFFFFF', 3, 2.6) + R(14, 22, 72, 44, '#CDE9F8', 1, 1.4) + TX(36, 50, 'a', 22) + E(64, 44, 11, 11, CORAL, 1.8) + L('M30,72 L24,92 M70,72 L76,92', OUT, 4) + R(38, 6, 24, 9, GREY, 2, 1.8),
  livre: () => F('M8,24 Q30,14 50,26 Q70,14 92,24 L92,82 Q70,72 50,84 Q30,72 8,82 Z', '#FFFFFF', 2.4) + L('M50,26 L50,84 M16,36 Q30,30 42,38 M16,48 Q30,42 42,50 M58,38 Q70,30 84,36 M58,50 Q70,42 84,48', GREY, 2.2),
});
/** little sticks by five, up to thirty */
const batons = (n) => { let s = R(3, 14, 94, 72, '#FFFFFF', 5, 2); for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), k = i % 5, x = 12 + (g % 3) * 29, y = 22 + Math.floor(g / 3) * 32; s += k < 4 ? L(`M${x + k * 5.4},${y} L${x + k * 5.4},${y + 23}`, OUT, 2.6) : L(`M${x - 3},${y + 18} L${x + 20},${y + 5}`, CORAL, 2.8); } return s; };
for (let n = 2; n <= 24; n++) OWN['bat' + n] = () => batons(n);

/* ---------------------------------------------------------------- scenes */
Object.assign(SC, {
  ville: () => R(0, 0, 160, 120, '#DCEBF5', 0, 0) + [[4, 26, 24], [30, 44, 20], [52, 14, 26], [80, 36, 22], [104, 8, 24], [130, 30, 26]].map(([x, y, w], i) => R(x, y, w, 80 - y + 12, ['#D9826B', '#F0D9A8', '#9DB6CC', '#E9C99B', '#B7A6D6', '#A9CDB4'][i], 0, 1.6) + Array.from({ length: Math.floor((74 - y) / 11) }, (_, r) => [0, 1].map((k) => R(x + 4 + k * (w / 2 - 1), y + 6 + r * 11, w / 2 - 7, 6, '#FFF6CC', 0, 0.8)).join('')).join('')).join('') + R(0, 92, 160, 28, ROAD, 0, 0) + [10, 26, 42, 58, 100, 116, 132, 148].map((x, i) => person({ age: 'adult', ...['green', 'yellow', 'coral', 'sky', 'purple', 'green', 'coral', 'yellow'].map((t) => ({ top: t }))[i], skin: ['s1', 's3', 's5', 's2', 's4', 's1', 's6', 's3'][i], hair: i % 2 ? 'short' : 'bun', hairColor: 'dark', bottomColor: 'navy', x, y: 117, s: 0.42 }).svg).join('') + car(79, 110, 0.62, RED),
  villemer: () => R(0, 0, 160, 120, '#DCEBF5', 0, 0) + sun(140, 16, 9) + [[2, 30, 26], [31, 14, 24], [58, 34, 26], [87, 20, 22], [112, 38, 26]].map(([x, y, w], i) => R(x, y, w, 72 - y, ['#F0D9A8', '#E9A48B', '#A9CDB4', '#B7A6D6', '#E9C99B'][i], 0, 1.6) + Array.from({ length: Math.floor((66 - y) / 11) }, (_, r) => [0, 1].map((k) => R(x + 4 + k * (w / 2 - 1), y + 6 + r * 11, w / 2 - 7, 6, '#FFF6CC', 0, 0.8)).join('')).join('')).join('') + R(0, 72, 160, 48, '#F2DFAE', 0, 0) + F('M0,102 Q20,97 40,102 T80,102 T120,102 T160,102 L160,120 L0,120 Z', '#5FA8D3', 1.4) + [10, 27, 44, 61, 78, 95, 112, 129, 146].map((x, i) => person({ age: 'adult', top: ['yellow', 'coral', 'green', 'purple', 'sky', 'coral', 'yellow', 'green', 'purple'][i], skin: ['s3', 's1', 's6', 's2', 's5', 's4', 's1', 's3', 's2'][i], hair: i % 2 ? 'bun' : 'short', hairColor: 'dark', bottomColor: 'navy', x, y: i % 2 ? 99 : 94, s: 0.4 }).svg).join(''),
  bleunuit: () => R(0, 0, 160, 120, '#1E2A3C', 0, 0) + E(38, 26, 11, 11, '#F3EBC8', 0) + E(43, 23, 10, 10, '#1E2A3C', 0) + [[24, 14], [122, 18], [140, 40]].map(([x, y]) => E(x, y, 1.6, 1.6, '#F3EBC8', 0)).join('') + R(0, 96, 160, 24, '#2C303B', 0, 0) + person({ age: 'child', top: 'navy', coat: '#2A3B5E', mouth: 'smile', skin: 's3', hair: 'short', hairColor: 'dark', bottomColor: 'navy', x: 84, y: 112, s: 1.35 }).svg,
  desert: () => R(0, 0, 160, 120, '#F7E9C6', 0, 0) + sun(126, 24, 13) + F('M0,76 Q40,48 84,74 Q120,54 160,72 L160,120 L0,120 Z', '#E9C27A', 1.8) + F('M0,98 Q50,76 100,98 Q130,86 160,96 L160,120 L0,120 Z', '#DDAF60', 1.8) + L('M20,108 q14,-6 28,0 M92,112 q14,-6 28,0', '#C39347', 2),
  hautemontagne: () => R(0, 0, 160, 120, '#CFE4F2', 0, 0) + F('M0,120 L0,72 L30,34 L52,62 L84,12 L118,64 L136,42 L160,76 L160,120 Z', '#8A94A0', 2) + F('M68,37 L84,12 L101,38 L92,34 L86,42 L78,34 Z M21,46 L30,34 L39,45 L31,43 Z M127,52 L136,42 L146,56 L137,52 Z', '#FFFFFF', 1.6) + F('M0,104 Q80,92 160,104 L160,120 L0,120 Z', '#DFE8EE', 1.4),
  foretdense: () => R(0, 0, 160, 120, '#BFE0C2', 0, 0) + [[14, 60], [44, 52], [76, 58], [108, 50], [142, 58], [28, 84], [60, 80], [94, 84], [126, 80], [156, 86], [6, 100], [44, 104], [80, 106], [116, 104], [148, 108]].map(([x, y], i) => crown(x, y, 21, ['#3F8F5B', '#5FAF5B', '#4C9E55'][i % 3])).join(''),
  valise: (v) => room('#EEF3EA') + kid(v, 62, { s: 1.35, y: 116 }) + kid(v + 3, 112, { s: 1.35, y: 116 }),
  chuchote: (v) => room('#F1EEF6') + kid(v, 56, { s: 1.4, y: 116, turn: 1, ra: [10, 0, 14, -12] }) + kid(v + 3, 104, { s: 1.4, y: 116, mood: 'happy' }),
  grandsparentsquestion: (v) => room('#FBF1DF') + R(84, 62, 58, 46, '#8E6CC5', 8) + big(5, 112, { s: 1, y: 114 }) + kid(v, 48, { s: 1.22, y: 114, turn: 1, ra: [9, 2, 16, -6] }) + G(48, 2, 0.34, F('M8,10 L92,10 Q98,10 98,18 L98,58 Q98,66 90,66 L40,66 L22,88 L26,66 L8,66 Q2,66 2,58 L2,18 Q2,10 8,10 Z', '#FFFFFF', 4) + TX(50, 58, '?', 56, CORAL)),
});

/* ---------------------------------------------------------------- the street (640 x 230): what a class notes on its walk */
const LAMPE = (x) => L(`M${x},186 L${x},96 Q${x},84 ${x + 16},84`, OUT, 5.4) + L(`M${x},186 L${x},96 Q${x},84 ${x + 16},84`, '#6B7480', 3) + E(x + 18, 89, 8, 6, '#FFF3B8', 1.8);
const BANC = (x) => R(x - 20, 164, 40, 7, WOOD, 1, 1.8) + R(x - 20, 150, 40, 7, WOOD, 1, 1.8) + L(`M${x - 15},171 L${x - 15},184 M${x + 15},171 L${x + 15},184`, OUT, 3.4);
function rue(o) {
  const slots = [58, 176, 296, 414, 550], bat = { mairie: OWN.mairie, boulangerie: OWN.boulangerie, ecole: OWN.ecole, poste: OWN.poste, mediatheque: OWN.mediatheque }, P = o.places || slots.map(() => null);
  let s = R(0, 0, 640, 230, '#E4F2FA', 0, 0) + cloud(90, 24, 1, '#FFFFFF') + cloud(420, 20, 1.1, '#FFFFFF') + R(0, 146, 640, 40, '#D9D3C6', 0, 0) + R(0, 186, 640, 44, ROAD, 0, 1.6) + L('M10,210 L60,210 M110,210 L160,210 M210,210 L260,210 M310,210 L360,210 M410,210 L460,210 M510,210 L560,210', '#FFFFFF', 4);
  P.forEach((k, i) => { if (k) s += G(slots[i] - 60, 26, 1.22, bat[k]()); });
  const free = o.free; let j = 0; const put = (n, fn) => { for (let i = 0; i < (n || 0); i++) s += fn(free[j++]); };
  put(o.arbre, (x) => tree(x, 184, 1.15)); put(o.lampe, LAMPE); put(o.banc, BANC); put(o.boite, (x) => G(x - 25, 134, 0.5, OWN.boite()));
  for (let i = 0; i < (o.voiture || 0); i++) s += car(76 + i * (o.voiture > 3 ? 128 : 170), 216, 1.15, [RED, BLUE, GREEN, GOLD, '#8E6CC5'][i]);
  if (o.at) s += o.at.map(([x, y, t]) => mark(x, y, t, undefined, undefined, 15)).join('');
  return s;
}
const SLOTS = [58, 176, 296, 414, 550];

/* ---------------------------------------------------------------- the way to school (640 x 310): three roads up */
const VX = [120, 320, 520], REP = { N1: [220, 40], N2: [420, 40], S1: [220, 272], S2: [420, 272] };
/** the child walks on the pavement and crosses on the crossings; haut: from the top left to the bottom right (first turn to the right) */
const PASSE = [['N1', 'N2'], ['S1', 'N2'], ['S1', 'S2']], PASSEH = [['S1', 'S2'], ['N1', 'S2'], ['N1', 'N2']];
const YT = 73, YB = 237, cx0 = (k) => VX[k] - 28;
const chemin = (k, haut) => (haut ? `M36,${YT} L${cx0(k)},${YT} L${cx0(k)},${YB} L604,${YB}` : `M36,${YB} L${cx0(k)},${YB} L${cx0(k)},${YT} L604,${YT}`);
function planTrajet({ rep, k, ligne, haut = false }) {
  const zebH = (x, y) => [0, 1, 2, 3].map((i) => R(x - 8, y - 17 + i * 9.4, 16, 5.4, '#FFFFFF', 0, 0)).join('');
  const PV = '#D9D3C6', y0 = haut ? YT : YB, y1 = haut ? YB : YT;
  let s = R(0, 0, 640, 310, '#DDEBCF', 6, 2) + [98, 212].map((y) => R(0, y - 32, 640, 64, PV, 0, 1) + R(0, y - 18, 640, 36, ROAD, 0, 0.8)).join('') + VX.map((x) => R(x - 34, 116, 68, 78, PV, 0, 0) + R(x - 18, 114, 36, 82, ROAD, 0, 0)).join('') + [98, 212].map((y) => L(`M6,${y} L634,${y}`, '#FFFFFF', 2).replace('stroke-linecap', 'stroke-dasharray="12 10" stroke-linecap')).join('') + VX.map((x) => zebH(x - 28, 98) + zebH(x - 28, 212)).join('');
  s += [[220, 155], [420, 155]].map(([x, y]) => [-48, -16, 16, 48].map((a, i) => R(x + a - 13, y - 18 + (i % 2) * 6, 26, 26, ['#E9C99B', '#D9826B', '#F0D9A8', '#C9B7DE'][i], 1, 1.4) + L(`M${x + a - 13},${y - 5 + (i % 2) * 6} L${x + a + 13},${y - 5 + (i % 2) * 6}`, OUT, 1)).join('')).join('');
  Object.entries(rep).forEach(([p, n]) => { const [x] = REP[p]; s += G(x - 32, p[0] === 'N' ? 2 : 246, 0.64, OWN[n]()); });
  const pt = (x, y, c) => E(x, y, 10, 10, c, 2.4), fin = () => pt(36, y0, '#2EA35A') + pt(604, y1, RED);
  s += haut ? G(4, 3, 0.62, OWN.maisonF()) + G(572, 247, 0.62, OWN.ecole()) : G(4, 247, 0.62, OWN.maisonF()) + G(572, 3, 0.62, OWN.ecole());
  if (ligne) s += ligne === 'plein' ? L(chemin(k, haut), '#FFFFFF', 9) + L(chemin(k, haut), CORAL, 5) : `<path d="${chemin(k, haut)}" fill="none" stroke="${CORAL}" stroke-width="6" stroke-dasharray="2 12" stroke-linecap="round"/>`;
  return s + fin();
}
/** the plan the child draws on: home and school, nothing between */
const planLibre = () => R(0, 0, 640, 240, '#FFFFFF', 6, 2.4) + G(14, 140, 0.8, OWN.maisonF()) + E(54, 128, 10, 10, '#2EA35A', 2.4) + G(548, 14, 0.8, OWN.ecole()) + E(588, 108, 10, 10, RED, 2.4);

/* ---------------------------------------------------------------- the body in bathing clothes */
const PEAU = ['#F2C9A1', '#A9714B', '#D9A578', '#7A4B30'];
function enfant(x, fille, p) {
  const c = PEAU[p % 4], h = fille ? '#5B3B22' : '#2B2B2B'; let s = '';
  if (fille) s += F(`M${x - 25},34 Q${x - 34},70 ${x - 24},84 L${x + 24},84 Q${x + 34},70 ${x + 25},34 Z`, h, 2);
  s += limb(`M${x},58 L${x},76`, c, 14) + limb(`M${x - 24},86 L${x - 44},122 L${x - 56},154`, c, 13) + limb(`M${x + 24},86 L${x + 44},122 L${x + 56},154`, c, 13) + E(x - 59, 161, 8, 9, c, 2) + E(x + 59, 161, 8, 9, c, 2) + limb(`M${x - 13},156 L${x - 16},198 L${x - 16},236`, c, 17) + limb(`M${x + 13},156 L${x + 16},198 L${x + 16},236`, c, 17) + E(x - 21, 243, 13, 7, c, 2) + E(x + 21, 243, 13, 7, c, 2);
  s += F(`M${x - 28},80 Q${x},72 ${x + 28},80 L${x + 24},122 L${x + 26},164 L${x - 26},164 L${x - 24},122 Z`, c, 2);
  s += fille ? F(`M${x - 17},78 L${x - 12},78 L${x - 8},92 L${x + 8},92 L${x + 12},78 L${x + 17},78 L${x + 25},100 L${x + 23},122 L${x + 26},160 L${x + 7},172 L${x - 7},172 L${x - 26},160 L${x - 23},122 L${x - 25},100 Z`, CORAL, 2) : F(`M${x - 25},138 L${x + 25},138 L${x + 29},184 L${x + 3},184 L${x},168 L${x - 3},184 L${x - 29},184 Z`, TEAL, 2) + E(x, 128, 2, 2.6, OUT, 0);
  s += E(x, 36, 27, 28, c, 2) + E(x - 28, 38, 5, 7, c, 1.8) + E(x + 28, 38, 5, 7, c, 1.8) + F(`M${x - 27},34 Q${x - 27},4 ${x},4 Q${x + 27},4 ${x + 27},34 Q${x + 16},19 ${x},21 Q${x - 16},19 ${x - 27},34 Z`, h, 2) + E(x - 9, 38, 2.6, 3, OUT, 0) + E(x + 9, 38, 2.6, 3, OUT, 0) + L(`M${x - 9},49 q9,7 18,0`, OUT, 2.4);
  s += [x - 16, x + 16].map((k) => L(`M${k - 5},206 q5,6 10,0`, OUT, 2) + L(`M${k - 5},196 q5,-4 10,0`, OUT, 1.4)).join('');
  return s;
}
const PARTIES = { 'la tête': [60, 24, 158, 22], 'le bras': [60, 104, 141, 108], 'la main': [60, 186, 124, 166], 'le ventre': [262, 126, 196, 122], 'l’épaule': [262, 66, 208, 86], 'la jambe': [262, 206, 206, 224], 'le genou': [60, 224, 160, 201], 'le pied': [262, 242, 212, 245] };
/** letters on the parts everybody has; two children side by side */
const corpsMaillot = (at, p = 0) => { const M1 = Object.entries(PARTIES).filter(([k]) => at[k]).map(([k, [x, y, tx, ty]]) => mark(x, y, at[k], tx, ty, 15)).join(''); return R(0, 0, 440, 258, '#EEF6F3', 0, 0) + enfant(184, false, p) + enfant(360, true, p + 1) + M1; };

/* ---------------------------------------------------------------- globes and maps */
const CTR = { europeAfrique: [12, 18], ameriques: [-85, 8], asieOceanie: [112, 8] }, RAD = Math.PI / 180;
function ortho(name, lon, lat) { const [a, b] = CTR[name], l = (lon - a) * RAD, p = lat * RAD, s0 = Math.sin(b * RAD), c0 = Math.cos(b * RAD); return [f1(500 + 500 * Math.cos(p) * Math.sin(l)), f1(500 - 500 * (c0 * Math.sin(p) - s0 * Math.cos(p) * Math.cos(l)))]; }
const ringD = (r) => 'M' + r.map((p) => p.join(',')).join('L') + 'Z';
/** the round earth in units of 1000; colour: sea and land painted */
const globeIn = (name, { colour = true, more = '' } = {}) => `<circle data-w1-sea="${name}" cx="500" cy="500" r="500" fill="${colour ? '#8CC7E8' : '#FFFFFF'}"/><path data-w1-land="${name}" d="${GEO.globes[name].map(ringD).join('')}" fill="${colour ? '#EBD9A6' : '#FFFFFF'}" stroke="${OUT}" stroke-width="${colour ? 6 : 9}" stroke-linejoin="round"/><circle cx="500" cy="500" r="496" fill="none" stroke="${OUT}" stroke-width="14"/>${more}`;
const pied = () => `<path d="M50,4 A44,44 0 0 1 72,82" fill="none" stroke="${OUT}" stroke-width="7"/><path d="M50,4 A44,44 0 0 1 72,82" fill="none" stroke="${WOOD}" stroke-width="3.8"/>`;
const globeOwn = (name, lon, lat) => () => { const [x, y] = lon === undefined ? [0, 0] : ortho(name, lon, lat); return G(6, 6, 0.088, globeIn(name, { more: lon === undefined ? '' : `<circle cx="${x}" cy="${y}" r="88" fill="${RED}" stroke="#FFFFFF" stroke-width="26"/>` })); };
Object.assign(OWN, { gEurAf: globeOwn('europeAfrique'), gAmer: globeOwn('ameriques'), gAsie: globeOwn('asieOceanie'), gAfrique: globeOwn('europeAfrique', 20, 8), gEurope: globeOwn('europeAfrique', 14, 50), gAmN: globeOwn('ameriques', -100, 44), gAmS: globeOwn('ameriques', -58, -12), gAsieP: globeOwn('asieOceanie', 104, 36), gAustr: globeOwn('asieOceanie', 134, -25) });
const WP = { afrique: [1050, 400], europe: [1040, 170], amNord: [470, 205], amSud: [640, 580], asie: [1440, 230], australie: [1625, 655], ...GEO.places };
const SET = [{ id: 'tout', regions: ['northAmerica', 'southAmerica', 'europe', 'asia', 'africa', 'oceania'] }], SETA = [{ id: 'tout', regions: [...SET[0].regions, 'antarctica'] }];
/** the planisphere, h px high; blanc: nothing painted; marks: [[place | [x, y], letter]]; france; dots; ponts: [[a, b]] leaders */
function monde(h, { blanc = false, antarctique = false, marks: MK = [], france = false, dots = false, more = '' } = {}) {
  const w = Math.min(W, Math.max(480, Math.floor(h * 2000 / (antarctique ? 1025.35 : 875.42)))), m = worldMap({ w, set: antarctique ? SETA : SET }), u = 2000 / w;
  const land = GEO.plan.slice(1, 3).concat([GEO.plan[0]]).map(ringD).join('');
  let o = france ? `<path d="${land}" fill="${RED}" stroke="${RED}" stroke-width="${f1(2 * u)}" stroke-linejoin="round"/>` + ['guadeloupe', 'martinique', 'reunion', 'mayotte'].map((k) => `<circle cx="${GEO.places[k][0]}" cy="${GEO.places[k][1]}" r="${f1(2.6 * u)}" fill="${RED}"/>`).join('') : '';
  if (dots) o += GEO.dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${f1(2.5 * u)}" fill="#C8371E"/>`).join('');
  o += MK.map(([p, t, dx, dy]) => { const [x, y] = Array.isArray(p) ? p : WP[p], X = x + (dx || 0) * u, Y = y + (dy || 0) * u, r = 12.5 * u; return (dx || dy ? `<path d="M${f1(x)},${f1(y)} L${f1(X)},${f1(Y)}" stroke="${OUT}" stroke-width="${f1(1.8 * u)}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(3 * u)}" fill="${OUT}"/>` : '') + `<circle cx="${f1(X)}" cy="${f1(Y)}" r="${f1(r)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(2 * u)}"/><text x="${f1(X)}" y="${f1(Y + 5.6 * u)}" text-anchor="middle" font-family="'Nunito',sans-serif" font-weight="900" font-size="${f1(16 * u)}" fill="${OUT}">${t}</text>`; }).join('') + more;
  let s = m.svg; if (blanc) s = s.replace(/(<path[^>]*data-lcs-sea=""[^>]*>)/, (z) => z.replace(/fill="[^"]*"/, 'fill="#FFFFFF"')); else s = s.replace(/(<path[^>]*data-lcs-land=""[^>]*>)/, (z) => z.replace(/fill="[^"]*"/, 'fill="#EBD9A6"')).replace(/(<path[^>]*data-lcs-sea=""[^>]*>)/, (z) => z.replace(/fill="[^"]*"/, 'fill="#BFE0F2"'));
  s = s.replace(/<\/svg>\s*$/, o + '</svg>').replace('<svg ', '<svg data-lcs-prim="ns-art" ');
  return `<div style="display:flex;justify-content:center;width:${W}px"><div data-w1-big="monde" ${blanc ? 'data-w1-colour="1"' : ''} style="line-height:0">${s}</div></div>`;
}
/** two things side by side: a globe to colour and a planisphere to colour */
const globeEtCarte = (px, names = ['europeAfrique']) => { const g = Math.floor(px); return `<div style="display:flex;align-items:center;justify-content:space-between;width:${W}px" data-w1-big="globecarte">${names.map((n) => `<div data-w1-colour="1" style="line-height:0">${svg(g, g, 1012, 1012, `<g transform="translate(6 6)">${globeIn(n, { colour: false })}</g>`)}</div>`).join('')}${monde(Math.min(px, 210), { blanc: true }).replace(`width:${W}px`, 'width:auto')}</div>`; };
/** western Europe, 370 x 300 units; only France to colour; letters on the neighbours */
const EU = { France: [2.4, 46.6], Belgium: [4.6, 50.6], Germany: [10.2, 51], Switzerland: [8.1, 46.8], Italy: [12.6, 42.9], Spain: [-3.8, 40.2], Portugal: [-8, 39.6], 'United Kingdom': [-1.6, 52.6], atlantique: [-6.7, 46.2], atlantique2: [-6.7, 45.3], mediterranee: [5.6, 41.2] };
const eu = ([lon, lat]) => [Math.round((lon + 11) * 24 * Math.cos(48 * RAD)), Math.round((60 - lat) * 24)];
function europe(px, { at = {}, noms = {}, france = '#FFFFFF' } = {}) {
  const vb = [0, 118, 480, 412], h = Math.floor(px), w = Math.min(W, Math.round(h * vb[2] / vb[3]));
  let s = `<rect data-w1-sea="europe" x="0" y="0" width="700" height="700" fill="#BFE0F2"/>` + Object.entries(GEO.europe).filter(([k]) => k !== 'France').map(([, r]) => `<path data-w1-land="europe" d="${r.map(ringD).join('')}" fill="#F4ECD6" stroke="#8A8074" stroke-width="1.6" stroke-linejoin="round"/>`).join('') + `<path data-w1-land="europe" data-w1-france="1" d="${GEO.europe.France.map(ringD).join('')}" fill="${france}" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>`;
  s += Object.entries(noms).map(([k, t]) => { const [x, y] = eu(EU[k]); return `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Nunito',sans-serif" font-weight="800" font-size="18" fill="${/at|med/.test(k) ? '#1F5C86' : OUT}">${t}</text>`; }).join('');
  s += Object.entries(at).map(([k, t]) => { const [x, y] = eu(EU[k]); return mark(x, y, t, undefined, undefined, 16); }).join('');
  return `<div style="display:flex;justify-content:center;width:${W}px"><div data-w1-big="europe" data-w1-colour="1" style="line-height:0;border:2.4px solid ${OUT};border-radius:8px;overflow:hidden"><svg width="${w}" height="${h}" viewBox="${vb.join(' ')}" data-lcs-prim="ns-art">${s}</svg></div></div>`;
}

/* ---------------------------------------------------------------- a strip to read, the breathing wave, the two little men, the vest */
Object.assign(SC, {
  grand: () => room('#EEF3EA') + big(0, 80, { skin: 's3', hairColor: 'black', s: 1.12, y: 116 }),
  ditnon: (v) => room('#FBEFE3') + kid(v, 66, { s: 1.45, y: 116, mood: 'calm', ra: [13, -4, 25, -5], la: [-8, 4, -5, 10] }) + G(96, 6, 0.42, F('M8,10 L112,10 Q120,10 120,20 L120,56 Q120,66 110,66 L36,66 L14,86 L18,66 L8,66 Q0,66 0,56 L0,20 Q0,10 8,10 Z', '#FFFFFF', 4) + TX(60, 52, 'NON', 40, RED)),
  jepars: (v) => room('#EAF1F6') + R(118, 34, 32, 74, '#7FB3C8', 1, 2) + E(125, 74, 2.4, 2.4, GOLD, 1) + kid(v, 74, { s: 1.4, y: 116, turn: 1, mood: 'calm', ll: [-6, 11, -14, 20], rl: [8, 10, 13, 22], ra: [9, 6, 15, 0], la: [-8, 6, -14, 10] }) + L('M24,70 L40,70 M20,82 L38,82 M26,94 L42,94', GREY, 2.6),
});
/** L0 = [[age, text]]: every year has the same length */
const friseLue = (L0) => { const n = 6, x0 = 52, st = 95, cw = 92; return `<div style="width:${W}px" data-w1-big="friselue"><div style="position:relative;height:84px;width:${W}px">${L0.map(([a, t]) => `<div class="l2-card" data-w1-age="${a}" style="position:absolute;left:${x0 + a * st - cw / 2}px;top:0;width:${cw}px;height:80px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:2px"><div class="w1-cap" data-dk-box style="font-size:16px;line-height:18px">${t}</div></div>`).join('')}</div>${svg(W, 52, W, 52, L0.map(([a]) => L(`M${x0 + a * st},0 L${x0 + a * st},14`, OUT, 1.8)).join('') + R(2, 12, 652, 8, '#F2B08E', 0, 1.4) + F('M652,6 L672,16 L652,26 Z', CORAL, 1.4) + Array.from({ length: n + 1 }, (_, i) => (L0.some(([a]) => a === i) ? E(x0 + i * st, 16, 6.5, 6.5, CORAL, 2) : E(x0 + i * st, 16, 4.6, 4.6, '#FFFFFF', 1.8)) + TX(x0 + i * st, 44, `${i} an${i > 1 ? 's' : ''}`, 17, '#1F6F66')).join(''))}</div>`; };
const vague = () => `<div data-w1-big="vague">${svg(W, 104, 675, 104, R(1, 1, 673, 102, '#EEF6F3', 10, 0) + `<path d="M24,82 Q80,82 118,22 Q156,82 220,82 Q280,82 318,22 Q356,82 420,82 Q480,82 518,22 Q556,82 648,82" fill="none" stroke="#FFFFFF" stroke-width="13" stroke-linecap="round"/><path d="M24,82 Q80,82 118,22 Q156,82 220,82 Q280,82 318,22 Q356,82 420,82 Q480,82 518,22 Q556,82 648,82" fill="none" stroke="${TEAL}" stroke-width="4" stroke-dasharray="9 7" stroke-linecap="round"/>` + [60, 262, 462].map((x) => TX(x, 34, 'inspire', 16)).join('') + [186, 386, 590].map((x) => TX(x, 50, 'souffle', 16)).join(''))}</div>`;
const homme = (x, y, marche) => G(x, y, 1, E(0, -34, 7, 7, '#FFFFFF', 2.4) + (marche ? F('M-6,-24 L6,-24 L16,-8 L11,-5 L5,-13 L5,-2 L14,18 L8,20 L-1,4 L-10,20 L-16,17 L-6,-3 L-6,-13 L-13,-5 L-17,-9 Z', '#FFFFFF', 2.4) : F('M-8,-24 L8,-24 L11,-4 L6,-3 L6,20 L1,20 L1,2 L-1,2 L-1,20 L-6,20 L-6,-3 L-11,-4 Z', '#FFFFFF', 2.4)));
const bonshommes = () => `<div data-w1-colour="1" data-w1-big="bonshommes" style="display:flex;justify-content:center;width:${W}px">${svg(300, 118, 300, 118, R(24, 2, 118, 114, '#4A525B', 12, 2.4) + R(158, 2, 118, 114, '#4A525B', 12, 2.4) + E(84, 59, 50, 50, '#4A525B', 2) + E(216, 59, 50, 50, '#4A525B', 2) + homme(84, 68, false) + homme(216, 68, true))}</div>`;
const gilet = (px) => { const h = Math.floor(px), w = Math.round(h * 460 / 220), bw = (d) => F(d, '#FFFFFF', 3); return `<div data-w1-colour="1" data-w1-big="gilet" style="display:flex;justify-content:center;width:${W}px">${svg(w, h, 460, 220, bw('M40,30 L78,14 Q104,44 130,14 L168,30 L160,84 L166,206 L42,206 L48,84 Z') + L('M104,36 L104,206', OUT, 3) + [104, 152].map((y) => bw(`M46,${y} L162,${y} L163,${y + 20} L45,${y + 20} Z`)).join('') + bw('M56,24 L72,17 L78,104 L60,104 Z M136,17 L152,24 L148,104 L130,104 Z') + G(230, 6, 2.05, `<path d="M38,26 Q38,14 50,14 Q62,14 62,26" fill="none" stroke="${OUT}" stroke-width="3"/>` + R(12, 26, 76, 66, '#FFFFFF', 7, 1.5) + F('M12,33 Q12,26 19,26 L81,26 Q88,26 88,33 L88,50 Q50,62 12,50 Z', '#FFFFFF', 1.5) + R(12, 68, 76, 11, '#FFFFFF', 0, 1.5)))}</div>`; };
Object.assign(D, { friseLue, vague, bonshommes, gilet });
D.sheet = { b: [() => W0(640, 230, rue({ places: ['mairie', null, 'boulangerie', null, 'ecole'], free: [130, 226, 368, 470, 610, 250], arbre: 3, lampe: 1, banc: 1, boite: 1, voiture: 3, at: [[58, 130, 'A']] })), () => W0(640, 310, planTrajet({ rep: { N1: 'mairie', N2: 'boulangerie', S1: 'poste', S2: 'stade' }, k: 1, ligne: 'plein' })), () => W0(440, 258, corpsMaillot({ 'la tête': 'A', 'le bras': 'B', 'la main': 'C', 'le ventre': 'D', 'l’épaule': 'E', 'la jambe': 'F', 'le genou': 'G', 'le pied': 'H' })), () => HT(monde(290, { france: true, marks: [['chine', 'A'], ['sahara', 'B'], ['reunion', 'C', 20, 20]] })), () => HT(monde(290, { dots: true })), () => HT(monde(346, { blanc: true, antarctique: true })), () => HT(europe(300, { at: { Belgium: 'A', Spain: 'B', Italy: 'C', Germany: 'D' }, noms: { atlantique: 'océan', France: 'FRANCE' } })), () => W0(1012, 1012, `<g transform="translate(6 6)">${globeIn('europeAfrique', { colour: false })}</g>`)] };
D.sheet.c = [() => HT(friseLue([[0, 'La naissance'], [1, 'Les premiers pas'], [3, 'La petite section'], [5, 'La naissance de son frère'], [6, 'Le CP']])), () => HT(vague()), () => HT(bonshommes()), () => HT(gilet(220))];
const W0 = (w, h, s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
const HT = (h) => /<svg[\s\S]*<\/svg>/.exec(h)[0].replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"').replace(/xmlns="http:\/\/www.w3.org\/2000\/svg"([^>]*)xmlns="[^"]*"/, 'xmlns="http://www.w3.org/2000/svg"$1');
module.exports = Object.assign(D, { rue, SLOTS, planTrajet, planLibre, PASSE, PASSEH, VX, corpsMaillot, enfant, PARTIES, monde, globeEtCarte, globeIn, europe, WP, GEO });
