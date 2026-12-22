/**
 * _fr-units-p-art.js: the drawings the French theme year of petite and moyenne section needs beside those of the Swedish
 * preschool year (batch fr-units-p, Daily Teaching System, 2026-12-22): a nightingale, two songs in pictures, the crêpe
 * batter, the beach and the carnival masks. All names begin with "fr_"; they join the tables OBJ, SC and CAND of the kit.
 */
'use strict';
const A = require('./_sv-p-themes-art.js');
const { R, F, G, L, E, OUT, kid, block } = A;
const O = A.OBJ, S = A.SC, C = A.CAND;
const BROWN = '#9A6B43', PALE = '#EFE3D0', GRASS = '#8CC47A', GREEN = '#6FB35E';

O.fr_rossignol = () => L('M46,80 L44,94 M58,80 L58,94 M38,94 L48,94 M53,94 L64,94', OUT, 3) + F('M70,56 L99,74 L92,84 L64,72 Z', '#B5633A', 2.2) + F('M22,38 Q22,16 44,16 Q60,16 66,32 Q82,46 78,64 Q74,82 52,82 Q26,82 24,58 Z', PALE, 2.4) + F('M22,32 Q22,15 43,15 Q60,16 67,32 Q84,48 79,66 Q66,56 56,42 Q42,34 22,36 Z', BROWN, 2) + F('M50,46 Q74,44 82,68 Q62,76 50,62 Z', '#7F5432', 2) + L('M58,56 L74,63', PALE, 2.2) + E(35, 30, 4.6, 4.6, '#FFFFFF', 0) + E(35, 30, 3, 3, OUT, 0) + F('M22,28 L8,26 L21,34 Z', '#4A4A4A', 1.4) + F('M22,36 L9,40 L22,40 Z', '#4A4A4A', 1.4);
O.fr_farine = () => F('M24,22 L76,22 L82,94 L18,94 Z', '#F3E7CF', 3) + F('M24,22 Q50,10 76,22 L74,32 L26,32 Z', '#E2CFA6', 2.6) + R(32, 48, 36, 30, '#FFFFFF', 5, 2) + [[50, 58, 0], [44, 62, -30], [56, 62, 30], [45, 70, -30], [55, 70, 30]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})">${E(x, y, 3, 6, '#E9B949', 1.4)}</g>`).join('') + L('M50,54 L50,76', '#B98A2B', 1.8);
/** a mixing bowl; what = markup above its rim */
const bowl = (what) => what + F('M12,46 L88,46 Q84,88 50,88 Q16,88 12,46 Z', '#7EB6D9', 3) + E(50, 46, 38, 9, '#CFE6F3', 3) + L('M22,60 Q26,74 36,80', '#FFFFFF', 3);
O.fr_c1 = () => bowl('') + E(50, 47, 30, 6, '#FFF8EA', 1.6) + G(26, 24, 1, `<g transform="rotate(35)">${F('M-9,0 Q-9,-15 0,-16 Q9,-15 9,0 L4,-4 L0,1 L-4,-4 Z', '#F6E3C8', 2)}</g>`) + E(38, 36, 6, 5, '#F7C83A', 1.8) + G(72, 24, 1, `<g transform="rotate(-24)">${R(-11, -15, 22, 24, '#EAF5FA', 3, 2.2)}${R(-10, -5, 20, 13, '#FFFFFF', 2, 1.2)}</g>`);
O.fr_c2 = () => bowl(L('M66,8 L54,34', '#8B5E3C', 6) + F('M54,32 Q42,40 44,52 Q58,54 60,36 Z', 'none', 2.4) + L('M55,33 Q50,42 50,52', OUT, 1.8)) + E(50, 47, 31, 6, '#F6DE9C', 1.6) + L('M34,47 Q50,42 66,48', '#E0BE68', 2.4);
O.fr_c3 = () => R(8, 74, 84, 20, '#C9CED6', 4, 3) + E(50, 74, 26, 4, '#E2574C', 0) + F('M8,56 L74,56 Q72,72 58,72 L24,72 Q10,72 8,56 Z', '#4A4A4A', 3) + E(41, 56, 33, 8, '#5E5E5E', 2.4) + E(41, 55, 26, 5.6, '#F2C25C', 1.8) + R(72, 55, 26, 7, '#8B5E3C', 3, 2) + [30, 42, 54].map((x) => L(`M${x},42 q-5,-8 0,-14 t0,-14`, '#B9B9B9', 2.4)).join('');
O.fr_oeuf = () => F('M50,8 C70,8 82,40 82,60 C82,80 68,92 50,92 C32,92 18,80 18,60 C18,40 30,8 50,8 Z', '#F0CFA8', 3.4) + E(38, 38, 6, 12, '#FBE7CF', 0);
O.fr_c4 = () => E(50, 66, 44, 18, '#FFFFFF', 3) + E(50, 63, 34, 12, '#EDEFF2', 1.4) + F('M20,60 Q50,30 82,58 Q56,74 20,60 Z', '#F2C25C', 2.8) + L('M30,58 Q52,42 72,57 M38,62 Q54,52 66,61', '#C98F2E', 2.2) + E(50, 48, 5, 4, '#C4513A', 1.4);

/* the fly of the pond, small as it is beside a frog (K-692) */
O.fr_mouche = () => G(33, 34, 0.34, O.fluga());
/* the roe deer in its grey-brown winter coat, with the white rump (K-990) */
O.fr_chevreuil = () => {
  // painted without a line round it, like the library animals beside it
  const C1 = '#8E7460', C2 = '#735B4A', C3 = '#A58B75', P = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const hoof = (x) => P(`M${x},89 L${x + 4.8},89 L${x + 5.4},95 L${x - 0.8},95 Z`, '#33302E');
  return P('M42,58 L50,58 L48,74 L47.6,90 L43.4,90 L43.4,74 Z', C2) + hoof(43) + P('M64,52 C74,52 78,60 75,68 C73,73 71.6,76 71.8,80 L71.6,90 L67.4,90 L67.2,78 C66,70 62,62 64,52 Z', C2) + hoof(67)
    + P('M33,50 C35,42 44,41 54,43 C64,44 74,40 83,44 C90,48 90,58 84,64 C76,68 60,67 50,68 C40,68 32,60 33,50 Z', C1) + P('M44,66 C56,60 70,62 80,65.4 C72,67.6 60,67 50,68 Z', '#E9DCC9') + P('M50,43 C62,45 74,40.4 83,44 C84,48 72,49 62,49 C56,49 52,47 50,43 Z', C2)
    + P('M83,43.6 C92,46 92.6,57 87,64 C82,60 80,51 83,43.6 Z', '#FFFFFF') + P('M83,43.6 C92,46 92.6,57 87,64 C85.6,63 84.6,62 83.8,60.6 C88,56 87,49 83,43.6 Z', '#E4E0DA')
    + P('M32,59 C28,49 26,41 25,32 L36,26 C38,36 45,41 53,44 C52,54 46,62 40,64 C36,64 34,62 32,59 Z', C1) + P('M32,59 C28,49 26,41 25,32 L29,30 C30,42 34,52 40,64 C36,64 34,62 32,59 Z', C3) + P('M26,38 C28,36 32,36 34,38 C34,42 30,44 27,43 Z', '#E9DCC9')
    + P('M34,55 L45,57 L42.4,74 L42,90 L37.4,90 L37.2,74 Z', C1) + P('M34,55 L38,56 L39.4,74 L39.4,90 L37.4,90 L37.2,74 Z', C3) + hoof(37.2) + P('M72,49 C83,47 88.6,56 85,66 C82,72 80.6,75 81,80 L80.8,90 L76.2,90 L76,78 C74.6,70 68,62 72,49 Z', C1) + P('M85,66 C82,72 80.6,75 81,80 L80.8,90 L78.8,90 L78.6,79 C78.4,74 80,69 83,64 Z', C2) + hoof(76)
    + '<path d="M25,17 C24,12 22,8 23,3 M23.6,10 L19.6,6 M32,16 C33,11 35,8 35,3 M33.6,9 L38,6" fill="none" stroke="#B79B7C" stroke-width="2.7" stroke-linecap="round"/>'
    + P('M33,20 C37,11 45,7 50,8 C50,16 44,23 36,26 Z', C2) + P('M36,21 C39,15 44,12 47,12 C46,17 42,21 37,23 Z', '#E3B9A5') + P('M22,19 C18,11 11,8 7,9 C8,16 14,21 21,23 Z', C2) + P('M19.6,18.4 C17,14 13,12 10.6,12 C12,16 15.6,19 19.6,20.4 Z', '#E3B9A5')
    + P('M18,22 C21,15 33,14 37,20 C40,26 37,33 31,36 C27,38 22,39.6 17,40 C12,40.4 9.6,37 10.6,34 C12,31 15.6,28 18,22 Z', C1) + P('M27,15.6 C32,15 36,18 37,20 C40,26 37,33 31,36 C33,30 32,22 27,15.6 Z', C2) + P('M11.4,37 C14,35.6 18,36 21,38.8 C16,40.6 12.6,40.6 11.4,37 Z', '#FFFFFF')
    + E(13, 33.6, 3.5, 2.7, '#2B2826', 0) + E(27, 26, 2.8, 3.4, '#2B2826', 0) + E(26, 24.8, 1, 1.1, '#FFFFFF', 0) + E(28.4, 32, 3, 2, '#D59A86', 0);
};
/* a candy cane for the Christmas tree (K-144): « le sucre d’orge » */
A.PYNT.fr_sucre = () => {
  const d = 'M4,14 L4,-6 Q4,-14 -3,-14 Q-9,-14 -9,-7';
  return `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="8.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="5.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#D9382E" stroke-width="5.4" stroke-dasharray="4 4.2"/>`;
};

/* « Une souris verte » : a green mouse in the grass, 160 x 120 */
const mouse = (x, y, s) => G(x, y, s, F('M24,4 Q48,8 46,-10 Q44,-18 52,-20', 'none', 0) + L('M24,2 Q46,8 46,-10 Q45,-18 54,-19', '#4E9A4A', 3.6) + F('M-34,2 Q-24,-22 0,-22 Q28,-22 28,4 Z', GREEN, 2.6) + E(-8, -23, 9, 9, GREEN, 2.4) + E(-8, -23, 5, 5, '#F3B8C4', 0) + E(-22, -7, 2.6, 2.6, OUT, 0) + E(-34, 1, 3.4, 3, '#F08AA0', 1.4) + L('M-28,2 L-42,-3 M-28,3 L-42,6', OUT, 1.4) + E(-14, 5, 7, 3.4, '#8ECB7D', 1.6) + E(16, 5, 8, 3.6, '#8ECB7D', 1.6));
S.fr_souris = () => R(0, 0, 160, 120, '#DDF0FA', 0, 0) + F('M0,78 Q40,68 80,76 T160,72 L160,120 L0,120 Z', '#BFE0A8', 0) + mouse(78, 88, 1.15) + [10, 26, 44, 66, 92, 112, 130, 148].map((x, i) => L(`M${x},118 L${x - 5},${92 + (i % 3) * 5} M${x},118 L${x + 1},${86 + (i % 2) * 6} M${x},118 L${x + 7},${94 + (i % 3) * 4}`, '#4E9A4A', 3)).join('');
/* « Dans sa maison un grand cerf » : the stag at the window, the rabbit, the open door, the handshake */
const stag = (x, y, s, f = 1) => G(x, y, s, `<g transform="scale(${f} 1)">` + L('M-8,-28 Q-20,-36 -18,-52 M-16,-38 L-26,-42 M-17,-46 L-9,-52 M8,-28 Q20,-36 18,-52 M16,-38 L26,-42 M17,-46 L9,-52', '#7A5230', 3.6) + F('M-14,-26 L-26,-30 L-17,-18 Z M14,-26 L26,-30 L17,-18 Z', '#B98250', 2) + F('M-15,-24 Q0,-34 15,-24 Q17,-8 9,4 Q0,11 -9,4 Q-17,-8 -15,-24 Z', '#C08B58', 2.4) + E(0, 3, 6, 4.4, '#3A3530', 0) + E(-7, -14, 2.6, 3, OUT, 0) + E(7, -14, 2.6, 3, OUT, 0) + L('M-4,8 Q0,11 4,8', OUT, 1.6) + '</g>');
const hare = (x, y, s, arm = '') => G(x, y, s, E(0, 22, 14, 18, '#D9D2C8', 2.2) + E(0, 26, 8, 11, '#F4EFE7', 0) + F('M-10,-8 Q-16,-38 -7,-38 Q0,-36 -2,-10 Z M10,-8 Q16,-38 7,-38 Q0,-36 2,-10 Z', '#D9D2C8', 2.2) + E(0, 0, 13, 12, '#D9D2C8', 2.2) + E(-5, -2, 2, 2.4, OUT, 0) + E(5, -2, 2, 2.4, OUT, 0) + E(0, 4, 2.4, 1.8, '#F08AA0', 0) + L('M-3,8 Q0,10 3,8', OUT, 1.4) + E(-7, 40, 8, 4, '#D9D2C8', 1.8) + E(7, 40, 8, 4, '#D9D2C8', 1.8) + arm);
const house = (inner, door = '#A8553A') => R(0, 0, 160, 120, '#DDF0FA', 0, 0) + F('M0,96 Q50,88 160,94 L160,120 L0,120 Z', GRASS, 0) + R(14, 40, 92, 66, '#F6E3C0', 0, 2.8) + F('M6,44 L60,6 L114,44 Z', '#C4604A', 2.8) + inner(door);
const win = (x, y, w, h, head) => R(x, y, w, h, '#FFF6D8', 2, 2.8) + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">${head}</svg>` + R(x, y, w, h, 'none', 2, 2.8);
S.fr_cerf1 = () => house((d) => win(22, 50, 44, 40, stag(44, 92, 0.72)) + R(74, 58, 24, 48, d, 2, 2.4) + E(93, 84, 2, 2, '#F4C542', 1));
S.fr_cerf2 = () => house((d) => win(22, 50, 44, 40, stag(44, 92, 0.72)) + R(74, 58, 24, 48, d, 2, 2.4) + E(79, 84, 2, 2, '#F4C542', 1) + hare(124, 68, 0.95, L('M-11,14 L-23,4', '#D9D2C8', 6) + L('M-11,14 L-23,4', OUT, 1.2)) + L('M96,62 l5,-6 M99,70 l7,-2', '#F2784B', 2.6));
S.fr_cerf3 = () => house(() => R(60, 50, 38, 56, '#5B4636', 2, 2.8) + `<svg x="60" y="50" width="38" height="56" viewBox="60 50 38 56">${stag(79, 98, 0.62)}</svg>` + F('M98,50 L116,58 L116,112 L98,106 Z', '#A8553A', 2.6) + R(24, 56, 26, 26, '#FFF6D8', 2, 2.4) + L('M37,56 L37,82 M24,69 L50,69', OUT, 1.8) + hare(136, 72, 0.9));
S.fr_cerf4 = () => R(0, 0, 160, 120, '#FBEFD8', 0, 0) + R(0, 96, 160, 24, '#E3C9A2', 0, 0) + G(48, 58, 1, E(0, 34, 18, 26, '#C08B58', 2.4) + E(0, 40, 9, 16, '#E8CDA6', 0) + E(-9, 58, 9, 4, '#7A5230', 1.8) + E(9, 58, 9, 4, '#7A5230', 1.8)) + stag(48, 60, 0.8) + hare(114, 70, 1.05) + L('M62,80 Q74,80 84,84', '#C08B58', 8) + L('M103,84 Q94,82 84,84', '#D9D2C8', 8) + E(84, 84, 6, 5.4, '#E8CDA6', 2) + [[76, 60], [92, 62], [84, 50]].map(([x, y]) => L(`M${x},${y} l0,-7`, '#F2784B', 2.6)).join('');
/* the beach without anybody */
S.fr_plage = () => R(0, 0, 160, 120, '#CFE9F7', 0, 0) + E(134, 20, 11, 11, '#F7C83A', 2) + R(0, 46, 160, 30, '#6DB7DE', 0, 0) + L('M10,56 q8,-6 16,0 t16,0 M70,62 q8,-6 16,0 t16,0 M118,54 q8,-6 16,0', '#FFFFFF', 2.6) + F('M0,74 Q40,66 84,74 T160,70 L160,120 L0,120 Z', '#F2DDA8', 0) + L('M0,74 Q40,66 84,74 T160,70', '#FFFFFF', 3) + L('M40,108 L40,52', '#8B5E3C', 3.4) + F('M8,64 Q40,24 72,64 Q64,58 56,64 Q48,56 40,64 Q32,56 24,64 Q16,58 8,64 Z', '#E2574C', 2.4) + F('M24,64 Q30,42 40,40 Q50,42 56,64 Q48,56 40,64 Q32,56 24,64 Z', '#FFFFFF', 1.4) + E(118, 104, 7, 4, '#F3B8C4', 1.6) + L('M112,104 L118,98 L124,104', OUT, 1.4);
C.fr_deux = (v) => kid(v, 29, { s: 1.05, mood: 'calm' }) + kid(v + 3, 67, { s: 1.05, mood: 'calm' });

/* ---------------------------------------------------------------- the carnival masks, 600 x 420, the middle at x = 300 */
const FORM = {
  loup: 'M300,120 Q200,70 90,110 Q40,130 60,200 Q80,300 180,300 Q260,300 300,230',
  chat: 'M300,130 Q230,110 180,130 L110,40 Q70,120 70,210 Q80,330 210,350 Q270,356 300,350',
  papillon: 'M300,150 Q230,40 110,40 Q30,60 60,170 Q74,212 120,222 Q70,260 110,330 Q170,390 240,330 Q280,290 300,250',
  soleil: 'M300,60 L262,20 L236,74 L176,50 L176,112 L112,116 L138,172 L78,206 L132,240 L104,298 L166,300 L172,362 L228,336 L262,392 L300,350',
  hibou: 'M300,110 Q240,96 190,110 L130,40 Q90,140 100,220 Q120,340 230,352 L300,390',
};
/** how large each form is printed so that it is as wide as the page allows (about 17 cm): one mask covers a child's face */
const SCALE = { loup: 1.27, chat: 1.38, papillon: 1.21, soleil: 1.46, hibou: 1.55 };
/** the middle of the eye: 114 px beside the fold on paper, so the two eyes are 6 cm apart */
const EYE = { loup: [210, 205, 42, 29], chat: [217, 214, 37, 35], papillon: [206, 176, 38, 33], soleil: [222, 190, 34, 33], hibou: [226, 206, 41, 41] };
/** the places of the decorations on the left half, for each mask: [x, y, r] */
const SPOT = { loup: [[112, 164, 18], [252, 152, 18], [150, 266, 17], [218, 266, 15]], chat: [[116, 108, 18], [128, 262, 20], [216, 306, 18], [256, 160, 18]], papillon: [[112, 104, 24], [196, 106, 18], [150, 288, 24], [216, 268, 18]], soleil: [[238, 122, 16], [160, 200, 17], [186, 274, 17], [258, 316, 17]], hibou: [[146, 118, 18], [136, 238, 17], [186, 300, 18], [254, 296, 17]] };
const SHAPE = { rond: (r) => E(0, 0, r, r, 'FILL', 3), carre: (r) => R(-r * 0.86, -r * 0.86, r * 1.72, r * 1.72, 'FILL', 2, 3), triangle: (r) => F(`M0,${-r} L${r},${r * 0.8} L${-r},${r * 0.8} Z`, 'FILL', 3) };
const other = (g) => `<g transform="translate(600 0) scale(-1 1)">${g}</g>`;
/** decorations: [{ s: shape, c: colour }] for the places in order; right: 'white' (shapes to colour), 'empty' (only the outline), 'none' (nothing) */
const mask = (form, deco, right, w) => {
  const [ex, ey, rx, ry] = EYE[form], half = FORM[form], base = (fill) => `<path d="${half} Z" fill="${fill}" stroke="none"/><path d="${half}" fill="none" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>` + E(ex, ey, rx, ry, '#FFFFFF', 4);
  const spots = (white, side) => deco.map((d, i) => { const [x, y, r] = SPOT[form][i]; return `<g data-svp-deco="${side}:${d.s}:${white ? 'blanc' : d.c}">${G(x, y, 1, SHAPE[d.s](r).replace(/FILL/g, white ? '#FFFFFF' : d.c))}</g>`; }).join('');
  const body = base('#FCE9B8') + spots(false, 'l') + (right === 'none' ? '' : other(base('#FFFFFF') + (right === 'white' ? spots(true, 'r') : ''))) + `<path d="M300,6 L300,414" stroke="#F2784B" stroke-width="4" stroke-dasharray="12 10" fill="none"/>`;
  const s = SCALE[form], vw = w / s, xs = (FORM[form].match(/-?\d+(?=,)/g) || []).map(Number), wide = Math.round(2 * (300 - (form === 'loup' ? 53 : Math.min(...xs) + (form === 'papillon' ? 16 : 0))) * s);
  return A.raw(body, w, Math.round(420 * s), `${(300 - vw / 2).toFixed(1)} 0 ${vw.toFixed(1)} 420`, `data-svp-mask="${form}:${right}" data-svp-wide="${wide}" data-svp-eyes="${Math.round(2 * (300 - ex) * s)}"`);
};
module.exports = { mask, FORM, SHAPE };
void block;
