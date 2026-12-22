/**
 * _fr-world-2-art-sci.js: the drawings of the science pages of batch fr-world-2 (CE1): growing up, teeth, the woodlouse box,
 * freezing and weighing, air, circuits with the flat 4.5 V battery, the seedling, parts of an object, the robot's grid.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const M = require('./_fr-world-1-art.js');
const D1 = require('./_fr-world-1-art5.js');
const { R, E, L, F, G, TX, person, sun, cloud, OUT, f1, room, lawn } = A;
const { kid, big } = require('./_sv-world-1-art.js');
const { tree, crown, C } = M;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE, SOIL, SKY } = C;
const mark = D1.mark, OWN = {}, SC = {};
const T = (x, y, t, s = 14, c = OUT, a = 'middle', w = 700) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-family="'Baloo 2',cursive" font-weight="${w}" font-size="${s}" fill="${c}">${t}</text>`;
const rot = (x, y, a, s) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})">${s}</g>`;
const tube = (d, c, w = 3.4) => L(d, OUT, w + 2.4) + L(d, c, w);
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
/** letters on a drawing: at = { name: letter }, pos = { name: [x, y, tx, ty] } */
const marks = (at, pos, r = 13) => Object.keys(pos).filter((k) => at[k]).map((k) => mark(...pos[k].slice(0, 2), at[k], ...pos[k].slice(2), r)).join('');

/* ================================================================ growing up */
/** the curve of one child: pts [[age, cm]], frame 620 x 270 */
function courbe(pts) {
  const X = (a) => 62 + a * 60, Y = (c) => 232 - (c - 40) * 2.1;
  let s = R(0, 0, 620, 270, '#FFFFFF', 0, 0);
  for (let c = 40; c <= 140; c += 5) s += L(`M62,${Y(c)} L560,${Y(c)}`, c % 10 ? '#EFEADF' : '#CFC6B4', 1.2) + (c % 10 ? '' : T(54, Y(c) + 5, c, 13, OUT, 'end'));
  for (let a = 0; a <= 8; a++) s += L(`M${X(a)},22 L${X(a)},232`, '#E6E0D2', 1.2) + T(X(a), 250, a, 14);
  s += L('M62,16 L62,232 L566,232', OUT, 2.4) + T(66, 14, 'taille en cm', 14, OUT, 'start') + T(612, 268, 'âge en années', 14, OUT, 'end');
  return s + L('M' + pts.map(([a, c]) => `${f1(X(a))},${f1(Y(c))}`).join(' L'), CORAL, 3.4) + pts.map(([a, c]) => E(X(a), Y(c), 5, 5, CORAL, 1.8)).join('');
}
/** a bar chart: rows [[label, n | null]]; null = the child draws the bar; frame 620 x 230 */
function barres(rows, { max = 6, unit = 'nombre d’élèves', bas = 'pointure', col = TEAL, gros = 0 } = {}) {
  const w = 500 / rows.length, h = 164 / max, X = (i) => 78 + i * w; let s = R(0, 0, 620, 230, '#FFFFFF', 0, 0) + T(gros ? 78 : 16, 16, unit, gros ? 19 : 14, OUT, 'start') + T(618, gros ? 210 : 214, bas, gros ? 16 : 14, OUT, 'end');
  for (let k = 0; k <= max; k++) s += L(`M70,${190 - k * h} L582,${190 - k * h}`, k ? '#D9D0BE' : OUT, k ? 1.3 : 2.4) + T(60, (gros ? 196 : 195) - k * h, k, gros ? 20 : 14, OUT, 'end');
  s += L('M70,22 L70,190', OUT, 2.4);
  rows.forEach(([t, n], i) => { s += (n ? R(X(i) + w * 0.18, 190 - n * h, w * 0.64, n * h, col, 0, 1.8) : n === null ? `<rect x="${f1(X(i) + w * 0.18)}" y="${f1(190 - max * h)}" width="${f1(w * 0.64)}" height="${f1(max * h)}" fill="none" stroke="#B9B09C" stroke-width="1.4" stroke-dasharray="4 4"/>` : '') + T(X(i) + w / 2, 212, t, gros ? 22 : 16); });
  return s;
}
/* ---- measures of the body */
OWN.mainregle = () => R(6, 66, 88, 20, '#F7DFA0', 2, 2) + range(9, (i) => L(`M${12 + i * 9.6},66 L${12 + i * 9.6},${i % 5 ? 73 : 77}`, OUT, 1.6)) + F('M14,62 L14,44 Q14,38 26,38 L42,36 L70,20 Q78,17 79,23 L60,38 L90,34 Q95,36 92,41 L64,46 L90,48 Q94,52 89,55 L62,54 L80,59 Q82,63 77,64 L40,64 Z', '#EBBF97', 2.2);
OWN.piedregle = () => R(6, 72, 88, 18, '#F7DFA0', 2, 2) + range(9, (i) => L(`M${12 + i * 9.6},72 L${12 + i * 9.6},${i % 5 ? 79 : 83}`, OUT, 1.6)) + F('M12,68 Q10,50 20,46 L20,20 L42,20 L44,44 Q62,48 78,56 Q92,60 92,68 Z', '#D9A578', 2.4) + L('M80,62 L80,67 M85,63 L85,68 M75,60 L75,66', OUT, 1.5);
SC.toisemur = (v) => room('#EAF3F1') + R(96, 10, 14, 98, '#F7DFA0', 0, 1.6) + range(9, (i) => L(`M96,${20 + i * 10} L${i % 2 ? 101 : 105},${20 + i * 10}`, OUT, 1.4)) + kid(v, 84, { s: 1.12, y: 109 }) + R(66, 31, 46, 4, WOOD, 1, 1.4) + kid(v + 2, 36, { s: 1.12, y: 112, turn: 1, toR: [66, 34] });

/* ================================================================ teeth */
const TOOTH = { I: [12, 17, '#FFFFFF'], C: [12, 19, '#FFFFFF'], P: [14, 17, '#FFFFFF'], M: [19, 19, '#FFFFFF'] };
const tooth = (k, c) => { const [w, h, c0] = TOOTH[k], f = c || c0; return k === 'C' ? F(`M${-w / 2},${h / 2 - 3} Q${-w / 2},${-h / 2 + 5} 0,${-h / 2} Q${w / 2},${-h / 2 + 5} ${w / 2},${h / 2 - 3} Q0,${h / 2 + 3} ${-w / 2},${h / 2 - 3} Z`, f, 1.6) : R(-w / 2, -h / 2, w, h, f, k === 'I' ? 3 : 5, 1.6) + (k === 'M' ? L('M-5,0 Q0,-4 5,0 M0,-5 L0,5', '#C9BFA9', 1.4) : k === 'P' ? L('M-3,0 L3,0', '#C9BFA9', 1.4) : ''); };
/** the two jaws seen from the front, mouth open. half = the teeth of one quarter from the middle; col = { I: colour … }; at = letters */
function machoire(cx, cy, half, { rx = 84, ry = 96, at = {}, col = {}, out = [] } = {}) {
  const dents = {};
  const seq = [...half].reverse().concat(half), ws = seq.map((k) => TOOTH[k][0] + 2.4), sum = ws.reduce((a, b) => a + b, 0); let s = '';
  for (const up of [1, -1]) {
    s += F(`M${cx - rx - 16},${cy - up * 8} Q${cx - rx - 14},${cy - up * (ry + 24)} ${cx},${cy - up * (ry + 26)} Q${cx + rx + 14},${cy - up * (ry + 24)} ${cx + rx + 16},${cy - up * 8} L${cx + rx - 14},${cy - up * 8} Q${cx + rx - 16},${cy - up * (ry - 24)} ${cx},${cy - up * (ry - 26)} Q${cx - rx + 16},${cy - up * (ry - 24)} ${cx - rx + 14},${cy - up * 8} Z`, '#F0A3A3', 2);
    let a = 0; seq.forEach((k, i) => { const m = (a + ws[i] / 2) / sum; a += ws[i]; const t = Math.PI * (1 - (0.045 + m * 0.91)), x = cx + rx * Math.cos(t), y = cy - up * (9 + ry * 0.93 * Math.sin(t)), ang = Math.atan2(Math.cos(t) * ry, Math.sin(t) * rx) * 180 / Math.PI, gone = out.includes((up > 0 ? 'h' : 'b') + i);
      if (up > 0 && i >= half.length) (dents[k] = dents[k] || []).push([x, y]); // the teeth of the quarter at the top right
      s += rot(x, y, up > 0 ? ang * 0.95 : 180 - ang * 0.95, gone ? E(0, 0, 6, 6, '#C96F77', 1.4) : tooth(k, col[k])); });
  }
  const but = (k, n) => (dents[k] ? dents[k][Math.min(n, dents[k].length - 1)] : [0, 0]), P = { I: [cx, cy - ry - 48, ...but('I', 0)], C: [cx + rx + 26, cy - ry - 34, ...but('C', 0)], P: [cx + rx + 44, cy - ry * 0.92, ...but('P', 1)], M: [cx + rx + 48, cy - ry * 0.46, ...but('M', 1)] };
  return s + Object.keys(P).filter((k) => at[k]).map((k) => mark(P[k][0], P[k][1], at[k], P[k][2], P[k][3], 13)).join('');
}
const LAIT = ['I', 'I', 'C', 'M', 'M'], ADULTE = ['I', 'I', 'C', 'P', 'P', 'M', 'M', 'M'];
OWN.dincisive = () => F('M32,14 Q50,6 68,14 L66,52 Q60,62 60,74 Q58,94 50,94 Q42,94 40,74 Q40,62 34,52 Z', '#FFFFFF', 2.6) + L('M36,48 Q50,56 64,48', '#D8CBB2', 2);
OWN.dcanine = () => F('M50,6 Q66,20 67,42 Q66,54 60,62 Q60,94 50,95 Q40,94 40,62 Q34,54 33,42 Q34,20 50,6 Z', '#FFFFFF', 2.6) + L('M36,50 Q50,58 64,50', '#D8CBB2', 2);
OWN.dmolaire = () => F('M18,24 Q24,10 36,18 Q50,10 64,18 Q76,10 82,24 Q86,44 74,56 Q74,92 66,92 Q58,92 56,66 Q50,60 44,66 Q42,92 34,92 Q26,92 26,56 Q14,44 18,24 Z', '#FFFFFF', 2.6) + L('M24,52 Q50,62 76,52', '#D8CBB2', 2);
const bouche = (inner) => F('M8,50 Q20,20 50,24 Q80,20 92,50 Q78,84 50,84 Q22,84 8,50 Z', '#D9605F', 2.6) + F('M18,50 Q28,32 50,34 Q72,32 82,50 Q72,72 50,72 Q28,72 18,50 Z', '#7A2E2E', 1.6) + F('M22,45 Q34,33 50,35 Q66,33 78,45 L78,42 Q50,26 22,42 Z', '#F0A3A3', 1) + inner;
const inc = (x, y = 38, h = 14, a = 0) => rot(x, y, a, R(-6, 0, 12, h, '#FFFFFF', 3, 1.8));
OWN.dent1 = () => bouche([25, 37.5, 50.5, 63, 75].map((x, i) => inc(x, 39 + Math.abs(i - 2) * 2, 13)).join(''));
OWN.dent2 = () => bouche([25, 37.5, 63, 75].map((x, i) => inc(x, 39 + [4, 2, 2, 4][i], 13)).join('') + inc(49, 39, 15, 16) + L('M40,60 q-4,4 0,8 M60,60 q4,4 0,8', '#FFFFFF', 2.4));
OWN.dent3 = () => bouche([25, 37.5, 63, 75].map((x, i) => inc(x, 39 + [4, 2, 2, 4][i], 13)).join('') + E(50, 39, 5, 3.4, '#B34A52', 1.2));
OWN.dent4 = () => bouche([25, 37.5, 63, 75].map((x, i) => inc(x, 39 + [4, 2, 2, 4][i], 13)).join('') + inc(50, 38, 6));
/** the cut through a molar, frame 340 x 270; at = letters of couronne, racine, émail, ivoire, pulpe, gencive, os */
function coupe(at = {}, carie = 0) {
  const cr = 'M104,122 Q88,92 98,60 Q108,30 136,40 Q160,52 184,40 Q214,30 222,60 Q232,92 216,122';
  let s = R(0, 0, 340, 270, '#FFFFFF', 0, 0) + F('M30,148 Q100,136 160,148 Q220,136 290,148 L290,262 L30,262 Z', '#EBD9B4', 1.8) + F('M30,120 Q70,104 101,116 Q108,128 104,152 Q70,140 30,150 Z M290,120 Q250,104 219,116 Q212,128 216,152 Q250,140 290,150 Z', '#F0A3A3', 2);
  s += F(cr + ' Q214,170 196,236 Q188,248 182,232 Q178,176 160,170 Q142,176 138,232 Q132,248 124,236 Q106,170 104,122 Z', '#F4DFA6', 2.4);
  s += F(cr + ' Q206,118 200,104 Q208,84 202,68 Q192,54 178,60 Q160,70 142,60 Q128,54 118,68 Q112,84 120,104 Q114,118 104,122 Z', '#FFFFFF', 2.2);
  s += F('M140,92 Q160,82 180,92 Q188,108 184,128 Q190,172 190,222 Q184,176 172,140 Q160,132 148,140 Q136,176 130,222 Q130,172 136,128 Q132,108 140,92 Z', '#E8746E', 1.8) + L('M150,100 Q148,130 138,168 M170,100 Q172,130 182,168', '#B93B3B', 1.8) + L('M160,96 L160,126', '#F4C542', 1.8);
  if (carie) s += [F('M128,44 Q136,48 144,46 L138,58 Q132,56 128,44 Z', '#5B4632', 1), F('M126,42 Q136,48 148,48 L146,66 Q138,74 132,62 Z', '#5B4632', 1), F('M126,42 Q138,48 152,50 L154,94 Q144,96 134,66 Z', '#5B4632', 1)][carie - 1];
  if (at['la couronne']) s += L('M74,38 L66,38 L66,118 L74,118', OUT, 2.2); if (at['la racine']) s += L('M252,150 L260,150 L260,244 L252,244', OUT, 2.2);
  return s + marks(at, { 'la couronne': [44, 78, 66, 78], 'la racine': [300, 206, 260, 206], 'l’émail': [262, 40, 213, 56], 'l’ivoire': [300, 88, 190, 78], 'la pulpe': [26, 186, 150, 118], 'la gencive': [26, 132, 60, 128], 'l’os': [62, 246, 82, 224] }, 14);
}
for (const n of [1, 2, 3]) OWN['carie' + n] = () => `<svg x="0" y="0" width="100" height="100" viewBox="72 18 178 178">${coupe({}, n)}</svg>`;

/* ================================================================ the woodlouse box, frame 620 x 210 */
const cloporte = (x, y, a = 0, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a}) scale(${s})">` + range(7, (i) => L(`M-7,${-9 + i * 3} L-11,${-10.5 + i * 3.4} M7,${-9 + i * 3} L11,${-10.5 + i * 3.4}`, OUT, 1.2)) + E(0, 0, 8, 13, '#7E8794', 1.6) + range(5, (i) => L(`M${-7 + Math.abs(i - 2) * 0.7},${-7 + i * 3.6} Q0,${-5 + i * 3.6} ${7 - Math.abs(i - 2) * 0.7},${-7 + i * 3.6}`, '#4C535C', 1)) + L('M-3,-12 Q-6,-17 -10,-18 M3,-12 Q6,-17 10,-18', OUT, 1.3) + '</g>';
const LOUSE = [[36, 34, 20], [96, 58, 110], [168, 30, 60], [232, 66, -30], [48, 100, 80], [124, 116, -20], [206, 118, 40], [70, 146, 150], [160, 150, 10], [244, 148, 90]];
/** L, R: how many on each side; kind: sec / humide / clair / sombre */
function boite(l, r, left = 'sec', right = 'humide', mid = 0) {
  const side = (x, k) => R(x, 30, 290, 170, { sec: '#F3E6C6', humide: '#BFE0EE', clair: '#FFF9DC', sombre: '#A3A3AD' }[k], 0, 0) + (k === 'humide' ? [[40, 60], [130, 84], [220, 40], [90, 140], [196, 140], [264, 110], [24, 120]].map(([a, b]) => F(`M${x + a},${b + 22} q7,11 0,15 q-7,-4 0,-15 Z`, '#6FB6DA', 1)).join('') : k === 'sec' ? [[30, 60], [120, 96], [210, 50], [84, 150], [180, 160], [250, 120]].map(([a, b]) => L(`M${x + a},${b + 20} l12,-5`, '#D3BC86', 2.4)).join('') : '');
  const at = (x, n, o) => range(n, (i) => { const [a, b, t] = LOUSE[(i * 3 + o) % 10]; return cloporte(x + a + 6, b + 26, t, 1.25); });
  return R(0, 0, 620, 210, '#FFFFFF', 0, 0) + side(18, left) + side(312, right) + L('M310,30 L310,200', OUT, 1.6) + `<rect x="16" y="28" width="588" height="174" rx="10" fill="none" stroke="${OUT}" stroke-width="4"/>` + T(163, 20, 'côté ' + left, 17) + T(457, 20, 'côté ' + right, 17) + at(18, l, 0) + at(316, r, 1) + range(mid, (i) => cloporte(268 + (i % 4) * 28, 62 + Math.floor(i / 4) * 46, i * 47, 1.15));
}

/* ================================================================ freezing and weighing */
const flacon = (x, y, s, state, lev = 26, trait = 26) => G(x, y, s, F('M-14,-62 L14,-62 L14,-52 Q26,-46 26,-34 L26,34 Q26,40 20,40 L-20,40 Q-26,40 -26,34 L-26,-34 Q-26,-46 -14,-52 Z', '#F7FBFE', 2.2) + F(`M-24.6,${40 - lev * 2} L24.6,${40 - lev * 2} L24.6,34 Q24.6,38.6 20,38.6 L-20,38.6 Q-24.6,38.6 -24.6,34 Z`, state === 'glace' ? '#A9D9F0' : '#7EC3E6', 1.4) + (state === 'glace' ? L(`M-14,${32} l10,-12 M4,${28} l12,-16 M-16,${10} l8,-9`, '#FFFFFF', 3) : '') + R(-15, -72, 30, 11, BLUE, 2, 2) + L(`M-30,${40 - trait * 2} L-14,${40 - trait * 2}`, RED, 3.4));
OWN.poulet = () => E(50, 80, 44, 12, '#FFFFFF', 2.4) + E(50, 78, 32, 7, '#EDF1F4', 1.2) + F('M18,62 Q16,36 44,32 Q74,28 84,52 Q90,74 62,78 Q22,82 18,62 Z', '#D98B3A', 2.6) + F('M58,48 Q76,40 84,54 Q86,66 72,68 Q60,68 58,48 Z', '#E8A24C', 2.2) + L('M80,58 L93,48', '#F6EBD2', 6) + E(94, 45, 3.6, 3.6, '#F6EBD2', 1.6) + E(95.5, 49, 3.6, 3.6, '#F6EBD2', 1.6) + F('M30,58 Q40,46 52,56 Q46,68 34,66 Z', '#C97A2C', 1.8) + L('M34,40 Q42,36 50,36', '#F3C27A', 3) + F('M14,74 q6,-8 12,0 Z M74,78 q6,-8 12,0 Z', '#6FB04A', 1.4); OWN.flaconeau = () => flacon(50, 62, 0.8, 'eau'); OWN.flaconglace = () => flacon(50, 62, 0.8, 'glace', 32);
const plateau = (x, y, t) => R(x - 58, y, 116, 12, '#DDE3E8', 4, 2) + F(`M${x - 48},${y + 12} L${x + 48},${y + 12} L${x + 62},${y + 56} L${x - 62},${y + 56} Z`, '#8FA3B5', 2.2) + R(x - 40, y + 20, 80, 26, '#E4F3DC', 3, 1.8) + T(x, y + 41, t, 22, '#234');
/** two weighings side by side, frame 620 x 220 */
const pesees = (a, b, labs = ['avant', 'après la nuit au congélateur'], lv = 32) => R(0, 0, 620, 220, '#FFFFFF', 0, 0) + T(160, 18, labs[0], 17) + T(460, 18, labs[1], 17) + flacon(160, 107, 1, 'eau') + plateau(160, 149, a) + flacon(460, 107, 1, 'glace', lv) + plateau(460, 149, b);
OWN.bouteillefendue = () => G(50, 62, 0.8, F('M-12,-62 L12,-62 L12,-46 Q26,-38 26,-26 L26,34 Q26,40 20,40 L-20,40 Q-26,40 -26,34 L-26,-26 Q-26,-38 -12,-46 Z', '#A9D9F0', 2.2) + L('M4,-36 L-4,-20 L6,-6 L-6,12 L4,26', OUT, 3) + R(-14, -72, 28, 11, BLUE, 2, 2)) + F('M66,52 L78,44 L76,58 Z M22,70 L10,66 L16,80 Z', '#A9D9F0', 1.6);
OWN.glaconbombe = () => R(8, 46, 84, 40, '#8FA3B5', 5, 2.2) + [[14, 0], [40, 1], [66, 2]].map(([x]) => F(`M${x},54 Q${x + 10},36 ${x + 20},54 L${x + 18},78 L${x + 2},78 Z`, '#A9D9F0', 1.8)).join('') + L('M8,54 L92,54', RED, 1.6);
OWN.bacniveau = () => R(8, 46, 84, 40, '#8FA3B5', 5, 2.2) + [14, 40, 66].map((x) => F(`M${x},54 L${x + 20},54 L${x + 18},78 L${x + 2},78 Z`, '#7EC3E6', 1.8)).join('') + L('M8,54 L92,54', RED, 1.6);
SC.congelo = () => room('#EAF1F6') + R(44, 8, 70, 102, '#F4F7F9', 4, 2) + R(50, 14, 58, 90, '#DCEBF5', 2, 1.6) + L('M50,44 L108,44 M50,76 L108,76', OUT, 1.6) + flacon(79, 63, 0.3, 'glace', 32) + R(56, 24, 20, 20, '#9ACB8C', 1, 1.2) + R(80, 30, 22, 14, '#F0C36B', 1, 1.2) + F('M114,8 L150,20 L150,120 L114,110 Z', '#E3E9EE', 2) + [[60, 84], [96, 88], [78, 98]].map(([x, y]) => L(`M${x - 5},${y} L${x + 5},${y} M${x},${y - 5} L${x},${y + 5}`, '#9CC4DE', 1.6)).join('');

/* ================================================================ air: pouring it, squeezing it, the wind */
const tank = (inner) => R(0, 0, 160, 120, '#F7FAFC', 0, 0) + R(10, 22, 140, 90, '#A9D8EF', 0, 0) + inner + L('M10,8 L10,112 L150,112 L150,8', OUT, 2.6) + L('M10,22 L150,22', '#5FA9CE', 1.6);
/** a glass upside down; air = share of the height filled with air (from the closed end) */
const verre = (x, y, a, air, w = 30, h = 46) => rot(x, y, a, F(`M${-w / 2 + 3},${-h / 2} L${w / 2 - 3},${-h / 2} L${w / 2},${h / 2} L${-w / 2},${h / 2} Z`, '#A9D8EF', 0) + (air ? F(`M${-w / 2 + 3},${-h / 2} L${w / 2 - 3},${-h / 2} L${w / 2 - 3 + 3 * air},${-h / 2 + h * air} L${-w / 2 + 3 - 3 * air},${-h / 2 + h * air} Z`, '#FFFFFF', 0) : '') + L(`M${-w / 2},${h / 2} L${-w / 2 + 3},${-h / 2} L${w / 2 - 3},${-h / 2} L${w / 2},${h / 2}`, OUT, 2.6));
/** a glass upside down and tilted by a degrees, its opening towards the lower right: the air fills what lies above the rim; coin: the point where the bubbles leave */
function penche(x, y, a, mouchoir = false, w = 30, h = 46) {
  const t = -a * Math.PI / 180, r = ([p, q]) => [x + p * Math.cos(t) - q * Math.sin(t), y + p * Math.sin(t) + q * Math.cos(t)], H = r([-w / 2 + 3, -h / 2]), B = r([w / 2 - 3, -h / 2]), C2 = r([w / 2, h / 2]), D0 = r([-w / 2, h / 2]), f = (C2[1] - H[1]) / (D0[1] - H[1]), I = [H[0] + (D0[0] - H[0]) * f, C2[1]], pt = (p) => p.map(f1).join(',');
  return { coin: C2, svg: F(`M${pt(H)} L${pt(B)} L${pt(C2)} L${pt(D0)} Z`, '#A9D8EF', 0) + F(`M${pt(H)} L${pt(B)} L${pt(C2)} L${pt(I)} Z`, '#FFFFFF', 0) + L(`M${pt(I)} L${pt(C2)}`, '#5FA9CE', 1.4) + (mouchoir ? rot(x, y, -a, chiffon(-h / 2)) : '') + L(`M${pt(D0)} L${pt(H)} L${pt(B)} L${pt(C2)}`, OUT, 2.6) };
}
const chiffon = (y) => F(`M-10,${y + 2} L10,${y + 2} L9,${y + 11} Q5,${y + 15} 1,${y + 11} Q-4,${y + 16} -9,${y + 11} Z`, '#F28C8C', 1.6) + L(`M-4,${y + 3} L-3,${y + 11} M5,${y + 3} L4,${y + 10}`, '#C96A6A', 1.2);
const bulles = (P) => P.map(([x, y, r]) => E(x, y, r, r, '#FFFFFF', 1.3)).join('');
SC.air1 = () => tank(verre(56, 70, 0, 1) + verre(112, 50, 0, 0)); SC.air2 = () => tank(penche(66, 79, 38).svg + verre(104, 48, 0, 0.12) + bulles([[95, 84, 3.4], [99, 75, 3], [102, 66, 4], [105, 57, 3.2]]));
SC.air3 = () => tank(penche(68, 82, 58).svg + verre(104, 48, 0, 0.55) + bulles([[98, 77, 3.2], [102, 69, 3.8], [105, 60, 3]]));
SC.verresec = () => tank(verre(80, 66, 0, 1, 38, 58) + rot(80, 66, 0, chiffon(-29)));
SC.verrepenche = () => tank(penche(70, 74, 36, true, 38, 58).svg + bulles([[104, 78, 4], [108, 66, 3.2], [105, 54, 4.6], [110, 42, 3.4], [107, 31, 4]])); SC.air4 = () => tank(verre(56, 84, 90, 0) + verre(110, 48, 0, 1));
const seringue = (col, n, plein) => R(0, 0, 160, 120, '#F7FAFC', 0, 0) + F('M12,56 L22,56 L22,50 L30,50 L30,70 L22,70 L22,64 L12,64 Z', '#E8EEF2', 1.8) + E(12, 60, 6, 9, '#E57F6B', 1.8) + R(30, 42, 86, 36, '#FFFFFF', 3, 2.2) + (col ? R(32, 44, n - 34, 32, col, 1, 0) : [[40, 52], [52, 66], [62, 50], [74, 64], [86, 52], [96, 68], [46, 60]].filter(([x]) => x < n - 6).map(([x, y]) => E(x, y, 1.8, 1.8, '#9CC4DE', 0)).join('')) + R(n - 2, 43, 8, 34, '#4A4A4A', 1, 1.4) + R(n + 6, 56, 56, 8, '#D5DBE0', 0, 1.6) + R(n + 62, 46, 6, 28, '#D5DBE0', 1, 1.6) + range(6, (i) => L(`M${42 + i * 12},42 L${42 + i * 12},48`, OUT, 1.2)) + (plein || '');
const fleche = (x1, y, x2, c = CORAL) => L(`M${x1},${y} L${x2},${y} M${x2 + 8},${y - 7} L${x2},${y} L${x2 + 8},${y + 7}`, c, 4.6);
SC.serair0 = () => seringue('', 86); SC.serair1 = () => seringue('', 58) + fleche(156, 98, 128); SC.sereau0 = () => seringue('#7EC3E6', 86); SC.sereau1 = () => seringue('#7EC3E6', 85) + fleche(156, 98, 128);
const vent = (x, y, w, c = '#7FB6D8') => L(`M${x},${y} h${w} q7,0 7,-6 q0,-5 -5,-5 M${x + 8},${y + 9} h${w * 0.7} q6,0 6,5`, c, 3);
/** the weathervane from above: dir = where the wind comes from (N, E, S, O) */
const DIR = { N: 0, E: 90, S: 180, O: 270 };
const roseGir = (dir, arrow = true, wind = true) => E(50, 50, 33, 33, '#FFFFFF', 1.8) + T(50, 13, 'N', 14) + T(92, 55, 'E', 14) + T(50, 97, 'S', 14) + T(9, 55, 'O', 14) + (arrow ? rot(50, 50, DIR[dir], L('M0,24 L0,-20', OUT, 4.6) + F('M0,-28 L-8,-12 L8,-12 Z', RED, 1.8) + F('M-9,12 L9,12 L9,27 L0,22 L-9,27 Z', BLUE, 1.8)) : '') + (wind ? rot(50, 50, DIR[dir], L('M-20,-47 L-20,-34 M20,-47 L20,-34 M-24,-38 L-20,-33 L-16,-38 M16,-38 L20,-33 L24,-38', '#5FA9CE', 2.6)) : '');
for (const d of Object.keys(DIR)) { OWN['gir' + d] = () => roseGir(d, true, false); OWN['vent' + d] = () => roseGir(d, false, true); }
const straw = (x, y, w) => R(x, y, w, 6, '#F2B84B', 3, 1.6) + range(Math.floor(w / 14), (i) => L(`M${x + 8 + i * 14},${y + 1} l-3,4`, '#FFFFFF', 2));
SC.gir1 = () => room('#F4F8EE', '#D9B98C') + straw(34, 60, 92) + F('M20,28 L44,16 L44,40 Z', RED, 1.8) + R(112, 14, 32, 28, BLUE, 1, 1.8) + G(80, 92, 0.42, A.OBJ.sax ? A.OBJ.sax() : '') ;
SC.gir2 = () => room('#F4F8EE', '#D9B98C') + straw(34, 54, 92) + F('M14,57 L40,42 L40,72 Z', RED, 1.8) + R(112, 38, 32, 38, BLUE, 1, 1.8);
SC.gir3 = () => room('#F4F8EE', '#D9B98C') + straw(34, 40, 92) + F('M14,43 L40,28 L40,58 Z', RED, 1.8) + R(112, 24, 32, 38, BLUE, 1, 1.8) + R(75, 58, 10, 52, GOLD, 0, 1.6) + R(75, 50, 10, 9, '#F0A0A8', 1, 1.6) + L('M80,24 L80,54', '#6B7480', 2.4) + E(80, 22, 4, 4, RED, 1.6);
SC.gir4 = () => lawn() + F('M62,110 L58,84 L102,84 L98,110 Z', '#D98F5B', 1.8) + F('M60,84 Q80,74 100,84 Z', '#8FB97E', 1.6) + R(76, 42, 8, 42, GOLD, 0, 1.6) + R(76, 34, 8, 8, '#F0A0A8', 1, 1.6) + straw(36, 26, 90) + F('M16,29 L42,14 L42,44 Z', RED, 1.8) + R(112, 12, 32, 34, BLUE, 1, 1.8) + E(80, 12, 4, 4, RED, 1.6) + L('M80,14 L80,34', '#6B7480', 2) + vent(4, 62, 26);
const girCote = (t) => lawn() + R(77, 46, 7, 64, GOLD, 0, 1.6) + straw(34, 38, 92) + F('M14,41 L40,26 L40,56 Z', RED, 1.8) + R(114, 41 - t / 2, t * 0.9, t, BLUE, 1, 1.8) + E(80, 32, 4, 4, RED, 1.4);
SC.girgrande = () => girCote(38); SC.girpetite = () => girCote(11) ;
SC.ventarbre = () => lawn() + `<g transform="rotate(14 60 104)">` + tree(60, 106, 1.5) + '</g>' + vent(4, 30, 30) + vent(96, 60, 34) + F('M112,34 q8,-6 12,2 q-7,6 -12,-2 Z', GREEN, 1.2);
SC.ventlinge = () => lawn() + L('M14,20 L14,110 M146,20 L146,110', WOOD, 4) + L('M14,30 Q80,36 146,30', OUT, 1.6) + F('M30,32 L58,34 Q74,54 70,72 L44,70 Q42,50 30,32 Z', RED, 1.8) + F('M78,34 L104,33 Q124,50 120,74 L92,72 Q92,52 78,34 Z', BLUE, 1.8) + vent(8, 92, 40);

/* ================================================================ electricity: the flat 4.5 V battery, bulb, holder, switch */
const pile = (x, y, s = 1) => G(x, y, s, R(0, 0, 46, 52, '#D9534F', 3, 2) + R(0, 14, 46, 22, '#FFFFFF', 0, 1.4) + T(23, 30, '4,5 V', 13) + F('M8,0 L8,-13 L15,-13 L15,0 Z M31,0 L31,-19 L38,-19 L38,0 Z', '#E8C65A', 1.6));
/** a bulb; the point (0,0) is the tip (plot) */
let ETEINT = false; // the page that asks « s'allume-t-elle ? » draws every bulb unlit
const ampoule = (x, y, on0, s = 1, a = 0, on = on0 && !ETEINT) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + (on ? range(8, (i) => { const t = i * Math.PI / 4 + 0.2; return L(`M${f1(Math.cos(t) * 19)},${f1(-31 + Math.sin(t) * 19)} L${f1(Math.cos(t) * 26)},${f1(-31 + Math.sin(t) * 26)}`, '#E8A21C', 3); }) : '') + F('M-5.5,-15 Q-14,-22 -14,-31 A14,14 0 1 1 14,-31 Q14,-22 5.5,-15 Z', on ? '#FFE680' : '#EEF3F6', 2) + L('M-4,-15 L-5,-28 L-2,-24 L0,-29 L2,-24 L5,-28 L4,-15', OUT, 1.4) + R(-6, -15, 12, 11, '#C9CED3', 1, 1.8) + L('M-6,-11 L6,-11 M-6,-7.5 L6,-7.5', OUT, 1.2) + E(0, -2, 3, 2.4, '#4A4A4A', 1.2) + '</g>';
const support = (x, y, on, bulb = true) => (bulb ? ampoule(x, y, on) : '') + R(x - 17, y - 5, 34, 11, '#6F7C8C', 2, 1.8) + E(x - 13, y + 1, 2.6, 2.6, GOLD, 1.2) + E(x + 13, y + 1, 2.6, 2.6, GOLD, 1.2);
const inter = (x, y, open) => R(x - 18, y, 36, 9, WOOD, 2, 1.8) + E(x - 13, y - 1, 3, 3, GOLD, 1.4) + E(x + 13, y - 1, 3, 3, GOLD, 1.4) + L(open ? `M${x - 13},${y - 2} L${x + 8},${y - 19}` : `M${x - 13},${y - 3} L${x + 13},${y - 3}`, OUT, 5) + L(open ? `M${x - 13},${y - 2} L${x + 8},${y - 19}` : `M${x - 13},${y - 3} L${x + 13},${y - 3}`, '#D5DBE0', 2.6);
const fr = (d) => tube(d, RED, 2.6), fb = (d) => tube(d, BLUE, 2.6), BG = R(0, 0, 160, 120, '#FBF8F0', 0, 0);
/** battery at (12, 62): its blades end at (23.5, 49) and (46.5, 43); holder at (118, 52): ends (105, 53) and (131, 53) */
const M1 = [22, 50], M2 = [47, 44], base = BG + pile(12, 62);
const CIRC = {
  /* closed */
  ferme: [1, () => base + fr(`M${M1} Q30,14 66,18 T105,53`) + fb(`M${M2} Q70,60 74,96 Q90,112 116,104 Q142,98 131,53`) + support(118, 52, 1)],
  fermeint: [1, () => base + fr(`M${M1} Q34,10 72,20 T105,53`) + fb(`M${M2} Q64,60 66,99`) + inter(79, 100, false) + fb('M92,99 Q140,112 138,80 Q138,60 131,53') + support(118, 52, 1)],
  croise: [1, () => base + support(118, 52, 1) + fb(`M${M2} Q56,74 76,76 Q100,78 105,54`) + fr(`M${M1} Q24,12 54,30 Q84,50 96,84 Q112,116 131,54`) + E(105, 53, 2.6, 2.6, GOLD, 1.2) + E(131, 53, 2.6, 2.6, GOLD, 1.2)],
  direct: [1, () => BG + pile(38, 62) + ampoule(69, 47, 1, 1.35, -90)],
  unfil: [1, () => BG + pile(30, 60, 1) + ampoule(41, 48, 1, 0.95) + fr('M65,43 Q96,20 84,60 Q74,76 58,50 Q52,40 47,38')],
  /* open */
  ouvert: [0, () => base + fr(`M${M1} Q34,10 72,20 T105,53`) + fb(`M${M2} Q64,60 66,99`) + inter(79, 100, true) + fb('M92,99 Q140,112 138,80 Q138,60 131,53') + support(118, 52, 0)],
  manque: [0, () => base + fr(`M${M1} Q30,14 66,18 T105,53`) + support(118, 52, 0)],
  coupe: [0, () => base + fr(`M${M1} Q30,14 66,18 T105,53`) + fb(`M${M2} Q68,56 72,84`) + fb('M96,104 Q142,106 131,53') + L('M72,84 l-3,6 M72,84 l4,5 M96,104 l-6,-3 M96,104 l-5,4', '#C97F4A', 1.8) + support(118, 52, 0)],
  memeborne: [0, () => base + fr(`M${M1} Q30,10 66,16 T105,53`) + fb(`M${M1} Q2,30 8,10 Q30,-2 90,8 Q150,20 131,53`) + support(118, 52, 0)],
  memecote: [0, () => base + fr(`M${M1} Q30,14 66,18 T105,53`) + fb(`M${M2} Q74,66 88,70 Q104,72 105,54`) + support(118, 52, 0)],
  verre: [0, () => BG + pile(30, 60, 1) + ampoule(41, 48, 0, 0.95) + fr('M65,43 Q92,20 74,8 Q64,6 54,16')],
  lamplot: [0, () => BG + pile(38, 60, 1) + ampoule(49, 48, 0, 1)],
  devissee: [0, () => base + fr(`M${M1} Q30,18 66,24 T105,65`) + fb(`M${M2} Q70,64 74,98 Q90,114 116,106 Q142,102 131,65`) + support(118, 64, 0, false) + ampoule(118, 48, 0, 0.9)],
};
for (const [k, [, f]] of Object.entries(CIRC)) { SC['ci-' + k] = f; SC[`ci-${k}-e`] = () => { ETEINT = true; try { return f(); } finally { ETEINT = false; } }; }
/** the test circuit with a gap; obj: markup of a 100 x 100 thing or '' ; frame 620 x 190 */
const essai = (obj = '', on = false) => R(0, 0, 620, 190, '#FBF8F0', 0, 0) + pile(60, 104, 1.45) + support(300, 74, on) + fr('M76,86 Q90,30 180,40 Q250,50 286,75') + fb('M314,75 Q400,60 440,110 Q450,126 448,134') + fb('M110,76 Q160,120 230,150 Q300,172 350,140') + [[352, 138, -20], [446, 138, 200]].map(([x, y, a]) => rot(x, y, a, F('M-4,-6 L16,-4 L16,4 L-4,6 Z', '#C9CED3', 1.6))).join('') + (obj ? G(358, 98, 0.8, obj) : `<rect x="366" y="112" width="66" height="50" rx="8" fill="#FFFFFF" stroke="${OUT}" stroke-width="2" stroke-dasharray="5 5"/>` + T(399, 146, '?', 26, CORAL)) + T(94, 26, '', 12);
OWN.pileplate = () => pile(20, 34, 1.24); OWN.pileronde = () => R(34, 16, 32, 74, '#3F4A56', 5, 2.4) + R(34, 16, 32, 22, GOLD, 5, 2.4) + R(43, 9, 14, 8, '#D5DBE0', 2, 2) + T(50, 34, '+', 20) + T(50, 80, '–', 20, '#FFFFFF');
OWN.ampouleoff = () => ampoule(50, 90, false, 1.75); OWN.ampouleon = () => ampoule(50, 90, true, 1.6);
OWN.supportseul = () => G(50, 56, 2.2, R(-17, -5, 34, 11, '#6F7C8C', 2, 1.4) + R(-7, -13, 14, 9, '#C9CED3', 1, 1.2) + E(-13, 1, 2.6, 2.6, GOLD, 1) + E(13, 1, 2.6, 2.6, GOLD, 1));
OWN.interouvert = () => G(50, 64, 2.1, inter(0, 0, true).replace(/undefined/g, '')); OWN.interferme = () => G(50, 56, 2.1, inter(0, 0, false));
OWN.filpinces = () => tube('M22,28 Q60,10 50,50 Q42,86 78,72', RED, 4.6) + [[22, 28, 160], [78, 72, -18]].map(([x, y, a]) => rot(x, y, a, F('M-3,-7 L22,-5 L22,-1 L4,0 L22,1 L22,5 L-3,7 Z', '#C9CED3', 1.8))).join('');
OWN.tubecarton = () => R(40, 10, 20, 80, '#C99A63', 0, 2.2) + E(50, 10, 10, 4, '#8B5E3C', 2) + L('M44,20 L44,84', '#B07A48', 1.6);
OWN.socle = () => F('M10,58 L30,44 L92,44 L72,58 Z', '#D9B98C', 2.2) + F('M10,58 L72,58 L72,72 L10,72 Z M72,58 L92,44 L92,58 L72,72 Z', '#B98E5B', 2.2);
/** the street lamp of the model, frame 420 x 260; at = letters; inter = with the switch; vide = without wires */
function lampadaire(at = {}, { on = true, fils = true, sw = true } = {}) {
  let s = R(0, 0, 420, 260, '#EEF3F8', 0, 0) + F('M20,210 L110,176 L400,176 L330,210 Z', '#CFC6B4', 2) + F('M20,210 L330,210 L330,228 L20,228 Z', '#A99C82', 2) + F('M330,210 L400,176 L400,192 L330,228 Z', '#8F836B', 2);
  s += G(292, 172, 0.62, R(-40, -70, 80, 70, '#F0D9A8', 0, 2) + F('M-48,-70 L0,-104 L48,-70 Z', '#C8694A', 2) + R(-10, -34, 20, 34, '#7FB2C8', 0, 1.8));
  if (fils) s += fr('M150,74 Q146,150 156,196 Q130,214 112,190 Q104,150 88,145') + (sw ? fb('M174,74 Q180,140 172,196 Q210,216 287,201') + fb('M313,201 Q356,240 240,246 Q60,250 60,180 Q58,152 66,150') : fb('M174,74 Q180,140 172,204 Q150,240 90,236 Q56,220 66,150'));
  s += R(154, 80, 16, 112, '#C99A63', 0, 2) + support(162, 74, on) + pile(56, 160, 0.9) + (sw ? inter(300, 202, !on) : '');
  return s + marks(at, { 'l’ampoule': [226, 34, 174, 44], 'la pile': [22, 150, 60, 176], 'l’interrupteur': [384, 146, 312, 198], 'le tube': [212, 122, 168, 128], 'le socle': [24, 244, 34, 222], 'le support': [104, 40, 146, 72], 'les fils': [112, 112, 148, 120] }, 14);
}

/* ================================================================ the bean seedling, frame 260 x 250; jour 5 or 10 */
function plantule(jour, at = {}) {
  let s = R(0, 0, 260, 250, '#FFFFFF', 0, 0);
  if (jour === 5) s += L('M130,150 Q124,190 132,226', '#8B6B4A', 7) + L('M130,150 Q124,190 132,226', '#F4EBD8', 4.4) + L('M128,176 L112,190 M128,190 L146,202 M129,206 L116,216', '#CDB996', 2.4) + tube('M131,150 Q134,124 122,112 Q110,104 104,116', '#B9D88A', 6) + F('M104,112 Q84,112 84,132 Q86,152 104,150 Q118,146 118,130 Q116,114 104,112 Z', '#E9D3A6', 2.4) + L('M100,113 Q96,132 104,149', OUT, 1.8);
  else s += L('M130,160 Q122,200 134,240', '#8B6B4A', 7) + L('M130,160 Q122,200 134,240', '#F4EBD8', 4.4) + L('M127,180 L104,196 M127,190 L152,206 M128,206 L108,222 M130,218 L150,230 M127,172 L146,180', '#CDB996', 2.6) + tube('M131,160 Q136,110 130,66', '#8FC26A', 6.4) + F('M130,104 Q106,92 96,104 Q100,120 128,112 Z M132,104 Q156,92 166,104 Q162,120 134,112 Z', '#E9D3A6', 2.2) + F('M130,68 Q92,70 70,40 Q104,16 130,62 Z', GREEN, 2.4) + F('M130,68 Q168,70 192,40 Q156,16 130,62 Z', GREEN, 2.4) + L('M126,62 Q104,52 84,42 M134,62 Q156,52 178,42', '#2F7A43', 1.8) + F('M127,60 Q122,42 130,34 Q138,42 133,60 Z', '#7CC46F', 2);
  const P = jour === 5 ? { 'la racine': [214, 200, 134, 200], 'la tige': [214, 136, 136, 136], 'les cotylédons': [26, 132, 84, 132] } : { 'la racine': [224, 206, 154, 206], 'la tige': [224, 138, 138, 138], 'les cotylédons': [36, 106, 98, 106], 'les feuilles': [224, 66, 156, 50].slice(0, 2).concat([172, 58]), 'le bourgeon': [36, 22, 128, 40].slice(0, 2).concat([126, 44]) };
  return s + marks(at, P, 14);
}
OWN.har5 = () => `<svg x="0" y="0" width="100" height="100" viewBox="20 70 210 170">${plantule(5)}</svg>`; OWN.har10 = () => `<svg x="0" y="0" width="100" height="100" viewBox="6 0 250 250">${plantule(10)}</svg>`;

/* ================================================================ parts of an object: the coat (360 x 260), the helmet (360 x 230) */
const manteau = (at = {}) => R(0, 0, 360, 260, '#FFFFFF', 0, 0) + F('M130,58 Q180,0 230,58 Q236,84 210,92 L150,92 Q124,84 130,58 Z', '#3F7CBF', 2.4) + F('M146,64 Q180,30 214,64 Q212,86 180,90 Q148,86 146,64 Z', '#F5E3C2', 2) + F('M142,86 L104,104 L74,196 L104,206 L122,160 L120,240 L240,240 L238,160 L256,206 L286,196 L256,104 L218,86 Q180,104 142,86 Z', '#3F7CBF', 2.4) + F('M180,96 L162,240 L120,240 L122,160 L128,106 L146,92 Z', '#F5E3C2', 0) + L('M180,96 L166,240', OUT, 2.4) + L('M142,90 Q128,108 124,160 L122,238', '#3F7CBF', 8) + L('M184,98 L184,240', '#D5DBE0', 4) + range(12, (i) => L(`M181,${104 + i * 11.4} L187,${104 + i * 11.4}`, OUT, 1.4)) + R(181, 96, 7, 12, GREY, 1, 1.4) + R(190, 196, 49, 13, '#EAF27A', 0, 1.8) + R(206, 156, 26, 26, '#356AA6', 3, 1.8) + marks(at, { 'la capuche': [66, 40, 132, 52], 'la fermeture à glissière': [306, 118, 186, 132], 'la doublure': [34, 142, 146, 142].slice(0, 2).concat([142, 142]), 'la bande réfléchissante': [318, 222, 236, 203], 'la poche': [318, 168, 230, 168], 'le tissu': [40, 214, 84, 186] }, 14);
const casque = (at = {}) => R(0, 0, 360, 230, '#FFFFFF', 0, 0) + F('M84,132 Q80,40 180,36 Q282,40 286,120 Q288,140 268,140 L104,146 Q86,148 84,132 Z', '#D9534F', 2.6) + F('M100,144 Q180,120 272,140 L262,154 Q180,136 112,158 Z', '#4A4A4A', 2.2) + F('M122,86 Q146,56 172,54 L168,76 Q146,82 134,98 Z M190,54 Q222,58 244,84 L230,96 Q214,78 192,76 Z M178,92 Q206,92 224,112 L180,116 Q166,104 178,92 Z', '#5B2A28', 2) + L('M120,152 Q136,196 172,206 M252,150 Q220,184 172,206 M172,206 L172,214', OUT, 7) + L('M120,152 Q136,196 172,206 M252,150 Q220,184 172,206', '#3F6FB5', 4) + R(162, 200, 20, 12, '#2B2B2B', 2, 1.6) + marks(at, { 'la coque': [34, 72, 96, 92], 'la mousse': [326, 164, 262, 147], 'les aérations': [300, 40, 226, 76], 'la sangle': [58, 194, 130, 182], 'la boucle': [250, 212, 182, 207] }, 14);

/* ================================================================ the robot */
const robotTop = (x, y, dir, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${{ N: 0, E: 90, S: 180, O: 270 }[dir]}) scale(${s})">` + R(-19, -10, 6, 22, '#4A4A4A', 2, 1.4) + R(13, -10, 6, 22, '#4A4A4A', 2, 1.4) + R(-14, -14, 28, 29, '#8CC7C0', 7, 2) + E(-6, -7, 3.4, 3.4, '#FFFFFF', 1.4) + E(6, -7, 3.4, 3.4, '#FFFFFF', 1.4) + F('M0,-24 L-7,-16 L7,-16 Z', CORAL, 1.6) + R(-6, 3, 12, 6, '#FFFFFF', 2, 1.2) + '</g>';
const STEP = { N: [0, -1], E: [1, 0], S: [0, 1], O: [-1, 0] }, ORD = 'NESO';
/** the cells a program visits */
function run(start, dir, prog) { let [x, y] = start, d = dir; const P = [[x, y]]; for (const k of prog) { if (k === 'A') { x += STEP[d][0]; y += STEP[d][1]; P.push([x, y]); } else d = ORD[(ORD.indexOf(d) + (k === 'D' ? 1 : 3)) % 4]; } return { P, x, y, d }; }
/** the grid, 44 units a cell; things: [[x, y, kind]] kind: letter, 'pile', 'mur'; path: cells to show */
function grille(c, r, { start, dir, things = [], path = null } = {}) {
  const u = 44, X = (i) => 4 + i * u; let s = R(0, 0, c * u + 8, r * u + 8, '#FFFFFF', 0, 0);
  for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) s += R(X(i), X(j), u, u, (i + j) % 2 ? '#F4F0E4' : '#FFFFFF', 0, 1.4);
  things.forEach(([x, y, k]) => { const a = X(x) + u / 2, b = X(y) + u / 2; s += k === 'mur' ? R(a - 21, b - 21, 42, 42, '#C8694A', 2, 1.8) + L(`M${a - 21},${b - 7} h42 M${a - 21},${b + 7} h42 M${a - 6},${b - 21} v14 M${a + 8},${b - 7} v14 M${a - 6},${b + 7} v14`, '#8E3F28', 1.6) : k === 'base' ? E(a, b, 15, 15, GOLD, 2) + F(`M${a + 2},${b - 10} L${a - 7},${b + 2} L${a - 1},${b + 2} L${a - 3},${b + 10} L${a + 7},${b - 2} L${a + 1},${b - 2} Z`, '#FFFFFF', 1.4) : T(a, b + 7, k, 20, '#1F6F66'); });
  if (path) s += L('M' + path.map(([x, y]) => `${X(x) + u / 2},${X(y) + u / 2}`).join(' L'), CORAL, 4);
  return s + (start ? robotTop(X(start[0]) + u / 2, X(start[1]) + u / 2 + (dir === 'N' ? 3 : dir === 'S' ? -3 : 0), dir, 0.82) : '');
}
const ICON = { A: () => L('M17,28 L17,8 M9,15 L17,7 L25,15', '#1F6F66', 4.4), D: () => L('M9,28 L9,18 Q9,11 16,11 L26,11 M20,4 L27,11 L20,18', '#B5492E', 4.2), G: () => L('M25,28 L25,18 Q25,11 18,11 L8,11 M14,4 L7,11 L14,18', '#2F5FA8', 4.2) };
/** one instruction as a tile of 34 x 34 */
const pas = (k, px = 38) => `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 34 34" style="display:block;flex-shrink:0" data-lcs-prim="ns-art">${R(1, 1, 32, 32, '#FFFFFF', 6, 1.8)}${k ? ICON[k]() : ''}</svg>`;
OWN.ravance = () => G(8, 8, 2.47, R(1, 1, 32, 32, '#FFFFFF', 6, 1.4) + ICON.A()); OWN.rdroite = () => G(8, 8, 2.47, R(1, 1, 32, 32, '#FFFFFF', 6, 1.4) + ICON.D()); OWN.rgauche = () => G(8, 8, 2.47, R(1, 1, 32, 32, '#FFFFFF', 6, 1.4) + ICON.G());

/* ================================================================ attention: a field of small shapes, frame 660 x h */
const SHAPE = { rond: (c) => E(0, 0, 9, 9, c, 1.8), carre: (c) => R(-8.5, -8.5, 17, 17, c, 0, 1.8), triangle: (c) => F('M0,-10 L10,8 L-10,8 Z', c, 1.8), losange: (c) => F('M0,-11 L9,0 L0,11 L-9,0 Z', c, 1.8), etoile: (c) => F('M0,-11 L3,-3.6 L11,-3.4 L4.8,1.4 L7,9.4 L0,4.8 L-7,9.4 L-4.8,1.4 L-11,-3.4 L-3,-3.6 Z', c, 1.6), croix: (c) => F('M-3.5,-10 L3.5,-10 L3.5,-3.5 L10,-3.5 L10,3.5 L3.5,3.5 L3.5,10 L-3.5,10 L-3.5,3.5 L-10,3.5 L-10,-3.5 L-3.5,-3.5 Z', c, 1.6), lune: (c) => F('M4,-10 A10,10 0 1 0 4,10 A8,10 0 0 1 4,-10 Z', c, 1.6) };
const champ = (list, cols) => { const rows = Math.ceil(list.length / cols), w = 660 / cols; return R(1.5, 1.5, 657, rows * 30 + 3, '#FFFFFF', 8, 1.6) + list.map((k, i) => G(w * (i % cols + 0.5), 18 + Math.floor(i / cols) * 30, 0.92, SHAPE[k]('#FFFFFF'))).join(''); };
for (const k of Object.keys(SHAPE)) OWN['f' + k] = () => G(50, 50, 3, SHAPE[k]('#FFFFFF').replace(/stroke-width="1\.\d"/g, 'stroke-width="0.8"'));

/* ================================================================ nature: nest box, flower corner */
OWN.nichoir = () => R(40, 62, 20, 36, SOIL, 0, 2) + F('M22,32 L78,32 L78,78 L22,78 Z', '#D9A86C', 2.4) + F('M14,34 L50,10 L86,34 L80,38 L50,18 L20,38 Z', '#8B5E3C', 2.2) + E(50, 48, 9, 9, '#3A2A20', 2.2) + L('M22,60 L78,60', '#B98142', 1.6);
OWN.coinfleurs = () => F('M4,82 Q50,70 96,82 L96,94 L4,94 Z', SOIL, 2) + [[16, '#E0564F', 40], [32, '#4A7BD0', 30], [48, '#F4C542', 44], [64, '#E88FB4', 30], [82, '#FFFFFF', 42]].map(([x, c, y]) => L(`M${x},82 L${x},${y + 8}`, DG, 3) + range(5, (i) => E(x + Math.cos(i * 1.257) * 6, y + Math.sin(i * 1.257) * 6, 5, 5, c, 1.4)) + E(x, y, 4, 4, '#F4C542', 1.4)).join('');
const br = (x, y, a) => rot(x, y, a, R(-4, -4, 58, 9, BLUE, 4, 2) + R(-26, -5, 26, 5, '#FFFFFF', 1, 1.6) + R(-24, 0, 22, 9, '#BDE7F0', 1, 1.6));
const rang = (y, up) => [22, 46, 70].map((x) => F(`M${x - 11},${y + 16} L${x - 11},${y + 3} Q${x - 8},${y - 4} ${x},${y} Q${x + 8},${y - 4} ${x + 11},${y + 3} L${x + 11},${y + 16} Z`, '#FFFFFF', 2)).join('') + F(`M6,${y + 14} Q46,${y + 9} 86,${y + 14} L86,${y + 30} L6,${y + 30} Z`, '#F0A3A3', 2);
OWN.brdessus = () => rang(52) + br(44, 40, 0) + L('M26,22 L54,22 M32,16 L25,22 L32,28 M48,16 L55,22 L48,28', CORAL, 3.4);
OWN.brdehors = () => rang(36) + rot(50, 58, 0, br(0, 0, 0)) + L('M14,92 L14,72 M8,78 L14,70 L20,78', CORAL, 3.4) + T(60, 92, 'dehors', 15);
OWN.brdedans = () => rot(50, 34, 0, br(0, 0, 0)) + rang(40) + L('M14,14 L14,30 M8,24 L14,32 L20,24', CORAL, 0.01) + T(60, 92, 'dedans', 15);
OWN.haieproche = () => F('M4,92 L4,46 Q12,34 24,42 Q32,28 46,38 Q56,26 68,38 Q82,30 96,46 L96,92 Z', GREEN, 2.4) + [[20, 60], [38, 54], [58, 62], [78, 56], [30, 76], [66, 80]].map(([x, y]) => E(x, y, 3.4, 3.4, RED, 1.2)).join('') + L('M4,93 L96,93', SOIL, 4);

/* ================================================================ tracks: one print of each animal, on wet soil */
const boue = (inner) => R(4, 4, 92, 92, '#D9C3A0', 10, 2) + L('M12,20 q6,-3 12,0 M74,86 q6,-3 12,0', '#C2A97F', 2) + inner, TR = '#5B4632';
OWN.trrenard = () => boue(F('M50,58 Q66,62 62,76 Q50,84 38,76 Q34,62 50,58 Z', TR, 0) + [[31, 54, -14], [43, 38, -5], [57, 38, 5], [69, 54, 14]].map(([x, y, a]) => rot(x, y, a, E(0, 0, 6, 10, TR, 0) + F('M-1.6,-12 L0,-19 L1.6,-12 Z', TR, 0))).join(''));
OWN.trchevreuil = () => boue(F('M47,18 Q28,44 32,76 Q40,84 47,74 Z M53,18 Q72,44 68,76 Q60,84 53,74 Z', TR, 0));
OWN.trsanglier = () => boue(F('M46,16 Q20,28 26,62 Q38,70 46,60 Z M54,16 Q80,28 74,62 Q62,70 54,60 Z', TR, 0) + E(20, 78, 7, 5, TR, 0) + E(80, 78, 7, 5, TR, 0));
OWN.trlievre = () => boue(E(32, 30, 7, 15, TR, 0) + E(68, 30, 7, 15, TR, 0) + E(47, 62, 5, 8, TR, 0) + E(53, 82, 5, 8, TR, 0));
OWN.trmerle = () => boue(L('M50,58 L50,20 M50,56 L30,28 M50,56 L70,28 M50,56 L50,84', TR, 5));
OWN.trchat = () => boue(F('M50,54 Q68,58 64,74 Q50,84 36,74 Q32,58 50,54 Z', TR, 0) + [[27, 50], [42, 34], [58, 34], [73, 50]].map(([x, y]) => E(x, y, 7.4, 8.6, TR, 0)).join(''));
OWN.chene = () => R(43, 58, 14, 36, SOIL, 0, 2.2) + crown(50, 36, 34, GREEN) + [[34, 30], [54, 22], [66, 42], [44, 48]].map(([x, y]) => E(x, y, 3, 4.4, '#B98142', 1.2)).join('');
OWN.arbrecreux = () => F('M30,94 Q38,60 34,10 L66,10 Q62,60 72,94 Z', SOIL, 2.4) + E(50, 44, 11, 14, '#2B1C12', 2.2) + L('M40,70 q2,10 -2,18 M58,72 q-2,10 3,16', '#5E3E28', 2);
OWN.lierre = () => R(6, 10, 88, 84, '#C9A98A', 0, 2) + L('M6,38 h88 M6,66 h88 M34,10 v28 M66,38 v28 M34,66 v28', '#A5866A', 2) + [[20, 80], [34, 64], [24, 50], [42, 44], [56, 58], [50, 78], [68, 70], [78, 52], [64, 34], [36, 26], [80, 84], [54, 20]].map(([x, y], i) => rot(x, y, i * 31, F('M0,-11 L5,-3 L11,-2 L5,5 L0,10 L-5,5 L-11,-2 L-5,-3 Z', i % 2 ? DG : GREEN, 1.6))).join('');

/* ================================================================ the bee and the flower */
const bourdonne = (x, y, s = 1, dust = 0) => G(x, y, s, `<g transform="rotate(-6)">` + E(-4, -13, 7, 11, '#EAF4FA', 1.6) + E(6, -13, 7, 11, '#EAF4FA', 1.6) + E(0, 0, 16, 10, GOLD, 2) + L('M-5,-9 L-5,9 M3,-9.6 L3,9.6 M10,-7 L10,7', OUT, 3.4) + E(-18, 0, 7, 7, '#4A3A2C', 1.6) + E(-20, -1, 1.6, 1.6, '#FFFFFF', 0) + L('M-22,-5 L-27,-12 M-18,-6 L-20,-14 M-6,9 L-8,15 M2,10 L2,16 M9,8 L12,14', OUT, 1.8) + '</g>' + (dust ? [[-8, 12], [2, 13], [10, 10], [-2, 9], [6, 14]].map(([a, b]) => E(a, b, 2.6, 2.6, '#F0A020', 0.8)).join('') : ''));
const corolle = (x, y, c, dust = 1) => L(`M${x},${y} L${x},116`, DG, 5) + F(`M${x},100 q14,-12 24,-4 q-10,12 -24,4 Z`, GREEN, 1.6) + range(6, (i) => { const a = i * Math.PI / 3 + 0.5; return E(x + Math.cos(a) * 15, y + Math.sin(a) * 11, 11, 9, c, 1.8); }) + E(x, y, 9, 7, '#E8B93B', 1.8) + (dust ? [[-4, -2], [3, -3], [0, 2], [5, 2], [-5, 3]].map(([a, b]) => E(x + a, y + b, 1.7, 1.7, '#B9781B', 0)).join('') : '');
SC.abe1 = () => lawn() + corolle(46, 66, '#E88FB4') + corolle(122, 72, '#B79BE0', 0) + bourdonne(58, 42, 1.05);
SC.abe2 = () => lawn() + G(-46, -34, 1.9, corolle(62, 52, '#E88FB4')) + bourdonne(74, 44, 1.7, 1);
SC.abe3 = () => lawn() + corolle(30, 74, '#E88FB4') + corolle(132, 74, '#B79BE0', 0) + bourdonne(84, 40, 1.05, 1).replace('<g transform="rotate(-6)">', '<g transform="scale(-1 1) rotate(-6)">') + L('M42,54 q10,-16 22,-14', '#9AA4AE', 2, ' stroke-dasharray="3 4"');
SC.abe4 = () => lawn() + corolle(34, 74, '#E88FB4') + corolle(118, 72, '#B79BE0', 0) + bourdonne(112, 46, 1.05, 1).replace('<g transform="rotate(-6)">', '<g transform="scale(-1 1) rotate(-6)">') + [[108, 66], [116, 70], [124, 67]].map(([x, y]) => E(x, y, 2.4, 2.4, '#F0A020', 0.8)).join('');

/* ================================================================ things of the circuit and the path */
OWN.cuillere = () => rot(50, 50, 28, E(0, -30, 13, 17, '#C9D1D9', 2.4) + E(-3, -33, 5, 9, '#E6EBEF', 0) + F('M-3,-13 L3,-13 L4.6,40 Q0,46 -4.6,40 Z', '#C9D1D9', 2.4));
OWN.piece = () => E(50, 50, 32, 32, '#E8C24A', 2.6) + E(50, 50, 22, 22, '#D3DAE0', 2);
OWN.coquelicot = () => L('M50,52 Q46,74 52,94', DG, 4) + L('M50,78 q-14,-2 -20,-14 M51,84 q14,-4 18,-14', DG, 3) + F('M50,44 Q18,48 20,26 Q26,8 46,16 Q56,2 74,14 Q88,30 74,44 Q62,54 50,44 Z', '#E2402F', 2.4) + F('M50,42 Q38,24 50,14 Q64,24 50,42 Z', '#F0604C', 1.6) + E(50, 36, 8, 7, '#2B2622', 1.6) + E(50, 35, 3.4, 3, '#7BA05B', 0);
OWN.multiprise = () => R(8, 46, 72, 24, '#F4F1EA', 6, 2.4) + range(3, (i) => E(22 + i * 22, 58, 8, 8, '#DAD4C6', 1.8) + E(19 + i * 22, 58, 1.6, 1.6, OUT, 0) + E(25 + i * 22, 58, 1.6, 1.6, OUT, 0)) + L('M80,58 q14,0 12,-18 q-2,-14 -12,-20', OUT, 3.4);
OWN.filabime = () => L('M6,40 Q24,24 42,44', '#D9534A', 8) + L('M60,58 Q76,74 94,60', '#D9534A', 8) + L('M42,44 Q50,50 60,58 M43,41 Q54,46 61,55 M40,47 Q48,56 58,61', '#C98A3A', 2) + F('M50,14 L42,32 L50,32 L46,44 L60,26 L52,26 L56,14 Z', GOLD, 1.8);

/* ================================================================ drawn after the review: heron, dormouse, pan, napkins, strip, crown */
OWN.heron = () => L('M47,68 L45,93 M56,68 L58,93 M36,94 L52,94 M50,94 L67,94', '#8A7A4A', 3) + F('M30,60 Q34,43 56,44 Q82,48 95,68 Q76,76 56,73 Q36,75 30,60 Z', '#93A3B1', 2.4) + F('M46,51 Q70,49 93,68 Q72,71 54,65 Z', '#66788A', 1.6) + L('M37,58 Q20,47 32,35 Q44,25 32,16', OUT, 11) + L('M37,58 Q20,47 32,35 Q44,25 32,16', '#E9EDF0', 7) + E(31, 15, 8.4, 6.4, '#E9EDF0', 2) + F('M26,10 Q38,6 58,19 Q44,17 33,13.6 Z', '#2B2622', 1.2) + F('M24,12 L1,18 L24,19.4 Z', '#F2B233', 1.8) + E(28, 14, 1.6, 1.8, OUT, 0) + L('M31,40 l2,5 M35,48 l2,4', '#66788A', 1.6);
OWN.loir = () => F('M6,84 Q20,72 34,82 Q50,74 66,82 Q82,72 95,84 Q80,96 50,95 Q20,96 6,84 Z', '#B98142', 2) + E(54, 54, 34, 28, '#A99E93', 2.4) + L('M86,48 Q96,80 58,81 Q34,83 24,73', OUT, 15) + L('M86,48 Q96,80 58,81 Q34,83 24,73', '#8D8278', 11) + L('M88,60 l5,-3 M84,70 l6,2 M74,76 l3,6 M62,78 l1,7 M48,78 l-2,7 M36,76 l-4,5', '#6D6259', 1.6) + E(36, 58, 17, 14, '#BDB2A7', 2.2) + E(30, 63, 11, 8, '#EFE9E1', 0) + E(44, 44, 7, 8, '#D9A7A0', 2) + L('M28,55 q5,5 10,0', OUT, 2.4) + E(20.6, 60, 2.6, 2.2, '#D97F7F', 1) + L('M24,64 l-9,2 M25,67 l-7,5', OUT, 1.2);
OWN.poele = () => L('M68,58 L97,50', OUT, 9) + L('M68,58 L96,50.6', '#5A4636', 5.6) + F('M6,56 Q8,80 26,82 L54,82 Q72,80 74,56 Z', '#4A4F55', 2.4) + E(40, 56, 34, 14, '#6B727A', 2.4) + F('M14,57 Q16,49 32,50 Q46,46 60,51 Q70,56 58,62 Q44,68 28,64 Q16,64 14,57 Z', '#F7DE84', 1.6) + F('M30,50 L46,48 L50,54 L34,57 Z M34,57 L50,54 L50,58 L34,61 Z', '#FBEFB0', 1.8) + L('M28,38 q-6,-7 0,-13 q5,-6 0,-12 M42,36 q-6,-7 0,-13 q5,-6 0,-12 M56,38 q-6,-7 0,-13 q5,-6 0,-12', '#9AA4AE', 2.4);
OWN.serviettetissu = () => R(14, 16, 72, 70, '#FFFFFF', 2, 2.4) + range(4, (i) => R(21 + i * 16.6, 17, 7.6, 68, '#E9A3A0', 0, 0)) + range(4, (i) => `<rect x="15" y="${f1(22 + i * 16.6)}" width="70" height="7.6" fill="#D9605F" fill-opacity="0.55"/>`) + `<rect x="18.6" y="20.6" width="62.8" height="60.8" fill="none" stroke="${OUT}" stroke-width="1.4" stroke-dasharray="4 3"/>` + F('M86,60 L86,86 L58,86 Z', '#F6D9D6', 2) + R(14, 16, 72, 70, 'none', 2, 2.4);
OWN.serviettepapier = () => F('M10,28 L62,14 L90,72 L36,88 Z', '#FFFFFF', 2.4) + F('M10,28 L62,14 L64,50 L22,54 Z', '#F4F6F8', 1.8) + range(8, (i) => E(16 + i * 6.4, 31.4 - i * 1.75, 1.2, 1.2, '#AEB7C0', 0)) + range(7, (i) => E(42 + i * 6.6, 81.6 - i * 2, 1.2, 1.2, '#AEB7C0', 0)) + L('M22,54 L36,88 M64,50 L90,72', '#C4CBD2', 1.6);
OWN.bandecarton = () => F('M3,44 L92,34 L97,46 L8,57 Z', '#D2A56D', 2.2) + F('M8,57 L97,46 L97,50 L8,61.4 Z', '#A87844', 1.8) + L('M6,49 L94,38.6 M7,53 L96,42.6', '#B98B55', 1.3) + range(12, (i) => L(`M${11 + i * 7.4},${f1(57 - i * 0.92)} l2,3.6`, '#6E4C2A', 1.2));
OWN.couronne = () => F('M14,74 L8,30 L28,48 L38,20 L50,44 L62,20 L72,48 L92,30 L86,74 Z', '#F2C94C', 2.6) + F('M12,70 Q50,62 88,70 L88,84 Q50,76 12,84 Z', '#E0AE2E', 2.4) + [[8, 28], [38, 18], [62, 18], [92, 28]].map(([x, y]) => E(x, y, 4.4, 4.4, '#F7E08A', 1.8)).join('') + E(50, 73, 4.6, 4, RED, 1.6) + E(28, 75.6, 3.6, 3.2, BLUE, 1.6) + E(72, 75.6, 3.6, 3.2, BLUE, 1.6);

module.exports = { OWN, SC, T, rot, tube, range, marks, courbe, barres, machoire, LAIT, ADULTE, coupe, boite, cloporte, pesees, flacon, CIRC, essai, lampadaire, plantule, manteau, casque, grille, run, pas, champ, SHAPE, roseGir, DIR, pile, ampoule };
