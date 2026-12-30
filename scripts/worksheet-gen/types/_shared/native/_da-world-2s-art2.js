/**
 * _da-world-2s-art2.js: own drawings of the Danish 2. klasse pages, part 1: the board of votes, the year wheel, the line of time, notes and
 * plain things; added to _da-world-2s-art.js.
 */
'use strict';
const D = require('./_da-world-2s-art.js');
const { NO } = D;
const { rot, win, hus, tree, flower, kid, big, A } = NO;
const { R, E, L, F, G, TX, f1, sun, cloud, spruce, room, OUT } = A;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, DW, GREY, WATER, SNOW, BLUE, NIGHT, DR } = D.C;
const { OWN, SC } = D.mine;

/** votes as strokes, every fifth stroke lies across the four before it */
const streger = (x, y, n) => { let o = ''; for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), k = i % 5, x0 = x + g * 66; o += k < 4 ? L(`M${x0 + k * 11},${y - 15} L${x0 + k * 11 - 2},${y + 15}`, '#FFF7E3', 4) : L(`M${x0 - 9},${y + 11} L${x0 + 42},${y - 11}`, '#F6D36B', 4); } return o; };
/** Danish words in a drawing: TM in the middle of x, TS from x on */
const TM = (x, y, t, z = 12, c = OUT, an = 'middle') => `<text data-da="1" x="${x}" y="${y}" text-anchor="${an}" font-family="'Baloo 2',cursive" font-weight="700" font-size="${z}" fill="${c}">${t}</text>`, TS = (x, y, t, z, c) => TM(x, y, t, z, c, 'start');
D.TM = TM; D.TS = TS;
D.stemmer = (a, na, b, nb) => R(2, 2, 656, 124, '#2F5D50', 8, 3) + L('M14,64 L646,64', '#5F8A7C', 2) + [[a, na, 34], [b, nb, 94]].map(([t, n, y]) => TS(26, y + 8, t, 24, '#FFFFFF') + streger(300, y, n)).join('');

/* ---------------------------------------------------------------- the street: a cyclist from behind, so right is right */
const gade = () => R(0, 0, 160, 120, '#DCEFF8', 0, 0) + hus(4, 58, 34, 34, '#F2D7A0', '#B5543F', 13) + win(12, 34) + win(25, 34) + hus(118, 58, 36, 30, '#E9B9A0', '#5A5F66', 13) + win(127, 38) + win(140, 38) + F('M0,58 L160,58 L160,120 L0,120 Z', '#A9CF93', 0) + F('M40,58 L78,58 L70,120 L-20,120 Z', '#8A95A0', 1.4) + F('M80,58 L100,58 L124,120 L72,120 Z', '#6E8FB5', 1.6) + F('M102,58 L118,58 L166,120 L126,120 Z', '#CFC9BE', 1.4) + L('M56,64 L50,78 M46,88 L38,108', '#FFFFFF', 3);
const bagfra = (x, y, v, o) => R(x - 13, y - 41, 26, 4, '#3F4A56', 2, 1.2) + kid(v, x, { y: y - 8, s: 1.05, back: true, helmet: 'blue', ...o }) + R(x - 3.4, y - 30, 6.8, 32, '#33302B', 3.4, 0) + L(`M${x},${y - 28} L${x},${y}`, '#8A95A0', 1.4) + E(x, y - 34, 3.4, 3, RED, 1.2) + L(`M${x - 10},${y - 6} L${x + 10},${y - 6}`, OUT, 3);
Object.assign(SC, {
  tegnh: () => gade() + bagfra(97, 116, 1, { ra: [10, 1, 23, 0] }),
  tegnv: () => gade() + bagfra(97, 116, 1, { la: [-10, 1, -23, 0] }),
  tegns: () => gade() + bagfra(97, 116, 1, { ra: [12, -5, 15, -25] }),
  ligeud: () => gade() + bagfra(97, 116, 1, { ra: [4, 7, 7, 13], la: [-4, 7, -7, 13] }),
});
/** the big left turn, seen from above: 1 straight over, 2 stop at the corner, 3 over to the left */
D.sving = (nr = true) => R(0, 0, 330, 190, '#A9CF93', 0, 0) + R(120, 0, 90, 190, '#8A95A0', 0, 0) + R(0, 50, 330, 90, '#8A95A0', 0, 0) + L('M165,0 L165,42 M165,148 L165,190 M0,95 L112,95 M218,95 L330,95', '#FFFFFF', 3, ' stroke-dasharray="10 8"') + [128, 140, 152, 164, 176, 188, 200].map((x) => R(x - 3, 142, 6, 12, '#FFFFFF', 0, 0) + R(x - 3, 36, 6, 12, '#FFFFFF', 0, 0)).join('')
  + L('M199,184 L199,66', '#2B6CB0', 5) + F('M199,56 L191,70 L207,70 Z', '#2B6CB0', 0) + L('M186,60 L66,60', '#2B6CB0', 5) + F('M54,60 L70,52 L70,68 Z', '#2B6CB0', 0) + (nr ? [[199, 168, 1], [199, 58, 2], [96, 60, 3]].map(([x, y, n]) => E(x, y, 11, 11, '#FFFFFF', 2) + TX(x, y + 5.6, n, 16)).join('') : '') + hus(12, 40, 44, 26, '#F2D7A0', '#B5543F', 10) + hus(266, 182, 46, 26, '#E9B9A0', '#5A5F66', 10) + tree(82, 38, 0.8) + tree(248, 180, 0.8) + tree(300, 44, 0.8);

/* ---------------------------------------------------------------- first aid in four steps: story a the climbing frame, story b the bicycle */
const plads = () => R(0, 0, 160, 120, '#DCEFF8', 0, 0) + F('M0,74 Q40,68 80,72 T160,70 L160,120 L0,120 Z', '#A9CF93', 0);
const stativ = (x = 30) => L(`M${x - 22},84 L${x - 12},22 L${x + 12},22 L${x + 22},84 M${x - 12},22 L${x + 12},22 M${x - 15},40 L${x + 15},40 M${x - 18},58 L${x + 18},58`, DW, 4.4);
const cykel = (x, y, s = 1, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + [-17, 17].map((d) => E(d, -11, 11, 11, 'none', 3) + E(d, -11, 1.6, 1.6, OUT, 0)).join('') + L('M-17,-11 L-6,-27 L11,-27 L17,-11 M-6,-27 L0,-11 L-17,-11 M0,-11 L11,-27 M-6,-27 L-8,-32 M11,-27 L9,-35 L15,-36', RED, 3) + L('M-13,-33 L-3,-33', OUT, 4) + '</g>';
const ligger = (v, x, y, o = {}) => `<g transform="translate(${x} ${y}) rotate(-90)">` + kid(v, 0, { y: 0, eyes: 'closed', mood: 'calm', ...o }) + '</g>';
const bag = (st) => plads() + (st === 'b' ? cykel(30, 86, 1, 0) : stativ());
const taeppe = (x, y) => F(`M${x - 40},${y - 15} Q${x - 18},${y - 20} ${x + 4},${y - 15} L${x + 4},${y + 9} L${x - 42},${y + 9} Z`, CORAL, 1.8) + L(`M${x - 30},${y - 16} L${x - 31},${y + 8} M${x - 14},${y - 17} L${x - 14},${y + 8}`, '#FBE3C8', 2.4);
for (const [st, off, hj] of [['a', 0, 3], ['b', 4, 5]]) {
  SC['fald' + st] = () => bag(st) + (st === 'a' ? L('M50,36 q9,9 8,20 M60,32 q9,9 9,20', CORAL, 2.6) : L('M54,84 l8,4 M56,76 l9,1', CORAL, 2.6)) + ligger(off, 80, 100, { eyes: 'closed' });
  SC['fa1' + st] = () => bag(st) + ligger(off, 76, 102) + kid(hj, 128, { y: 104, mood: 'open', la: [-9, 3, -20, -2], ra: [9, -6, 14, -20] }) + F('M78,20 L106,20 L106,38 L112,46 L98,38 L78,38 Z', '#FFFFFF', 1.6) + L('M83,26 L101,26 M83,32 L95,32', RED, 2.4);
  SC['fa2' + st] = () => bag(st) + kid(hj, 92, { y: 97, lean: -24, mood: 'open', toL: [66, 92], toR: [74, 96] }) + ligger(off, 98, 105) + F('M112,16 L140,16 L140,36 L126,36 L116,46 L118,36 L112,36 Z', '#FFFFFF', 1.6) + TX(126, 32, '?', 18, RED);
  SC['fa3' + st] = () => plads() + big(st === 'a' ? 1 : 3, 108, { y: 114, toR: [119, 46], mood: 'open' }) + R(116, 38, 7, 14, '#33302B', 2, 1.2) + kid(hj, 62, { y: 114, mood: 'open', ra: [9, -2, 20, -6] }) + F('M8,14 L56,14 L56,38 L44,38 L48,46 L36,38 L8,38 Z', '#FFFFFF', 1.8) + TX(32, 33, '1-1-2', 16, DR);
  SC['fa4' + st] = () => bag(st) + kid(hj, 22, { y: 112, mood: 'smile' }) + big(st === 'a' ? 1 : 3, 124, { y: 104, lean: -14, toL: [88, 88] }) + ligger(off, 112, 104, { eyes: undefined, mood: 'smile' }) + taeppe(108, 104) + F('M84,22 q-6,-7 -11,-1 q-3,6 11,14 q14,-8 11,-14 q-5,-6 -11,1 Z', CORAL, 1.6);
}

/* ---------------------------------------------------------------- the fire drill of the school */
const doer = (x, y, ab) => (ab ? R(x, y - 10, 26, 68, '#BFE3F5', 0, 2) + F(`M${x + 26},${y - 10} L${x + 40},${y - 3} L${x + 40},${y + 64} L${x + 26},${y + 58} Z`, WOOD, 2) : R(x, y - 10, 26, 68, WOOD, 0, 2) + E(x + 21, y + 31, 1.9, 1.9, GOLD, 1)), klasse = () => room('#FBF1DF', '#E3C9A2') + R(12, 14, 50, 26, '#2F5D50', 2, 2) + L('M18,24 l18,0 M18,31 l28,0', '#DDEBDF', 2);
Object.assign(SC, {
  br1: () => klasse() + R(84, 12, 20, 20, RED, 3, 1.8) + E(94, 22, 6, 6, '#FFFFFF', 1.4) + L('M108,14 q6,8 0,16 M114,10 q9,12 0,24 M80,14 q-6,8 0,16', RED, 2.6) + [26, 66, 106].map((x, i) => kid([0, 3, 6][i], x, { y: 104, mood: 'open' }) + R(x - 15, 82, 30, 5, WOOD, 1, 1.4) + L(`M${x - 12},87 L${x - 12},108 M${x + 12},87 L${x + 12},108`, OUT, 2.4)).join(''),
  br2: () => klasse() + doer(118, 38, true) + big(2, 104, { y: 110, ra: [8, 2, 18, -3] }) + [76, 50, 24].map((x, i) => kid([1, 4, 5][i], x, { y: 112, ra: [5, 6, 11, 9] })).join(''),
  br3: () => klasse() + doer(96, 38, false) + big(2, 78, { y: 110, toR: [115, 70] }) + L('M126,60 L136,60 M127,68 L138,71', CORAL, 2.6),
  br4: () => plads() + hus(4, 70, 52, 36, '#E9B9A0', '#B5543F', 14) + [10, 24, 38].map((x) => win(x, 44)).join('') + L('M146,112 L146,52', '#6E7A85', 4) + R(131, 24, 30, 30, '#1F8A4C', 3, 1.8) + G(146, 39, 1, [[-1, 0, 0]].map(() => E(-5, -3, 2.4, 2.4, '#FFFFFF', 0) + E(5, -3, 2.4, 2.4, '#FFFFFF', 0) + E(0, 2, 2.6, 2.6, '#FFFFFF', 0) + L('M-5,1 L-5,7 M5,1 L5,7 M0,6 L0,11', '#FFFFFF', 3) + L('M-12,-12 L-8,-8 M12,-12 L8,-8 M-12,12 L-8,8 M12,12 L8,8', '#FFFFFF', 2)).join('')) + big(2, 118, { y: 114, la: [-7, 1, -17, -3] }) + [90, 64, 38].map((x, i) => kid([1, 4, 5][i], x, { y: 114 })).join(''),
});
