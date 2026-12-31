/**
 * _it-italia-13-disegni.js: the drawings of batch it-italia-13 (2026-12-31). OWN = single things (100 x 100), SC = scenes (160 x 120),
 * BIG = drawings with a size of their own: functions that give { vb, svg }. Pencils: _fr-world-k-art-base.js and _it-world-1-disegni.js;
 * maps: _it-italia-13-carte.js. A variant ends with the number of the child: 0 blond boy, 1 boy with curls, 2 girl with a pony tail,
 * 3 girl with two buns, 4 girl with red hair, 5 boy with brown hair, 6 girl with a top knot, 7 boy with black hair.
 */
'use strict';
const D1 = require('./_it-world-1-disegni.js');
const M = require('./_it-italia-13-carte.js');
const { Q, itSvg, T, segni, room, lawn, sun, cloud, moon, termo } = D1;
const { C, OUT, G, R, E, L, F, TX, f1, r, e, p, l, t, rot, range, img, kid, big } = Q;
const SC = {}, OWN = {}, BIG = {};
const cut = (a) => [String(a).replace(/\d$/, ''), /\d$/.test(a) ? Number(String(a).slice(-1)) : 0];
const dash = (s, d) => s.replace('/>', ` stroke-dasharray="${d}"/>`);
/** long sleeves for a figure without a coat: the forearms take the colour of the top */
const lunghe = (s, c) => { const P = require('./_sv-world-k-person.js').person, k = (/data-sk-skin="([^"]+)"/.exec(s) || [])[1]; return k ? s.replace(new RegExp('stroke="' + P.skin(k) + '"', 'g'), `stroke="${P.cloth(c)}"`) : s; };
/** clothes of another time: hats for person({ over }) and dressed figures. cil = top hat, kepi, cop = flat cap, faz = headscarf */
const CAPI = {
  cil: (c) => ({ r: q, hy }) => p(`M${f1(-q * 0.82)},${f1(hy - q * 0.62)} L${f1(-q * 0.9)},${f1(hy - q * 2.05)} H${f1(q * 0.9)} L${f1(q * 0.82)},${f1(hy - q * 0.62)} Z`, c, 1.4) + r(f1(-q * 1.5), f1(hy - q * 0.72), f1(q * 3), f1(q * 0.26), c, 1.5, 1.4),
  kepi: (c) => ({ r: q, hy }) => p(`M${f1(-q)},${f1(hy - q * 0.45)} L${f1(-q * 0.86)},${f1(hy - q * 1.5)} H${f1(q * 0.86)} L${f1(q)},${f1(hy - q * 0.45)} Z`, c, 1.4) + p(`M${f1(-q)},${f1(hy - q * 0.45)} Q0,${f1(hy - q * 0.05)} ${f1(q)},${f1(hy - q * 0.45)} L${f1(q)},${f1(hy - q * 0.68)} H${f1(-q)} Z`, '#2E3338', 1.2),
  cop: (c) => ({ r: q, hy }) => p(`M${f1(-q * 1.06)},${f1(hy - q * 0.42)} Q${f1(-q * 1.3)},${f1(hy - q * 1.35)} 0,${f1(hy - q * 1.34)} Q${f1(q * 1.3)},${f1(hy - q * 1.35)} ${f1(q * 1.06)},${f1(hy - q * 0.42)} Z`, c, 1.4) + p(`M${f1(-q * 0.2)},${f1(hy - q * 0.42)} H${f1(q * 1.05)} Q${f1(q * 1.7)},${f1(hy - q * 0.36)} ${f1(q * 1.5)},${f1(hy - q * 0.16)} Q${f1(q * 0.6)},${f1(hy - q * 0.36)} ${f1(-q * 0.2)},${f1(hy - q * 0.42)} Z`, c, 1.3),
  faz: (c) => ({ r: q, hy }) => p(`M${f1(-q * 0.98)},${f1(hy + q * 0.5)} Q${f1(-q * 1.4)},${f1(hy - q * 1.3)} 0,${f1(hy - q * 1.24)} Q${f1(q * 1.4)},${f1(hy - q * 1.3)} ${f1(q * 0.98)},${f1(hy + q * 0.5)} Q${f1(q * 0.95)},${f1(hy - q * 0.5)} 0,${f1(hy - q * 0.56)} Q${f1(-q * 0.95)},${f1(hy - q * 0.5)} ${f1(-q * 0.98)},${f1(hy + q * 0.5)} Z`, c, 1.4),
};
const righe = (x, y, w, n = 2, c = '#7F95A3', dy = 8) => range(n, (i) => l(`M${x},${y + i * dy} h${i === n - 1 && n > 1 ? w * 0.65 : w}`, c, 2.4));
const monte = (x, y, w, h, c = '#A9B2BC') => p(`M${x - w / 2},${y} L${x - w * 0.12},${y - h * 0.92} L${x},${y - h} L${x + w * 0.16},${y - h * 0.8} L${x + w / 2},${y} Z`, c, 2.2) + p(`M${x - w * 0.24},${y - h * 0.62} L${x - w * 0.12},${y - h * 0.92} L${x},${y - h} L${x + w * 0.16},${y - h * 0.8} L${x + w * 0.24},${y - h * 0.6} L${x + w * 0.1},${y - h * 0.68} L${x},${y - h * 0.56} L${x - w * 0.12},${y - h * 0.7} Z`, '#FFFFFF', 1.4);
/** the flag on its pole: letters v b r a g n k o; blank = 0; a leading - lies flat */
const COLO = { v: '#2E9A57', b: '#FFFFFF', r: '#D3403C', g: '#F4C542', a: '#3F6FC4', n: '#33302B', o: '#F08A3C', 0: '#FFFFFF' };
const bandiera = (x, y, w, h, cod, sw = 2) => { const lie = cod[0] === '-', c = cod.replace('-', '').split(''), P = c.length === 4 && !lie ? [1, 2, 1] : c.map(() => 1), tot = P.reduce((a, b) => a + b, 0); let at = 0; return c.slice(0, P.length).map((k, i) => { const q = at; at += P[i]; return lie ? r(x, y + q * h / tot, w, P[i] * h / tot, COLO[k], 0, sw) : r(x + q * w / tot, y, P[i] * w / tot, h, COLO[k], 0, sw); }).join(''); };
OWN.bandiera = (cod) => r(9, 5, 6, 90, '#A9743A', 2, 2.2) + bandiera(15, 11, 78, 52, cod.replace('x', '-'));
BIG.bandiera = (cod, o = {}) => ({ vb: [660, 300], svg: R(0, 0, 660, 300, '#EEF6FB', 0, 0) + r(118, 14, 14, 280, '#A9743A', 4, 3) + e(125, 12, 11, 11, C.GOLD, 2.4) + bandiera(132, 28, 400, 222, cod, 3) + (o.punti || []).map(([x, y]) => e(x, y, 4, 4, OUT, 0)).join('') });

/* ================================================================ classe prima: l’Italia */
SC.febbraio = (k) => ({
  ginevra: () => R(0, 0, 160, 120, '#DCECF6', 0, 0) + monte(36, 84, 88, 66) + monte(118, 84, 104, 76, '#96A2AE') + F('M0,80 Q50,70 96,82 T160,80 V120 H0 Z', '#FFFFFF', 0) + l('M0,80 Q50,70 96,82 T160,80', '#B9CEDC', 1.6) + G(134, 104, 0.9, range(3, (i) => p(`M${-14 + i * 3},${-8 - i * 13} L0,${-28 - i * 13} L${14 - i * 3},${-8 - i * 13} Z`, '#3F8F5B', 1.6)) + r(-3, -8, 6, 8, '#8B5E3C', 0, 1.4)) + lunghe(kid(4, 66, { s: 1.45, y: 114, coat: 'teal', top: 'teal', hat: 'red', mitt: 'red' }), 'teal') + l('M46,117 h40 q6,-1 8,-5', '#D9534F', 3.6) + [[12, 20], [40, 12], [84, 14], [108, 34], [150, 16], [20, 48], [146, 52]].map(([x, y]) => e(x, y, 2.4, 2.4, '#FFFFFF', 0.8)).join(''),
  tommaso: () => lawn('#DDF1FB', '#A9D48C') + sun(142, 18, 9) + [[24, 92, 1.1], [132, 92, 1.15]].map(([x, y, s]) => R(x - 3.4 * s, y - 28 * s, 6.8 * s, 28 * s, '#8B5E3C', 0, 1.8) + Q.crown(x, y - 40 * s, s * 0.95, '#FBE3EC') + [[-14, -46], [-4, -56], [10, -50], [16, -38], [2, -40], [-10, -34], [8, -30], [-20, -38]].map(([a, b]) => e(x + a * s, y + b * s, 2.3, 2.3, '#EE9DBB', 0.6)).join('')).join('') + lunghe(kid(5, 78, { s: 1.45, y: 114, top: 'yellow' }), 'yellow'),
})[k]();
/** a vineyard on the slope of a hill: the rows climb up to the house */
SC.vigna = () => R(0, 0, 160, 120, '#DDF1FB', 0, 0) + sun(20, 18, 9) + F('M0,58 Q40,40 84,54 T160,44 V120 H0 Z', '#B9D7A0', 1.4) + p('M0,112 Q46,100 84,64 Q112,34 134,32 Q150,32 160,42 V120 H0 Z', '#C9A66B', 2) + range(5, (i) => { const x0 = 22 + i * 32, y0 = 116 - i * 2, x1 = 96 + i * 14, y1 = [66, 54, 45, 41, 44][i]; return l(`M${x0},${y0} L${x1},${y1}`, '#8B5E3C', 1.6) + range(8, (j) => { const q = j / 7.4, x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q, s = 1 - q * 0.55; return e(x, y - 6 * s, 8.4 * s, 6.4 * s, '#5C9A48', 1.3) + (j < 5 ? e(x - 2.6 * s, y - 2.4 * s, 2 * s, 2.6 * s, '#6B3F8F', 0.6) + e(x + 2.6 * s, y - 3 * s, 2 * s, 2.6 * s, '#6B3F8F', 0.6) : ''); }); }) + r(132, 18, 18, 15, '#F3DDB3', 0, 1.8) + p('M129,19 L141,9 L153,19 Z', '#C5654A', 1.8) + r(138, 24, 6, 9, '#8B5E3C', 0, 1.2);
OWN.termo = (a) => termo(Number(a));
SC.dove = (k) => ({
  scuola: () => lawn() + r(22, 34, 116, 60, '#F3DDB3', 0, 2.4) + p('M16,34 L80,8 L144,34 Z', '#C5654A', 2.4) + [30, 52, 98, 120].map((x) => r(x, 44, 14, 16, '#BFE0F2', 0, 1.8)).join('') + r(70, 62, 20, 32, '#8B5E3C', 1, 2) + T(80, 31, 'SCUOLA', 12) + l('M80,60 L100,38', '#A9743A', 3) + rot(98, 40, 18, bandiera(0, -14, 26, 17, 'vbr', 1.4)),
  comune: () => R(0, 0, 160, 120, '#E4F2FA', 0, 0) + R(0, 98, 160, 22, '#D9CDB4', 0, 1.4) + r(20, 26, 120, 72, '#EAD8B8', 0, 2.4) + r(66, 8, 28, 26, '#EAD8B8', 0, 2.2) + e(80, 20, 8, 8, '#FFFFFF', 1.8) + l('M80,20 V15 M80,20 h4', OUT, 1.6) + T(80, 48, 'COMUNE', 12) + [28, 50, 96, 118].map((x) => r(x, 56, 14, 18, '#BFE0F2', 0, 1.8)).join('') + p('M70,98 V74 Q80,64 90,74 V98 Z', '#8B5E3C', 2) + l('M112,56 L134,40', '#A9743A', 3) + rot(131, 42, 14, bandiera(0, -14, 26, 17, 'vbr', 1.4)),
  partita: () => R(0, 0, 160, 120, '#CFE6F5', 0, 0) + r(0, 20, 160, 42, '#C9D3DB', 0, 2) + range(3, (j) => range(16, (i) => e(6 + i * 10, 28 + j * 12, 4, 4, ['#F0C08F', '#D9A066', '#F7D9C4', '#8A5530'][(i + j * 3) % 4], 1))) + R(0, 62, 160, 58, '#8CC46B', 0, 1.8) + l('M80,62 V120', '#FFFFFF', 2) + e(80, 92, 16, 12, 'none', 0) + l('M64,92 a16,12 0 1 0 32,0 a16,12 0 1 0 -32,0', '#FFFFFF', 2) + rot(30, 34, -4, bandiera(0, -14, 34, 22, 'vbr', 1.4)) + rot(98, 34, 4, bandiera(0, -14, 34, 22, 'vbr', 1.4)) + e(112, 104, 6, 6, '#FFFFFF', 1.8),
  festa: () => R(0, 0, 160, 120, '#E4F2FA', 0, 0) + r(0, 30, 160, 58, '#EAD8B8', 0, 2) + range(5, (i) => r(10 + i * 30, 40, 18, 22, '#BFE0F2', 0, 1.6)) + R(0, 88, 160, 32, '#C9C2B4', 0, 1.6) + range(5, (i) => l(`M${16 + i * 30},66 v3`, OUT, 1) + bandiera(9 + i * 30, 66, 21, 14, 'vbr', 1.2)) + T(80, 24, '2 GIUGNO', 15) + kid(2, 40, { s: 1.05, y: 116 }) + kid(7, 80, { s: 1.05, y: 116 }) + kid(3, 120, { s: 1.05, y: 116 }),
  mercato: () => R(0, 0, 160, 120, '#E4F2FA', 0, 0) + R(0, 92, 160, 28, '#D9CDB4', 0, 1.4) + l('M18,96 V34 M142,96 V34', '#8B5E3C', 4) + range(8, (i) => p(`M${10 + i * 17.5},20 h17.5 v16 q-8.7,9 -17.5,0 Z`, i % 2 ? '#F4C542' : '#FFFFFF', 1.8)) + r(22, 70, 116, 24, '#C98F45', 1, 2.2) + range(4, (i) => e(36 + i * 28, 68, 9, 7, ['#D9534F', '#F08A3C', '#5FAF5B', '#8E6CC5'][i], 1.6) + e(47 + i * 28, 68, 8, 6, ['#D9534F', '#F08A3C', '#5FAF5B', '#8E6CC5'][i], 1.6)),
  bosco: () => lawn('#E4F2FA', '#A9D48C') + [[24, 100, 1.2], [62, 92, 1], [104, 98, 1.25], [142, 92, 1.05]].map(([x, y, s]) => Q.oak(x, y, s, '#6DB25C')).join('') + e(84, 108, 6, 4, '#C98F45', 1.6),
})[k]();
/** the round earth on its stand, the flat one on the wall, an orange and its peel */
const FR = () => require('./_fr-world-1-art5.js');
const globo = (x, y, s, more = '') => G(x, y, s, FR().globeIn('europeAfrique', { more }));
OWN.mappamondo = () => p('M34,92 h32 q2,-8 -10,-9 h-12 q-12,1 -10,9 Z', C.WOOD, 2.2) + l('M50,84 V80', OUT, 5) + `<path d="M50,3 A42,42 0 0 1 72,80" fill="none" stroke="${OUT}" stroke-width="7"/><path d="M50,3 A42,42 0 0 1 72,80" fill="none" stroke="${C.WOOD}" stroke-width="3.6"/>` + globo(13, 6, 0.074);
OWN.planisfero = () => r(4, 20, 92, 60, '#FFFDF6', 2, 2.4) + r(2, 15, 96, 7, C.WOOD, 3, 2) + r(2, 78, 96, 7, C.WOOD, 3, 2) + `<g transform="translate(8,26) scale(0.042)"><rect width="2000" height="1140" fill="#8CC7E8" stroke="${OUT}" stroke-width="26"/>${planiTerre()}</g>`;
let PT0 = null; const planiTerre = () => (PT0 = PT0 || (() => { const W = require('../../../data/b5/world-map.js').WORLD_MAP; return `<path d="${W.rings.filter((q) => q.region !== 'antarctica').map((q) => { let s = ''; for (let i = 0; i < q.pts.length; i += 2) s += (i ? 'L' : 'M') + q.pts[i] + ',' + q.pts[i + 1]; return s + 'Z'; }).join('')}" fill="#EBD9A6" stroke="${OUT}" stroke-width="12" transform="translate(0,90)"/>`; })());
OWN.arancia = () => e(50, 54, 38, 37, '#F39C40', 2.6) + p('M50,18 q-10,-12 -22,-8 q6,12 22,8 Z', '#5FAF5B', 2) + range(9, (i) => e(30 + (i % 3) * 18, 40 + Math.floor(i / 3) * 14, 1.4, 1.4, '#C8701E', 0));
OWN.buccia = () => p('M50,8 Q58,30 52,44 Q70,24 86,24 Q76,42 58,50 Q80,52 94,66 Q74,68 56,58 Q66,76 62,94 Q50,80 49,60 Q40,82 22,90 Q26,70 43,55 Q24,60 8,50 Q24,40 44,48 Q30,34 28,14 Q42,24 48,42 Z', '#F39C40', 2.2);
OWN.palla = () => e(50, 52, 38, 38, '#D9534F', 2.6) + l('M14,44 Q50,58 86,44 M50,14 Q36,52 50,90', '#FFFFFF', 4);
OWN.foglio = () => rot(50, 50, -7, r(-32, -38, 64, 76, '#FFFFFF', 1, 2.6) + righe(-22, -22, 44, 5, '#A9C3D8', 11));
/** planisphere or globe of a page, in our frame */
BIG.mondo = (o = {}) => { const m = FR().monde(1000, o).match(/<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/), v = m[1].split(' ').map(Number); return { vb: [v[2], v[3]], svg: m[2] }; };
BIG.globo = (o = {}) => ({ vb: [1012, 1012], svg: `<g transform="translate(6 6)">${FR().globeIn('europeAfrique', o)}</g>` });

module.exports = { Q, SC, OWN, BIG, M, itSvg, T, segni, room, lawn, sun, cloud, moon, bandiera, COLO, cut, dash, righe, monte, lunghe, CAPI };
OWN.bande = (k) => r(9, 5, 6, 90, '#A9743A', 2, 2.2) + ({ giuste: () => bandiera(15, 14, 78, 50, 'vbr'), larga: () => r(15, 14, 16, 50, COLO.v, 0, 2) + r(31, 14, 46, 50, COLO.b, 0, 2) + r(77, 14, 16, 50, COLO.r, 0, 2), distese: () => bandiera(15, 14, 78, 50, '-vbr') })[k]();
require('./_it-italia-13-disegni2.js')(module.exports);
require('./_it-italia-13-disegni3.js')(module.exports);
require('./_it-italia-13-disegni4.js')(module.exports);
require('./_it-italia-13-disegni5.js')(module.exports);
require('./_it-italia-13-disegni6.js')(module.exports);
require('./_it-italia-13-disegni7.js')(module.exports);
require('./_it-italia-13-disegni8.js')(module.exports);
require('./_it-italia-13-disegni9.js')(module.exports);
