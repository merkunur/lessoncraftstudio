/**
 * _nl-world-1-art.js: the small drawings of the Dutch groep 3 pages of oriëntatie op jezelf en de wereld (batch nl-world-1,
 * Daily Teaching System, 2026-12-22). OWN: single things (100 x 100 units), SC: scenes (160 x 120 units, a child is about 66
 * units tall). Pure functions that return markup; the people are person() of _sv-world-k-person.js, all dressed. The big
 * drawings and the tables stand in _nl-world-1-art2.js (nature) and _nl-world-1-art3.js / art4.js (society).
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-1-art.js');
const M = require('./_fr-world-1-art.js');
const { R, E, L, F, G, TX, person, sun, cloud, ball, OUT, f1, table, room, lawn } = A;
const { kid, big, BIG, LOOKS, bubble, UP_R, UP_L, FWD_R, FWD_L, bird } = B;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE, STONE, CREAM, SOIL, SKY, ROAD } = M.C;
const ORANJE = '#F28C28', NLR = '#AE1C28', NLB = '#21468B', SKIN = '#EBB98E';
const rot = (x, y, a, inner) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})">${inner}</g>`;
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const waves = (x, y, n, c = '#FFFFFF', w = 2.4) => L(`M${x},${y} ` + range(n, () => 'q6,-6 12,0 q6,6 12,0 '), c, w);
/** the Dutch flag, lying bands */
const vlag = (x, y, w, h) => R(x, y, w, h / 3, NLR, 0, 0) + R(x, y + h / 3, w, h / 3, '#FFFFFF', 0, 0) + R(x, y + 2 * h / 3, w, h / 3, NLB, 0, 0) + R(x, y, w, h, 'none', 0, 1.6);

const OWN = {
  /* ------------------------------------------------ conifers */
  lariks: () => L('M12,86 Q46,66 88,20', '#A0693C', 5) + [[24, 78], [38, 68], [52, 56], [66, 43], [79, 29]].map(([x, y], i) => range(11, (k) => { const a = -2.9 + k * 0.56 + i * 0.2; return L(`M${x},${y} L${f1(x + Math.cos(a) * 14)},${f1(y + Math.sin(a) * 14)}`, i % 2 ? '#8DBF5A' : '#7DB04C', 1.9); }) + E(x, y, 3.4, 3.4, '#A0693C', 1)).join('') + E(46, 74, 6, 8, '#B98357', 1.6) + L('M41,71 L51,71 M41,76 L51,76', '#7A5230', 1.2),
  naaldspar: () => R(3, 3, 94, 94, '#F5FAF2', 12, 1.6) + L('M50,94 L50,10', '#8A5A34', 6) + range(9, (i) => L(`M47,${18 + i * 9} l-26,-8 M53,${22 + i * 9} l26,-8`, '#2F7D4F', 4)),
  naaldden: () => R(3, 3, 94, 94, '#F5FAF2', 12, 1.6) + L('M50,94 L50,10', '#8A5A34', 6) + [[30, -1], [44, 1], [58, -1], [72, 1], [86, -1]].map(([y, s]) => L(`M${50 + s * 4},${y} L${50 + s * 36},${y - 20} M${50 + s * 4},${y} L${50 + s * 40},${y - 8}`, '#3C8A6A', 3.4) + E(50 + s * 5, y, 4, 3.6, '#8A5A34', 1.2)).join(''),
  naaldlariks: () => R(3, 3, 94, 94, '#F5FAF2', 12, 1.6) + L('M50,94 L50,10', '#A0693C', 6) + [[30, 26], [70, 44], [30, 64], [70, 80]].map(([x, y]) => L(`M50,${y + 4} L${x},${y}`, '#A0693C', 4) + range(13, (k) => { const a = k * Math.PI * 2 / 13; return L(`M${x},${y} L${f1(x + Math.cos(a) * 17)},${f1(y + Math.sin(a) * 15)}`, '#8DBF5A', 2.2); }) + E(x, y, 4, 4, '#A0693C', 1.2)).join(''),
  /* ------------------------------------------------ light */
  vuurtoren: () => R(0, 72, 100, 28, WATER, 0, 0) + waves(6, 88, 3) + F('M26,82 Q40,68 74,82 Z', STONE, 1.8) + F('M40,76 L44,30 L60,30 L64,76 Z', '#FFFFFF', 2) + F('M41.2,64 L42.4,52 L61.6,52 L62.8,64 Z M43.3,42 L44,34 L60,34 L60.7,42 Z', RED, 1.4) + R(40, 26, 24, 5, OUT, 1, 0) + R(45, 14, 14, 12, '#FFF3B8', 1, 1.8) + F('M42,14 L52,5 L62,14 Z', RED, 1.6) + F('M59,17 L98,6 L98,32 L59,23 Z', '#FFE98A', 0) + R(49, 68, 7, 9, OUT, 1, 0),
  fietslamp: () => L('M30,20 L46,20 L46,40', GREY, 6) + L('M30,20 L46,20 L46,40', '#6B747E', 2.6) + F('M34,40 L58,34 L62,72 L34,66 Q26,52 34,40 Z', '#3F4A56', 2.2) + E(62, 53, 7, 20, '#FFFBE0', 2.2) + F('M70,38 L98,26 L98,82 L70,68 Z', '#FFF0A8', 0) + L('M20,20 L30,20', OUT, 8),
  /* ------------------------------------------------ birds */
  roodborst: () => bird({ back: '#9A8468', belly: '#EFE6D6', cap: '#9A8468', wing: '#8A7458', tailc: '#8A7458', tail: 14, thin: true, beak: '#4A4A4A' }).slice(0, -4) + F('M20,38 Q21,26 32,24 Q40,30 38,44 Q36,58 28,62 Q21,54 20,38 Z', '#E8743B', 1.2) + E(29, 30, 2.7, 2.7, '#1E1A18', 0) + E(28.3, 29.3, 0.9, 0.9, '#FFFFFF', 0) + '</g>',
  huismus: () => bird({ back: '#A5744A', belly: '#D9D2C6', cap: '#8E8E8E', bib: '#2B2624', cheek: '#EFEAE0', wing: '#8E5F38', bar: '#FFFFFF', tailc: '#6B4A32', tail: 15, beak: '#3B3734' }),
  grutto: () => L('M40,66 L38,94 M52,66 L52,94 M34,94 L42,94 M48,94 L56,94', '#4A4A4A', 2.6) + F('M34,46 Q50,36 70,46 L94,56 L70,64 Q50,74 36,62 Z', '#9A7B5C', 2) + F('M46,48 Q64,44 84,56 Q66,64 50,60 Z', '#7D6046', 1.4) + F('M34,58 Q26,46 28,32 Q26,20 36,18 Q46,20 44,32 Q42,42 48,50 Z', '#C9743F', 2) + L('M29,26 L2,34', '#E59A6A', 3.6) + L('M12,31 L2,34', '#3B3734', 3.6) + E(35, 25, 2.2, 2.2, '#1E1A18', 0),
  trmens: () => R(4, 4, 92, 92, '#D9C3A0', 10, 2) + F('M50,12 Q66,14 65,36 Q63,48 63,58 L37,58 Q37,48 35,36 Q34,14 50,12 Z M38,64 L62,64 L62,80 Q60,90 50,90 Q40,90 38,80 Z', '#5B4632', 0) + L('M40,24 L60,24 M38,32 L62,32 M38,40 L62,40 M40,48 L60,48 M41,72 L59,72 M42,80 L58,80', '#D9C3A0', 2.6),
  /* ------------------------------------------------ food and drink */
  olie: () => R(43, 6, 14, 10, DG, 2, 1.8) + F('M43,16 L57,16 L58,30 Q68,36 68,48 L68,88 Q68,94 62,94 L38,94 Q32,94 32,88 L32,48 Q32,36 42,30 Z', '#F2D667', 2.2) + R(35, 52, 30, 28, '#FFFFFF', 2, 1.4) + F('M50,56 Q59,66 50,76 Q41,66 50,56 Z', '#E3B32B', 1.4),
  halvarine: () => F('M12,46 L88,46 L80,82 Q79,86 74,86 L26,86 Q21,86 20,82 Z', '#FBE9A6', 2.2) + E(50, 46, 40, 11, '#FFF6CE', 2.2) + F('M30,44 Q44,34 60,42 Q72,46 62,50 Q46,54 30,44 Z', '#F7DE7A', 1.6) + `<g transform="rotate(-28 60 36)">${R(56, 34, 40, 6, '#D8DEE4', 3, 1.6)}</g>`,
  limonade: () => F('M26,16 L74,16 L67,92 L33,92 Z', '#F3FAFD', 0) + F('M28.4,34 L71.6,34 L67,92 L33,92 Z', '#E8636B', 0) + F('M26,16 L74,16 L67,92 L33,92 Z', 'none', 2.4) + L('M58,60 L66,4 L78,2', GOLD, 4) + E(44, 46, 4, 4, '#F7B4B8', 0) + E(52, 66, 3, 3, '#F7B4B8', 0),
  glascola: () => F('M26,12 L74,12 L68,92 L32,92 Z', '#F3FAFD', 0) + F('M27.6,26 L72.4,26 L68,92 L32,92 Z', '#5A2A1C', 0) + F('M27.6,26 L72.4,26 L72,31 L28,31 Z', '#C79A74', 0) + F('M26,12 L74,12 L68,92 L32,92 Z', 'none', 2.4) + E(42, 48, 2.6, 2.6, '#A8705A', 0) + E(56, 60, 2.2, 2.2, '#A8705A', 0) + E(46, 74, 2.4, 2.4, '#A8705A', 0) + E(60, 42, 2, 2, '#A8705A', 0),
  glasappel: () => F('M14,16 L58,16 L53,92 L19,92 Z', '#F3FAFD', 0) + F('M15.4,30 L56.6,30 L53,92 L19,92 Z', '#EDBE55', 0) + F('M14,16 L58,16 L53,92 L19,92 Z', 'none', 2.4) + F('M76,62 C70,56 60,59 60,71 C60,83 68,93 76,90 C84,93 93,83 93,71 C93,59 82,56 76,62 Z', '#D9433B', 2.2) + L('M76,62 Q76,54 80,50', '#6B4429', 2.6) + F('M79,55 Q86,48 92,53 Q86,59 79,55 Z', '#5FA052', 1.4),
  chocomel: () => F('M28,26 L64,26 L64,92 L28,92 Z', '#8A5A3C', 2.2) + F('M64,26 L76,18 L76,84 L64,92 Z', '#6B4429', 2) + F('M28,26 L40,18 L76,18 L64,26 Z', '#A87450', 2) + L('M50,22 L54,4 L64,2', '#FFFFFF', 4) + L('M50,22 L54,4 L64,2', OUT, 1) + E(46, 58, 13, 15, '#FFFFFF', 1.4) + F('M37,54 L55,54 L53,70 L39,70 Z', '#7A4A2C', 1.2) + L('M55,57 q7,4 -1,9', '#7A4A2C', 2.4),
  /* ------------------------------------------------ cress */
  zaadjes: () => F('M14,58 Q50,84 86,58 L80,78 Q50,96 20,78 Z', '#FFFFFF', 2.2) + E(50, 58, 36, 12, '#FDFBF4', 2.2) + [[30, 56], [38, 60], [44, 54], [52, 61], [58, 55], [66, 59], [72, 56], [48, 58], [36, 54], [62, 63]].map(([x, y], i) => rot(x, y, i * 40, E(0, 0, 3.6, 2.4, '#A5623A', 0.9))).join(''),
  watten: () => E(34, 66, 20, 16, '#FFFFFF', 2) + E(64, 68, 22, 17, '#FFFFFF', 2) + E(50, 48, 22, 18, '#FFFFFF', 2) + L('M42,44 q8,-6 14,0 M28,64 q6,-5 11,0 M58,68 q8,-6 14,0', '#C3CDD6', 2.2),
  /* ------------------------------------------------ the nest of the blackbird */
  nest1: () => F('M10,52 Q12,88 50,88 Q88,88 90,52 Z', '#9A6B40', 2.2) + L('M14,60 Q40,74 86,58 M18,70 Q48,84 82,68 M28,80 Q50,88 72,80', '#6B4426', 2.2) + E(50, 52, 40, 13, '#7D5230', 2.2) + [[34, 48], [50, 52], [66, 48]].map(([x, y]) => E(x, y, 9, 11, '#8FC7BE', 1.8) + E(x - 2, y - 3, 1.4, 1.4, '#7A5230', 0) + E(x + 3, y + 2, 1.4, 1.4, '#7A5230', 0)).join(''),
  nest2: () => [[32, 40], [50, 34], [68, 40]].map(([x, y]) => E(x, y + 6, 11, 13, '#C79B86', 1.8) + F(`M${x - 8},${y - 4} L${x},${y - 20} L${x + 8},${y - 4} Q${x},${y + 4} ${x - 8},${y - 4} Z`, '#F5B32E', 1.8) + F(`M${x - 4},${y - 5} L${x},${y - 14} L${x + 4},${y - 5} Z`, '#D9534F', 0) + E(x - 6, y + 3, 1.6, 1.6, OUT, 0) + E(x + 6, y + 3, 1.6, 1.6, OUT, 0)).join('') + F('M10,52 Q12,88 50,88 Q88,88 90,52 Q50,66 10,52 Z', '#9A6B40', 2.2) + L('M14,62 Q40,76 86,60 M20,72 Q48,84 80,70', '#6B4426', 2.2),
  /* ------------------------------------------------ sound */
  liniaal: () => R(2, 56, 54, 12, WOOD, 2, 2.2) + R(8, 68, 7, 28, WOOD, 0, 1.8) + R(44, 68, 7, 28, WOOD, 0, 1.8) + F('M18,47 L96,38 L97,48 L18,57 Z', '#D9A05B', 1.8) + range(9, (i) => L(`M${24 + i * 8},${46.4 - i * 0.92} L${24.3 + i * 8},${(i % 2 ? 49.4 : 51.6) - i * 0.92}`, OUT, 1.2)) + L('M60,38 Q80,34 96,26 M60,62 Q80,64 96,72', GREY, 2.4, ' stroke-dasharray="4 5"') + F('M22,30 Q34,26 42,34 L44,48 L20,51 Z', SKIN, 2),
  schuurpapier: () => F('M12,18 L80,18 L88,30 L88,84 L12,84 Z', '#C98A4B', 2.2) + F('M80,18 L88,30 L78,31 Z', '#F2E3CC', 1.8) + range(70, (i) => E(17 + (i * 37) % 67, 36 + (i * 23) % 45, 1.3, 1.3, i % 2 ? '#7A4A1E' : '#F0C48C', 0)),
  /* ------------------------------------------------ soils, each in its tray */
  gzand: () => F('M8,62 Q30,24 50,26 Q74,30 92,62 Z', '#EBCB86', 2) + range(46, (i) => { const x = 18 + (i * 31) % 64, y = 60 - ((i * 17) % 28) * (1 - Math.abs(x - 50) / 48); return E(x, y, 1.3, 1.3, i % 2 ? '#B98D40' : '#FFF3CF', 0); }) + F('M4,60 L96,60 L88,86 L12,86 Z', '#DCE6EC', 2.2),
  gklei: () => F('M14,62 Q10,40 28,36 Q36,22 56,28 Q82,28 86,48 Q90,58 86,62 Z', '#8C98A3', 2) + L('M26,46 Q38,38 50,44 M56,38 Q70,38 76,48', '#C3CCD4', 3) + rot(34, 26, -8, R(-16, -5, 34, 10, '#7D8994', 5, 1.8)) + F('M4,60 L96,60 L88,86 L12,86 Z', '#DCE6EC', 2.2),
  gveen: () => F('M8,62 Q14,32 34,34 Q50,18 68,32 Q88,34 92,62 Z', '#4A3323', 2) + L('M22,50 l12,-6 M40,38 l4,-14 M56,44 l14,-4 M70,54 l12,-8 M34,56 l12,2 M58,30 l8,-10', '#A0784C', 2.4) + F('M4,60 L96,60 L88,86 L12,86 Z', '#DCE6EC', 2.2),
};
/* numbers of flashes on a card, and the digit that goes with it */
const flits = (n) => () => R(2, 12, 96, 76, '#33425E', 10, 2) + range(n, (i) => { const x = 50 + (i - (n - 1) / 2) * 22; return E(x, 50, 8, 8, '#FFE680', 1.4) + L(`M${x},36 l0,-7 M${x},64 l0,7`, '#FFE680', 2.6); });
for (let n = 1; n <= 4; n++) { OWN['flits' + n] = flits(n); OWN['cijfer' + n] = () => R(14, 14, 72, 72, '#FFFFFF', 14, 2.4) + TX(50, 68, String(n), 52); }
/* a thermometer: the column stands at t degrees */
const therm = (t) => () => { const y = (v) => 70 - (v + 5) * 1.7; let s = ''; for (let v = -5; v <= 30; v += 5) s += L(`M56,${f1(y(v))} L${v % 10 ? 61 : 65},${f1(y(v))}`, OUT, 1.4) + (v % 10 ? '' : TX(77, y(v) + 4, String(v), 12)); return R(41, 4, 16, 74, '#FFFFFF', 8, 2.2) + E(49, 84, 12, 12, '#D8434A', 2.2) + R(45, y(t), 8, 80 - y(t), '#D8434A', 0, 0) + s; };
for (const t of [1, 14, 28]) OWN['therm' + t] = therm(t);
/* the brush on the inside, the outside and the top of the molars; the gum is pink, the cheek and the tongue show the side */
const kies = (x) => F(`M${x - 13},56 Q${x - 15},34 ${x - 8},32 Q${x},38 ${x + 8},32 Q${x + 15},34 ${x + 13},56 Z`, '#FFFFFF', 2);
const onderkaak = () => F('M2,54 L98,54 L98,72 Q50,80 2,72 Z', '#F2A0A6', 1.8);
const borstel = (x, y, a) => rot(x, y, a, R(-12, -5, 24, 10, '#EAF6FC', 1.5, 1.8) + L('M-8,-5 L-8,5 M-3,-5 L-3,5 M2,-5 L2,5 M7,-5 L7,5', '#7EC8E3', 2) + R(-14, -13, 60, 8, BLUE, 4, 1.8));
OWN.poetsboven = () => onderkaak() + kies(22) + kies(50) + kies(78) + borstel(40, 25, 0);
/* seen from the front of the row: cut through one molar, tongue on the left, cheek on the right */
const doorsnede = (kant) => F('M2,96 L2,58 Q4,44 20,46 Q32,48 30,64 L30,96 Z', '#E58A92', 2) + TX(16, 82, 'tong', 11) + F('M98,96 L98,20 Q84,26 86,50 L86,96 Z', '#EBB98E', 2) + `<g transform="rotate(-90 93 60)">${TX(93, 63, 'wang', 11)}</g>` + F('M34,96 L36,70 Q58,62 80,70 L82,96 Z', '#F2A0A6', 1.8) + F('M42,72 Q38,42 44,38 Q58,46 72,38 Q78,42 74,72 Q58,66 42,72 Z', '#FFFFFF', 2.2) + (kant === 'in' ? rot(34, 54, 0, R(-3, -9, 7, 18, '#EAF6FC', 1, 1.6) + R(-9, -34, 7, 46, BLUE, 3, 1.8)) : rot(80, 54, 0, R(-4, -9, 7, 18, '#EAF6FC', 1, 1.6) + R(3, -44, 7, 56, BLUE, 3, 1.8)));
OWN.poetsbinnen = () => doorsnede('in'); OWN.poetsbuiten = () => doorsnede('uit');
/* the bulb in the ground, through the year */
const grond = (sky, more = '') => R(0, 0, 100, 48, sky, 0, 0) + more + R(0, 48, 100, 52, '#A97C52', 0, 0) + L('M0,48 L100,48', '#6B4A30', 3);
const bol = (x, y, s = 1, wortel = false) => G(x, y, s, (wortel ? L('M-7,10 q-4,8 -9,14 M-2,12 q-1,9 -3,16 M3,12 q2,9 4,15 M8,10 q5,7 9,12', '#F7EBD2', 2.4) : '') + F('M0,-17 Q6,-8 12,-2 Q17,8 8,12 L-8,12 Q-17,8 -12,-2 Q-6,-8 0,-17 Z', '#C98A4B', 2) + L('M0,-14 Q-6,0 -4,11 M0,-14 Q6,0 5,11', '#8A5A2C', 1.4));
const bloem = (x, y, s = 1, c = RED) => G(x, y, s, F('M-11,-12 Q-14,8 0,12 Q14,8 11,-12 L5,-4 L0,-15 L-5,-4 Z', c, 2) + L('M0,-14 L0,10', '#A83A38', 1.4));
const blad = (x, y, h) => F(`M${x},${y} Q${x - 16},${y - h * 0.5} ${x - 10},${y - h} Q${x},${y - h * 0.5} ${x},${y} Z M${x},${y} Q${x + 17},${y - h * 0.4} ${x + 13},${y - h * 0.86} Q${x + 2},${y - h * 0.4} ${x},${y} Z`, GREEN, 1.8);
const schep = () => rot(74, 34, 24, L('M0,-32 L0,6', WOOD, 5) + F('M-9,4 L9,4 L8,18 Q0,28 -8,18 Z', '#C3CCD4', 2));
OWN.tulp1 = () => grond('#F6E3C8', [[14, 20], [30, 12], [44, 30]].map(([x, y]) => E(x, y, 5, 3, '#D9803A', 1)).join('')) + F('M34,48 L40,78 L62,78 L68,48 Z', '#7D5636', 1.6) + bol(51, 66, 0.95) + schep();
OWN.tulp2 = () => grond('#DCE7F0', [[12, 12], [30, 24], [52, 10], [70, 26], [88, 14]].map(([x, y]) => E(x, y, 3, 3, '#FFFFFF', 0.8)).join('')) + F('M0,48 L0,42 Q26,36 50,42 Q76,36 100,42 L100,48 Z', '#FFFFFF', 1.4) + bol(50, 70, 0.95, true);
OWN.tulp3 = () => grond('#E4F2FA', cloud(76, 16, 0.6)) + blad(50, 54, 30) + bol(50, 70, 0.9, true);
OWN.tulp4 = () => grond('#D8EEFB', sun(84, 16, 7)) + L('M50,54 L50,30', '#4C9A48', 4.4) + blad(50, 54, 26) + bloem(50, 24, 0.8) + bol(50, 70, 0.9, true);
OWN.tulp5 = () => grond('#D8EEFB', sun(18, 18, 8)) + F('M10,92 L16,60 L56,60 L62,92 Z', WOOD, 2) + L('M13,76 L59,76', '#7A5230', 1.8) + bol(26, 56, 0.66) + bol(44, 55, 0.66) + bol(35, 47, 0.66) + rot(80, 44, 10, L('M0,-30 L0,8', WOOD, 4.6) + L('M-9,8 L9,8 M-8,8 L-8,24 M0,8 L0,24 M8,8 L8,24', '#7C8A96', 3.4));
/* three trays of the cress experiment: only what they get is drawn */
const bak = () => F('M18,60 L82,60 L76,86 L24,86 Z', '#FFFFFF', 2.2) + E(50, 60, 32, 8, '#F2F5F7', 1.8) + [[34, 59], [42, 62], [50, 58], [58, 62], [66, 59]].map(([x, y]) => E(x, y, 2.4, 1.7, '#A5623A', 0.8)).join('');
const druppel = (x, y, s = 1) => G(x, y, s, F('M0,-9 Q8,2 5,7 Q0,12 -5,7 Q-8,2 0,-9 Z', '#5BA7DB', 1.4));
const weg = (x, y) => L(`M${x - 13},${y - 13} L${x + 13},${y + 13} M${x + 13},${y - 13} L${x - 13},${y + 13}`, RED, 5);
OWN.bakA = () => bak() + sun(76, 22, 9) + druppel(26, 24, 1.3) + druppel(42, 32, 1);
OWN.bakB = () => bak() + sun(76, 22, 9) + druppel(28, 28, 1.6) + weg(28, 27);
OWN.bakC = () => R(4, 4, 92, 92, '#55606E', 4, 2.4) + bak() + druppel(34, 26, 1.3) + druppel(52, 32, 1) + E(80, 50, 3, 3, GOLD, 1.2);
/* rice on a bowl */
const kom = (o = {}) => F('M16,52 L84,52 Q82,88 60,90 L40,90 Q18,88 16,52 Z', '#7FB2C8', 2.2) + (o.folie ? E(50, 52, 35, 9, '#EFF7FB', 2) + L('M15,54 Q50,68 85,54', RED, 2.6) : E(50, 52, 34, 9, '#5D94AC', 2)) + (o.rijst || []).map(([x, y]) => rot(x, y, (x * 37) % 180, E(0, 0, 3.6, 1.7, '#FFFDF4', 1))).join('');
const plat = [[34, 50], [42, 54], [50, 49], [58, 54], [66, 50], [46, 51], [56, 50]];
const blik = () => rot(82, 24, -20, R(-15, -12, 30, 24, '#B9C4CE', 3, 2)) + rot(60, 14, 60, L('M-10,0 L12,0', WOOD, 5)) + L('M58,28 q-6,5 -4,12 M50,24 q-8,7 -6,17', CORAL, 2.6);
OWN.kom1 = () => kom() + rot(50, 26, -5, R(-36, -7, 72, 13, '#EAF4FA', 2, 1.8)) + L('M30,36 L30,44 M70,34 L70,43', CORAL, 2.8);
OWN.kom2 = () => kom({ folie: true, rijst: plat }) + rot(62, 16, -24, L('M4,-2 L34,-10', OUT, 6) + L('M4,-2 L34,-10', '#C5CCD3', 3) + E(-6, 1, 13, 8, '#C5CCD3', 2) + E(-6, -1, 9, 4.4, '#FFFDF4', 1)) + [[52, 32], [57, 37], [50, 41]].map(([x, y]) => E(x, y, 3, 1.6, '#FFFDF4', 1)).join('');
OWN.kom3 = () => kom({ folie: true, rijst: plat }) + blik();
OWN.kom4 = () => kom({ folie: true, rijst: [[30, 40], [40, 28], [48, 42], [54, 30], [62, 38], [70, 44], [44, 20]] }) + L('M30,47 l0,-3 M48,49 l0,-3 M62,46 l0,-3', GREY, 1.8);
/* the string telephone */
const beker = (x, y, a = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + F('M-14,-18 L14,-18 L10,18 L-10,18 Z', '#F6D37A', 2) + L('M-12.6,-6 L12.6,-6', CORAL, 3) + '</g>';
OWN.beker1 = () => beker(32, 60, 180, 1.35) + beker(74, 64, 180, 1.1) + L('M32,34 L32,10', GREY, 3.4) + E(32, 8, 5, 5, RED, 1.6) + E(32, 36, 2.6, 2.6, OUT, 0);
OWN.beker2 = () => beker(46, 60, 180, 1.5) + L('M46,34 Q44,16 58,14 Q74,12 80,28 Q86,48 78,62', '#D9534F', 3) + E(46, 34, 2.6, 2.6, OUT, 0) + L('M46,34 L46,72', '#D9534F', 2.4, ' stroke-dasharray="3 4"');
OWN.beker3 = () => F('M22,20 L78,20 L70,88 L30,88 Z', '#FFF6DC', 2.2) + E(50, 20, 28, 7, '#F6D37A', 2.2) + E(50, 88, 20, 4, '#F6D37A', 1.6) + L('M50,88 L50,70', '#D9534F', 3) + L('M50,70 q-12,-10 0,-14 q12,4 0,14 M50,70 q-7,4 -10,10 M50,70 q7,4 10,8', '#D9534F', 3) + L('M50,88 L50,99', '#D9534F', 3);
OWN.beker4 = () => L('M26,40 L74,40', '#D9534F', 3) + beker(20, 40, -90, 0.7) + beker(80, 40, 90, 0.7) + G(0, 0, 1, E(8, 40, 0, 0, OUT, 0)) + person({ age: 'child', ...LOOKS[0], x: 12, y: 98, s: 0.86, turn: 1, mood: 'open', toR: [18, 46] }).svg + person({ age: 'child', ...LOOKS[2], x: 88, y: 98, s: 0.86, turn: -1, toL: [82, 46] }).svg;
const telefoon = (path, hand) => { const y = 52; return beker(16, y, 90, 0.9) + beker(84, y, -90, 0.9) + L(path, '#D9534F', 3) + (hand || ''); };
OWN.touwstrak = () => telefoon('M32,52 L68,52'); OWN.touwslap = () => telefoon('M32,52 Q50,96 68,52');
OWN.touwvast = () => telefoon('M32,52 L68,52', F('M42,14 L58,14 L60,42 Q62,60 50,62 Q38,60 40,42 Z', SKIN, 2) + L('M40,46 L56,46 M40,52 L56,52', '#B98357', 1.6) + R(40, 4, 20, 14, BLUE, 1, 1.8));

/* ================================================================ scenes */
const SC = {
  proeven: () => lawn() + G(62, 108, 2.4, F('M-5,0 L-4,-20 L6,-20 L7,0 Z', '#F4E9D2', 0.8) + F('M-19,-18 Q-17,-38 1,-38 Q6,-38 9,-35 Q6,-32 10,-30 Q8,-26 13,-25 Q12,-20 17,-18 Z', RED, 0.9) + E(-6, -27, 3, 3, '#FFFFFF', 0) + E(2, -31, 2.4, 2.4, '#FFFFFF', 0) + E(4, -22, 2, 2, '#FFFFFF', 0)) + [[118, 104, 1], [136, 110, 0.7]].map(([x, y, s]) => G(x, y, s, F('M-4,0 L-3,-16 L5,-16 L6,0 Z', '#F4E9D2', 1.6) + F('M-16,-14 Q-14,-32 1,-32 Q16,-32 18,-14 Z', RED, 1.8) + E(-5, -22, 2.6, 2.6, '#FFFFFF', 0) + E(7, -21, 2.6, 2.6, '#FFFFFF', 0))).join(''),
  trappen: (v) => lawn() + kid(v, 56, { s: 1.2, y: 114, turn: 1, mood: 'open', rl: [12, 6, 28, 4], lean: -8 }) + rot(110, 98, 50, F('M-5,0 L-4,-20 L6,-20 L7,0 Z', '#F4E9D2', 1.6) + F('M-19,-18 Q-17,-38 1,-38 Q19,-38 21,-18 Z', RED, 1.8) + E(-6, -27, 3, 3, '#FFFFFF', 0) + E(8, -26, 3, 3, '#FFFFFF', 0)) + L('M96,80 l-7,-6 M94,92 l-9,0', OUT, 2.2),
  sloot: () => R(0, 0, 160, 44, SKY, 0, 0) + cloud(36, 18, 0.7) + cloud(122, 14, 0.5) + R(0, 40, 160, 80, '#9CCB7C', 0, 0) + F('M74,40 L84,40 L112,120 L46,120 Z', WATER, 1.6) + waves(66, 96, 1, '#FFFFFF', 2) + waves(72, 72, 1, '#FFFFFF', 1.6) + [[52, 106], [57, 90], [106, 108], [100, 90], [63, 70], [94, 70]].map(([x, y]) => L(`M${x},${y} l-2,-14 M${x + 3},${y} l1,-16`, DG, 2)).join('') + G(26, 74, 0.5, E(0, 0, 24, 15, '#FFFFFF', 2.6) + E(-6, -3, 8, 6, OUT, 0) + E(10, 4, 6, 5, OUT, 0) + E(-28, -8, 9, 8, '#FFFFFF', 2.6) + L('M-14,12 L-14,30 M-4,14 L-4,30 M8,14 L8,30 M16,12 L16,30', OUT, 4)) + G(136, 66, 0.4, E(0, 0, 24, 15, '#FFFFFF', 2.8) + E(4, -2, 9, 7, OUT, 0) + E(28, -8, 9, 8, '#FFFFFF', 2.8) + L('M-14,12 L-14,30 M-4,14 L-4,30 M8,14 L8,30 M16,12 L16,30', OUT, 4.4)),
  rivier: () => R(0, 0, 160, 36, SKY, 0, 0) + cloud(120, 14, 0.6) + R(0, 34, 160, 86, '#9CCB7C', 0, 0) + F('M0,46 Q60,40 160,50 L160,104 Q70,112 0,96 Z', WATER, 1.6) + waves(12, 92, 2) + waves(100, 62, 2) + G(84, 72, 1, F('M-52,0 L50,0 L58,-8 L62,-8 L52,14 L-46,14 Z', '#3F4A56', 2) + R(-44, -8, 66, 8, '#C98A4B', 0, 1.6) + R(26, -22, 20, 22, '#FFFFFF', 1, 1.8) + R(29, -18, 14, 7, '#CDE9F8', 0, 1.2) + L('M-50,4 L52,4', '#FFFFFF', 1.6)) + G(18, 44, 0.5, M.tree(0, 0, 0.9)) + G(140, 48, 0.5, M.tree(0, 0, 1)) + F('M40,42 L40,32 L50,25 L60,32 L60,42 Z', '#F4E8D0', 1.4) + F('M37,33 L50,22 L63,33 Z', '#C0504D', 1.4),
};
const D = { OWN, SC, rot, range, waves, vlag, bol, bloem, blad, druppel, C: { ...M.C, ORANJE, NLR, NLB, SKIN } };
module.exports = D;
for (const f of ['./_nl-world-1-art2.js', './_nl-world-1-art3.js', './_nl-world-1-art4.js']) { let m; try { m = require.resolve(f); } catch { m = null; } if (m) Object.assign(D, require(f)); }
