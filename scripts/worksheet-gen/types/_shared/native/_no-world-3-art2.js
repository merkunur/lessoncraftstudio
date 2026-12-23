/**
 * _no-world-3-art2.js: maps of Norway with the 15 counties (outlines: Kartverket, CC BY 4.0), towns and landscapes, and the
 * drawings of the society pages: landscapes, runes, a wall of three layers, the sledge of taxes. Pure functions.
 */
'use strict';
const A = require('./_no-world-3-art.js');
const GEO = require('../../../data/sach/no-world-3-geo.js');
const { R, E, L, F, G, TX, OUT, mark, range, OWN, SC, big } = A;
const HAV = '#D8ECF6', LAND = '#F4EFD9', KANT = '#6F6A5E', W = '#FFFFFF';
const FN = Object.keys(GEO.fylker);
/** where the mark of a county sits: [x, y] of the letter, and the point it shows when the county is small */
const PL = { Østfold: [212, 478], Akershus: [212, 414], Oslo: [212, 446], Innlandet: [124, 380], Buskerud: [92, 424], Vestfold: [146, 502], Telemark: [78, 455], Agder: [58, 486], Rogaland: [34, 464], Vestland: [50, 394], 'Møre og Romsdal': [84, 340], Trøndelag: [150, 300], Nordland: [160, 160], Troms: [282, 92], Finnmark: [352, 62] };
const PEK = { Østfold: [136, 466], Akershus: [140, 433], Oslo: [126, 440], Vestfold: [112, 466], Nordland: [206, 186] };
const nord = (x, y) => L(`M${x},${y + 22} V${y - 8}`, OUT, 2.4) + F(`M${x},${y - 18} L${x - 7},${y - 4} H${x + 7} Z`, OUT, 0) + TX(x, y + 38, 'N', 15);
const kart = (farge = {}, s = 1) => R(0, 0, 431, 520, HAV, 8, 0) + FN.map((n) => `<path d="${GEO.fylker[n]}" fill="${farge[n] || LAND}" stroke="${KANT}" stroke-width="${1.1 * s}" stroke-linejoin="round"/>`).join('') + TX(424, 512, 'Kart: Kartverket', 10, '#6B6558').replace('text-anchor="middle"', 'text-anchor="end"');
const FF = ['#FBE3B8', '#CFE6BF', '#F6D0C4', '#CFE0F2', '#E6D7EE'];
const FARGE = { Østfold: 0, Akershus: 1, Oslo: 2, Innlandet: 0, Buskerud: 2, Vestfold: 1, Telemark: 0, Agder: 1, Rogaland: 2, Vestland: 3, 'Møre og Romsdal': 1, Trøndelag: 2, Nordland: 0, Troms: 1, Finnmark: 2 };
/** the counties: at = { county: number } */
big.fylker = { vb: [431, 520], navn: FN, fn: (at = {}, farger = true) => kart(farger ? Object.fromEntries(FN.map((n) => [n, FF[FARGE[n]]])) : {}) + Object.keys(at).map((n) => mark(PL[n][0], PL[n][1], at[n], ...(PEK[n] || [undefined, undefined]), 11)).join('') + nord(40, 60) };
/** towns as dots; at = { town: letter }; places with a mark beside the dot */
const BY = { Oslo: [196, 440], Bergen: [60, 366], Trondheim: [92, 286], Stavanger: [60, 490], Kristiansand: [104, 506], Tromsø: [226, 50], Drammen: [176, 484], Bodø: [150, 150], Vadsø: [404, 84], Hamar: [180, 392], Molde: [40, 306], Steinkjer: [196, 276] };
big.byer = { vb: [431, 520], fn: (at = {}, size = {}) => kart() + Object.keys(at).map((n) => { const [x, y] = GEO.pt[n], [a, b] = BY[n]; return E(x, y, size[n] || 4, size[n] || 4, '#C8423A', 1.6) + mark(a, b, at[n], x, y, 11); }).join('') + nord(40, 60) };
/** landscapes on the map */
const LS = { Sognefjorden: [20, 352], Jotunheimen: [130, 352], Finnmarksvidda: [352, 120], Finnskogen: [200, 404], Lofoten: [140, 130], Jæren: [60, 498] };
big.landskap = { vb: [431, 520], fn: (at = {}) => kart() + Object.keys(at).map((n) => mark(LS[n][0], LS[n][1], at[n], GEO.pt[n][0], GEO.pt[n][1], 11)).join('') + nord(40, 60) };
/** the way of Olav, and places of history: at = { place: letter } */
const HS = { Alta: [306, 24], Stiklestad: [196, 282], Eidsvoll: [190, 410], Oseberg: [176, 484] };
big.steder = { vb: [431, 520], fn: (at = {}) => kart() + Object.keys(at).map((n) => mark(HS[n][0], HS[n][1], at[n], GEO.pt[n][0], GEO.pt[n][1], 11)).join('') + nord(40, 60) };
A.NABO = { Oslo: ['Akershus', 'Buskerud', 'Innlandet'].slice(0, 2) };

// six landscapes, 160 x 120
const himmel = '#CFE7F5', gran = (x, y, k) => G(x, y, k, F('M0,-24 L8,-9 H4 L10,2 H-10 L-4,-9 H-8 Z', '#3F7F52', 1.4) + R(-1.6, 2, 3.2, 4, '#7A5230', 0, 1));
SC['ls-fjord'] = () => R(0, 0, 160, 120, himmel, 8, 0) + F('M0,20 L22,8 L44,34 L62,70 L70,92 L0,104 Z', '#7C9A73', 1.8) + F('M160,14 L134,4 L112,36 L98,68 L88,92 L160,106 Z', '#6B8A66', 1.8) + F('M12,14 L22,8 L32,20 L24,18 L18,22 Z M124,16 L134,4 L146,9 L138,15 Z', W, 1) + F('M62,70 L98,68 L88,92 L160,106 V120 H0 V104 L70,92 Z', '#5E9CC7', 1.8) + L('M112,36 L106,58', W, 2.4) + F('M66,104 H94 L90,111 H70 Z', W, 1.6) + R(74, 97, 12, 7, W, 1, 1.4) + L('M30,112 h14 M110,114 h16', W, 1.8);
SC['ls-fjell'] = () => R(0, 0, 160, 120, himmel, 8, 0) + F('M-2,96 L34,34 L54,60 L86,12 L118,58 L134,42 L162,88 V120 H-2 Z', '#8A94A0', 1.8) + F('M34,34 L45,49 L37,54 L31,48 L24,52 Z M86,12 L104,38 L94,48 L86,38 L76,46 L68,40 Z M134,42 L145,59 L135,58 L126,51 Z', W, 1.4) + F('M-2,98 Q40,86 80,98 T162,94 V120 H-2 Z', '#A9AE8E', 1.6) + [[20, 108], [58, 112], [120, 107], [144, 113]].map(([x, y]) => E(x, y, 7, 4, '#B9BEC4', 1.2)).join('');
SC['ls-vidde'] = () => R(0, 0, 160, 120, himmel, 8, 0) + F('M0,56 Q40,46 84,54 T160,50 V120 H0 Z', '#B9A66B', 1.8) + F('M0,74 Q50,66 100,74 T160,70 V120 H0 Z', '#A58F52', 0) + E(108, 88, 26, 6, '#6FA9CF', 1.4) + E(36, 98, 18, 4.5, '#6FA9CF', 1.4) + [[14, 80], [56, 84], [70, 104], [136, 106], [148, 82]].map(([x, y]) => L(`M${x},${y} l-4,-8 M${x},${y} l0,-10 M${x},${y} l4,-8`, '#6E7F42', 2)).join('') + [[24, 20], [96, 26]].map(([x, y]) => E(x, y, 14, 4, W, 0)).join('');
SC['ls-skog'] = () => R(0, 0, 160, 120, himmel, 8, 0) + F('M0,58 Q40,44 82,56 T160,50 V120 H0 Z', '#8DB37A', 1.6) + range(9, (i) => gran(8 + i * 18, 72 + (i % 2) * 4, 1)) + range(8, (i) => gran(16 + i * 18.5, 92 + (i % 2) * 3, 1.25)) + range(7, (i) => gran(8 + i * 24, 114, 1.5));
SC['ls-kyst'] = () => R(0, 0, 160, 120, himmel, 8, 0) + F('M0,60 L18,30 L34,52 L50,26 L74,60 Z', '#7F8E93', 1.6) + R(0, 60, 160, 60, '#5E9CC7', 0, 0) + [[96, 66, 16, 5], [132, 74, 20, 6], [30, 84, 18, 6], [82, 102, 24, 7], [146, 104, 14, 5]].map(([x, y, a, b]) => E(x, y, a, b, '#9DAE84', 1.4)).join('') + F('M20,70 L20,58 L28,50 L36,58 V70 Z', '#C8423A', 1.6) + F('M40,72 L40,61 L47,54 L54,61 V72 Z', '#C8423A', 1.6) + L('M22,70 v8 M34,70 v8 M42,72 v8 M52,72 v8', OUT, 1.8) + F('M104,90 H128 L124,96 H108 Z', W, 1.4) + L('M114,90 v-9', OUT, 1.6);
SC['ls-jorde'] = () => R(0, 0, 160, 120, himmel, 8, 0) + F('M0,50 Q80,44 160,50 V120 H0 Z', '#A9CF7C', 1.6) + F('M0,74 L160,64 V88 L0,102 Z', '#E9CF6B', 1.4) + F('M0,102 L160,88 V120 H0 Z', '#8CBF66', 1.4) + L('M10,84 L150,72 M10,92 L150,79', '#C9A93F', 1.4) + R(98, 30, 34, 22, '#C8423A', 0, 1.8) + F('M94,32 L115,18 L136,32 Z', '#5A5E66', 1.6) + R(110, 39, 10, 13, W, 0, 1.4) + [[24, 58], [36, 60], [50, 57]].map(([x, y]) => E(x, y, 6, 4, W, 1.4) + E(x + 6, y - 2, 2.4, 2.4, '#4A4A4A', 0)).join('') + L('M0,64 H60', '#9AA4AE', 3);
// runes of the younger futhark (16) that the page uses, drawn as strokes
const RU = { f: 'M30,10 V90 M30,44 Q54,40 62,14 M30,62 Q62,56 74,28', u: 'M28,90 V10 Q72,30 70,90', r: 'M28,90 V10 L64,28 L30,50 L68,90', k: 'M34,10 V90 M34,54 Q58,48 66,20', h: 'M50,10 V90 M28,32 L72,68 M72,32 L28,68', n: 'M50,10 V90 M30,38 L70,60', i: 'M50,10 V90', a: 'M50,10 V90 M30,60 L70,38', s: 'M34,10 V52 L66,44 V90', t: 'M50,90 V10 L26,36 M50,10 L74,36', b: 'M32,10 V90 M32,10 L64,28 L32,48 L66,68 L32,90', m: 'M50,90 V10 M22,14 Q28,48 50,50 M78,14 Q72,48 50,50', l: 'M40,90 V10 L68,36' };
for (const k in RU) OWN['rune-' + k] = () => L(RU[k], OUT, 7);
A.RUNER = Object.keys(RU);
