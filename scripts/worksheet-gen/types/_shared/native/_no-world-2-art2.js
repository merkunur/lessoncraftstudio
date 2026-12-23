/**
 * _no-world-2-art2.js: the big drawings of the Norwegian 2. trinn pages (440 units wide unless noted): the layers of the
 * forest, water, the year with and without sun, the primstav, maps, a living room of 1965, a farm of 1910, the church, the
 * patterns. Called with the module of the small drawings; letters are given by the page, so they differ from copy to copy.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-1-art.js');
const N1 = require('./_no-world-1-art.js');
const GEO = require('../../../data/sach/no-world-2-geo.js');
const { R, E, L, F, G, TX, person, sun, cloud, spruce, OUT } = A;
const { kid } = B;
const { hus, win, lys, flagg } = N1;
const RED = '#D9534F', GREEN = '#5FAF5B', DG = '#3F8F5B', TEAL = '#2A9D8F', CORAL = '#F2784B', GOLD = '#F4C542', WOOD = '#B07A48', DW = '#7A5230', GREY = '#9AA4AE', WATER = '#8CC7E8', SNOW = '#F7FBFE', BLUE = '#4A7BD0', NIGHT = '#26304A', CREAM = '#FFF6E0', FALU = '#A8433A', SKY = '#E4F2FA', LAWN = '#B9DDA0', LEAF = '#6FB56A';
const f1 = (n) => +(+n).toFixed(1);
/** a letter in a white circle, with a line to the thing when (tx, ty) is given */
const mk = (x, y, t, tx, ty) => (t === undefined ? '' : (tx !== undefined ? L(`M${x},${y} L${tx},${ty}`, OUT, 1.8) + E(tx, ty, 2.4, 2.4, OUT, 0) : '') + E(x, y, 11.5, 11.5, '#FFFFFF', 2) + TX(x, y + 5.6, t, 16, OUT));
const txt = (x, y, t, s = 12, c = OUT, a = 'start', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="'Baloo 2',cursive" font-weight="${w}" font-size="${s}" fill="${c}">${t}</text>`;
const ramme = (w, h, c) => R(1, 1, w - 2, h - 2, c, 6, 2);

module.exports = (P) => {
  const { fjell, stjerne, rot } = P;
  const D = {};

  /* the four layers of the forest: letters for trærne, buskene, lyng og blomster, mosen */
  D.skog = ([t, b, l, m]) => {
    const lov = (x, y, s, c) => G(x, y, s, L('M0,0 L0,-40', OUT, 13) + L('M0,0 L0,-40', '#E9E4DA', 9) + L('M-3,-10 l5,0 M-2,-22 l5,0 M-3,-32 l5,0', '#5A5148', 2) + E(0, -66, 36, 32, c, 1.8) + E(-22, -50, 20, 17, c, 0) + E(22, -50, 20, 17, c, 0));
    const busk = (x, y, s) => G(x, y, s, L('M0,0 L-8,-14 M0,0 L8,-15 M0,0 L0,-18', DW, 3) + F('M-24,-8 Q-30,-22 -17,-25 Q-13,-39 2,-35 Q17,-39 19,-25 Q31,-21 24,-8 Q0,-1 -24,-8 Z', '#5FA35B', 1.6) + [[-12, -18], [4, -26], [13, -14], [-2, -12]].map(([x1, y1]) => E(x1, y1, 2.4, 2.4, RED, 0.8)).join(''));
    const lyng = (x, y, k) => (k % 3 === 0 ? L(`M${x},${y} l-3,-13 M${x},${y} l3,-15 M${x},${y} l8,-10`, '#5C7F4A', 2) + [[-3, -14], [3, -16], [8, -11], [-1, -10], [5, -9]].map(([a, c]) => E(x + a, y + c, 2, 2.6, '#B46AA8', 0.7)).join('') : k % 3 === 1 ? L(`M${x},${y} L${x},${y - 14}`, DG, 1.8) + [0, 72, 144, 216, 288].map((a) => rot(x, y - 16, a, E(0, -3.6, 1.9, 3, '#FFFFFF', 0.7))).join('') + E(x, y - 16, 1.7, 1.7, GOLD, 0.6) : L(`M${x},${y} q-8,-8 -12,-7 M${x},${y} q-3,-12 -6,-15 M${x},${y} q3,-12 6,-15 M${x},${y} q8,-8 12,-7`, '#4F9A55', 2.4));
    return ramme(440, 270, SKY) + F('M2,226 L438,222 L438,264 Q438,268 434,268 L6,268 Q2,268 2,264 Z', '#8A6242', 1.6)
      + [[70, 232, 2.6], [176, 230, 2.9], [330, 230, 2.7]].map(([x, y, s]) => spruce(x, y, s)).join('') + lov(252, 232, 1.75, '#86C06C') + lov(386, 230, 1.35, '#86C06C')
      + [[34, 228, 1.1], [124, 230, 1.2], [218, 230, 1], [292, 230, 1.15], [372, 228, 1]].map(([x, y, s]) => busk(x, y, s)).join('')
      + [14, 58, 82, 98, 150, 166, 196, 244, 262, 318, 340, 352, 396, 412, 426].map((x, i) => lyng(x, 233, i)).join('')
      + Array.from({ length: 24 }, (_, i) => E(15 + i * 17.8, 236, 11, 5.4, i % 2 ? '#6FA04C' : '#83B45C', 1)).join('')
      + mk(26, 60, t, 58, 82) + mk(152, 176, b, 128, 206) + mk(314, 184, l, 318, 220) + mk(214, 256, m, 206, 238);
  };

  /* a glass without a lid on three Mondays: how high the water stands (cm) */
  D.glass3 = (a) => ramme(440, 190, '#FBF7EC') + a.map((v, i) => { const x = 30 + i * 140, y = (c) => 160 - c * 11.4; return txt(x + 38, 24, ['første dag', 'etter 1 uke', 'etter 2 uker'][i], 15, OUT, 'middle') + R(x + 6, y(v), 64, y(0) - y(v), WATER, 0, 0) + L(`M${x + 6},${y(v)} L${x + 70},${y(v)}`, '#3E7FA8', 2.6) + L(`M${x + 6},${y(11)} L${x + 6},${y(0)} L${x + 70},${y(0)} L${x + 70},${y(11)}`, OUT, 3) + Array.from({ length: 11 }, (_, c) => L(`M${x + 78},${y(c)} L${x + (c % 5 ? 85 : 89)},${y(c)}`, OUT, 1.6) + (c % 2 === 0 ? txt(x + 92, y(c) + 4, c, 11) : '')).join('') + L(`M${x + 78},${y(0)} L${x + 78},${y(10)}`, OUT, 1.8) + txt(x + 92, y(11) + 2, 'cm', 11); }).join('');

  /* a filter in half a bottle: letters for grus, sand, bomull */
  D.filter = ([g, s, b]) => ramme(440, 220, '#FBF7EC') + F('M150,54 L172,130 Q178,146 190,152 L190,172 L210,172 L210,152 Q222,146 228,130 L250,54 Z', '#EEF6FA', 2.6) + F('M157,78 L166,108 L234,108 L243,78 Z', '#A9A295', 1.6) + Array.from({ length: 15 }, (_, i) => E(164 + (i % 8) * 10.3, 86 + Math.floor(i / 8) * 13, 5.6, 5, ['#8E969C', '#B9BFC4', '#74797E'][i % 3], 1.2)).join('') + F('M166,108 L172,130 Q174,136 178,142 L222,142 Q226,136 228,130 L234,108 Z', '#E7C98B', 1.6) + [[176, 116], [188, 122], [200, 114], [214, 121], [225, 115], [184, 134], [206, 132]].map(([x, y]) => E(x, y, 1.4, 1.2, '#B08A48', 0)).join('') + F('M178,142 Q184,150 190,153 L190,164 L210,164 L210,153 Q216,150 222,142 Q210,138 200,142 Q190,138 178,142 Z', '#FFFFFF', 1.6)
    + F('M150,150 L150,206 Q150,210 154,210 L246,210 Q250,210 250,206 L250,150', 'none', 2.6) + R(152, 192, 96, 16, '#CFE5EE', 2, 0) + L('M152,192 L248,192', '#8FB7C9', 1.8) + E(200, 180, 2.4, 4, '#CFE5EE', 1)
    + rot(124, 34, 38, F('M-26,-16 L18,-16 L18,16 L-26,16 Z', '#EEF6FA', 2.2) + F('M-6,-14 L16,-14 L16,14 L4,14 Z', '#8A6B4A', 0)) + F('M146,38 Q168,40 176,60 L190,76 L176,76 L164,58 Q156,48 142,48 Z', '#8A6B4A', 1.4) + txt(24, 92, 'skittent vann', 13) + txt(268, 204, 'klarere vann', 13)
    + mk(310, 84, g, 238, 92) + mk(310, 124, s, 226, 122) + mk(310, 162, b, 206, 154);

  /* a glass pressed down in water, dry paper in it */
  D.luftglass = () => ramme(440, 190, '#FBF7EC') + F('M100,56 L340,56 L330,172 Q329,178 322,178 L118,178 Q111,178 110,172 Z', '#CFE8F5', 0) + R(103, 70, 234, 1, WATER, 0, 0) + F('M101.4,72 L338.6,72 L330,172 Q329,178 322,178 L118,178 Q111,178 110,172 Z', WATER, 0) + L('M100,40 L110,172 Q111,178 118,178 L322,178 Q329,178 330,172 L340,40', OUT, 3.2) + L('M102,72 L338,72', '#3E7FA8', 2.6)
    + F('M184,62 L256,62 L264,154 L176,154 Z', '#F6FBFD', 0) + F('M177.4,140 L262.6,140 L264,154 L176,154 Z', WATER, 0) + L('M177.4,140 L262.6,140', '#3E7FA8', 2.2) + L('M176,154 L184,62 L256,62 L264,154', OUT, 3) + F('M190,66 L250,66 Q252,86 238,84 Q230,94 218,86 Q204,94 200,84 Q186,86 190,66 Z', '#FFFFFF', 2) + L('M202,74 l8,4 M222,72 l10,5', GREY, 1.6)
    + txt(368, 80, 'papir', 14) + L('M364,76 L246,76', OUT, 1.6) + txt(368, 168, 'vann', 14) + L('M364,164 L300,150', OUT, 1.6);

  /* the way of the water: letters for bekken, innsjøen, elva, fjorden */
  D.vannvei = ([b, i, e, f]) => ramme(440, 230, SKY) + fjell(8, 104, 170, 88) + fjell(120, 104, 120, 62, '#9DB0BA') + F('M2,102 Q120,92 250,104 Q340,110 438,100 L438,224 Q438,228 434,228 L6,228 Q2,228 2,224 Z', LAWN, 1.6)
    + F('M300,112 Q330,104 438,104 L438,224 Q438,228 434,228 L330,228 Q296,214 312,186 Q328,156 304,138 Q288,124 300,112 Z', '#4F9CC4', 1.8) + fjell(352, 112, 84, 58, '#8FA3B0') + L('M344,150 q9,-5 18,0 t18,0 M352,186 q9,-5 18,0 t18,0 M372,212 q9,-5 18,0 t18,0', '#CFE8F5', 2.4)
    + L('M82,48 Q70,70 84,86 Q100,104 88,122 Q80,134 92,142', OUT, 7.6) + L('M82,48 Q70,70 84,86 Q100,104 88,122 Q80,134 92,142', WATER, 5)
    + F('M176,158 Q214,150 240,168 Q268,188 318,186 L316,204 Q258,208 228,186 Q204,172 174,178 Z', WATER, 1.8) + E(126, 160, 58, 24, '#6FB0D4', 2) + R(168, 160, 16, 15, '#6FB0D4', 0, 0) + L('M100,154 q8,-4 16,0 M122,168 q8,-4 16,0 M222,176 q8,2 14,7 M268,194 q9,3 17,2', '#E8F6FC', 2.2)
    + [[30, 150, 0.7], [44, 190, 0.8], [18, 206, 0.8], [200, 142, 0.7], [226, 138, 0.62], [86, 216, 0.7], [160, 220, 0.72], [270, 160, 0.6], [252, 226, 0.7]].map(([x, y, s]) => spruce(x, y, s)).join('') + G(392, 168, 0.9, F('M-20,0 L20,0 L15,9 L-15,9 Z', RED, 1.8) + F('M0,-2 L0,-26 L15,-2 Z', '#FFFFFF', 1.6))
    + mk(124, 76, b, 92, 98) + mk(126, 200, i, 126, 172) + mk(230, 214, e, 238, 180) + mk(350, 136, f, 336, 164);

  /* the sun over the year: Tromsø (gone 26 November to 17 January, up all day 18 May to 25 July) and Kristiansand */
  D.aarstriper = () => {
    const MN = ['jan', 'feb', 'mar', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'des'], DG0 = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334], x0 = 104, w = 324, X = (m, d) => x0 + (DG0[m - 1] + d - 1) / 365 * w;
    const bar = (y, name, dark, light) => txt(8, y + 23, name, 14.5) + R(x0, y, w, 34, '#BFD3E6', 0, 0) + dark.map(([a, b]) => R(a, y, b - a, 34, NIGHT, 0, 0)).join('') + light.map(([a, b]) => R(a, y, b - a, 34, GOLD, 0, 0)).join('') + R(x0, y, w, 34, 'none', 0, 2.2) + DG0.slice(1).map((_, i) => L(`M${f1(X(i + 2, 1))},${y} L${f1(X(i + 2, 1))},${y + 34}`, '#6B7680', 0.9)).join('');
    return ramme(440, 176, '#FFFFFF') + MN.map((m, i) => txt(f1((X(i + 1, 1) + (i < 11 ? X(i + 2, 1) : x0 + w)) / 2), 22, m, 12, OUT, 'middle')).join('') + bar(30, 'Tromsø', [[x0, X(1, 17)], [X(11, 26), x0 + w]], [[X(5, 18), X(7, 25)]]) + bar(76, 'Kristiansand', [], [])
      + txt(12, 132, 'Sola …', 13) + [[12, GOLD, 'er oppe hele døgnet'], [158, '#BFD3E6', 'går opp og ned hver dag'], [322, NIGHT, 'står ikke opp']].map(([x, c, t]) => R(x, 142, 18, 18, c, 2, 1.8) + txt(x + 23, 156, t, 11.5)).join('');
  };

  /* the primstav: two sides, a notch for each day, a few signs */
  D.primstav = () => {
    const side = (y, name, sg) => txt(12, y + 26, name, 14) + F(`M104,${y} L424,${y} Q432,${y} 432,${y + 8} L432,${y + 34} Q432,${y + 42} 424,${y + 42} L104,${y + 42} L90,${y + 30} L74,${y + 28} L74,${y + 14} L90,${y + 12} Z`, '#D8AC77', 2.2) + Array.from({ length: 52 }, (_, i) => L(`M${110 + i * 6.1},${y + 42} L${110 + i * 6.1},${y + (i % 7 === 0 ? 30 : 34)}`, '#5A3A20', 1.5)).join('') + sg.map(([x, k]) => `<g transform="translate(${x} ${y + 1}) scale(0.29)">${P.OWN['ps-' + k]().replace(/^<rect[^>]*>/, '').replace(/^<path[^>]*>/, '')}</g>`).join('');
    return ramme(440, 130, '#FFFFFF') + side(14, 'sommer', [[106, 'tre'], [218, 'sol'], [276, 'oks'], [382, 'vekt']]) + side(74, 'vinter', [[106, 'vott'], [180, 'krok'], [226, 'horn']]);
  };

  /* a dandelion with its root: letters for blomsten, stilken, bladet, roten */
  D.engplante = ([b, s, l, r]) => ramme(440, 220, SKY) + F('M2,136 Q110,128 220,135 T438,132 L438,214 Q438,218 434,218 L6,218 Q2,218 2,214 Z', '#8A6242', 1.8) + F('M2,136 Q110,128 220,135 T438,132 L438,140 Q330,144 220,142 T2,144 Z', LAWN, 0) + L('M220,134 Q216,90 220,54', OUT, 9) + L('M220,134 Q216,90 220,54', '#9CC76A', 6)
    + [[-1, 1], [1, 1], [-1, 0.72], [1, 0.72]].map(([d, k]) => G(220, 134, 1, F(`M0,0 Q${-16 * d * k},${-10 * k} ${-30 * d * k},${-8 * k} L${-32 * d * k},${-18 * k} L${-46 * d * k},${-12 * k} L${-52 * d * k},${-24 * k} L${-66 * d * k},${-14 * k} L${-92 * d * k},${-24 * k} Q${-84 * d * k},${-4 * k} ${-60 * d * k},${-2 * k} Q${-30 * d * k},${4 * k} 0,0 Z`, k === 1 ? GREEN : '#74BE66', 1.8))).join('')
    + Array.from({ length: 18 }, (_, i) => rot(220, 44, i * 20, E(0, -20, 5, 12, '#F6CE3E', 1.4))).join('') + Array.from({ length: 12 }, (_, i) => rot(220, 44, i * 30 + 10, E(0, -11, 4, 8, '#F9DC64', 1.2))).join('') + E(220, 44, 6, 6, '#EDB92E', 1.2)
    + F('M213,136 Q210,168 218,208 Q222,212 224,206 Q230,168 227,136 Z', '#C99A6A', 2) + L('M215,156 q-14,6 -22,18 M226,162 q14,5 20,18 M217,180 q-10,6 -13,16', '#C99A6A', 3)
    + mk(330, 40, b, 240, 42) + mk(120, 78, s, 216, 86) + mk(364, 100, l, 288, 118) + mk(112, 186, r, 213, 172);

  /* a vote on the board: names and marks in groups of five */
  D.stemmer3 = (V, N) => ramme(440, 190, '#2F5D50') + V.map((v, i) => { const y = 24 + i * 58, n = N[i]; return txt(20, y + 26, v, 17, '#FFFFFF') + Array.from({ length: n }, (_, k) => { const g = Math.floor(k / 5), j = k % 5, x = 236 + g * 62 + j * 9; return j < 4 ? L(`M${x},${y + 4} L${x},${y + 34}`, '#FFFFFF', 3.4) : L(`M${236 + g * 62 - 6},${y + 31} L${236 + g * 62 + 34},${y + 7}`, GOLD, 3.4); }).join('') + (i < 2 ? L(`M16,${y + 46} L424,${y + 46}`, '#7FA598', 1.4) : ''); }).join('');

  /* the school seen from above; X = the classroom, the way out crosses no wall */
  const SK = [{ x: 88, ud: 'W' }, { x: 176, ud: 'E' }, { x: 264, ud: 'W' }, { x: 264, ud: 'E' }, { x: 88, ud: 'E' }];
  D.skolekart = (no) => {
    const k = SK[(no - 1) % 5], rom = ['bibliotek', '2A', '2B', '3A'], fyr = (x, y, ut) => G(x, y, 1, R(-11, -11, 22, 22, '#1E9A50', 2, 1.6) + L(ut < 0 ? 'M5,0 L-5,0 M-1,-4 L-5,0 L-1,4' : 'M-5,0 L5,0 M1,-4 L5,0 L1,4', '#FFFFFF', 2.4));
    const rx = [44, 132, 220, 308];
    return ramme(440, 220, '#DCEBD0') + R(40, 24, 360, 132, '#FFFFFF', 0, 3.4) + rx.map((x, i) => R(x - 4 + (i ? 0 : 0), 24, i === 3 ? 96 : 88, 74, ['#F6E7C8', '#E3EFF8', '#F8E1DC', '#E4F1DC'][i], 0, 2.6) + txt(x + 40, 50, rom[i], 15, OUT, 'middle') + R(x + 28, 95, 26, 6, '#FFFFFF', 0, 0)).join('') + R(40, 24, 360, 132, 'none', 0, 3.4)
      + R(37, 112, 7, 28, '#FFFFFF', 0, 0) + R(396, 112, 7, 28, '#FFFFFF', 0, 0) + fyr(20, 126, -1) + fyr(420, 126, 1) + txt(220, 132, 'gang', 14, '#6B7680', 'middle') + R(188, 150, 64, 6, '#8A95A0', 0, 1.4) + txt(220, 147, '', 9)
      + G(k.ud === 'W' ? 70 : 370, 190, 1, R(-26, -17, 52, 34, '#1E9A50', 4, 2) + [[-9, 0, 0.7], [0, -2, 0.9], [9, 0, 0.7]].map(([x, y, s]) => G(x, y + 3, s, E(0, -9, 4.6, 4.6, '#FFFFFF', 0) + F('M-6,10 L-6,-1 Q0,-6 6,-1 L6,10 Z', '#FFFFFF', 0))).join('')) + txt(k.ud === 'W' ? 104 : 336, 195, 'møteplass', 14, OUT, k.ud === 'W' ? 'start' : 'end') + [[120, 206], [150, 200], [290, 204], [318, 210]].filter(([x]) => (k.ud === 'W' ? x > 230 : x < 230)).map(([x, y]) => E(x, y, 11, 9, LEAF, 1.6)).join('')
      + TX(k.x, 84, 'X', 26, RED);
  };
  D.skolekartKey = (no) => { const k = SK[(no - 1) % 5]; return `ut døra til gangen, til ${k.ud === 'W' ? 'venstre' : 'høyre'} og ut den grønne utgangen til møteplassen`; };

  /* a living room of 1965: letters by name */
  D.stue60 = (at) => ramme(440, 230, '#EFE3C6') + Array.from({ length: 14 }, (_, i) => L(`M${16 + i * 32},4 L${16 + i * 32},158`, '#E4D3AC', 5)).join('') + R(2, 158, 436, 70, '#B98A5A', 0, 0) + L('M2,158 L438,158', OUT, 2) + E(220, 200, 128, 20, '#C8704A', 1.8) + E(220, 200, 96, 13, '#E9B06A', 1.4)
    + R(176, 22, 74, 66, '#CFE8F6', 1, 3) + L('M213,22 L213,88 M176,54 L250,54', '#FFFFFF', 4) + F('M166,16 L190,16 Q186,56 170,96 L166,96 Z M260,16 L236,16 Q240,56 256,96 L260,96 Z', '#D98A3A', 1.8)
    /* the wood stove */ + R(20, 14, 13, 82, '#33302B', 0, 1.8) + R(8, 96, 54, 62, '#3A3F45', 3, 2.4) + R(16, 106, 38, 24, '#1F2226', 2, 1.8) + G(35, 128, 0.62, F('M0,0 Q-10,-8 -4,-18 Q-3,-12 0,-12 Q-2,-22 5,-28 Q4,-18 9,-14 Q12,-5 0,0 Z', '#F08A3C', 1)) + L('M12,158 L12,166 M58,158 L58,166', '#33302B', 4)
    /* the television on legs */ + G(268, 84, 0.95, P.OWN.tv60())
    /* the radio on a shelf */ + R(90, 98, 70, 6, WOOD, 0, 1.8) + R(100, 68, 50, 30, '#A9714A', 4, 2.2) + R(106, 74, 24, 18, '#E7D3A0', 2, 1.4) + L('M110,79 L126,79 M110,84 L126,84 M110,88 L126,88', '#8E6430', 1.3) + E(140, 78, 4, 4, CREAM, 1.3) + E(140, 90, 4, 4, CREAM, 1.3)
    /* the telephone on a small table, with its cord */ + R(378, 122, 52, 6, WOOD, 1, 2) + L('M386,128 L382,186 M422,128 L426,186', DW, 4) + G(404, 122, 1, F('M-19,0 Q-17,-13 -9,-15 L9,-15 Q17,-13 19,0 Z', '#26282C', 2) + E(0, -6, 6.6, 5.6, '#F4F1E6', 1.4) + F('M-21,-16 Q-21,-25 -11,-25 L11,-25 Q21,-25 21,-16 L12,-16 Q12,-19 8,-19 L-8,-19 Q-12,-19 -12,-16 Z', '#26282C', 1.8)) + L('M423,121 q9,6 4,14 q-6,6 2,12 q7,7 -1,14', '#26282C', 2)
    /* a low table with a milk bottle and the record player */ + E(150, 168, 72, 13, '#A9714A', 2.2) + L('M98,176 L90,216 M202,176 L210,216', DW, 5) + G(96, 116, 0.52, P.OWN.melkeflaske()) + G(144, 122, 0.52, P.OWN.platespiller())
    + mk(48, 30, at.vedovnen, 34, 60) + mk(150, 42, at.radioen, 134, 70) + mk(354, 70, at.fjernsynet, 334, 104) + mk(410, 66, at.telefonen, 406, 98) + mk(76, 196, at.melkeflaska, 114, 152) + mk(232, 124, at.platespilleren, 192, 144);

  /* an old photograph of a farm: brown tones */
  D.foto1910 = () => {
    const s0 = '#F1E4C8', s1 = '#D9C49A', s2 = '#B99C6B', s3 = '#8A6C43', s4 = '#5B4428', s5 = '#3B2A18';
    const folk = (x, y, s, inner) => G(x, y, s, inner);
    return R(1, 1, 438, 228, '#FFFDF6', 2, 2) + R(12, 12, 416, 206, s0, 0, 1.8) + F('M12,92 L80,48 L132,84 L206,40 L280,86 L346,58 L428,94 L428,130 L12,130 Z', s1, 1.4) + F('M12,128 Q160,114 428,126 L428,218 L12,218 Z', '#CDB383', 1.4)
      /* the house of timber */ + R(34, 78, 128, 78, s3, 0, 2) + [90, 102, 114, 126, 138].map((y) => L(`M34,${y} L162,${y}`, s4, 1.6)).join('') + F('M24,80 L98,36 L172,80 Z', s4, 2) + R(112, 38, 13, 24, s2, 0, 1.8) + R(50, 96, 24, 22, s0, 0, 2) + L('M62,96 L62,118 M50,107 L74,107', s5, 1.6) + R(110, 100, 26, 56, s4, 0, 2) + E(131, 130, 1.8, 1.8, s0, 0)
      /* the woman with a headscarf and a bucket */ + folk(198, 196, 1.12, F('M-13,0 L-8,-36 Q0,-42 8,-36 L13,0 Z', s4, 1.6) + F('M-8,-2 L-5,-28 L5,-28 L8,-2 Z', s0, 1.3) + E(0, -48, 7.6, 8.4, '#E3CDA4', 1.4) + F('M-9,-42 Q-11,-60 0,-60 Q11,-60 9,-42 L5,-36 L0,-40 L-5,-36 Z M-6,-47 Q-6,-54 0,-54 Q6,-54 6,-47 Q5,-41 0,-41 Q-5,-41 -6,-47 Z', s2, 1.4) + [[-7, -54], [0, -57.5], [7, -54], [-7.6, -45], [7.6, -45]].map(([a, b]) => E(a, b, 1.1, 1.1, s0, 0)).join('') + F('M0,-40 L-6,-33 L0,-35 L6,-33 Z', s2, 1.2) + E(-2.4, -48, 0.9, 1.2, s5, 0) + E(2.4, -48, 0.9, 1.2, s5, 0) + L('M-7,-32 L-17,-16', s5, 6) + L('M-7,-32 L-17,-16', s4, 3.6) + L('M-31,-16 Q-19,-34 -7,-16', s5, 1.8) + F('M-31,-15 L-7,-15 L-11,7 L-27,7 Z', '#EDE0C2', 1.9) + E(-19, -15, 12, 3.6, '#FFFDF6', 1.7) + L('M-29.4,-7 L-8.6,-7 M-28,1 L-10,1', s5, 1.5))
      /* the boy with a peaked cap */ + folk(244, 200, 0.94, L('M-5,-20 L-6,-1 M5,-20 L6,-1', s5, 8) + L('M-5,-20 L-6,-2 M5,-20 L6,-2', s3, 5) + F('M-9,-18 L-8,-40 Q0,-44 8,-40 L9,-18 Z', s2, 1.6) + L('M-8,-37 L-15,-22 M8,-37 L15,-22', s5, 6) + L('M-8,-37 L-15,-22 M8,-37 L15,-22', s2, 3.6) + E(0, -50, 7.4, 8, '#E3CDA4', 1.4) + F('M-9,-53 Q-8,-62 1,-62 Q10,-61 9,-53 L15,-52 Q15,-49 8,-50 Z', s4, 1.4) + E(-2, -49, 0.9, 1.2, s5, 0) + E(3, -49, 0.9, 1.2, s5, 0) + L('M-2,-45 q2.4,1.6 4.6,0', s5, 1.1))
      /* a horse before the cart (it stands to the left of the cart) */ + folk(312, 190, 1.02, L('M-15,-24 L-17,0 M-7,-24 L-7,0 M13,-24 L12,0 M20,-24 L22,0', s5, 7) + L('M-15,-24 L-17,-1 M-7,-24 L-7,-1 M13,-24 L12,-1 M20,-24 L22,-1', s3, 4.6) + E(2, -32, 25, 12, s3, 1.8) + F('M-14,-36 L-27,-58 L-17,-64 L-3,-42 Z', s3, 1.8) + F('M-18,-66 L-36,-54 Q-37,-46 -30,-47 L-18,-54 Z', s3, 1.8) + F('M-18,-65 L-16,-73 L-12,-63 Z', s3, 1.4) + L('M-13,-64 Q-5,-54 0,-42', s5, 4.6) + E(-22, -58, 1.3, 1.5, s5, 0) + L('M26,-36 q7,5 4,19', s5, 4)) + L('M308,160 L378,164', s5, 3) + F('M352,150 L418,150 L412,172 L358,172 Z', s2, 2) + E(385, 182, 16, 16, 'none', 3) + E(385, 182, 3, 3, s5, 0) + [0, 45, 90, 135].map((a) => rot(385, 182, a, L('M0,-15 L0,15', s5, 1.8))).join('')
      /* a hen */ + folk(122, 200, 1, E(0, -9, 11, 8, s1, 1.6) + F('M8,-12 L13,-23 L20,-22 L16,-9 Z', s1, 1.4) + F('M20,-21 L25,-19 L20,-17 Z', s4, 1) + L('M14,-24 l1,-4 l3,2 l3,-2 l0,4', s4, 1.6) + F('M-9,-12 L-19,-20 L-13,-6 Z', s1, 1.4) + E(17, -20, 0.9, 1, s5, 0) + L('M-3,-2 L-3,4 M3,-2 L3,4', s5, 1.6));
  };

  /* a line of time: four years at their true distance, with what happened */
  D.linje = (Y, H) => {
    const x = (y) => 34 + (y - Y[0]) / (Y[3] - Y[0]) * 360, box = (t) => { const w = String(t).split(' '), o = ['']; for (const v of w) { if ((o[o.length - 1] + ' ' + v).trim().length > 15) o.push(v); else o[o.length - 1] = (o[o.length - 1] + ' ' + v).trim(); } return o; };
    return ramme(440, 150, '#FFFFFF') + L('M16,84 L418,84', OUT, 4) + F('M416,76 L432,84 L416,92 Z', OUT, 1) + Array.from({ length: Y[3] - Y[0] + 1 }, (_, i) => L(`M${f1(34 + i * 12)},${i % 10 === 0 ? 75 : 79} L${f1(34 + i * 12)},${i % 10 === 0 ? 93 : 89}`, OUT, 1.6)).join('')
      + Y.map((y, i) => { const X = x(y), up = i % 2 === 0, cx = Math.max(48, Math.min(386, X)), T = box(H[i]); return E(X, 84, 6.6, 6.6, [RED, BLUE, GREEN, GOLD][i], 2) + txt(f1(cx), up ? 112 : 68, y, 16, OUT, 'middle') + T.map((t, k) => txt(f1(cx), up ? 128 + k * 14 : 50 - (T.length - 1 - k) * 14, t, 12.5, OUT, 'middle', 600)).join(''); }).join('');
  };

  /* a small town in squares A to E and 1 to 4 */
  D.rutekart = (at) => {
    const x0 = 34, y0 = 26, w = 68, h = 50, T = {
      skolen: () => R(-19, -9, 38, 22, '#F2D27A', 0, 1.8) + F('M-23,-9 L0,-21 L23,-9 Z', RED, 1.8) + R(-4, 1, 8, 12, DW, 0, 1.3) + win(-15, -5, 7) + win(8, -5, 7),
      kirka: () => R(-6, -5, 25, 18, '#FFFFFF', 0, 1.8) + F('M-8,-5 L6.5,-15 L21,-5 Z', '#5A5F66', 1.6) + R(-18, -10, 12, 23, '#FFFFFF', 0, 1.8) + F('M-20,-10 L-12,-23 L-4,-10 Z', '#5A5F66', 1.6) + L('M9,1 L9,9 M6,4 L12,4', OUT, 1.6),
      butikken: () => R(-20, -8, 40, 21, '#FFFFFF', 0, 1.8) + F('M-23,-8 L-20,-18 L20,-18 L23,-8 Z', TEAL, 1.8) + R(-15, -3, 17, 11, '#CDE9F8', 0, 1.3) + R(7, -3, 9, 16, DW, 0, 1.3),
      biblioteket: () => R(-20, -14, 40, 27, '#C9A3D4', 1, 1.8) + G(0, -1, 1, F('M0,-6 Q-7,-10 -14,-7 L-14,6 Q-7,3 0,7 Z M0,-6 Q7,-10 14,-7 L14,6 Q7,3 0,7 Z', '#FFFFFF', 1.6)),
      lekeplassen: () => L('M-19,-16 L19,-16 M-17,-16 L-22,12 M-15,-16 L-10,12 M17,-16 L22,12 M15,-16 L10,12', DW, 2.8) + L('M-6,-15 L-6,3 M6,-15 L6,3', OUT, 1.4) + R(-8, 2, 16, 4, RED, 1, 1.4),
    };
    return ramme(440, 236, '#FFFFFF') + R(x0, y0, w * 5, h * 4, '#D7ECC6', 0, 2.2) + Array.from({ length: 4 }, (_, i) => L(`M${x0 + w * (i + 1)},${y0} L${x0 + w * (i + 1)},${y0 + h * 4}`, '#7F9A75', 1.6)).join('') + Array.from({ length: 3 }, (_, i) => L(`M${x0},${y0 + h * (i + 1)} L${x0 + w * 5},${y0 + h * (i + 1)}`, '#7F9A75', 1.6)).join('')
      + 'ABCDE'.split('').map((c, i) => TX(x0 + w * (i + 0.5), 20, c, 17)).join('') + [1, 2, 3, 4].map((n, i) => TX(18, y0 + h * (i + 0.5) + 6, n, 17)).join('')
      + Object.entries(at).map(([k, r]) => G(x0 + w * ('ABCDE'.indexOf(r[0]) + 0.5), y0 + h * (+r[1] - 0.5) + 4, 1, T[k]())).join('')
      + G(408, 128, 1, E(0, 0, 13, 13, '#FFFFFF', 1.8) + F('M0,-13 L5,0 L-5,0 Z', RED, 1.4) + F('M0,13 L5,0 L-5,0 Z', '#FFFFFF', 1.4)) + txt(408, 106, 'nord', 13, OUT, 'middle') + txt(408, 162, 'sør', 13, OUT, 'middle') + txt(424, 133, 'ø', 13, OUT, 'start') + txt(392, 133, 'v', 13, OUT, 'end');
  };

  /* a landscape: letters by name (fjellet, dalen, elva, fjorden, øya, skogen) */
  D.landskap = (at) => ramme(440, 230, SKY) + fjell(10, 124, 150, 102) + fjell(196, 122, 128, 84, '#9DB0BA') + F('M2,122 Q60,116 120,122 Q176,130 210,122 Q300,112 438,122 L438,224 Q438,228 434,228 L6,228 Q2,228 2,224 Z', LAWN, 1.8) + F('M118,122 Q160,136 204,122 L190,142 L140,144 Z', '#CFE7B4', 0)
    + F('M170,124 Q160,136 172,146 Q190,158 214,166 Q236,174 250,186 L268,176 Q246,162 220,154 Q190,144 182,136 Q178,130 180,124 Z', WATER, 1.8) + F('M438,132 Q380,128 330,146 Q290,160 252,170 Q236,190 262,204 Q290,222 438,222 Z', '#4F9CC4', 2) + L('M290,176 q9,-5 18,0 t18,0 M300,206 q9,-5 18,0 t18,0 M400,150 q9,-5 18,0', '#CFE8F5', 2.4) + E(376, 182, 32, 11, '#A9CF93', 2) + spruce(366, 182, 0.42) + spruce(384, 183, 0.5) + hus(390, 183, 11, 8, FALU, '#5A5F66', 6)
    + [[20, 176, 0.9], [44, 188, 1.05], [70, 178, 0.92], [94, 194, 1.05], [28, 218, 1.05], [62, 220, 1.1], [100, 222, 0.95], [122, 204, 0.8]].map(([x, y, s]) => spruce(x, y, s)).join('') + hus(190, 212, 26, 18, FALU, '#5A5F66', 12) + win(198, 198, 8)
    + mk(118, 38, at.fjellet, 84, 58) + mk(172, 92, at.dalen, 160, 130) + mk(232, 138, at.elva, 210, 158) + mk(300, 206, at.fjorden, 324, 192) + mk(410, 96, at['øya'], 386, 176) + mk(150, 178, at.skogen, 104, 178);

  /* the Nordic countries (360 x 245): letters, or the names of the capitals */
  D.norden = (o) => {
    const LC = { Norge: '#E9836B', Sverige: '#F4D06F', Danmark: '#8FC18B', Finland: '#9DB7E0', Island: '#C9A3D4' }, PL = GEO.plek, inner = Object.entries(GEO.land).map(([k, d]) => `<path d="${d}" fill="${LC[k] || '#ECEBE6'}" stroke="${LC[k] ? '#33302B' : '#A9A59C'}" stroke-width="${LC[k] ? 1.1 : 0.7}" stroke-linejoin="round"/>`).join('');
    const pr = { Norge: [203, 205], Sverige: [246, 170], Danmark: [150, 268, 207, 266], Finland: [304, 170], Island: [66, 118] };
    const tx = (x, y, t, s, a = 'middle', w = 700) => txt(x, y, t, s, OUT, a, w).replace('<text ', '<text paint-order="stroke" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round" ');
    const by = { Oslo: [220, 236, 'start'], Stockholm: [270, 240, 'start'], 'København': [236, 285, 'start'], Helsingfors: [313, 220, 'start'], 'Reykjavík': [27, 146, 'start'] };
    const L0 = o.navn ? Object.entries({ Norge: [196, 196], Sverige: [246, 186], Danmark: [176, 270], Finland: [306, 168], Island: [66, 112] }).map(([k, [x, y]]) => tx(x, y, k, 10.5)).join('') + Object.entries(by).map(([k, [x, y, a]]) => E(PL[k][0], PL[k][1], 3, 3, RED, 1.1) + tx(x, y - 2, k, 9.6, a, 600)).join('')
      : Object.entries(pr).map(([k, [x, y, tx1, ty1]]) => mk(x, y, o.at[k], tx1, ty1)).join('');
    return `<svg x="0" y="0" width="360" height="245" viewBox="22 50 353 240" overflow="hidden"><rect x="0" y="0" width="440" height="300" fill="#CFE8F6"/>${inner}${txt(120, 200, 'Norskehavet', 11, '#3E7FA8', 'middle', 600)}${tx(287, 270, 'Østersjøen', 9.8, 'middle', 600).replace(/fill="[^"]*"/, 'fill="#2F6F99"')}${tx(348, 130, 'Russland', 9.6, 'middle', 600)}${L0}</svg>` + R(1, 1, 358, 243, 'none', 6, 2);
  };

  /* a lake near the school: letters for the traces of people */
  D.spor = (at) => ramme(440, 230, SKY) + F('M2,84 Q90,70 200,82 T438,78 L438,224 Q438,228 434,228 L6,228 Q2,228 2,224 Z', LAWN, 1.8) + [[20, 92, 0.8], [46, 88, 0.95], [72, 92, 0.85], [232, 86, 0.7], [402, 88, 0.95], [426, 92, 0.8]].map(([x, y, s]) => spruce(x, y, s)).join('')
    + F('M250,112 Q330,94 438,108 L438,190 Q350,202 286,182 Q220,158 250,112 Z', '#6FB0D4', 2) + L('M320,122 q9,-5 18,0 t18,0 M372,168 q9,-5 18,0 t18,0', '#CFE8F5', 2.4)
    /* the pier */ + F('M238,150 L322,138 L326,148 L242,162 Z', WOOD, 2) + [252, 268, 284, 300].map((x) => L(`M${x},${148 - (x - 252) * 0.14} L${x + 3},${160 - (x - 252) * 0.14}`, DW, 1.6)).join('') + L('M318,146 L318,162 M286,154 L286,166', DW, 4)
    /* the road */ + F('M2,196 Q180,184 438,204 L438,226 L2,222 Z', '#7D8790', 1.8) + L('M16,208 L44,207 M66,206 L94,205 M116,204 L144,204 M166,204 L194,205 M216,206 L244,207 M266,209 L294,210 M316,212 L344,213 M366,214 L394,216', '#FFFFFF', 2.6)
    /* the path */ + F('M92,196 Q118,170 100,146 Q90,128 116,108 Q126,98 122,84 L130,84 Q136,102 126,114 Q104,132 114,148 Q130,172 108,195 Z', '#D8BE8C', 1.8)
    /* stumps */ + [[166, 116], [194, 124], [178, 140]].map(([x, y]) => G(x, y, 1, F('M-10,10 L-8,-3 L8,-3 L10,10 Q0,14 -10,10 Z', '#8E6430', 1.6) + E(0, -3, 8.4, 3.6, '#E7C98B', 1.6) + E(0, -3, 4, 1.6, 'none', 1))).join('')
    /* a tree with a birdhouse */ + G(50, 172, 1, L('M0,8 L0,-44', OUT, 12) + L('M0,8 L0,-44', DW, 8.6) + E(0, -62, 28, 24, '#86C06C', 1.8) + R(-9, -36, 18, 20, '#E7C98B', 1, 1.8) + F('M-12,-35 L0,-46 L12,-35 Z', RED, 1.6) + E(0, -27, 3.4, 3.4, OUT, 0))
    /* rubbish in the water's edge */ + G(236, 184, 1, F('M-14,2 Q-16,-12 -4,-14 L-8,-22 L-1,-17 L5,-23 L4,-14 Q16,-12 14,2 Q0,8 -14,2 Z', '#FFFFFF', 1.8) + rot(24, 0, 70, R(-4, -10, 8, 18, '#7FC7A9', 2, 1.6) + R(-2, -15, 4, 5, RED, 1, 1.2)))
    + mk(140, 170, at.stien, 116, 158) + mk(346, 156, at.brygga, 314, 146) + mk(206, 176, at['søppelet'], 224, 182) + mk(96, 132, at.fuglekassa, 60, 146) + mk(396, 190, at.veien, 384, 212) + mk(212, 100, at.stubbene, 196, 118);

  /* inside a church: letters by name */
  D.kirkerom = (at) => ramme(440, 230, '#F3EAD8') + R(2, 170, 436, 58, '#C9A877', 0, 0) + L('M2,170 L438,170', OUT, 2) + F('M150,170 L150,70 Q220,2 290,70 L290,170 Z', '#E4D6BA', 2.2) + F('M200,78 L200,44 Q220,20 240,44 L240,78 Z', '#8CC7E8', 2) + L('M220,30 L220,78 M200,56 L240,56', '#FFFFFF', 3) + R(162, 160, 116, 10, '#A9564A', 0, 1.8)
    /* the altar */ + R(184, 118, 72, 42, '#FFFFFF', 0, 2.2) + L('M184,128 L256,128', '#C9A24A', 3) + L('M220,86 L220,118 M210,97 L230,97', '#C9A24A', 5) + lys(196, 118, 14) + lys(244, 118, 14)
    /* the pulpit */ + F('M84,86 L134,86 L128,128 L90,128 Z', WOOD, 2.2) + L('M100,88 L102,127 M118,88 L116,127', DW, 1.8) + R(103, 128, 12, 42, DW, 0, 2) + R(80, 80, 58, 8, DW, 2, 1.8) + F('M80,52 L138,52 L129,38 L89,38 Z', WOOD, 2)
    /* the font */ + F('M306,128 L350,128 Q348,146 336,148 L336,164 L344,172 L312,172 L320,164 L320,148 Q308,146 306,128 Z', '#C9CED3', 2.2) + E(328, 128, 22, 6, '#BFE4F2', 1.9)
    /* the organ */ + R(366, 104, 64, 66, WOOD, 2, 2.2) + [370, 379, 388, 397, 406, 415, 424].map((x, i) => R(x - 1, [66, 54, 42, 34, 42, 54, 66][i], 7, 104 - [66, 54, 42, 34, 42, 54, 66][i], '#DDE3E8', 1, 1.5)).join('') + R(374, 128, 48, 8, '#FFFFFF', 0, 1.6) + Array.from({ length: 9 }, (_, i) => R(378 + i * 5, 128, 2.4, 5, '#33302B', 0, 0)).join('')
    /* benches */ + [[14, 196, 150], [276, 196, 150]].map(([x, y, w]) => R(x, y - 16, w, 13, '#A9714A', 2, 2) + R(x, y - 3, w, 6, WOOD, 1, 2) + L(`M${x + 8},${y + 3} L${x + 8},${y + 24} M${x + w - 8},${y + 3} L${x + w - 8},${y + 24}`, DW, 5)).join('')
    + mk(172, 98, at.alteret, 194, 132) + mk(58, 66, at.prekestolen, 96, 104) + mk(314, 92, at['døpefonten'], 324, 124) + mk(350, 28, at.orgelet, 388, 58) + mk(220, 206, at.benken, 160, 192);

  /* patterns on dots: a star of a mosque tile and a band of a stave church. mode: 'spor' dashed to trace, 'halv' half drawn */
  D.monster = (name, mode, no = 1) => {
    const dots = (x0, y0, nx, ny, d) => Array.from({ length: nx * ny }, (_, i) => E(f1(x0 + (i % nx) * d), f1(y0 + Math.floor(i / nx) * d), 1.5, 1.5, '#6B7680', 0)).join(''), dash = (d) => `<path d="${d}" fill="none" stroke="#6B7680" stroke-width="2.6" stroke-dasharray="1 7" stroke-linecap="round"/>`, bg0 = ramme(440, 150, '#FFFFFF');
    if (name === 'tom') return bg0 + dots(20, 15, 21, 7, 20);
    if (name === 'stjerne') {
      const c = 75, r = 60, u = 20, sq = (cx) => `M${cx - 40},${c - 40} L${cx + 40},${c - 40} L${cx + 40},${c + 40} L${cx - 40},${c + 40} Z`, di = (cx) => `M${cx},${c - r} L${cx + r},${c} L${cx},${c + r} L${cx - r},${c} Z`;
      if (mode === 'spor') return bg0 + stjerne(76, c, 60, ['#2F7FA8', '#1E9A8A', '#8E6BB0', '#D9864A', '#C8423C'][no - 1]) + stjerne(76, c, 30, '#F4E7C8', 1.6) + [220, 364].map((x) => dash(sq(x)) + dash(di(x)) + dash(`M${x - 20},${c - 20} L${x + 20},${c - 20} L${x + 20},${c + 20} L${x - 20},${c + 20} Z`)).join('');
      const hv = (cx) => L(`M${cx},${c - 40} L${cx - 40},${c - 40} L${cx - 40},${c + 40} L${cx},${c + 40} M${cx},${c - r} L${cx - r},${c} L${cx},${c + r}` + (no % 2 ? ` M${cx},${c - 20} L${cx - 20},${c - 20} L${cx - 20},${c + 20} L${cx},${c + 20}` : ` M${cx},${c - 20} L${cx - 20},${c} L${cx},${c + 20}`), '#2F7FA8', 3.4);
      return bg0 + dots(20, 15, 21, 7, u) + [120, 320].map((x) => `<path d="M${x},8 L${x},142" stroke="${RED}" stroke-width="2" stroke-dasharray="6 5" fill="none"/>` + hv(x)).join('');
    }
    const y = 75, a = 40, step = 40, zz = (s, k, n) => 'M' + Array.from({ length: n + 1 }, (_, i) => `${20 + (k + i) * step},${y + ((i + k) % 2 ? -s : s) * a}`).join(' L');
    if (mode === 'spor') return bg0 + L(zz(1, 0, 3), '#4F3018', 11) + L(zz(1, 0, 3), '#E2B67C', 7) + L(zz(-1, 0, 3), '#4F3018', 11) + L(zz(-1, 0, 3), '#F0CF9C', 7) + dash(zz(1, 3, 7)) + dash(zz(-1, 3, 7));
    const k = 3 + (no % 2);
    return bg0 + dots(20, 15, 21, 7, 20) + L(zz(1, 0, k), '#8E5B2E', 3.6) + L(zz(-1, 0, k), '#C8552F', 3.6) + (no > 2 ? Array.from({ length: k }, (_, i) => L(`M${40 + i * 40},${y - 20} l20,20 l-20,20 l-20,-20 Z`, no > 3 ? DG : BLUE, no > 3 ? 2.6 : 2.6)).join('') : '');
  };

  /* an oil lamp to decorate */
  D.diyatom = () => ramme(440, 130, '#FFFFFF') + F('M108,62 Q220,84 332,62 Q318,116 220,118 Q122,116 108,62 Z', '#FFFFFF', 3.4) + F('M108,62 Q220,40 332,62 Q220,84 108,62 Z', '#FFFFFF', 3) + F('M332,62 Q352,52 348,44 Q340,40 316,57 Z', '#FFFFFF', 3) + F('M345,44 Q330,28 346,6 Q362,28 345,44 Z', '#FFFFFF', 2.8);
  return D;
};
