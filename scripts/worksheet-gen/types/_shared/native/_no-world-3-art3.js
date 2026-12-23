/**
 * _no-world-3-art3.js: finds, rock carvings, runes and the other drawings of the history and KRLE pages. Pure functions.
 */
'use strict';
const A = require('./_no-world-3-art.js');
const { R, E, L, F, G, TX, OUT, mark, rot, range, OWN, SC, big } = A;
const W = '#FFFFFF', IRON = '#9AA4AE', DARK = '#6E7780', GOLD = '#E3B341', TRE = '#A8713F';
// finds
OWN.hjelm = () => F('M22,56 Q22,18 50,14 Q78,18 78,56 Z', IRON, 2.8) + L('M50,14 V56 M24,40 Q50,28 76,40', DARK, 4) + F('M22,56 H78 V64 H22 Z', DARK, 2.2) + E(38, 70, 9, 7, W, 3.4) + E(62, 70, 9, 7, W, 3.4) + F('M47,64 H53 L54,82 H46 Z', DARK, 2) + L('M34,58 Q38,62 46,64 M66,58 Q62,62 54,64', OUT, 1.6);
OWN.sverd = () => rot(50, 50, 40, G(-50, -50, 1, F('M46,8 L50,2 L54,8 V66 H46 Z', '#C9D1D8', 2.2) + L('M50,10 V60', DARK, 1.6) + R(34, 66, 32, 6, GOLD, 2, 2.2) + R(46, 72, 8, 14, TRE, 0, 2) + E(50, 91, 8, 6, GOLD, 2.2)));
OWN.kam = () => F('M12,38 Q50,16 88,38 V52 H12 Z', '#EFE3C4', 2.6) + range(16, (i) => R(14 + i * 4.6, 52, 2.8, 26, '#EFE3C4', 0, 1.2)) + [24, 38, 50, 62, 76].map((x) => E(x, 42, 3.4, 3.4, '#C9B48A', 1.4)).join('');
OWN.mjolner = () => E(50, 12, 7, 7, 'none', 3) + R(44, 18, 12, 40, '#C9D1D8', 2, 2.6) + F('M18,56 H82 L88,74 L78,86 H22 L12,74 Z', '#C9D1D8', 2.8) + E(32, 70, 4, 4, W, 1.6) + E(50, 70, 4, 4, W, 1.6) + E(68, 70, 4, 4, W, 1.6) + L('M50,24 V50', DARK, 2);
OWN.ravner = () => [[0, 0, 1], [46, 30, 0.92]].map(([x, y, k]) => G(x, y, k, F('M10,34 Q8,20 20,18 Q26,14 32,20 L42,24 L32,28 Q34,36 30,46 L22,56 L8,64 L12,50 Q8,44 10,34 Z', '#2E3138', 2) + E(27, 22, 1.8, 1.8, W, 0) + L('M14,38 Q20,46 28,42', '#565C68', 1.8) + L('M20,54 v8 M25,51 v9', OUT, 2))).join('');
OWN.gravhaug = () => F('M2,82 Q20,34 50,32 Q80,34 98,82 Z', '#7FB069', 2.6) + [[14, 84], [28, 87], [72, 87], [88, 84]].map(([x, y]) => E(x, y, 6, 4, '#B7BEC4', 1.8)).join('') + L('M30,50 l3,-6 M64,44 l3,-6 M74,58 l3,-6', '#4F7F42', 2);
OWN.runepinne = () => rot(50, 50, -18, G(-50, -50, 1, R(4, 40, 92, 20, '#D9B47E', 4, 2.6) + L('M14,44 V56 M14,46 l6,5 M27,44 V56 M27,50 Q32,49 34,45 M42,44 V56 M38,47 l8,5 M53,44 V56 M53,45 Q60,48 60,56 M68,44 V50 L74,49 V56 M84,56 V44 L79,48 M84,44 l5,4', '#5A3B1E', 1.8)));
OWN.osebergstavn = () => F('M30,96 Q24,60 40,40 Q58,18 74,30 Q84,42 72,50 Q62,54 60,46 Q60,40 66,40 Q58,34 50,48 Q42,64 50,96 Z', TRE, 2.8) + L('M34,88 q8,-6 12,0 M32,76 q8,-6 12,0 M35,64 q7,-6 11,0 M41,52 q6,-5 10,0', '#6B4423', 2) + L('M4,96 Q26,84 50,96 M50,96 Q74,90 96,80', TRE, 5);
OWN.vevstol = () => L('M20,8 V94 M80,8 V94', '#7A5230', 6) + R(14, 12, 72, 8, TRE, 2, 2.2) + range(9, (i) => L(`M${28 + i * 5.5},20 V78`, '#E9DFC8', 2)) + R(26, 20, 48, 26, '#C8423A', 0, 2) + L('M26,28 H74 M26,36 H74', '#F2C6B8', 2) + range(5, (i) => E(30 + i * 10, 82, 4.4, 4.4, '#9AA4AE', 1.6));
// rock carvings: white lines on grey rock
const berg = (s) => R(0, 0, 160, 120, '#EFEADD', 8, 0) + F('M10,24 Q30,4 84,8 Q142,8 152,40 Q158,92 128,108 Q70,122 26,106 Q0,84 10,24 Z', '#A6A9A6', 2.4) + s;
const RIST = '#A83A2C', ri = (d, w = 5) => L(d, RIST, w);
SC['hr-skip'] = () => berg(ri('M36,72 Q80,90 124,72 M36,72 Q26,62 32,48 M124,72 Q134,62 128,48 M42,66 H118 M32,48 l8,-4 M128,48 l-8,-4') + range(7, (i) => ri(`M${54 + i * 9},64 v-14`, 3.4)));
SC['hr-elg'] = () => berg(ri('M44,60 Q70,48 100,56 L112,44 L128,50 M44,60 Q42,72 50,74 L98,74 Q106,68 104,58 M52,74 V94 M62,74 V94 M90,74 V94 M100,72 V94 M112,44 l-4,-9 M116,44 l3,-10', 4.6));
SC['hr-folk'] = () => berg([50, 82, 114].map((x, i) => E(x, 40, 5, 5, RIST, 0) + ri(`M${x},46 V70 M${x},70 l-8,20 M${x},70 l8,20 M${x - 12},${i % 2 ? 44 : 58} L${x},52 L${x + 12},${i % 2 ? 58 : 44}`, 4)).join(''));
SC['hr-sol'] = () => berg(`<circle cx="80" cy="60" r="32" fill="none" stroke="${RIST}" stroke-width="5"/>` + ri('M80,28 V92 M48,60 H112'));
SC['hr-fot'] = () => berg([[58, 0], [96, 8]].map(([x, d]) => `<path d="M${x},${26 + d} Q${x + 14},${28 + d} ${x + 12},${50 + d} Q${x + 8},${62 + d} ${x + 10},${76 + d} Q${x + 8},${88 + d} ${x},${88 + d} Q${x - 9},${88 + d} ${x - 9},${76 + d} Q${x - 6},${62 + d} ${x - 11},${50 + d} Q${x - 12},${28 + d} ${x},${26 + d} Z" fill="none" stroke="${RIST}" stroke-width="4.4"/>` + ri(`M${x - 9},${66 + d} H${x + 9}`, 4)).join(''));
// the rune key and words cut in a plank
const RP = { f: 'M10,2 V34 M10,14 Q20,13 23,4 M10,21 Q24,19 28,9', u: 'M9,34 V2 Q27,10 26,34', r: 'M9,34 V2 L24,9 L10,18 L26,34', k: 'M11,2 V34 M11,20 Q21,17 24,6', h: 'M17,2 V34 M8,11 L26,25 M26,11 L8,25', n: 'M17,2 V34 M9,13 L25,22', i: 'M17,2 V34', a: 'M17,2 V34 M9,22 L25,13', s: 'M10,2 V18 L24,15 V34', t: 'M17,34 V2 L7,13 M17,2 L27,13', b: 'M9,2 V34 M9,2 L23,9 L9,17 L24,26 L9,34', m: 'M17,34 V2 M5,4 Q7,18 17,18 M29,4 Q27,18 17,18', l: 'M11,34 V2 L24,13' };
A.RP = RP; const RK = Object.keys(RP).sort();
big.runer = { vb: [656, 86], tegn: RK, fn: () => R(1, 1, 654, 84, '#FBF3E2', 8, 2) + RK.map((k, i) => `<g transform="translate(${10 + i * 49.5},8)">${L(RP[k], '#5A3B1E', 3.2)}</g>` + TX(27 + i * 49.5, 72, k, 20)).join('') };
big.runeord = { vb: [656, 74], fn: (words) => { const w = (656 - (words.length - 1) * 12) / words.length; return words.map((t, i) => R(1 + i * (w + 12), 1, w - 2, 72, '#D9B47E', 10, 2.4) + mark(20 + i * (w + 12), 37, String(i + 1), undefined, undefined, 13) + [...t].map((k, j) => { if (!RP[k]) throw new Error('no-world-3: no rune for ' + k); return `<g transform="translate(${42 + i * (w + 12) + j * 32},19)">${L(RP[k], '#4A2E15', 3.6)}</g>`; }).join('')).join(''); } };
