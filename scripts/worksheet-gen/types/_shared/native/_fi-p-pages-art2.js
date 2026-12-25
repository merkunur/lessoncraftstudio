/**
 * _fi-p-pages-art2.js: the big drawings of batch fi-p-pages (Daily Teaching System, 2026-12-25): the midsummer bonfire behind
 * its rope, the Christmas tree with its decorations, the wreath of flowers, the peg with shelf, hook and rack, eggs with drawn
 * bands, shapes to go on with, and strawberry quark. Every function is a pure function of its arguments.
 */
'use strict';
const A = require('./_sv-p-themes-art.js');
const ART1 = require('./_fi-p-pages-art.js');
const { R, F, G, L, E, OUT, rot, raw, chair, f1 } = A;
const O = A.OBJ;
const RED = '#D9534F', GREEN = '#5FAF5B', GOLD = '#F4C542', WOOD = '#B07A48', GREY = '#9AA4AE', BLUE = '#4A7BD0', PURPLE = '#8E6CC5';

/* ---------------------------------------------------------------- things */
O.fip_lusikka = () => R(45, 44, 10, 54, '#C2CAD1', 5, 2.6) + E(50, 27, 20, 25, '#C2CAD1', 2.8) + E(50, 27, 13, 18, '#E3E8EC', 1.4);
O.fip_rahkapurkki = () => F('M12,34 L88,34 L80,90 Q79,94 74,94 L26,94 Q21,94 20,90 Z', '#FFFFFF', 2.8) + F('M14.4,50 L85.6,50 L81.4,78 L18.6,78 Z', '#F7C9D4', 0) + R(8, 24, 84, 12, '#EDE8DA', 4, 2.6) + F('M30,64 q10,-12 20,0 t20,0 q-4,10 -20,10 t-20,-10 Z', '#FFFFFF', 1.8);
const berry = (x, y, s = 1) => G(x, y, s, F('M-10,-6 Q0,-12 10,-6 Q10,6 0,13 Q-10,6 -10,-6 Z', RED, 2) + [[-4, -2], [4, -2], [0, 4]].map(([a, b]) => E(a, b, 1, 1.3, '#FBE08A', 0)).join('') + F('M-8,-7 L-3,-13 L0,-9 L3,-13 L8,-7 L0,-5 Z', GREEN, 1.4));
const slice = (x, y) => E(x, y, 7, 6, '#FBE9A4', 1.6) + E(x, y, 2, 1.6, '#D8B85A', 0);
O.fip_rahka1 = () => L('M20,8 L52,8 L52,22', OUT, 12) + L('M20,8 L52,8 L52,22', '#C2CAD1', 8) + L('M52,28 L52,46', '#7EC8E3', 6) + [[24, 52], [42, 50], [62, 50], [80, 52]].map(([x, y]) => berry(x, y, 1.05)).join('') + F('M8,58 L92,58 Q86,92 50,92 Q14,92 8,58 Z', '#C2CAD1', 2.8) + [[26, 68], [38, 68], [50, 68], [62, 68], [74, 68], [32, 78], [44, 80], [56, 80], [68, 78]].map(([x, y]) => E(x, y, 2.2, 2.2, '#5E6870', 0)).join('');
O.fip_rahka2 = () => E(50, 52, 42, 12, '#FFFFFF', 2.6) + berry(30, 48, 0.95) + slice(46, 54) + berry(60, 46, 0.95) + slice(72, 53) + slice(56, 58) + F('M8,52 L92,52 Q88,92 50,92 Q12,92 8,52 Z', '#4A7BD0', 2.8) + rot(30, 18, 18, berry(0, 0, 0.95)) + slice(62, 16) + L('M46,20 L46,34 M46,34 l-5,-6 M46,34 l5,-6', '#F2784B', 3.2);
O.fip_rahka3 = () => rot(74, 30, 26, R(-3.4, -28, 7, 48, WOOD, 3, 2.2)) + E(50, 52, 42, 12, '#F7C9D4', 2.6) + L('M24,52 q8,-6 16,0 t16,0 t16,0', '#E58FA6', 2.6) + F('M8,52 L92,52 Q88,92 50,92 Q12,92 8,52 Z', '#4A7BD0', 2.8) + L('M18,28 A36,14 0 0 1 60,18 M60,18 l-9,-3 M60,18 l-4,8', '#F2784B', 3.4);
O.fip_rahka4 = () => [4, 54].map((x) => G(x, 30, 0.42, F('M10,20 L90,20 L78,150 Q76,156 68,156 L32,156 Q24,156 22,150 Z', '#F2FAFD', 6) + F('M15,48 L85,48 L76,146 Q75,150 68,150 L32,150 Q25,150 24,146 Z', '#F7C9D4', 0) + E(50, 48, 35, 9, '#F7C9D4', 4)) + berry(x + 21, 48, 0.8)).join('');

/* ---------------------------------------------------------------- decorations of the tree: drawn round 0,0, about 36 high */
A.PYNT.fip_pukki = () => L('M0,-18 L0,-13', OUT, 1.4) + L('M-9,18 L-7,4 M9,18 L8,4 M-4,18 L-4,5 M5,18 L4,5', OUT, 4.6) + L('M-9,18 L-7,4 M9,18 L8,4 M-4,18 L-4,5 M5,18 L4,5', '#E9C878', 2.6) + F('M-11,-1 L10,-1 L10,8 L-11,8 Z', '#E9C878', 1.6) + F('M-11,0 L-14,-9 L-7,-9 L-5,0 Z', '#E9C878', 1.6) + L('M-10,-9 Q-6,-20 4,-14 M-13,-9 Q-10,-17 -2,-17', OUT, 3.4) + L('M-10,-9 Q-6,-20 4,-14 M-13,-9 Q-10,-17 -2,-17', '#E9C878', 1.8) + L('M-6,-1 V8 M6,-1 V8 M-13,-4 L-6,-4', RED, 2.4);
A.PYNT.fip_lakki = () => L('M4,-19 L4,-15', OUT, 1.4) + F('M-13,8 Q-10,-14 4,-15 Q14,-10 15,2 Q10,-3 7,-3 Q13,3 13,8 Z', '#C8313E', 1.8) + E(15, 4, 4, 4, '#FFFFFF', 1.5) + R(-15, 7, 30, 9, '#FFFFFF', 4, 1.8);
A.PYNT.fip_kapy = () => L('M0,-19 L0,-13', OUT, 1.4) + F('M0,-14 Q13,-10 12,3 Q10,14 0,18 Q-10,14 -12,3 Q-13,-10 0,-14 Z', '#9A6B42', 1.8) + L('M-11,-4 Q-5,2 0,-4 Q5,2 11,-4 M-12,4 Q-6,10 0,4 Q6,10 12,4 M-8,-10 Q-4,-6 0,-10 Q4,-6 8,-10 M-8,12 Q-4,16 0,12 Q4,16 8,12', '#5B3E29', 1.8);
const SPOT = [[210, 142], [150, 246], [270, 246], [210, 338], [112, 428], [308, 428]];
/** valkoinen: the tree that the child fills; pencil and crayon show on it */
const kuusi = (list, w, h, attrs = '', valkoinen = false) => raw(R(190, 486, 40, 64, valkoinen ? '#F3E9DC' : '#8B5E3C', 0, 4) + ['M210,30 L96,210 L324,210 Z', 'M210,130 L58,350 L362,350 Z', 'M210,240 L18,490 L402,490 Z'].map((d) => F(d, valkoinen ? '#FBFDF9' : '#3F8F5B', valkoinen ? 6 : 4)).join('') + list.map((k, i) => `<g data-svp-hang="${k}">${G(SPOT[i][0], SPOT[i][1], 2.6, A.PYNT[k]())}</g>`).join(''), w, h, '0 0 420 560', attrs);
const koriste = (k, px) => raw(A.PYNT[k](), px, px, '-19 -21 38 42');

/* ---------------------------------------------------------------- the wreath: a small arrow inside shows where it begins and which way it goes */
const seppele = (list, gaps, w) => { const n = list.length, r = 122, s = Math.min(0.92, (2 * Math.PI * r) / n / 104); return raw(`<circle cx="180" cy="180" r="${r}" fill="none" stroke="${OUT}" stroke-width="28"/><circle cx="180" cy="180" r="${r}" fill="none" stroke="#7DAF5B" stroke-width="22"/>` + L('M166,122 A60,60 0 0 1 218,134 M218,134 l-13,-2 M218,134 l-4,-12', '#F2784B', 5) + E(166, 122, 4.4, 4.4, '#F2784B', 0) + list.map((k, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n, x = 180 + r * Math.cos(a), y = 180 + r * Math.sin(a); return gaps.includes(i) ? `<g data-svp-want="${k}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(s * 48)}" fill="#FFFFFF" stroke="#F2784B" stroke-width="4" stroke-dasharray="9 7"/></g>` : `<g data-svp-given="${k}">${G(x - 50 * s, y - 50 * s, s, A.FLOWER[k]())}</g>`; }).join(''), w, w, '0 0 360 360', 'data-svp-wreath="1"'); };

/* ---------------------------------------------------------------- the bonfire on the shore, behind a rope on the ground */
/* a juhannuskokko: poles and branches put up on end, many times as high as a grown-up, the flames in the upper half */
const POLES = [[-92, -12], [-76, 6], [-60, -4], [-45, 14], [-30, 2], [-15, -8], [0, 10], [16, -2], [31, 12], [46, -10], [61, 4], [76, -6], [92, 10]];
const havu = (x, y, a, s = 1) => rot(x, y, a, L(`M${-24 * s},0 h${48 * s}`, '#4E3420', 4) + L([-16, -6, 4, 14].map((q) => `M${q * s},0 l${-7 * s},${-10 * s} M${q * s},0 l${-7 * s},${10 * s}`).join(' '), '#4E7F4A', 3.4));
const tuli = (x, y, s) => G(x, y, s, `<g data-fip-kokko="kartio">` + E(0, 8, 116, 15, '#8FA66B', 0)
  + F('M-60,-150 Q-92,-206 -52,-262 Q-46,-236 -30,-232 Q-44,-296 4,-344 Q2,-296 32,-272 Q38,-250 28,-234 Q50,-240 56,-262 Q88,-204 60,-150 Z', '#F28C33', 3.4)
  + F('M-90,4 L-12,-206 L12,-206 L90,4 Z', '#4E3420', 3) + POLES.map(([a, b], i) => L(`M${a},${6 + (i % 3) * 3} L${b},${-204 - ((i * 13) % 18)}`, OUT, 12.5) + L(`M${a},${6 + (i % 3) * 3} L${b},${-204 - ((i * 13) % 18)}`, ['#A9743F', '#8B5E3C', '#BE8A55'][i % 3], 8.6)).join('')
  + havu(-44, -48, -20) + havu(34, -34, 16) + havu(-6, -86, 6) + havu(46, -92, -14, 0.8) + havu(-40, -108, 24, 0.7)
  + F('M-46,-128 Q-66,-172 -40,-214 Q-34,-196 -22,-192 Q-32,-246 4,-292 Q4,-248 26,-226 Q30,-206 22,-192 Q38,-198 44,-214 Q64,-170 44,-128 Q32,-146 20,-130 Q6,-152 -6,-130 Q-22,-150 -46,-128 Z', '#F9CF4B', 2.4) + F('M-16,-150 Q-24,-184 0,-216 Q4,-190 16,-180 Q22,-162 12,-150 Q2,-164 -16,-150 Z', '#FFF3B8', 0)
  + [[-70, -300], [58, -318], [-24, -352], [40, -286], [-96, -240]].map(([a, b]) => E(a, b, 3, 4, '#F28C33', 0)).join('') + '</g>');
const shapes = {
  soikio: (cx, cy, rx, ry) => Array.from({ length: 12 }, (_, i) => [cx + rx * Math.cos((i * Math.PI) / 6), cy + ry * Math.sin((i * Math.PI) / 6)]),
  suorakulma: (cx, cy, rx, ry) => [[-1, -0.9], [0, -0.96], [1, -0.9], [1.02, 0], [1, 0.9], [0, 0.96], [-1, 0.9], [-1.02, 0]].map(([a, b]) => [cx + a * rx, cy + b * ry]),
  mutkat: (cx, cy, rx, ry) => Array.from({ length: 16 }, (_, i) => { const q = i % 2 ? 1 : 0.86; return [cx + rx * q * Math.cos((i * Math.PI) / 8), cy + ry * q * Math.sin((i * Math.PI) / 8)]; }),
  paaryna: (cx, cy, rx, ry) => [[0, -1], [0.62, -0.86], [0.8, -0.2], [1, 0.4], [0.7, 0.92], [0, 1], [-0.7, 0.92], [-1, 0.4], [-0.8, -0.2], [-0.62, -0.86]].map(([a, b]) => [cx + a * rx, cy + b * ry]),
  viisi: (cx, cy, rx, ry) => [[0, -1], [1, -0.28], [0.72, 0.94], [-0.72, 0.94], [-1, -0.28]].map(([a, b]) => [cx + a * rx, cy + b * ry]),
};
const curve = (p, t = 6) => { const n = p.length, q = (i) => p[(i + n) % n]; return `M${f1(p[0][0])},${f1(p[0][1])} ` + p.map((_, i) => { const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); return `C${f1(b[0] + (c[0] - a[0]) / t)},${f1(b[1] + (c[1] - a[1]) / t)} ${f1(c[0] - (d[0] - b[0]) / t)},${f1(c[1] - (d[1] - b[1]) / t)} ${f1(c[0])},${f1(c[1])}`; }).join(' ') + ' Z'; };
const koivu = (x, y, s) => G(x, y, s, F('M-7,0 L-5,-150 L5,-150 L7,0 Z', '#FFFFFF', 2.4) + L('M-6,-20 l6,2 M6,-46 l-6,2 M-5,-74 l6,2 M5,-104 l-6,2 M-5,-128 l5,2', '#3A3530', 3) + [[-26, -150, 30], [26, -158, 32], [0, -190, 36], [-10, -126, 22], [16, -122, 20]].map(([a, b, r]) => E(a, b, r, r * 0.8, '#8CC66A', 2)).join(''));
/** one rope on every level, wide enough to trace where trace is set; vaalea: pale ground, because the child draws on it */
/** form: the shape of the rope; people: true = a child and an adult hand in hand and a child in a wheelchair stand outside, below */
const juhannus = ({ v = 0, form = 'soikio', cx = 337, cy = 380, rx = 290, ry = 186, fs = 1.35, trace = false, people = false, vaalea = false, w = 671, h = 736 }) => {
  const P = shapes[form](cx, cy, rx, ry), d = curve(P, form === 'suorakulma' ? 9 : 6), low = Math.max(...P.map((q) => q[1]));
  const paksu = trace ? 22 : 11, sky = '#DCEBF5', shore = cy - ry - 44, left = v % 2;
  return raw((vaalea ? '<g data-fip-pohja="#F1F8EA"></g>' : '') + R(0, 0, 675, 740, vaalea ? '#F1F8EA' : '#CFE6B8', 0, 0) + R(0, 0, 675, shore, sky, 0, 0) + E(left ? 560 : 104, Math.max(34, shore - 66), 24, 24, '#F9CF4B', 2.4) + F(`M0,${shore - 40} ${Array.from({ length: 14 }, (_, i) => `l24,${-16 - ((i * 7 + v * 5) % 13)} l24,${16 + ((i * 7 + v * 5) % 13)}`).join(' ')} V${shore - 24} H0 Z`, '#5E8F6B', 1.6) + R(0, shore - 28, 675, 32, '#8FC3DE', 0, 0) + L(`M60,${shore - 14} h60 M250,${shore - 18} h80 M470,${shore - 12} h90`, '#FFFFFF', 3)
    + koivu(left ? 38 : 640, shore + 30, 0.86)
    + `<path d="${d}" fill="#DDEBC8" stroke="none"/>`
    + `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="${paksu + 6}" stroke-linejoin="round" data-svp-rope="${form}"/><path d="${d}" fill="none" stroke="#F0DFB8" stroke-width="${paksu}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#B08B52" stroke-width="${paksu - 4}" stroke-dasharray="${trace ? '3.4 15' : '3 9'}"/>`
    + tuli(cx, cy + ry * 0.46, fs)
    + (trace ? E(P[Math.floor(P.length / 2)][0], P[Math.floor(P.length / 2)][1], 15, 15, '#F2784B', 3) : '')
    + (people ? G(left ? 170 : 215, low + 214, 1.75, A.hands(v + 1)) + chair(v + 3, left ? 470 : 480, low + 212, { s: 1.8 }) + G(left ? 296 : 330, low + 170, 0.5, O.vesi ? O.vesi() : O.hink()) : ''), w, h, '0 0 675 740', 'data-svp-kokko="1"');
};

/* ---------------------------------------------------------------- the peg: shelf, hook, rack. 330 x 740 */
const naulakko = (w, h, { sign = '' } = {}) => raw(R(6, 6, 318, 728, '#F3E3C6', 10, 5) + R(6, 150, 318, 18, '#C99763', 0, 4) + sign + R(140, 246, 50, 18, '#C99763', 6, 3) + L('M165,262 L165,292 Q165,308 180,308 Q194,308 194,294', OUT, 14) + L('M165,262 L165,292 Q165,308 180,308 Q194,308 194,294', '#7C8790', 8) + R(6, 560, 318, 14, '#C99763', 0, 4) + L('M22,700 L308,700 M22,662 L308,662', OUT, 11) + L('M22,700 L308,700 M22,662 L308,662', '#C2CAD1', 6), w, h, '0 0 330 740', 'data-svp-naulakko="1"');

/* ---------------------------------------------------------------- an egg with drawn bands; null = an empty band */
const BAND = {
  raita: (y, h) => R(-6, y + h * 0.34, 252, h * 0.32, BLUE, 0, 2.4),
  piste: (y, h) => Array.from({ length: 7 }, (_, i) => E(12 + i * 36, y + h / 2, h * 0.24, h * 0.24, RED, 2.2)).join(''),
  aalto: (y, h) => { const d = `M-6,${f1(y + h / 2)} ` + Array.from({ length: 7 }, () => `q9,${f1(-h * 0.5)} 18,0 t18,0`).join(' '); return L(d, OUT, h * 0.26) + L(d, GREEN, h * 0.26 - 4); },
  sahalaita: (y, h) => { const d = `M-6,${f1(y + h * 0.76)} ` + Array.from({ length: 7 }, () => `l18,${f1(-h * 0.52)} l18,${f1(h * 0.52)}`).join(' '); return L(d, OUT, h * 0.24) + L(d, PURPLE, h * 0.24 - 4); },
};
// a third higher than before: the bands are high enough to draw in
const EGH = 380, EGG = 'M120,10 C184,10 226,142 226,232 C226,322 178,370 120,370 C62,370 14,322 14,232 C14,142 56,10 120,10 Z';
const muna = (bands, blank, w) => { const n = bands.length, top = 24, bh = (EGH - 48) / n, id = 'fipegg' + bands.map((b) => b.slice(0, 2)).join('') + blank + Math.round(w);
  return raw(`<defs><clipPath id="${id}"><path d="${EGG}"/></clipPath></defs><g clip-path="url(#${id})">` + R(0, 0, 240, EGH, '#FFFDF6', 0, 0) + bands.map((k, i) => { const y = top + i * bh, open = i >= n - blank; return `<g ${open ? 'data-svp-want' : 'data-svp-given'}="${k}">${open ? R(-6, y, 252, bh, '#FFFFFF', 0, 0) : BAND[k](y, bh)}</g>`; }).join('') + bands.slice(1).map((_, i) => L(`M-6,${f1(top + (i + 1) * bh)} L246,${f1(top + (i + 1) * bh)}`, i + 1 >= n - blank ? '#F2784B' : '#E3DCCB', i + 1 >= n - blank ? 3 : 1.4)).join('') + `</g><path d="${EGG}" fill="none" stroke="${OUT}" stroke-width="5"/>`, w, Math.round((w * EGH) / 240), `0 0 240 ${EGH}`, 'data-svp-egg="1"'); };

/* ---------------------------------------------------------------- shapes to go on with; the ground round them is grey and thin */
const thin = (d, w = 4) => L(d, '#B9B2A0', w);
const line = (inner) => `<g data-svp-circle="1">${inner}</g>`;
const SHAPE = {
  ympyra: (x, y, r) => line(E(x, y, r, r, 'none', 6)),
  kolmio: (x, y, r) => line(F(`M${x},${f1(y - r)} L${f1(x + r)},${f1(y + r * 0.8)} L${f1(x - r)},${f1(y + r * 0.8)} Z`, 'none', 6)),
  nelio: (x, y, r) => line(F(`M${f1(x - r * 0.85)},${f1(y - r * 0.85)} H${f1(x + r * 0.85)} V${f1(y + r * 0.85)} H${f1(x - r * 0.85)} Z`, 'none', 6)),
  kaari: (x, y, r) => line(F(`M${x - r},${f1(y + r * 0.5)} A${r},${r} 0 0 1 ${x + r},${f1(y + r * 0.5)} Z`, 'none', 6)),
  viiva: (x, y, r) => line(L(`M${x - r},${y} q${f1(r / 4)},${f1(-r * 0.8)} ${f1(r / 2)},0 t${f1(r / 2)},0 t${f1(r / 2)},0 t${f1(r / 2)},0`, OUT, 6)),
};
const tuft = (x, y) => `M${x},${y} l-7,-26 M${x + 7},${y} l1,-32 M${x + 14},${y} l8,-24`;
const GROUND = {
  ympyra: () => thin('M286,494 L286,540 Q180,556 150,640 L140,734 M390,494 L390,540 Q496,556 526,640 L536,734 M286,540 Q338,590 390,540'),
  kolmio: () => [500, 560, 620, 680].map((y, i) => thin(`M${i % 2 ? 10 : 40},${y} q26,-22 52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t52,0 t52,0`)).join(''),
  nelio: () => thin('M0,600 Q170,488 337,492 Q520,496 671,610 M300,494 Q250,600 170,734 M372,494 Q400,610 380,734') + thin('M90,90 q-34,2 -30,28 q-20,24 12,28 h70 q34,-6 14,-32 q2,-28 -30,-22 q-14,-20 -36,-2 Z', 3.4),
  kaari: () => thin([24, 70, 118, 540, 590, 640].map((x) => tuft(x, 520 + (x % 3) * 12)).join(' ')) + thin('M0,530 Q170,512 337,516 Q520,520 671,532') + thin([60, 150, 260, 380, 480, 600].map((x) => tuft(x, 660 + (x % 4) * 8)).join(' ')),
};
const muoto = (lv, list, w, h) => raw(lv === 1 ? (list[0] === 'viiva' ? SHAPE.ympyra(337, 176, 108) + line(L('M337,284 q-70,50 0,100 t0,100 t0,100 t0,100', OUT, 6)) : GROUND[list[0]]() + { ympyra: SHAPE.ympyra(337, 320, 180), kolmio: SHAPE.kolmio(337, 280, 210), nelio: SHAPE.nelio(337, 330, 188), kaari: SHAPE.kaari(337, 410, 210) }[list[0]])
  : list.map((k, i) => SHAPE[k](...(lv === 2 ? [[210, 200, 132], [450, 540, 132]][i] : [[180, 180, 104], [496, 200, 92], [190, 540, 96], [490, 560, 110]][i]))).join(''), w, h, '0 0 671 734');

module.exports = { ...ART1, kuusi, koriste, seppele, juhannus, naulakko, muna, muoto, SPOT };
