/**
 * _fr-world-3-art-soc5.js: timelines, the plan of an invented quarter, tally marks and the way from wheat to bread (batch fr-world-3).
 * OWN: things (100 x 100) · frise3 (675 x 150) · planquartier (648 x 306) · barres3 (620 x 230)
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const { mark } = require('./_fr-world-1-art5.js');
const SCI = require('./_fr-world-3-art-sci.js'), M = require('./_fr-world-1-art.js');
const { R, E, L, F, G, OUT, f1 } = A, { T, rot, range } = SCI, { C } = M;
const { RED, DG, TEAL, GOLD, WOOD, GREY, WATER } = C, W1 = '#FFFFFF', OWN = {}, SC = {};

/** a timeline. ticks: [[year, text]] · zones: [[from, to, colour, name]] · ev: [[year, text, mode]] text '' = a box, one letter = a round mark; mode up (0, 1) */
function frise3({ y0, y1, ticks = [], zones = [], ev = [], coupe = false } = {}) {
  const X = (y) => 22 + (y - y0) * 606 / (y1 - y0), Y = 92; let s = R(0, 0, 675, 150, W1, 0, 0) + F(`M12,${Y} H640 V${Y - 9} L664,${Y + 11} L640,${Y + 31} V${Y + 22} H12 Z`, '#F2D27A', 2.2);
  s += zones.map(([a, b, c, n]) => R(X(a), Y, X(b) - X(a), 22, c, 0, 1.8) + (n ? T((X(a) + X(b)) / 2, Y + 16.4, n, 13.5) : '')).join('');
  s += ticks.map(([y, t]) => L(`M${f1(X(y))},${zones.length ? Y + 22 : Y} V${Y + 28}`, OUT, 2.2) + T(X(y), Y + 44, t === undefined ? y : t, 14)).join('');
  if (coupe) s += L(`M30,${Y - 6} l-7,17 l9,0 l-7,17`, OUT, 2.4);
  return s + ev.map(([y, t, up = 0]) => { const x = X(y), h = up ? 22 : 54, w = t.length * 7.2; return L(`M${f1(x)},${Y} V${h + 6}`, '#D8573C', 2.4) + (t.length === 1 ? mark(x, h - 2, t, undefined, 0, 13) : t ? `<rect x="${f1(Math.max(2, Math.min(x - w / 2, 672 - w)) - 2)}" y="${h - 13}" width="${f1(w + 4)}" height="18" fill="#FFFFFF"/>` + T(Math.max(2 + w / 2, Math.min(x, 672 - w / 2)), h, t, 14) : R(x - 16, h - 18, 32, 28, W1, 4, 2)); }).join('');
}

/** the plan of an invented quarter: one square = 100 m. at: { place: letter }; noms: write the street names */
const PLACES = { 'l’école': [1, 1], 'la mairie': [5, 1], 'la médiathèque': [7, 1], 'la boulangerie': [2, 3], 'l’arrêt de tramway': [5, 3], 'la gare': [8, 3], 'le parc': [3.5, 2], 'le stade': [6, 3.56] };
function planquartier(at = {}, { trajet = null } = {}) {
  const c = 72, W = 9 * c, H = 4 * c; let s = R(0, 0, W, H, '#F4EEDF', 0, 0);
  s += R(2.25 * c, 1.25 * c, 2.5 * c, 1.28 * c, '#A9DB8C', 6, 1.8) + [[2.6, 1.6], [3.0, 2.28], [4.4, 1.6], [4.2, 2.3]].map(([x, y]) => E(x * c, y * c, 11, 11, DG, 1.4)).join('') + E(3.5 * c, 1.75 * c, 22, 10, WATER, 1.6);
  s += R(5.22 * c, 3.24 * c, 1.56 * c, 0.66 * c, '#8CCB72', 14, 1.8) + `<rect x="${5.38 * c}" y="${3.36 * c}" width="${1.24 * c}" height="${0.42 * c}" rx="10" fill="none" stroke="#FFFFFF" stroke-width="2"/>`;
  s += [[0.2, 0.1], [2.3, 0.1], [3.1, 0.1], [5.3, 0.1], [7.3, 0.1], [0.2, 1.4], [1.0, 1.9], [0.2, 2.2], [5.4, 1.4], [6.1, 1.4], [5.4, 2.1], [6.1, 2.1], [7.4, 1.4], [8.1, 1.4], [7.4, 2.1], [8.1, 2.1], [0.3, 3.4], [2.6, 3.4], [3.5, 3.4]].map(([x, y]) => R(x * c, y * c, 0.52 * c, 0.42 * c, '#E3D6BC', 2, 1.1)).join('');
  const rue = (d) => L(d, '#B9B1A2', 19) + L(d, W1, 15); s += rue(`M0,${c} H${W}`) + rue(`M0,${3 * c} H${W}`) + rue(`M${2 * c},0 V${H}`) + rue(`M${5 * c},0 V${H}`) + rue(`M${7 * c},0 V${H}`);
  s += [1, 3].map((y) => L(`M0,${y * c} H${W}`, W1, 14)).join('') + [2, 5, 7].map((x) => L(`M${x * c},0 V${H}`, W1, 14)).join('') + L(`M0,${3 * c} H${W}`, '#7A5BB5', 3, ' stroke-dasharray="12 6"');
  s += range(8, (i) => L(`M${(i + 1) * c},0 V${H}`, '#8F8778', 0.8, ' stroke-dasharray="2 5"')) + range(3, (i) => L(`M0,${(i + 1) * c} H${W}`, '#8F8778', 0.8, ' stroke-dasharray="2 5"'));
  s += T(3.4 * c, c + 4.6, 'rue des Écoles', 12.5) + T(3.7 * c, 3 * c - 13, 'rue du Marché', 12.5) + `<g transform="translate(${5 * c + 4.6} ${2 * c}) rotate(-90)">${T(0, 0, 'avenue du Parc', 12.5)}</g>` + `<g transform="translate(${7 * c + 4.6} ${2 * c}) rotate(-90)">${T(0, 0, 'rue du Port', 12.5)}</g>` + `<g transform="translate(${2 * c + 4.6} ${2 * c}) rotate(-90)">${T(0, 0, 'rue Verte', 12.5)}</g>`;
  if (trajet) s += L('M' + trajet.map(([x, y]) => `${x * c},${y * c}`).join(' L'), RED, 4);
  s += Object.entries(PLACES).filter(([k]) => !['le parc', 'le stade'].includes(k)).map(([, [x, y]]) => E(x * c, y * c, 6.5, 6.5, RED, 2)).join('');
  const D = { 'l’école': [0, 30], 'la mairie': [28, -28], 'la médiathèque': [28, -28], 'la boulangerie': [-28, 28], 'l’arrêt de tramway': [-28, 26], 'la gare': [0, 30], 'le parc': [0, 18], 'le stade': [0, -2] };
  s += Object.entries(at).map(([k, t]) => { const [x, y] = PLACES[k], [dx, dy] = D[k], p = ['le parc', 'le stade'].includes(k); return mark(x * c + dx, y * c + dy, t, p ? undefined : x * c, y * c, 13); }).join('');
  return s + G(620, 26, 1, F('M0,-20 L8,4 L0,-1 L-8,4 Z', OUT, 0) + T(0, 19, 'N', 13)) + `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="${OUT}" stroke-width="2"/>`;
}
/** bars with names; V: [[name, n]]; vide: names of the bars left out */
function barres3(V, { max = 14, pas = 2, unit = '', vide = [], w = 620 } = {}) {
  const X0 = 52, cw = (w - X0 - 14) / V.length, Y = (n) => 196 - n * 172 / max; let s = R(0, 0, w, 230, W1, 0, 0);
  for (let n = 0; n <= max; n += pas) s += L(`M${X0},${f1(Y(n))} H${w - 10}`, n ? '#CFC6B4' : OUT, n ? 1.2 : 2.2) + T(X0 - 8, Y(n) + 5, n, 14, OUT, 'end');
  s += L(`M${X0},16 V196`, OUT, 2.2) + (unit ? T(4, 12, unit, 13, OUT, 'start') : '');
  return s + V.map(([n, v], i) => { const x = X0 + i * cw; return (vide.includes(n) ? '' : R(x + cw * 0.2, Y(v), cw * 0.6, 196 - Y(v), ['#F2B08E', '#A9D08E', '#9CC8E2', '#F2D27A', '#C9B3E0'][i % 5], 0, 2)) + T(x + cw / 2, 216, n, 15); }).join('');
}
/** n strokes, the fifth across the four */
for (let n = 1; n <= 16; n++) OWN['bat' + n] = () => { let s = ''; for (let k = 0; k < n; k++) { const g = Math.floor(k / 5), r = Math.floor(g / 2), cx = 6 + (g % 2) * 50, cy = n > 10 ? 4 + r * 50 : 28; s += k % 5 < 4 ? L(`M${cx + 4 + (k % 5) * 9},${cy + 4} v36`, OUT, 3.2) : L(`M${cx - 3},${cy + 36} L${cx + 40},${cy + 8}`, RED, 3.2); } return s; };

/* young and old mountains */
OWN.montjeune = () => R(0, 0, 100, 100, '#D5EAF6', 8, 0) + F('M4,88 L26,34 L38,56 L58,12 L74,48 L82,36 L98,88 Z', '#9AA7B8', 2.6) + F('M49,32 L58,12 L67,32 L60,28 L56,34 Z M21,46 L26,34 L33,47 L27,44 Z M78,42 L82,36 L86,49 Z', W1, 1.4) + F('M0,84 Q50,78 100,84 V92 Q100,100 92,100 H8 Q0,100 0,92 Z', '#A9DB8C', 1.8);
OWN.montvieille = () => R(0, 0, 100, 100, '#D5EAF6', 8, 0) + F('M0,74 Q18,40 40,56 Q56,34 76,52 Q90,48 100,66 V90 H0 Z', '#6DB06A', 2.6) + F('M0,84 Q50,78 100,84 V92 Q100,100 92,100 H8 Q0,100 0,92 Z', '#A9DB8C', 1.8) + [[22, 66], [34, 70], [58, 62], [72, 68], [86, 66]].map(([x, y]) => F(`M${x},${y - 9} L${x - 5},${y} L${x + 5},${y} Z`, DG, 1.2)).join('');

/* wheat to bread */
OWN.champble3 = () => R(0, 0, 100, 100, '#D5EAF6', 8, 0) + E(80, 18, 8, 8, '#F7C948', 1.6) + F('M0,48 Q50,40 100,48 V92 Q100,100 92,100 H8 Q0,100 0,92 Z', '#EFD27A', 1.8) + range(6, (i) => G(10 + i * 16, 96, 1, L('M0,0 V-46', '#B78F2A', 2.2) + range(4, (k) => E(-3.6, -46 + k * 6, 3, 4, '#E3B64A', 1) + E(3.6, -46 + k * 6, 3, 4, '#E3B64A', 1)) + E(0, -52, 3, 5, '#E3B64A', 1)));
OWN.moissonneuse = () => R(0, 0, 100, 100, '#D5EAF6', 8, 0) + F('M0,70 H100 V92 Q100,100 92,100 H8 Q0,100 0,92 Z', '#EFD27A', 1.8) + F('M0,48 L16,48 L16,72 L0,72 Z', '#E3B64A', 1.4) + L('M4,48 V40 M10,48 V38', '#B78F2A', 2) + R(34, 34, 48, 32, RED, 4, 2.2) + F('M34,34 L38,16 H56 V34 Z', '#CDE9F8', 2.2) + L('M70,34 L88,20', RED, 6) + F('M34,58 L20,66 L20,74 L36,68 Z', '#B9C2CB', 2) + E(20, 66, 10, 10, W1, 2) + L('M20,56 V76 M10,66 H30 M13,59 L27,73 M27,59 L13,73', RED, 1.6) + E(44, 72, 13, 13, OUT, 0) + E(44, 72, 5.5, 5.5, GOLD, 0) + E(76, 76, 9, 9, OUT, 0) + E(76, 76, 3.6, 3.6, GOLD, 0);
OWN.moulin3 = () => R(0, 0, 100, 100, '#D5EAF6', 8, 0) + F('M0,82 H100 V92 Q100,100 92,100 H8 Q0,100 0,92 Z', '#A9DB8C', 1.8) + F('M34,86 L39,40 H61 L66,86 Z', '#EFE3C8', 2.4) + F('M36,40 Q50,20 64,40 Z', '#8A5A44', 2.4) + F('M44,86 V70 Q50,62 56,70 V86 Z', WOOD, 2) + R(46, 48, 8, 9, '#CDE9F8', 0, 1.6) + range(4, (i) => rot(50, 38, 45 + i * 90, L('M0,0 V-36', '#6B4A30', 3) + R(1, -36, 10, 27, W1, 0, 1.6) + L('M1,-27 h10 M1,-18 h10 M6,-36 v27', '#8C7A5A', 1))) + E(50, 38, 4, 4, OUT, 0);
OWN.sacfarine3 = () => F('M24,30 Q18,60 22,90 Q50,96 78,90 Q82,60 76,30 Z', '#F1E6CF', 2.6) + F('M24,30 Q30,22 28,12 Q50,18 72,12 Q70,22 76,30 Q50,38 24,30 Z', '#FBF6EA', 2.4) + L('M26,28 Q50,36 74,28', RED, 2.6) + T(50, 64, 'farine', 14);
OWN.petrin3 = () => R(16, 8, 24, 70, '#D9DEE2', 4, 2.4) + R(16, 8, 58, 18, '#D9DEE2', 4, 2.4) + F('M60,26 q-6,12 2,18 q8,6 0,16', 'none', 0) + L('M62,26 q-8,10 2,17 q9,7 -2,17', '#7A828A', 4.4) + F('M36,48 H92 Q90,80 76,84 H52 Q38,80 36,48 Z', '#B9C2CB', 2.4) + F('M40,50 Q52,38 64,46 Q78,38 88,50 Z', '#F3DFB6', 2) + R(8, 78, 86, 12, '#8C939B', 3, 2.2) + E(28, 40, 4, 4, RED, 1.4);
OWN.four3 = () => R(4, 6, 92, 88, '#C98F6B', 6, 2.6) + range(4, (r) => L(`M4,${24 + r * 18} H96`, '#A66F4E', 1.4)) + F('M18,78 V52 Q50,18 82,52 V78 Z', '#4A2E22', 2.6) + F('M22,78 Q34,60 42,70 Q50,56 58,70 Q68,58 78,78 Z', '#F2784B', 1.4) + [[36, 66], [58, 66]].map(([x, y]) => E(x, y, 13, 6, '#D99A4E', 1.8) + L(`M${x - 6},${y - 2} l4,4 M${x},${y - 3} l4,4`, '#8A5522', 1.4)).join('') + R(12, 78, 76, 7, '#8C939B', 1, 2);
OWN.boulangerie3 = () => R(8, 34, 84, 58, '#F3E7CD', 0, 2.4) + F('M4,34 H96 L90,20 H10 Z', '#C9705A', 2.2) + T(50, 31.6, 'BOULANGERIE', 10.6, W1) + R(14, 44, 44, 34, '#CDE9F8', 1, 2) + R(66, 44, 20, 48, WOOD, 1, 2) + R(69, 48, 14, 18, '#CDE9F8', 1, 1.4) + [[24, 62], [36, 60], [48, 62]].map(([x, y]) => rot(x, y, 14, R(-4, -14, 8, 26, '#D99A4E', 4, 1.6) + L('M-3,-6 L3,-9 M-3,1 L3,-2', '#8A5522', 1.2))).join('');
OWN.baguettes3 = () => [[32, -16], [50, 0], [68, 16]].map(([x, a]) => rot(x, 50, a, R(-9, -42, 18, 84, '#D99A4E', 9, 2.4) + range(4, (i) => L(`M-6,${-22 + i * 18} L6,${-31 + i * 18}`, '#8A5522', 2.4)))).join('');
OWN.painusine = () => R(2, 60, 96, 12, '#7A828A', 5, 2.2) + [14, 38, 62, 86].map((x) => E(x, 66, 4, 4, W1, 1.4)).join('') + [[18, 52], [44, 52], [70, 52]].map(([x, y]) => R(x - 11, y - 8, 24, 16, '#D99A4E', 7, 2) + L(`M${x - 5},${y - 5} l5,6 M${x + 3},${y - 5} l5,6`, '#8A5522', 1.6)).join('') + R(58, 8, 34, 30, '#D9DEE2', 3, 2.2) + E(68, 18, 3.4, 3.4, RED, 1.2) + E(80, 18, 3.4, 3.4, '#5FAF5B', 1.2) + L('M75,38 V44', OUT, 3) + R(8, 72, 6, 20, '#7A828A', 0, 1.8) + R(86, 72, 6, 20, '#7A828A', 0, 1.8) + R(6, 14, 40, 24, '#B9C2CB', 3, 2.2) + T(26, 31, '5 000', 12);
module.exports = { OWN, SC, frise3, planquartier, PLACES, barres3 };
