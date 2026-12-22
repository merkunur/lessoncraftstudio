/**
 * _fr-world-3-art-sci2.js: science drawings of batch fr-world-3 (CE2), part 2: small animals of the soil with countable legs, nested
 * boxes, the forest in layers, the pond, the seashore, food webs, animals that hide, objects taken apart, keyboard, page of results.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const M = require('./_fr-world-1-art.js');
const D1 = require('./_fr-world-1-art5.js');
const Q = require('./_fr-world-3-art-sci.js');
const { R, E, L, F, G, sun, cloud, spruce, OUT, f1 } = A;
const { tree, bare, C } = M, mark = D1.mark, { T, rot, range, fleche } = Q;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE, SOIL } = C, W1 = '#FFFFFF', WB = '#5FAEDB';
const OWN = {}, SC = {};
/* ---------------------------------------------------------------- animals of the soil, legs drawn so that they can be counted */
OWN.fourmi6 = () => L('M44,50 L30,34 L20,40 M50,50 L50,28 L60,20 M56,50 L70,34 L80,40 M44,54 L28,68 L18,62 M50,54 L50,78 L58,86 M56,54 L70,68 L82,64', OUT, 3) + E(76, 52, 17, 12, '#5A3A2A', 2.4) + E(50, 52, 10, 7, '#7A4E36', 2.2) + E(27, 52, 11, 10, '#5A3A2A', 2.4) + L('M20,45 L8,36 M20,58 L8,66', OUT, 2.4) + E(23, 48, 1.8, 1.8, W1, 0);
OWN.scarabee6 = () => L('M34,40 L18,28 M32,54 L12,54 M36,68 L20,82 M66,40 L82,28 M68,54 L88,54 M64,68 L80,82', OUT, 3.4) + E(50, 58, 22, 28, '#2E4A6B', 2.6) + L('M50,34 V86', OUT, 2.2) + L('M38,46 Q34,58 38,72', '#7FA3C9', 2.4) + E(50, 26, 13, 10, '#22384F', 2.4) + L('M42,18 L34,8 M58,18 L66,8', OUT, 2.4);
OWN.araignee8 = () => L('M42,44 L26,26 L10,34 M40,49 L22,42 L6,54 M40,55 L22,60 L8,74 M43,60 L30,74 L22,92 M58,44 L74,26 L90,34 M60,49 L78,42 L94,54 M60,55 L78,60 L92,74 M57,60 L70,74 L78,92', OUT, 2.8) + E(50, 66, 17, 19, '#8A6A4A', 2.4) + E(50, 44, 12, 11, '#6E5238', 2.4) + L('M44,62 h12 M42,70 h16 M45,78 h10', '#E7D2B4', 2) + E(46, 39, 1.8, 1.8, W1, 0) + E(54, 39, 1.8, 1.8, W1, 0);
OWN.lithobie = () => range(15, (i) => L(`M${14 + i * 5},46 L${11 + i * 5},33 M${14 + i * 5},54 L${11 + i * 5},67`, OUT, 1.8)) + R(10, 44, 76, 12, '#B5652E', 6, 2.2) + range(14, (i) => L(`M${16 + i * 5},45 v10`, '#7A3F1A', 1.4)) + E(88, 50, 7, 7, '#9C4F20', 2) + L('M93,46 L100,34 M93,54 L100,66', OUT, 2) + L('M10,48 L1,42 M10,52 L1,58', OUT, 2);
OWN.iule = () => range(24, (i) => L(`M${12 + i * 3.1},56 l-1.5,11`, OUT, 1.3)) + R(8, 38, 80, 19, '#4A3A34', 9, 2.4) + range(18, (i) => L(`M${15 + i * 4},39 v17`, '#8A766C', 1.3)) + E(88, 48, 7, 9, '#5C4840', 2.2) + L('M92,42 L98,33', OUT, 2.2) + E(90, 47, 1.4, 1.4, W1, 0);
OWN.verdeterre = () => L('M8,60 Q22,30 40,52 Q56,74 72,50 Q80,38 92,42', OUT, 13) + L('M8,60 Q22,30 40,52 Q56,74 72,50 Q80,38 92,42', '#D98C86', 9) + L('M38,47 L44,59 M46,53 L49,65', '#B8615B', 2) + L('M14,46 l5,4 M22,40 l3,6 M60,58 l3,6 M70,46 l5,6', '#B8615B', 1.6);
OWN.limacebr = () => F('M8,70 Q14,56 34,50 Q58,40 74,50 Q88,50 90,38 L94,40 Q96,60 84,70 Z', '#A5693C', 2.6) + F('M34,52 Q50,38 66,50 Q56,60 36,58 Z', '#C98A58', 1.8) + L('M89,40 L86,26 M92,40 L96,27', OUT, 2.6) + E(86, 25, 2.2, 2.2, OUT, 0) + E(96, 26, 2.2, 2.2, OUT, 0) + L('M4,72 h86', '#BFD9C0', 3);
OWN.truite = () => F('M8,50 Q30,26 66,42 L90,30 L86,50 L92,70 L66,58 Q30,76 8,50 Z', '#8FA6A0', 2.6) + F('M12,54 Q34,68 64,56 Q38,60 12,54 Z', '#F0E3C8', 0) + F('M38,36 L50,22 L56,38 Z M36,63 L46,74 L50,60 Z', '#6F8A84', 2) + [[34, 44], [44, 48], [54, 45], [62, 50], [40, 40]].map(([x, y], i) => E(x, y, 2.4, 2.4, i % 2 ? RED : '#4A5A56', 0)).join('') + E(18, 47, 2.6, 2.6, OUT, 0) + L('M26,42 Q30,50 26,58', OUT, 2);
/* ---------------------------------------------------------------- nested boxes, frame 620 x 250 : letters by box name */
const NB3 = ['des yeux et une bouche', 'un squelette intérieur', 'des plumes', 'des poils'];
function boites(place = {}) {      // place: { box index: [letters] }
  const B = [[6, 6, 608, 238, '#EAF4F9'], [178, 40, 428, 196, '#FDF3DA'], [192, 78, 196, 148, '#FBE1D8'], [400, 78, 196, 148, '#E3F1DC']], P = [[30, 90], [0, 0], [214, 124], [422, 124]];
  let s = R(0, 0, 620, 250, W1, 0, 0) + B.map(([x, y, w, h, c], i) => R(x, y, w, h, c, 12, 2.4) + T(x + 14, y + 24, NB3[i], 16, OUT, 'start')).join('');
  const at = (L, x, y, w) => (L || []).map((k, i) => mark(x + (i % Math.floor(w / 40)) * 40, y + Math.floor(i / Math.floor(w / 40)) * 40, k, undefined, 0, 14)).join('');
  return s + at(place[0], 30, 90, 130) + (place[1] || []).map((k, i) => mark(392 + i * 40, 59, k, undefined, 0, 13)).join('') + at(place[2], 214, 126, 160) + at(place[3], 422, 126, 160);
}
/* ---------------------------------------------------------------- the forest in layers, frame 620 x 320 */
const LAYERS = [['la strate arborée', 14, 150], ['la strate arbustive', 150, 208], ['la strate herbacée', 208, 246], ['la mousse', 246, 262], ['le sol', 262, 320]];
function foret({ at = {}, noms = false } = {}) {
  const bush = (x, y, s, c = '#5FA052') => G(x, y, s, L('M0,0 L-8,-20 M0,0 L9,-22 M0,0 L0,-26', WOOD, 3) + E(-16, -28, 15, 14, c, 2) + E(14, -30, 16, 15, c, 2) + E(0, -42, 17, 15, c, 2) + [[-18, -26], [8, -38], [18, -26], [-4, -46]].map(([a, b]) => E(a, b, 2.4, 2.4, RED, 0.8)).join(''));
  const fern = (x, y, s = 1) => G(x, y, s, [-50, -24, 0, 24, 50].map((a) => rot(0, 0, a, L('M0,0 Q2,-16 0,-32', DG, 2.4) + range(6, (i) => L(`M0,${-7 - i * 4} L-${7 - i},${-10 - i * 4} M0,${-7 - i * 4} L${7 - i},${-10 - i * 4}`, GREEN, 1.8)))).join(''));
  const mush = (x, y, s = 1) => G(x, y, s, R(-4, -14, 8, 14, '#F3E8D2', 2, 1.6) + F('M-13,-13 Q-10,-28 0,-28 Q10,-28 13,-13 Z', '#B5652E', 1.8));
  let s = R(0, 0, 620, 320, '#DDF0F8', 0, 0) + R(0, 150, 620, 112, '#D3E9CB', 0, 0) + R(0, 262, 620, 58, '#7A5230', 0, 0) + R(0, 258, 620, 12, '#4B3323', 0, 0);
  s += [[96, 1.0], [330, 1.12], [540, 0.96]].map(([x, k], i) => R(x - 11 * k, 90, 22 * k, 172, i === 1 ? '#8A6A48' : WOOD, 3, 2.4) + E(x - 40 * k, 78, 44 * k, 38 * k, '#4F9A54', 2.4) + E(x + 40 * k, 80, 44 * k, 38 * k, '#4F9A54', 2.4) + E(x, 52, 54 * k, 42 * k, '#5CAB5F', 2.4)).join('');
  s += bush(210, 256, 1.25) + bush(440, 256, 1.35, '#6BAA58') + fern(150, 256) + fern(270, 256, 0.9) + fern(490, 256, 0.95) + fern(392, 256, 0.8) + range(20, (i) => L(`M${10 + i * 31},258 l-3,-13 M${12 + i * 31},258 l3,-15`, DG, 2)) + [[62, 20], [300, 26], [360, 18], [580, 24]].map(([x, w]) => F(`M${x - w},260 Q${x - w * 0.6},248 ${x},249 Q${x + w * 0.6},248 ${x + w},260 Z`, '#8CC152', 1.8)).join('') + mush(182, 260) + mush(566, 260, 0.9);
  s += L('M0,262 h620', OUT, 1.8) + [[96, 270], [330, 270], [540, 270]].map(([x, y]) => L(`M${x},${y - 8} Q${x - 10},${y + 16} ${x - 44},${y + 26} M${x},${y - 8} L${x + 2},${y + 40} M${x},${y - 8} Q${x + 14},${y + 14} ${x + 42},${y + 28}`, '#5A3C22', 4)).join('') + range(12, (i) => E(24 + (i * 53) % 590, 288 + (i * 17) % 26, 4, 3, '#A98B62', 1));
  const K = LAYERS.map(([n, a, b], i) => [n, [76, 176, 214, 241, 292][i]]);
  return s + K.filter(([n]) => at[n]).map(([n, y], i) => (n === 'la mousse' ? mark(604, 226, at[n], 590, 252, 14) : n === 'la strate arbustive' ? mark(22, 190, at[n], 176, 210, 14) : n === 'la strate herbacée' ? mark(22, 228, at[n], 128, 242, 14) : mark(22, y, at[n], undefined, 0, 14))).join('') + (noms ? K.map(([n, y]) => R(4, y - 12, n.length * 8.4 + 8, 22, W1, 6, 1.4) + T(8 + n.length * 4.2, y + 5, n, 15)).join('') : '');
}
/* ---------------------------------------------------------------- the pond, frame 620 x 300; letters by name */
const nenu = (x, y, s = 1) => G(x, y, s, L('M0,4 Q6,40 -4,120', DG, 3) + F('M-34,2 Q-20,-8 0,-7 Q24,-7 34,2 Q16,10 -6,9 L2,2 L-14,8 Q-28,8 -34,2 Z', '#5FA052', 2) + F('M-8,-6 L-13,-18 L-4,-13 L0,-24 L4,-13 L13,-18 L8,-6 Z', '#FBF3F6', 1.8) + E(0, -9, 3.4, 2.6, GOLD, 1));
const roseau = (x, y, h) => L(`M${x},${y} L${x + 2},${y - h}`, DG, 3.4) + R(x - 3, y - h - 26, 10, 30, '#7A4A2A', 5, 1.8) + L(`M${x + 2},${y - h - 26} v-10`, OUT, 1.6) + L(`M${x},${y - 6} Q${x + 14},${y - h * 0.6} ${x + 24},${y - h * 0.78} M${x},${y - 6} Q${x - 14},${y - h * 0.5} ${x - 20},${y - h * 0.7}`, GREEN, 3);
OWN.gerris = () => L('M4,66 h92', WB, 3) + L('M44,48 L18,40 L6,64 M50,50 L40,34 L30,64 M54,50 L78,40 L94,64 M50,50 L62,34 L70,64', OUT, 2.4) + E(50, 49, 24, 5, '#5A4632', 2) + L('M26,48 L18,42', OUT, 1.8) + [6, 30, 70, 94].map((x) => E(x, 65, 5, 1.8, '#A9D6EE', 1)).join('');
OWN.larvedytique = () => F('M12,46 Q30,34 58,44 Q80,52 94,48 Q78,62 54,58 Q30,56 12,54 Z', '#B9A06A', 2.4) + L('M34,42 v14 M46,42 v16 M58,45 v13 M70,49 v8', '#7D6A3E', 1.6) + E(12, 50, 9, 8, '#8F7A48', 2.2) + L('M5,45 Q-1,40 2,34 M5,55 Q-1,60 2,66', OUT, 2.8) + L('M32,56 L26,72 M42,58 L40,74 M52,59 L54,74', OUT, 2.4) + E(9, 47, 1.4, 1.4, OUT, 0);
OWN.algues = () => ['M20,92 Q8,66 24,44 Q32,26 22,10', 'M36,92 Q48,66 36,46 Q26,30 40,14', 'M54,92 Q44,70 58,50 Q68,30 56,12', 'M72,92 Q86,68 72,46 Q64,28 78,12'].map((d) => L(d, OUT, 7) + L(d, '#5FA052', 4)).join('') + range(9, (i) => E(16 + (i * 23) % 70, 20 + (i * 17) % 64, 2.4, 2.4, '#A9D77F', 0.8));
OWN.noisette = () => F('M50,92 Q18,84 20,50 Q24,34 50,30 Q76,34 80,50 Q82,84 50,92 Z', '#B9743A', 2.6) + L('M34,52 Q30,68 40,80 M50,48 V86', '#8A5024', 2) + F('M14,48 Q20,16 50,14 Q80,16 86,48 L76,42 L70,52 L60,42 L50,54 L40,42 L30,52 L24,42 Z', '#8CC152', 2.4) + L('M50,14 V4', '#6B8A3A', 4);
OWN.herbe = () => L('M4,90 h92', '#8A5E3C', 4) + range(11, (i) => F(`M${10 + i * 8},90 Q${8 + i * 8 + (i % 3) * 3},${52 - (i % 4) * 7} ${14 + i * 8 + (i % 2 ? 7 : -7)},${30 - (i % 3) * 8} Q${15 + i * 8},${60} ${15 + i * 8},90 Z`, i % 2 ? GREEN : '#7DBB5A', 1.5));
OWN.criquet = () => L('M4,88 h92', DG, 3) + F('M14,56 Q14,40 32,38 L84,46 Q92,54 80,62 L36,66 Q14,68 14,56 Z', '#7DB65A', 2.4) + F('M38,42 L88,48 L80,56 L40,54 Z', '#5F9A48', 1.8) + L('M30,64 L22,86 M42,65 L42,87 M56,62 L74,26 L84,87', '#4F7F3A', 4) + L('M56,62 L74,26 L84,87', OUT, 1.2) + L('M18,42 Q10,28 22,14 M22,40 Q18,26 34,16', OUT, 2) + E(22, 50, 3, 3, OUT, 0);
/* background of the pond; the animals of the library are laid on it */
function mare() {
  return R(0, 0, 620, 300, '#DDF0F8', 0, 0) + sun(574, 34, 16) + F('M0,100 Q30,94 70,102 H556 Q590,94 620,100 V300 H0 Z', '#8B6A48', 0) + F('M0,112 V98 Q30,90 78,102 L66,112 Z M620,112 V98 Q590,90 548,102 L560,112 Z', '#8CC152', 2) + F('M60,104 Q120,100 150,170 Q190,262 300,268 Q440,270 480,170 Q500,102 560,104 Z', '#8CC7E8', 2.4) + L('M60,104 h500', '#3F86B5', 2.4) + roseau(84, 128, 72) + roseau(106, 140, 92) + roseau(128, 150, 66) + nenu(250, 104) + nenu(330, 104, 0.8) + range(4, (i) => L(`M${400 + i * 14},${246 - i * 14} q-6,-22 3,-40 M${404 + i * 14},${246 - i * 14} q8,-20 2,-36`, '#3E8B5A', 3));
}
/* ---------------------------------------------------------------- the seashore */
OWN.moule = () => F('M50,90 Q22,74 24,42 Q28,12 52,8 Q78,16 78,46 Q76,76 50,90 Z', '#2F3E5C', 2.6) + L('M50,86 Q30,70 32,44 Q36,22 52,14 M50,86 Q44,56 56,20', '#7F93B8', 2.2);
OWN.patelle = () => F('M8,72 Q24,32 48,26 Q74,30 92,72 Q50,84 8,72 Z', '#C9B48A', 2.6) + L('M48,28 L16,70 M48,28 L34,76 M48,28 L52,78 M48,28 L70,75 M48,28 L86,70', '#8A754E', 2.2) + L('M4,82 h92', '#7D848C', 5);
OWN.anemone = () => R(32, 52, 36, 38, '#C8504A', 8, 2.4) + range(9, (i) => L(`M${36 + i * 3.6},54 Q${14 + i * 9},${34 - Math.abs(4 - i) * -3} ${8 + i * 10.5},${14 + Math.abs(4 - i) * 5}`, OUT, 6.4)) + range(9, (i) => L(`M${36 + i * 3.6},54 Q${14 + i * 9},${34 - Math.abs(4 - i) * -3} ${8 + i * 10.5},${14 + Math.abs(4 - i) * 5}`, '#EE8E86', 3.6)) + L('M24,92 h52', '#7D848C', 5);
OWN.laituemer = () => F('M50,92 Q18,84 12,58 Q4,44 18,36 Q14,20 34,20 Q44,6 58,16 Q76,10 80,28 Q96,36 88,54 Q90,78 50,92 Z', '#7FC24F', 2.4) + L('M50,90 Q44,60 34,36 M50,90 Q56,56 66,34 M50,90 Q34,72 24,56 M50,90 Q70,72 78,54', '#4F8A2E', 2);
OWN.bigorneau = () => F('M20,74 Q14,46 40,30 Q60,18 66,30 Q88,44 82,68 Q74,84 44,82 Q24,82 20,74 Z', '#6B5A48', 2.6) + L('M62,28 Q40,40 46,58 Q56,70 68,58 Q70,46 58,46', '#C9B79C', 3) + F('M20,72 Q28,60 44,68 Q46,80 34,82 Q22,80 20,72 Z', '#3A2E24', 1.8);
OWN.crevette3 = () => F('M18,40 Q50,14 78,40 Q92,58 78,76 L88,88 L70,84 Q76,60 58,50 Q38,44 24,54 Q14,50 18,40 Z', '#F0B8A0', 2.4) + L('M34,34 Q38,42 36,48 M48,30 Q52,40 50,48 M62,34 Q64,44 60,52 M74,46 Q74,54 68,58', '#C97F66', 1.8) + L('M20,40 Q8,24 2,10 M22,38 Q16,20 14,6 M32,52 L28,66 M40,50 L38,66 M48,52 L48,68', OUT, 1.8) + E(24, 42, 2.2, 2.2, OUT, 0);
/** the shore at low tide, frame 620 x 260: haut = where the water stands: 'basse' | 'haute' */
function estran({ maree = 'basse', noms = true } = {}) {
  const y = maree === 'haute' ? 92 : 196; let s = R(0, 0, 620, 260, '#DDF0F8', 0, 0) + sun(576, 32, 15) + F(`M0,${y} H620 V260 H0 Z`, '#8CC7E8', 0) + L(`M0,${y} q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0`, '#3F86B5', 2.6);
  s += `<g opacity="${maree === 'haute' ? 0.9 : 1}">` + F('M620,60 L560,64 L520,84 L470,92 L430,118 L380,124 L330,146 L270,152 L210,178 L150,186 L90,208 L0,216 L0,260 L620,260 Z', '#9AA1A8', 2.4) + '</g>' + (maree === 'haute' ? `<path d="M0,${y} H470 L430,118 L380,124 L330,146 L270,152 L210,178 L150,186 L90,208 L0,216 Z" fill="#5FAEDB" opacity="0.75"/>` : '') + L('M560,64 L620,60', '#7DBB5A', 5);
  return s + (noms ? T(310, 24, maree === 'haute' ? 'à marée haute' : 'à marée basse', 18) : '');
}
/** an identification key: node = { q: [lines], o: node, n: node } or a name; frame w x h; vide: the names are left out (letters instead) */
function cle(root, { w = 675, h = 250, lettres = null, size = 14 } = {}) {
  const leaves = (n) => (n.q ? leaves(n.o) + leaves(n.n) : 1), depth = (n) => (n.q ? 1 + Math.max(depth(n.o), depth(n.n)) : 0), D = depth(root), dy = (h - 34) / D, tot = leaves(root), lw = w / tot; let s = R(0, 0, w, h, '#FBF8F1', 10, 0), k = 0;
  const names = []; const col = (n) => (n.q ? (col(n.o), col(n.n)) : names.push(lettres ? lettres[n] || n : n)); col(root); const ls = Math.min(size + 1, ...names.map((t) => (lw - 14) / (t.length * 0.53)));
  const go = (n, d) => { const y = 24 + d * dy; if (!n.q) { const x = lw * (k + 0.5), t = lettres ? lettres[n] || n : n; k++; const yy = h - 18; return { x, y: yy, top: yy - 14, leaf: true, s: R(x - lw / 2 + 4, yy - 14, lw - 8, 28, '#DDF0D8', 8, 1.8) + T(x, yy + 5, t, ls) }; }
    const a = go(n.o, d + 1), b = go(n.n, d + 1), x0 = (a.x + b.x) / 2, bw = Math.max(...n.q.map((l) => l.length)) * size * 0.56 + 18, bh = n.q.length * (size + 3) + 8, x = Math.min(x0, w - bw / 2 - 6);
    const arm = (c, lab, col) => { const t = c.leaf && c.top - y > 90 ? 0.74 : 0.5, ax = x + (c.x - x) * t, ay = y + bh - 12 + (c.top - y - bh + 12) * t; return L(`M${f1(x)},${f1(y + bh - 12)} L${f1(c.x)},${f1(c.top)}`, OUT, 2.2) + R(ax - 17, ay - 10, 34, 20, col, 9, 1.6) + T(ax, ay + 5, lab, 13); };
    return { x, y, top: y - 12, s: arm(a, 'oui', '#CDEBC5') + arm(b, 'non', '#F9D5CC') + a.s + b.s + R(x - bw / 2, y - 12, bw, bh, W1, 7, 2) + n.q.map((l, i) => T(x, y - 12 + 5 + (i + 1) * (size + 3) - 3, l, size)).join('') }; };
  return s + go(root, 0).s;
}
/* ---------------------------------------------------------------- food chain and web: arrows laid over the pictures of the library */
const lien = (x1, y1, x2, y2) => { const d = Math.hypot(x2 - x1, y2 - y1), k = 42 / d, a = [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k], b = [x2 - (x2 - x1) * k, y2 - (y2 - y1) * k]; return fleche(a[0], a[1], b[0], b[1], '#8A3F2A', 3.4); };
const reseauBg = () => R(0, 0, 640, 300, '#F1F7EC', 0, 0);
/* ---------------------------------------------------------------- animals that hide */
SC.cachphasme = () => R(0, 0, 160, 120, '#E3F0DA', 6, 0) + L('M6,104 L150,20 M50,78 L70,30 M96,51 L128,84 M80,60 L60,96', '#8A6A3E', 7) + L('M44,88 L104,36', OUT, 7) + L('M44,88 L104,36', '#9A7A48', 4.2) + L('M56,78 L40,66 M56,78 L66,96 M74,62 L62,46 M74,62 L88,78 M92,46 L86,28 M92,46 L110,58 M104,36 L118,20 M104,36 L122,30', '#8A6A3E', 2.6);
SC.cachsole = () => R(0, 0, 160, 120, '#A9D3E8', 6, 0) + F('M0,70 Q40,60 80,68 Q120,62 160,70 V120 H0 Z', '#D9C08C', 1.8) + F('M30,92 Q44,74 80,74 Q112,76 126,86 Q138,84 138,91 Q138,98 126,97 Q110,108 78,108 Q44,108 30,92 Z', '#CDB27C', 2) + L('M44,78 q6,-8 12,-3 M64,72 q6,-7 12,-1 M84,72 q6,-6 12,1 M44,103 q6,8 12,2 M66,108 q6,6 12,0 M86,107 q6,5 12,-1', '#8F7440', 1.6) + range(30, (i) => E(38 + (i * 29) % 84, 80 + (i * 13) % 24, 1.6, 1.4, i % 2 ? '#8F7440' : '#EFDDB0', 0)) + E(44, 86, 2.6, 2.6, OUT, 0) + E(50, 82, 2.6, 2.6, OUT, 0) + range(16, (i) => E(6 + (i * 37) % 150, 76 + (i * 19) % 40, 1.4, 1.2, '#8F7440', 0));
SC.cachpapillon = () => R(0, 0, 160, 120, '#CFE3C0', 6, 0) + R(28, 0, 104, 120, '#8F7A60', 0, 2) + range(14, (i) => L(`M${34 + (i * 23) % 94},${(i * 31) % 100} q4,12 -2,24`, '#6B5842', 2.6)) + F('M80,40 L46,78 Q44,86 56,84 L80,70 L104,84 Q116,86 114,78 Z', '#9C876B', 2) + L('M80,40 V74 M58,74 Q66,66 78,62 M102,74 Q94,66 82,62 M64,64 L74,54 M96,64 L86,54', '#5F4E3A', 2) + L('M78,40 Q72,30 66,28 M82,40 Q88,30 94,28', OUT, 1.6);
SC.cachgrenouille = () => R(0, 0, 160, 120, '#BFE0A8', 6, 0) + range(5, (i) => F(`M${8 + i * 32},120 Q${-4 + i * 32},60 ${18 + i * 32},14 Q${38 + i * 32},64 ${24 + i * 32},120 Z`, i % 2 ? '#6FAF4E' : '#82BF5F', 1.8)) + F('M52,96 Q44,72 66,62 Q70,48 82,56 Q98,58 104,72 Q114,84 108,98 Q80,106 52,96 Z', '#74B453', 2) + E(74, 60, 5, 5, '#A9D77F', 1.8) + E(74, 60, 2, 2.4, OUT, 0) + L('M60,96 q-10,2 -14,8 M100,98 q10,2 14,7 M66,76 q10,5 20,2', '#4C8436', 2.4);
module.exports = { OWN, SC, boites, NB3, cle, foret, LAYERS, mare, estran, lien, reseauBg };
