/**
 * _fi-world-3s-art2.js: the seasons, the parts of a plant, granite, stones, the Baltic Sea and the other drawings of the pages that
 * only the Finnish year has. Pure functions.
 */
'use strict';
const A = require('./_fi-world-3s-art.js');
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const { R, E, L, F, G, TX, OUT, mark, rot, waves, f1, OWN, SC, big } = A, W = '#FFFFFF', SEA = '#8CC7E8', SKY = '#DDF0F9', GREEN = '#8DBB6A', DG = '#5E8F45';

/* ---------------------------------------------------------------- the seasons */
/** a globe with a tilted axis: r, the lit side ('v' left, 'o' right, 'y' up, 'a' down), empty = the child colours it */
const pallo = (x, y, r, valo, tyhja) => { const id = 'fi3p' + [x, y, r].map(Math.round).join('_'), D2 = Math.PI / 180, nav = (a, k) => [f1(x + Math.sin(a * D2) * r * k), f1(y - Math.cos(a * D2) * r * k)], [nx, ny] = nav(23.5, 1.42), [sx, sy] = nav(203.5, 1.42), mask = { v: [x, y - r, r, 2 * r], o: [x - r, y - r, r, 2 * r], y: [x - r, y, 2 * r, r], a: [x - r, y - r, 2 * r, r] }[valo];
  return L(`M${sx},${sy} L${nx},${ny}`, '#B5482F', Math.max(2.6, r / 13)) + `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">` + R(x - r, y - r, 2 * r, 2 * r, tyhja ? W : '#A9D7EE', 0, 0)
    + (tyhja ? '' : rot(x, y, 23.5, E(0, 0, 0, 0, W, 0) + `<path d="M${f1(-r * 0.55)},${f1(-r * 0.75)} Q${f1(0)},${f1(-r * 1.02)} ${f1(r * 0.5)},${f1(-r * 0.72)} Q${f1(r * 0.62)},${f1(-r * 0.3)} ${f1(r * 0.1)},${f1(-r * 0.32)} Q${f1(-r * 0.4)},${f1(-r * 0.3)} ${f1(-r * 0.55)},${f1(-r * 0.75)} Z M${f1(-r * 0.3)},${f1(-r * 0.12)} Q${f1(r * 0.3)},${f1(-r * 0.2)} ${f1(r * 0.34)},${f1(r * 0.1)} Q${f1(r * 0.1)},${f1(r * 0.7)} ${f1(-r * 0.02)},${f1(r * 0.62)} Q${f1(-r * 0.12)},${f1(r * 0.2)} ${f1(-r * 0.3)},${f1(-r * 0.12)} Z" fill="#8DBB6A"/>`)
      + R(...mask, '#24304F', 0, 0).replace('/>', ' fill-opacity="0.62"/>')) + rot(x, y, 23.5, L(`M${-r},0 H${r}`, tyhja ? '#8A8273' : W, 1.6)) + '</g>' + E(x, y, r, r, 'none', 2.4) + (tyhja ? L(valo === 'v' || valo === 'o' ? `M${x},${y - r} V${y + r}` : `M${x - r},${y} H${x + r}`, OUT, 1.8) : ''); };
/** Finland on that globe at noon: a red point high on the northern half; s = 1 the Sun is on the right, -1 on the left */
const suomi = (x, y, r, s = 0) => { const a = 23.5 * Math.PI / 180, u = 0.3 * s * r, v = -0.72 * r; return E(f1(x + u * Math.cos(a) - v * Math.sin(a)), f1(y + u * Math.sin(a) + v * Math.cos(a)), r > 30 ? 5 : 3, r > 30 ? 5 : 3, '#D9483F', 1.2); };
const aurinko = (x, y, r) => range(12, (i) => rot(x, y, i * 30, L(`M0,${-r - 6} V${-r - 15}`, '#F4B62C', 4))).join('') + E(x, y, r, r, '#FFD35A', 2.4);
const PYS = { kesäkuu: [96, 118, 'o'], syyskuu: [337, 196, 'y'], joulukuu: [578, 118, 'v'], maaliskuu: [337, 42, 'a'] }, PM = { kesäkuu: [40, 60], syyskuu: [262, 212], joulukuu: [634, 60], maaliskuu: [262, 32] };
/** the Earth at four places of its way round the Sun, the axis always tilted the same way */
big.vuodet = { vb: [675, 244], fn: (at = {}) => R(0, 0, 675, 244, '#F7F3E8', 8, 0) + `<ellipse cx="337" cy="118" rx="241" ry="77" fill="none" stroke="#8A8273" stroke-width="2" stroke-dasharray="7 7"/>` + aurinko(337, 118, 24) + F('M196,184 l-14,-1 l8,11 Z', '#8A8273', 0) + F('M478,54 l14,1 l-8,-11 Z', '#8A8273', 0) + Object.values(PYS).map(([x, y, v]) => pallo(x, y, 31, v) + suomi(x, y, 31, v === 'o' ? 1 : v === 'v' ? -1 : 0)).join('') + Object.entries(at).map(([k, l]) => mark(PM[k][0], PM[k][1], l)).join('') };
/** June on the left and December on the right of the Sun, large and white, for the child to colour the lit half */
big.valo = { vb: [675, 190], fn: (names = ['A', 'B']) => R(0, 0, 675, 190, '#F7F3E8', 8, 0) + aurinko(337, 95, 30) + pallo(130, 95, 62, 'o', true) + suomi(130, 95, 62, 1) + pallo(545, 95, 62, 'v', true) + suomi(545, 95, 62, -1) + range(3, (i) => L(`M286,${71 + i * 24} H216 M388,${71 + i * 24} H458`, '#F4B62C', 3)).join('') + mark(26, 26, names[0]) + mark(649, 26, names[1]) };
/** the length of a day in Helsinki as bars of 24 hours: [[label, hours]] */
big.paivat = { vb: [675, 132], fn: (Z) => R(0, 0, 675, 132, W, 0, 0) + Z.map(([n, h], i) => TX(6, 26 + i * 30, n, 16, OUT, 'start') + R(170, 8 + i * 30, 480, 24, '#3E4B73', 4, 0) + R(170 + (24 - h) * 10, 8 + i * 30, h * 20, 24, '#FFD861', 0, 1.6) + R(170, 8 + i * 30, 480, 24, 'none', 4, 1.8) + TX(410, 25 + i * 30, String(h).replace('.', ',') + ' h', 15)).join('') };

/* ---------------------------------------------------------------- a plant with its parts */
const kakkara = (x, y, r) => range(14, (i) => rot(x, y, i * 360 / 14, E(0, -r * 0.72, r * 0.15, r * 0.34, W, 1.4))).join('') + E(x, y, r * 0.38, r * 0.38, '#F4B62C', 1.8);
/** a pressed ox-eye daisy on paper, root and all */
big.kasvi = { vb: [300, 330], fn: (at = {}) => R(4, 4, 292, 322, '#FFFDF4', 6, 2.2) + L('M150,258 q-8,16 -30,26 M150,258 q-2,20 -8,42 M150,258 q6,18 26,30 M150,262 q18,8 40,8 M150,260 q-18,6 -38,4', '#A8713F', 3) + L('M150,262 Q144,180 152,82', OUT, 8) + L('M150,262 Q144,180 152,82', DG, 5) + [[148, 206, -1, 1], [147, 176, 1, 0.9], [149, 146, -1, 0.75]].map(([x, y, s, k]) => `<g transform="translate(${x},${y}) scale(${s * k},${k})">` + F('M0,0 Q16,-22 34,-24 L38,-18 L46,-22 L50,-15 L60,-16 Q44,2 0,4 Z', GREEN, 2) + L('M2,1 L46,-17', DG, 1.6) + '</g>').join('') + [[136, 252, -34], [164, 252, 34]].map(([x, y, a]) => rot(x, y, a, E(0, -16, 8, 22, GREEN, 2))).join('') + kakkara(152, 62, 38)
  + R(120, 226, 60, 10, '#F1E3B4', 1, 1.2) + Object.entries(at).map(([k, l]) => { const p = { kukka: [246, 54, 188, 60], varsi: [246, 118, 153, 118], lehti: [58, 150, 104, 178], juuri: [58, 292, 122, 283] }[k]; return mark(p[0], p[1], l, p[2], p[3], 14); }).join('') };
/** things for the herbarium: a press of books */
OWN.kirjapino = () => [[14, 74, 74, '#4A7BD0'], [20, 60, 66, '#D9483F'], [16, 46, 72, '#5E9E5A'], [24, 32, 60, '#E3A33B']].map(([x, y, w, c]) => R(x, y, w, 14, c, 2, 2.2) + R(x + w - 8, y + 3, 7, 8, '#FBF3E0', 0, 1.2)).join('') + L('M10,90 H92 M30,28 q20,-6 40,-2', '#8A8273', 2.6) + F('M40,30 q10,-8 22,-3 q-8,6 -22,3 Z', GREEN, 1.4);
OWN.kasvilappu = () => R(8, 18, 84, 64, '#FFFDF4', 3, 2.6) + range(4, (i) => L(`M16,${34 + i * 13} H84`, '#8A8273', 1.8)).join('') + R(38, 10, 24, 13, '#F1E3B4', 1, 1.6);

/* ---------------------------------------------------------------- granite and other stones */
const RAKEET = [['M20,20 L96,14 L118,60 L70,92 L22,70 Z', 2], ['M96,14 L176,18 L168,66 L118,60 Z', 1], ['M176,18 L262,14 L272,58 L214,88 L168,66 Z', 2], ['M262,14 L330,20 L322,70 L272,58 Z', 3], ['M330,20 L410,14 L424,72 L370,98 L322,70 Z', 1], ['M410,14 L486,20 L480,84 L424,72 Z', 2], ['M486,20 L560,16 L566,74 L520,100 L480,84 Z', 3], ['M560,16 L650,22 L654,90 L604,104 L566,74 Z', 2],
  ['M22,70 L70,92 L62,150 L18,158 Z', 3], ['M70,92 L118,60 L168,66 L160,128 L108,152 L62,150 Z', 2], ['M168,66 L214,88 L222,146 L160,128 Z', 1], ['M214,88 L272,58 L322,70 L312,134 L262,154 L222,146 Z', 3], ['M322,70 L370,98 L366,156 L312,134 Z', 2], ['M370,98 L424,72 L480,84 L474,146 L420,162 L366,156 Z', 1], ['M480,84 L520,100 L524,160 L474,146 Z', 3], ['M520,100 L566,74 L604,104 L598,152 L524,160 Z', 1], ['M604,104 L654,90 L656,160 L598,152 Z', 3],
  ['M18,158 L62,150 L108,152 L112,206 L24,210 Z', 1], ['M108,152 L160,128 L222,146 L216,208 L112,206 Z', 2], ['M222,146 L262,154 L312,134 L318,206 L216,208 Z', 1], ['M312,134 L366,156 L420,162 L414,208 L318,206 Z', 2], ['M420,162 L474,146 L524,160 L520,210 L414,208 Z', 2], ['M524,160 L598,152 L656,160 L650,208 L520,210 Z', 1]];
const MV = { 1: '#C9CDD1', 2: '#E59A86', 3: '#3A3A3E' };
/** granite seen very near: 1 kvartsi, 2 maasälpä, 3 kiille; empty to colour, or painted */
big.graniitti = { vb: [675, 226], maara: [1, 2, 3].map((n) => RAKEET.filter((x) => x[1] === n).length), fn: (vari) => R(0, 0, 675, 226, '#F7F3E8', 8, 0) + RAKEET.map(([d, n]) => { const p = d.match(/-?\d+/g).map(Number), xs = p.filter((_, i) => !(i % 2)), ys = p.filter((_, i) => i % 2), m = (a) => a.reduce((s, v) => s + v, 0) / a.length; return F(d, vari ? MV[n] : W, 2.2) + (vari ? '' : TX(m(xs), m(ys) + 6, String(n), 18)); }).join('') };
const SILEA = 'M14,56 Q12,28 42,24 Q76,18 88,44 Q94,74 66,80 Q26,86 14,56 Z', ROSO = 'M12,62 L20,34 L36,30 L48,16 L70,22 L84,38 L92,58 L80,76 L58,82 L42,78 L22,80 Z';
const kivi = (d, base, inner, id) => `<clipPath id="fi3k${id}"><path d="${d}"/></clipPath>` + F(d, base, 0) + `<g clip-path="url(#fi3k${id})">${inner}</g>` + `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="2.8" stroke-linejoin="round"/>`;
const tapla = (c, s) => range(34, (i) => E(16 + (i * 29 + s) % 74, 22 + (i * 17 + s * 3) % 58, 3 + i % 3, 2.4 + i % 2, c[i % c.length], 0)).join('');
const raita = (c, k) => range(7, (i) => L(`M4,${26 + i * 9} Q30,${20 + i * 9 + k} 52,${27 + i * 9} T98,${24 + i * 9}`, c[i % c.length], 4.4)).join('');
OWN['kivi-1'] = () => kivi(ROSO, '#E3A797', tapla(['#3A3A3E', '#D9DCDF', '#C97F6C'], 3), 1);          // red granite, rough
OWN['kivi-2'] = () => kivi(SILEA, '#D3D6D8', tapla(['#4A4A4E', '#F4F4F4', '#A9ADB1'], 11), 2);        // grey granite, worn smooth
OWN['kivi-3'] = () => kivi(ROSO, '#B9BDC0', raita(['#5C6066', '#E4E6E8'], 5), 3);                     // striped gneiss, rough
OWN['kivi-4'] = () => kivi(SILEA, '#D9BBA6', raita(['#8B5A45', '#F0E0D2'], -6), 4);                   // striped gneiss, worn smooth
OWN['kivi-5'] = () => kivi(ROSO, '#DDE0E2', tapla(['#6A6E73', '#B7BBBF', '#3A3A3E'], 23), 5);
OWN['kivi-6'] = () => kivi(SILEA, '#C2C6BE', raita(['#6D7568', '#E7EAE2'], 8), 6);
/** ice moves over the rock and carries a boulder */
SC.jaatikko = () => R(0, 0, 160, 120, SKY, 6, 0) + F('M0,96 Q60,84 160,92 V120 H0 Z', '#A9A7A0', 2) + F('M0,20 Q50,14 104,34 Q126,60 122,88 Q60,82 0,94 Z', '#EAF6FC', 2.4) + F('M66,76 L74,64 L88,64 L94,74 L86,84 L72,84 Z', '#8E8B84', 2) + L('M20,36 q20,-4 40,4 M16,54 q24,-4 48,4', '#B9DCEC', 2.4) + L('M126,52 H146', '#B5482F', 4) + F('M154,52 l-12,-8 v16 Z', '#B5482F', 0);
SC.silokallio = () => R(0, 0, 160, 120, SKY, 6, 0) + R(0, 74, 160, 46, SEA, 0, 0) + waves(8, 88, 4) + F('M0,120 V92 Q30,58 88,66 Q130,72 150,120 Z', '#C9A79A', 2.4) + L('M22,88 Q58,72 108,84 M34,98 Q70,84 122,98 M54,108 Q84,98 130,110', '#A37F73', 1.8);
OWN.porras = () => F('M8,88 V70 H34 V52 H60 V34 H92 V88 Z', '#C3C6C8', 2.8) + L('M34,70 H92 M60,52 H92', '#7E8286', 2) + range(16, (i) => E(16 + (i * 23) % 72, 74 + (i * 7) % 12, 1.4, 1.4, '#6A6E73', 0)).join('');

/* ---------------------------------------------------------------- the Baltic Sea */
const pohja = (vesi) => R(0, 0, 160, 120, vesi, 6, 0) + F('M0,104 Q40,96 80,103 T160,100 V120 H0 Z', '#CDB489', 0);
/** nutrients from the field into the sea; far more algae; murky water; no air at the bottom */
SC.ravinteet = () => R(0, 0, 160, 120, SKY, 6, 0) + F('M0,44 L88,50 L104,66 L104,120 H0 Z', '#C98F5E', 2) + range(9, (i) => L(`M${6 + i * 9.5},${46 + i * 0.6} v-13 m-3,5 l3,-5 l3,5`, DG, 2)).join('') + R(104, 72, 56, 48, SEA, 0, 0) + waves(108, 78, 3) + [[60, 64], [76, 72], [92, 82], [112, 90], [128, 98]].map(([x, y]) => E(x, y, 4, 4, '#F4B62C', 1.4)).join('') + L('M42,60 Q74,66 96,88', '#B5482F', 3) + F('M103,94 l-12,-2 l7,-9 Z', '#B5482F', 0);
SC.levat = () => R(0, 0, 160, 120, SKY, 6, 0) + R(0, 34, 160, 86, SEA, 0, 0) + range(46, (i) => E(5 + (i * 23.7) % 152, 38 + (i * i * 3.1) % 34, 8, 4.4, i % 2 ? '#8DB84A' : '#6E9E38', 0)).join('') + L('M0,34 H160', '#5E8B36', 3);
SC.samea = () => pohja('#A8B98A') + range(30, (i) => E(6 + (i * 41) % 150, 8 + (i * 23) % 88, 2.6, 2.2, '#7E9458', 0)).join('') + G(80, 58, 1, F('M-22,0 Q-4,-14 16,0 Q-4,14 -22,0 Z M14,0 l12,-8 v16 Z', '#8FA08A', 1.8) + E(-12, -2, 1.8, 1.8, OUT, 0));
SC.hapeton = () => R(0, 0, 160, 120, '#7C93A3', 6, 0) + F('M0,92 Q40,84 80,91 T160,88 V120 H0 Z', '#3F3B38', 0) + [[36, 88], [74, 92], [118, 88]].map(([x, y], i) => G(x, y, 1, F('M-9,2 Q-10,-8 0,-9 Q10,-8 9,2 Z', '#C9BFB0', 1.8) + L('M-5,-6 V1 M0,-8 V1 M5,-6 V1', '#8A8273', 1.4))).join('') + L('M20,40 q10,-6 20,0 M96,30 q10,-6 20,0', '#5F7484', 2.4);
SC.puhdistamo = () => R(0, 0, 160, 120, SKY, 6, 0) + R(0, 70, 160, 50, '#A9CF7C', 0, 0) + R(12, 34, 44, 40, '#E9DFC8', 2, 2.2) + R(20, 44, 10, 10, '#BFE0EE', 0, 1.6) + R(38, 44, 10, 10, '#BFE0EE', 0, 1.6) + [[92, 84], [132, 84]].map(([x, y]) => E(x, y, 19, 11, '#7FBEDC', 2.4) + L(`M${x - 19},${y} H${x + 19}`, OUT, 1.8)).join('') + L('M56,62 H74 Q78,62 78,84', '#6E7780', 5);
SC.sinilevarannalla = () => R(0, 0, 160, 120, SKY, 6, 0) + F('M0,84 Q80,74 160,86 V120 H0 Z', '#F0DDA8', 1.8) + F('M0,40 H160 V86 Q80,74 0,84 Z', '#8DB84A', 0) + range(18, (i) => L(`M${4 + (i * 31) % 140},${46 + (i * 11) % 30} q6,-3 14,0`, '#5E8B36', 2.4)).join('') + L('M0,40 H160', '#5E8B36', 2);
