/**
 * _fi-world-ks-art.js: drawings of batch fi-world-ks (picture key k:<name>): SC = scenes (160 x 120), OBJ = things (100 x 100).
 * Scenes of the Norwegian sister batch stand here without their mountains: a low edge of spruce and pine, as a Finnish lake or
 * field has it; and the few Finnish things no sister batch drew.
 */
'use strict';
const Q = require('./_fr-world-k-art-base.js'), MY = require('./_no-world-k-art.js');
const { A, B, R, E, L, F, G, OUT, f1, C, r, e, p, l, rot } = Q;
const { kid } = A;
/** the edge of the forest on the far shore, y = its foot */
const metsa = (y) => F(`M-2,${y} ` + Array.from({ length: 17 }, (_, i) => { const x = -2 + i * 10, h = [9, 14, 11, 16, 12, 10, 15, 11, 13][i % 9]; return `L${x + 2},${y - 5} L${x + 5},${y - h} L${x + 8},${y - 5}`; }).join(' ') + ` L164,${y} Z`, '#7FA98C', 0);
const VUORI = /<path d="M-2,([\d.]+) L22,[^>]*\/>\s*<path d="M58,[^>]*\/>/;
const tasainen = (s) => { if (!VUORI.test(s)) throw new Error('fi-world-ks art: no mountain in this scene'); return s.replace(VUORI, (m, y) => metsa(Number(y) + 1)); };
const SC = {}, OBJ = {};
for (const k of ['skijorde', 'teltlangt', 'badevoksen', 'kornjorde']) SC[k] = (v) => tasainen(MY.SC[k](v));
/* outlines to colour for the diary of the week: the moon of the night, the shoe of the day */
OBJ.kuuviiva = () => p('M62,8 Q24,14 20,50 Q24,86 62,92 Q78,93 88,86 Q56,80 52,50 Q54,22 88,14 Q76,6 62,8 Z', '#FFFFFF', 3) + l('M36,30 l0,0 M30,52 l0,0', OUT, 0.1);
OBJ.kenkaviiva = () => p('M10,34 L34,34 Q38,46 50,48 Q74,50 88,60 Q94,66 93,74 L8,74 Q5,54 10,34 Z', '#FFFFFF', 3) + p('M7,74 L94,74 L92,84 L9,84 Z', '#FFFFFF', 3) + l('M40,44 l-6,9 M50,48 l-6,9 M60,51 l-5,9', OUT, 2.6);
/* ---- things and people of the Swedish and Norwegian theme pages, as pictures of this batch: birds, tracks, who is ready */
const TH = require('./_sv-p-themes-art.js');
for (const k of Object.keys(TH.TRACK)) OBJ['jalki-' + k] = () => TH.TRACK[k]();
for (const k of ['talgoxe', 'blames', 'domherre']) OBJ['lintu-' + k] = () => TH.bird(k);
for (const k of Object.keys(TH.CAND)) OBJ['kuka-' + k] = (v) => G(9, 0, 0.845, E(48, 111, 44, 6, '#E6DDCB', 0) + TH.CAND[k](v || 0));
SC.jaa = (v) => TH.SC.plis(v);
/** track of a crow: three toes in front, one behind; of a dog: larger and rounder than the fox, not in one line */
const VARVAS = '#6F8298';
OBJ['jalki-varis'] = () => [[34, 78, -14], [66, 50, 10], [34, 20, -14]].map(([x, y, a]) => rot(x, y, a, l('M0,20 L0,-15 M0,3 L-11,-11 M0,3 L11,-11', VARVAS, 5))).join('');
const tassu = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${p('M0,10 Q-12,10 -11,1 Q-6,-6 0,-6 Q6,-6 11,1 Q12,10 0,10 Z', VARVAS, 0)}${[[-12, -7], [-4.6, -14], [4.6, -14], [12, -7]].map(([q, w]) => e(q, w, 4, 5.4, VARVAS, 0)).join('')}</g>`;
OBJ['jalki-koira'] = () => [[30, 84, -12], [66, 66, 12], [30, 42, -12], [66, 22, 12]].map(([x, y, a]) => tassu(x, y, 0.95, a)).join('');
/** squirrel: two small forefeet behind, two long hind feet in front, the four like a small hat; twice */
OBJ['jalki-orava'] = () => [70, 22].map((y) => e(28, y, 6.4, 12, VARVAS, 0) + e(72, y, 6.4, 12, VARVAS, 0) + e(42, y + 17, 5, 6, VARVAS, 0) + e(58, y + 17, 5, 6, VARVAS, 0)).join('');
/** white wagtail: grey back, white face, black cap and bib, thin legs and a long black tail with a white edge */
OBJ.vastarakki = () => l('M46,74 L43,93 M56,74 L57,93 M37,93 L48,93 M51,93 L63,93', OUT, 2.6) + p('M70,50 L99,70 L95,76 L64,64 Z', '#2B2B2B', 1.8) + l('M72,60 L95,75', '#FFFFFF', 2) + p('M24,38 Q23,18 41,18 Q55,18 60,32 Q76,42 76,56 Q70,74 50,74 Q28,72 27,54 Z', '#F4F6F8', 2.2) + p('M52,24 Q62,32 70,40 Q80,50 76,60 Q62,54 52,38 Z', '#9AA4AE', 1.6) + p('M48,42 Q68,42 76,60 Q60,66 48,56 Z', '#5D6771', 1.8) + l('M53,49 L69,57 M52,54 L64,60', '#FFFFFF', 2) + p('M38,18 Q56,17 59,32 Q50,30 47,24 Q42,20 32,20 Q35,18 38,18 Z', '#2B2B2B', 1.2) + p('M26,42 Q34,48 44,44 Q48,58 38,62 Q28,58 26,42 Z', '#2B2B2B', 0) + e(35, 31, 2.6, 2.6, OUT, 0) + p('M25,32 L11,36 L25,38 Z', '#3A3530', 1.2);
/** a small paper bag of dry yeast, no brand */
OBJ.hiivapussi = () => r(20, 14, 60, 74, '#F3E3B8', 2.6, 4) + r(20, 14, 60, 13, '#E0C98C', 2.2, 4) + l('M25,20.5 L75,20.5', '#B99B55', 1.6) + e(50, 58, 19, 17, '#FFFFFF', 2) + p('M36,62 Q36,46 50,46 Q64,46 64,62 Z', '#D99A4E', 2.2) + l('M44,54 L47,50 M51,53 L54,49', '#8B5E3C', 2);

/* ---- out in the winter: every child who skates or slides wears a helmet */
const lumi = (y = 84) => r(0, 0, 160, 120, '#DCE8F1', 0, 0) + metsa(y) + p(`M-2,${y} L162,${y} L162,122 L-2,122 Z`, '#F6FAFD', 0);
const T1 = (v, o) => ({ s: 1.2, coat: ['blue', 'coral', 'purple', 'red', 'green'][v % 5], mitt: 'yellow', ...o });
SC.hiihto = (v = 0) => lumi() + l('M4,111 L156,111 M4,116 L156,116', '#C6D7E3', 2) + kid(v, 78, T1(v, { y: 108, hat: 'yellow', turn: 1, toR: [104, 74], toL: [58, 78], ll: [-6, 11, -12, 23], rl: [7, 11, 12, 23] })) + l('M104,74 L112,111 M58,78 L46,111', OUT, 2.4) + l('M38,110 L92,110 Q97,110 99,105 M64,113 L118,113 Q123,113 125,108', '#D9534F', 4);
SC.luistelu = (v = 0) => r(0, 0, 160, 120, '#DCE8F1', 0, 0) + metsa(66) + p('M-2,66 L162,66 L162,122 L-2,122 Z', '#F6FAFD', 0) + e(80, 104, 86, 26, '#BFDDEB', 2) + l('M20,104 Q50,98 70,106 M96,112 Q122,104 142,108', '#FFFFFF', 2.4) + kid(v + 1, 80, T1(v, { y: 106, helmet: 'red', turn: 1, la: [-10, 2, -20, -2], ra: [10, 2, 20, -2], ll: [-7, 10, -15, 20], rl: [4, 12, 6, 24] })) + l('M58,102 L72,102 M80,110 L96,110', OUT, 2.6);
SC.pulkkamaki = (v = 0) => r(0, 0, 160, 120, '#DCE8F1', 0, 0) + metsa(60) + p('M-2,40 Q60,52 162,104 L162,122 L-2,122 Z', '#F6FAFD', 1.6) + `<g transform="rotate(21 84 74)">${kid(v + 2, 80, T1(v, { y: 78, s: 1.1, helmet: 'blue', turn: 1, toL: [94, 60], toR: [98, 60], ll: [8, 1, 22, 0], rl: [9, 2, 24, 1] }))}${p('M52,72 L112,72 Q116,72 118,66 L122,67 Q120,82 110,82 L60,82 Q52,82 52,72 Z', '#D9534F', 2.2)}</g>` + l('M22,56 L46,64 M14,64 L40,73', '#C6D7E3', 2.4);
/** the kick sled: long steel runners, a seat in front, a handle, one foot on the runner */
SC.potkukelkka = (v = 0) => lumi(76) + l('M20,112 L126,112 Q136,112 138,102', OUT, 3.2) + l('M70,112 L70,60 M104,112 L104,86 M58,60 L74,60', '#8B5E3C', 4.4) + l('M70,86 L108,86', '#D9A867', 6) + l('M70,72 L70,86 M84,86 L84,112', '#8B5E3C', 3.4) + kid(v + 3, 46, T1(v, { y: 110, helmet: 'yellow', turn: 1, toR: [62, 62], toL: [60, 63], ll: [-8, 9, -20, 18], rl: [2, 12, 3, 24] }));
SC.lumilinna = (v = 0) => lumi(72) + p('M56,114 L56,62 L66,62 L66,54 L78,54 L78,62 L92,62 L92,54 L104,54 L104,62 L118,62 L118,54 L130,54 L130,62 L142,62 L142,114 Z', '#FFFFFF', 2.4) + p('M86,114 L86,94 Q99,78 112,94 L112,114 Z', '#B9D0DE', 2) + l('M56,80 L82,80 M116,80 L142,80 M56,97 L84,97 M114,97 L142,97 M70,62 L70,80 M128,62 L128,80 M64,80 L64,97 M134,80 L134,97', '#C6D7E3', 1.8) + kid(v + 1, 30, T1(v, { y: 112, hat: 'red', turn: 1, toR: [54, 78], toL: [52, 84] })) + r(50, 72, 15, 11, '#FFFFFF', 2, 2);
/* ---- things of the science pages no sister batch has in this form */
/** a Nordic wall socket: a round hollow, two round holes, a clip above and below */
OBJ.pistorasia = () => r(12, 12, 76, 76, '#FFFFFF', 9, 2.8) + e(50, 50, 27, 27, '#EEF0F2', 2.4) + e(39, 50, 4, 4, OUT, 0) + e(61, 50, 4, 4, OUT, 0) + r(46, 23, 8, 7, '#B8C0C8', 1.6, 1.6) + r(46, 70, 8, 7, '#B8C0C8', 1.6, 1.6);
const alusta = (c, inner = '') => p('M10,66 L26,34 L92,34 L78,66 Z', c, 2.6) + p('M10,66 L78,66 L78,73 L10,73 Z', c, 2.4) + p('M78,66 L92,34 L92,41 L78,73 Z', c, 2.4) + inner;
OBJ.tarjotin = () => alusta('#C7D3DC', l('M34,42 L52,42 M30,50 L40,50', '#FFFFFF', 3.4) + l('M60,58 L72,58', '#FFFFFF', 3));
OBJ.puupoyta = () => alusta('#D9A867', l('M22,44 L86,44 M17,55 L82,55', '#A9743F', 1.8) + l('M40,38 l8,0 M58,50 l9,0 M30,61 l9,0', '#A9743F', 1.4));
OBJ.viltti = () => alusta('#C8543F', l('M36,34 L21,66 M52,34 L37,66 M68,34 L54,66 M84,34 L70,66', '#F4C542', 2.4) + l('M21,45 L87,45 M16,56 L82,56', '#F4C542', 2.4) + l('M10,73 l-2,6 M20,73 l-1,6 M30,73 l0,6 M40,73 l0,6 M50,73 l0,6 M60,73 l0,6 M70,73 l1,6', OUT, 1.8));
OBJ.hiekkapaperi = () => alusta('#C98B4E', Array.from({ length: 46 }, (_, i) => { const u = (i * 37 % 97) / 97, v = (i * 61 % 89) / 89; return e(26 + u * 62 - v * 14, 37 + v * 27, 1, 1, i % 3 ? '#7A4E24' : '#F0D2A6', 0); }).join(''));
OBJ.asfaltti = () => alusta('#7D858C', Array.from({ length: 40 }, (_, i) => { const u = (i * 41 % 97) / 97, v = (i * 53 % 89) / 89; return e(26 + u * 62 - v * 14, 37 + v * 27, 1.7, 1.2, i % 3 ? '#4F565C' : '#C2C8CD', 0); }).join(''));
/** the sole of a winter shoe: with deep grooves, or worn smooth */
const pohja = (inner) => p('M33,36 Q30,10 50,8 Q70,10 67,36 Q66,50 62,60 L66,74 Q66,93 50,93 Q34,93 34,74 L38,60 Q34,50 33,36 Z', '#5D6771', 2.8) + inner;
OBJ['pohja-uria'] = () => pohja(l('M38,20 L62,20 M35,29 L65,29 M36,38 L64,38 M38,47 L62,47 M39,71 L61,71 M39,79 L61,79 M42,86 L58,86', '#F4F6F8', 3.6));
OBJ['pohja-silea'] = () => pohja(l('M42,20 Q40,32 44,42', '#8B96A1', 3) + l('M43,72 Q42,80 46,85', '#8B96A1', 3));
/** sand to spread on ice, in a bucket with a small shovel */
OBJ.hiekoitus = () => p('M20,38 L80,38 L73,88 Q50,95 27,88 Z', '#4A7BD0', 2.6) + p('M20,38 Q34,18 50,24 Q68,18 80,38 Q50,48 20,38 Z', '#E2C08A', 2.4) + [[36, 34], [46, 30], [56, 35], [66, 32], [50, 39]].map(([x, y]) => e(x, y, 1.5, 1.5, '#8B6A3C', 0)).join('') + l('M66,30 L84,6', '#8B5E3C', 5);
/** signs over the columns of the test with the block: it slides far, it stops soon */
OBJ.pitkalle = () => l('M4,72 L96,72', OUT, 3) + r(6, 46, 24, 24, '#D9A867', 2.6, 2) + l('M38,58 L88,58 M76,46 L90,58 L76,70', '#2A9D8F', 6);
OBJ.pian = () => l('M4,72 L96,72', OUT, 3) + r(6, 46, 24, 24, '#D9A867', 2.6, 2) + l('M38,58 L52,58 M44,49 L54,58 L44,67', '#2A9D8F', 6) + l('M64,42 L64,71', OUT, 5);
/** a hand that may take it: the hand of the French page, without its tick (a tick marks a mistake in a Finnish school) */
OBJ.saaottaa = () => { const h = require('./_fr-world-k-art.js').OBJ['ico-mainoui'](), q = h.replace(/<path[^>]*M66,26[^>]*\/>/, ''); if (q === h) throw new Error('fi-world-ks art: no tick on the hand'); return q; };
/* ---- fix round: rolls for the baking pages, a frozen puddle at night, swim shorts that nobody takes for shorts */
const samp = (x, y, w) => p(`M${x - w},${y} Q${x - w},${f1(y - w * 1.15)} ${x},${f1(y - w * 1.15)} Q${x + w},${f1(y - w * 1.15)} ${x + w},${y} Q${x + w},${f1(y + w * 0.34)} ${x},${f1(y + w * 0.34)} Q${x - w},${f1(y + w * 0.34)} ${x - w},${y} Z`, '#E0A458', 2.2) + l(`M${f1(x - w * 0.45)},${f1(y - w * 0.75)} Q${x},${f1(y - w * 0.98)} ${f1(x + w * 0.45)},${f1(y - w * 0.75)}`, '#F6D9A8', 2.4);
OBJ.sampylapelti = () => p('M14,44 L86,44 L97,82 L3,82 Z', '#8F9BA6', 2.8) + p('M20,49 L80,49 L88,76 L12,76 Z', '#F7F1E6', 1.6) + samp(33, 58, 10) + samp(66, 58, 10) + samp(24, 74, 11) + samp(50, 74, 11) + samp(76, 74, 11);
const uuni = (inner) => r(8, 6, 84, 88, '#E9EDF0', 5, 2.8) + l('M8,26 L92,26', OUT, 2.2) + [22, 38, 62, 78].map((x) => e(x, 16, 4.6, 4.6, '#5D6771', 1.8)).join('') + r(45, 12, 10, 8, '#2F3B45', 1, 1.4) + l('M22,34 L78,34', OUT, 5) + l('M22,34 L78,34', '#B9C4CC', 2.4) + r(16, 41, 68, 44, '#5A3420', 4, 2.6) + r(20, 45, 60, 36, '#F3B04B', 2, 0) + l('M20,72 L80,72', '#5D6771', 3.4) + inner;
OBJ.uunisampylat = () => uuni(samp(31, 68, 9) + samp(50, 68, 9) + samp(69, 68, 9));
SC.syosampyla = () => { const s = require('./_nl-world-k-art-1.js').SC.doe('maag'), q = s.replace('M84,54 L100,50 L102,62 L87,65 Z', 'M84,61 Q83,50 94,50 Q105,50 104,61 Q103,66 94,66 Q85,66 84,61 Z'); if (q === s) throw new Error('fi-world-ks art: no bread in the hand'); return q + G(80, 96, 0.5, samp(0, 0, 14)); };
SC.jaalatakko = () => R(0, 0, 160, 120, '#2F4574', 0, 0) + F('M-2,66 Q40,56 90,63 Q130,58 162,66 L162,122 L-2,122 Z', '#EEF3F8', 0) + G(24, 24, 1, F('M4,-12 A12,12 0 1 0 12,8 A10,10 0 0 1 4,-12 Z', '#F4DC7A', 1.4)) + [[52, 14], [74, 36], [96, 16], [118, 40]].map(([x, y]) => A.star5(x, y, 4, C.GOLD)).join('') + F('M14,92 Q16,76 48,78 Q80,70 104,80 Q124,86 116,98 Q100,112 62,108 Q18,110 14,92 Z', '#CFE6F2', 2) + L('M62,92 L44,82 M62,92 L36,98 M62,92 L70,106 M62,92 L88,96 M62,92 L78,79 M88,96 L104,90 M88,96 L94,105', '#FFFFFF', 2.2) + L('M24,90 q6,-6 14,-6 M96,84 q8,2 12,6', '#FFFFFF', 3) + R(138, 34, 9, 48, '#FFFFFF', 4, 1.8) + R(140.8, 68, 3.4, 14, '#3B73C4', 0, 0) + E(142.5, 86, 8, 8, '#3B73C4', 1.8) + L('M147,42 h5 M147,50 h5 M147,58 h5 M147,66 h5', '#FFFFFF', 1.8);
OBJ.uimashortsit = () => p('M20,16 L80,16 L90,78 L56,82 L50,46 L44,82 L10,78 Z', '#2BA6B8', 2.8) + ['M17,38 q6,-6 12,0 t12,0 t12,0 t12,0 t12,0 t6,-2', 'M14,56 q6,-6 12,0 t12,0 t7,-2 M56,56 q6,-6 12,0 t12,0 t6,-2', 'M12,71 q6,-6 12,0 t12,0 t7,-2 M57,71 q6,-6 12,0 t12,0 t7,-2'].map((d) => l(d, '#FFFFFF', 3)).join('') + p('M19,14 L81,14 L82,25 L18,25 Z', '#F6C94C', 2.6) + l('M50,20 L43,39 M50,20 L57,39', OUT, 3.4) + l('M50,20 L43,39 M50,20 L57,39', '#FFFFFF', 1.6);
/* ---- the bakes of K-987: every copy bakes something else (gingerbread, Shrove buns, May Day doughnuts, rolls, barley flatbread) */
for (const n of [1, 2, 3, 5]) SC['pipari' + n] = () => TH.SC['p' + n](4);   // one child in the whole story, the one of the oven
SC.pipari4 = () => TH.SC.p4x(4);
for (const n of [1, 2, 3, 4, 5]) OBJ['laskiais' + n] = () => (n === 3 ? TH.OBJ.s3().replace('#D8B27A', '#C8323C') : TH.OBJ['s' + n]());   // the filling is red jam
const tyhjaPelti = p('M14,40 L86,40 L97,84 L3,84 Z', '#8F9BA6', 2.8) + p('M20,45 L80,45 L88,78 L12,78 Z', '#F7F1E6', 1.6);
OBJ.uunipelti = () => tyhjaPelti;
const rengas = (x, y, w, c = '#F1DDB2') => e(x, y, w, f1(w * 0.72), c, 2) + e(x, y, f1(w * 0.34), f1(w * 0.22), '#F7F1E6', 1.6);
OBJ.munkkirenkaat = () => tyhjaPelti + [[35, 54, 9.5], [65, 54, 9.5], [27, 70, 10.5], [50, 70, 10.5], [73, 70, 10.5]].map(([x, y, w]) => rengas(x, y, w)).join('');
const levy = (x, y, w, c, d) => e(x, y, w, f1(w * 0.36), c, 2.2) + [[-0.55, -0.02], [-0.25, -0.16], [0.08, 0.02], [0.4, -0.14], [0.6, 0.06], [-0.2, 0.16], [0.28, 0.2]].map(([u, v]) => e(f1(x + u * w), f1(y + v * w), 1.5, 1.1, d, 0)).join('');
OBJ.rieskalevyt = () => tyhjaPelti + levy(50, 53, 24, '#E6D3AC', '#A98F5E') + levy(50, 70, 28, '#E6D3AC', '#A98F5E');
OBJ.uunirieska = () => uuni(levy(50, 68, 25, '#D9A95E', '#7A4E24'));
OBJ.rieskavoi = () => e(50, 66, 46, 20, '#FFFFFF', 2.8) + e(50, 64, 36, 14, '#E8EEF2', 1.4) + levy(50, 60, 32, '#D9A95E', '#7A4E24') + p('M40,50 L56,46 L62,51 L46,56 Z', '#FBE38A', 2) + p('M40,50 L46,56 L46,61 L40,55 Z', '#EFCB55', 1.8) + p('M46,56 L62,51 L62,56 L46,61 Z', '#F5D66C', 1.8);
/** a grown-up fries the rings in a pot of oil; no child in the picture */
SC.munkkipaisto = () => R(0, 0, 160, 120, '#FBEDE4', 0, 0) + R(0, 108, 160, 12, '#E0C79E', 0, 0) + R(82, 66, 70, 48, '#EEF1F4', 3, 2.2) + R(92, 82, 50, 26, '#5B646D', 3, 1.8) + [92, 104, 130, 142].map((x) => E(x, 73, 3, 3, '#5D6771', 1.4)).join('') + R(80, 61, 74, 6, '#4A4F55', 2, 1.8) + F('M92,40 L142,40 L139,58 Q138,61 134,61 L100,61 Q96,61 95,58 Z', '#7B8791', 2.2) + L('M142,46 L151,45', OUT, 4.4) + E(117, 40, 25, 6.6, '#F2C75C', 2) + [[107, 39.4], [126, 40.6]].map(([x, y]) => E(x, y, 7.4, 3.6, '#C98235', 1.6) + E(x, y - 0.3, 2.5, 1.1, '#F2C75C', 1)).join('') + [[97, 40], [116, 43.4], [117, 36.8], [136, 39.4]].map(([x, y]) => E(x, y, 1.3, 1, '#FFFFFF', 0.7)).join('') + TH.big(1, 48, { ra: [10, 6, 26, -4], look: 1, apron: '#FFFFFF' }) + L('M76,48 L98,40', OUT, 4.4) + L('M76,48 L98,40', '#C2CAD1', 2.2) + L('M104,28 q-4,-6 0,-11 M118,26 q-4,-6 0,-11 M131,28 q-4,-6 0,-11', '#9AA4AE', 2.4);
/** a birch twig whose buds open */
OBJ.lehtisilmu = () => TH.OBJ.lovknopp();
/** a handful of snow: a heap with crystals */
OBJ.lumikasa = () => p('M6,82 Q14,58 32,56 Q40,36 56,42 Q74,40 78,60 Q92,62 95,82 Q50,92 6,82 Z', '#F6FAFD', 2.8) + l('M24,70 q8,-6 16,-2 M52,56 q8,-5 15,1 M62,74 q9,-4 16,1', '#B9D0DE', 2.4) + [[22, 28], [52, 16], [82, 30]].map(([x, y]) => l(`M${x - 8},${y} L${x + 8},${y} M${x - 4},${y - 7} L${x + 4},${y + 7} M${x + 4},${y - 7} L${x - 4},${y + 7}`, '#5F9CC4', 2.2)).join('');
/** the squirrel without a cone in its paws */
OBJ.oravatyhja = require('./_fi-world-ks-orava.js');
module.exports = { SC, OBJ, metsa };
