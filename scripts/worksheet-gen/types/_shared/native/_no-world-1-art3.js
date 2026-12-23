/**
 * _no-world-1-art3.js: the big drawings of batch no-world-1 (a birch and a spruce, a mushroom, the plate, the bird table, the
 * year's temperatures, the hours of light, the map of the way to school, the postcard, the park to clean, the hands, the flag to
 * colour). What a page asks about is returned beside the drawing (steder, sporsmal, navn), so the key comes from the printed copy.
 */
'use strict';
const D = require('./_no-world-1-art.js');
const PT = require('./_sv-p-themes-art.js');
const { rot, skilt, stang, flagg, lys, win, hus, tree, bare, flower, kid, big, bird, A, B, OWN } = D;
const { R, E, L, F, G, TX, f1, person, sun, cloud, spruce, OUT } = A;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, DW, GREY, WATER, SNOW, BLUE, SOIL, NIGHT, FR, FB, FALU } = D.C;
const { mark, marks } = require('./_fr-world-1-art2.js');
const { enfant } = require('./_fr-world-1-art5.js');
const lim = (d, c, w) => L(d, OUT, w + 3.2) + L(d, c, w);

/** the coat of arms: a golden lion with a crown and a silver axe on a red shield, much simplified */
function vaapen() {
  const g = '#F2C230';
  return F('M12,6 L88,6 L88,52 Q86,82 50,96 Q14,82 12,52 Z', FR, 2.6) +
    L('M66,70 Q84,68 80,50 Q76,38 84,32', OUT, 6.4) + L('M66,70 Q84,68 80,50 Q76,38 84,32', g, 3.6) + F('M84,34 Q78,26 86,22 Q92,28 84,34 Z', g, 1.2) +
    lim('M58,66 Q66,76 58,88', g, 7.4) + lim('M58,88 L48,88', g, 5) + lim('M52,68 Q42,74 38,84', g, 7) + lim('M38,84 L29,82', g, 5) +
    F('M44,30 Q58,28 64,42 Q70,58 62,72 Q52,76 48,64 Q42,54 40,44 Z', g, 1.8) +
    lim('M46,48 Q34,54 26,48', g, 6) + lim('M46,42 Q34,40 30,34', g, 6) +
    F('M38,18 Q50,12 56,22 Q62,32 54,38 Q48,44 42,40 L34,38 Q28,36 31,32 L36,30 Z', g, 1.8) + L('M52,20 q7,6 4,14 M56,18 q8,8 5,18', '#C6931A', 1.8) + E(43, 27, 1.8, 1.8, OUT, 0) + L('M32,35 L40,35', OUT, 1.4) +
    F('M38,17 L36,7 L42,12 L47,5 L51,12 L58,9 L55,19 Q46,14 38,17 Z', '#FFE27A', 1.4) +
    L('M22,64 L30,20', OUT, 4.4) + L('M22,64 L30,20', '#FFE27A', 2.2) + F('M28,30 L30,18 Q20,12 15,20 Q16,28 28,30 Z', '#EEF3F6', 1.6);
}
/** birch and spruce side by side, roots to be seen; at = { word: letter } on the birch */
function traer(at) {
  const jord = R(0, 0, 440, 172, '#EAF6FC', 0, 0) + R(0, 172, 440, 78, '#C9A27A', 0, 0) + L('M0,172 L440,172', DG, 6);
  const rot1 = 'M150,172 Q130,190 96,204 M150,172 Q146,200 132,230 M152,172 Q162,204 178,232 M154,172 Q178,188 208,200', rot2 = 'M336,172 Q318,186 286,194 M336,172 Q334,196 328,214 M338,172 Q356,188 388,196';
  const bjork = L(rot1, OUT, 9) + L(rot1, '#B9875A', 5.4) + F('M142,174 Q146,110 146,46 L156,46 Q156,110 162,174 Z', '#FBFBF8', 2) + [164, 150, 134, 118, 104, 90, 78].map((y, i) => L(`M${i % 2 ? 144 : 152},${y} l${i % 2 ? 7 : 8},1`, OUT, 3)).join('') +
    L('M150,106 Q176,92 204,86', OUT, 7) + L('M150,106 Q176,92 204,86', '#FBFBF8', 3.8) + L('M149,120 Q128,108 104,104', OUT, 6.4) + L('M149,120 Q128,108 104,104', '#FBFBF8', 3.4) +
    [[150, 38, 34], [118, 62, 26], [184, 60, 26], [150, 72, 28], [100, 92, 18], [208, 80, 18]].map(([x, y, r]) => E(x, y, r, r * 0.8, '#8CC96A', 1.6)).join('') + [[150, 38, 32], [118, 62, 24], [184, 60, 24], [150, 70, 27]].map(([x, y, r]) => E(x, y, r, r * 0.8, '#8CC96A', 0)).join('') +
    Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, r = 10 + (i * 13) % 42; return F(`M${f1(150 + Math.cos(a) * r * 1.2)},${f1(54 + Math.sin(a) * r * 0.7)} l3,-6 l3,6 l-3,5 Z`, i % 3 ? '#6DB55C' : '#A8DB85', 0); }).join('') + L('M150,106 Q176,92 204,86', OUT, 6) + L('M150,106 Q176,92 204,86', '#FBFBF8', 3);
  const gran = L(rot2, OUT, 9) + L(rot2, '#8A5A34', 5.4) + R(330, 140, 13, 34, '#8A5A34', 0, 2) + [[336, 12, 26, 40], [336, 38, 38, 42], [336, 68, 50, 46], [336, 100, 60, 50]].map(([x, y, w, h]) => F(`M${x},${y} Q${x - w * 0.4},${y + h * 0.7} ${x - w},${y + h} Q${x - w * 0.5},${y + h - 3} ${x - w * 0.25},${y + h + 2} Q${x},${y + h - 4} ${x + w * 0.25},${y + h + 2} Q${x + w * 0.5},${y + h - 3} ${x + w},${y + h} Q${x + w * 0.4},${y + h * 0.7} ${x},${y} Z`, DG, 2)).join('') + [[318, 62], [354, 96], [310, 128], [366, 134]].map(([x, y]) => F(`M${x - 3},${y} L${x + 3},${y} L${x + 2},${y + 13} L${x - 2},${y + 13} Z`, '#A8683A', 1.2)).join('');
  return jord + bjork + gran + TX(222, 242, 'bjørk', 17) + TX(398, 242, 'gran', 17) + marks(at, { krona: [54, 34, 112, 50], 'en grein': [246, 62, 204, 86], stammen: [54, 138, 144, 144], 'røttene': [54, 214, 100, 203] }, 15);
}
/** a mushroom with gills, stem, hat and the threads in the ground */
function sopp(at) {
  const tr = [[-70, 26], [-44, 44], [-14, 50], [18, 48], [48, 40], [76, 24]].map(([a, b]) => `M220,176 Q${220 + a * 0.4},${176 + b * 0.8} ${220 + a},${176 + b} M${220 + a * 0.6},${176 + b * 0.75} l${a < 0 ? -14 : 14},5`).join(' ');
  return R(0, 0, 440, 172, '#EEF5E6', 0, 0) + R(0, 172, 440, 68, '#B98F68', 0, 0) + L('M0,172 L440,172', DG, 5) + spruce(40, 172, 1.5, '#A9CDAE') + spruce(402, 172, 1.7, '#A9CDAE') + L(tr, '#FFFFFF', 2.2) +
    F('M204,98 L236,98 Q236,140 246,176 L194,176 Q204,140 204,98 Z', '#F6ECD6', 2.4) + F('M138,92 Q220,70 302,92 Q262,112 220,112 Q178,112 138,92 Z', '#EAD9B8', 2.2) + Array.from({ length: 15 }, (_, i) => L(`M220,88 L${150 + i * 10},${f1(96 + 13 * Math.sin((i + 1) / 16 * Math.PI))}`, '#B99C6C', 1.4)).join('') + F('M130,92 Q138,26 220,22 Q302,26 310,92 Q220,66 130,92 Z', '#A8683A', 2.6) + L('M168,54 q16,-14 36,-18', '#D3995F', 5) +
    F('M206,124 Q220,132 234,124 L233,118 L207,118 Z', '#EFE2C4', 1.4) + marks(at, { hatten: [82, 44, 160, 48], skivene: [346, 118, 276, 98], stilken: [92, 136, 202, 140], 'trådene i jorda': [350, 204, 276, 212] }, 15);
}
/** the plate: the left half A vegetables, the right half B and C; full = with the letters */
function tallerken(full) {
  const cx = 330, cy = 112, r = 98;
  return R(0, 0, 660, 230, '#FBF3E4', 0, 0) + E(cx, cy, r + 10, r + 10, '#FFFFFF', 2.6) + E(cx, cy, r, r, '#FFFFFF', 1.6) + F(`M${cx},${cy - r} A${r},${r} 0 0 0 ${cx},${cy + r} Z`, full ? '#CFE8BE' : '#FFFFFF', 1.8) + F(`M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 0 1 ${cx + r},${cy} Z`, full ? '#F8E3AE' : '#FFFFFF', 1.8) + F(`M${cx},${cy} L${cx + r},${cy} A${r},${r} 0 0 1 ${cx},${cy + r} Z`, full ? '#F6CDB8' : '#FFFFFF', 1.8) +
    (full ? TX(cx - 48, cy + 16, 'A', 46) + TX(cx + 42, cy - 26, 'B', 34) + TX(cx + 42, cy + 52, 'C', 34) + TX(104, 88, 'A grønnsaker', 19) + TX(556, 66, 'B potet, ris,', 19) + TX(556, 88, 'pasta, brød', 19) + TX(556, 152, 'C fisk, egg,', 19) + TX(556, 174, 'bønner, kjøtt', 19) : TX(104, 120, 'grønnsaker', 18, '#6B665E') + TX(552, 72, 'potet, ris, pasta', 18, '#6B665E') + TX(552, 162, 'fisk, egg, bønner', 18, '#6B665E')) +
    L('M212,44 L212,190 M204,44 L204,70 M220,44 L220,70 M204,70 q8,12 16,0', GREY, 4) + L('M448,44 L448,190', GREY, 5) + F('M448,44 Q460,60 456,104 L448,104 Z', GREY, 0);
}
/* ---------------------------------------------------------------- weather, light */
function grader(L4) {
  const w = 660 / 4; return R(0, 0, 660, 170, '#F4F8FB', 0, 0) + L4.map(([m, t], i) => { const x = i * w + w / 2, y = (v) => 118 - (v + 10) * 3.2; return R(x - 44, 10, 26, 126, '#FFFFFF', 13, 2.2) + E(x - 31, 134, 15, 15, RED, 2.2) + R(x - 35.5, y(t), 9, 132 - y(t), RED, 0, 0) + [-10, 0, 10, 20].map((v) => L(`M${x - 16},${f1(y(v))} L${x - 8},${f1(y(v))}`, v ? OUT : BLUE, v ? 1.6 : 3) + `<text x="${x - 4}" y="${f1(y(v) + 5)}" font-family="'Baloo 2',cursive" font-weight="700" font-size="14" fill="${v ? OUT : BLUE}">${v < 0 ? '−' + -v : v}</text>`).join('') + TX(x + 46, 78, `${t < 0 ? '−' + -t : t}°`, 27, t < 0 ? BLUE : '#C4473F') + TX(x + 4, 164, m, 17); }).join('');
}
/** hours between sunrise and sunset on the 21st of the month, rounded; 0 = the sun never rises, 24 = it never sets */
const timer = (lat) => Object.fromEntries(['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'].map((m, i) => {
  const n = Math.round(i * 30.44 + 21), g = 2 * Math.PI / 365 * (n - 1), d = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g), p = lat * Math.PI / 180;
  const c = (Math.sin(-0.833 * Math.PI / 180) - Math.sin(p) * Math.sin(d)) / (Math.cos(p) * Math.cos(d)); return [m, c >= 1 ? 0 : c <= -1 ? 24 : Math.round(2 * Math.acos(c) * 12 / Math.PI)];
}));
const TIMER = { Oslo: timer(59.91), 'Tromsø': timer(69.65) };
/** rows of 24 squares; fylt = the hours of light painted yellow, the dark blue */
function striper(rows, fylt, px, labW = 110) {
  const n = rows.length, rh = Math.min(58, px / n), W = 675, vb = [W, n * 50], cw = (W - labW - 90) / 24;
  const inner = rows.map(([lab, t], i) => { const y = i * 50 + 9; return `<text x="0" y="${y + 21}" font-family="'Nunito',sans-serif" font-weight="800" font-size="16" fill="${OUT}">${lab}</text>` + Array.from({ length: 24 }, (_, k) => R(labW + k * cw, y, cw, 32, fylt ? (k < t ? '#F7D154' : '#35456E') : '#FFFFFF', 0, 1.3)).join('') + L(`M${f1(labW + 12 * cw)},${y - 4} L${f1(labW + 12 * cw)},${y + 36}`, OUT, 2) + `<text x="${W - 80}" y="${y + 22}" font-family="'Baloo 2',cursive" font-weight="700" font-size="17" fill="${OUT}">${t} timer</text>`; }).join('');
  return `<div data-dk-box data-w1-big="striper" style="line-height:0;width:${W}px;height:${Math.floor(rh * n)}px"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Math.floor(rh * n)}" viewBox="0 0 ${vb[0]} ${vb[1]}" data-lcs-prim="ns-art" style="display:block">${inner}</svg></div>`;
}
function lampevegg(no) {
  const flip = no % 2 === 0, by = [104, 88, 118, 96, 110][(no - 1) % 5], ry = 128, s = R(0, 0, 660, 190, '#F3EFE6', 0, 0) + R(0, 158, 660, 32, '#D9BE95', 0, 0) + R(548, 14, 104, 144, '#FFFFFF', 0, 2.4) +
    R(70, 128, 90, 8, WOOD, 1, 2) + R(80, 136, 7, 36, DW, 0, 1.6) + R(142, 136, 7, 36, DW, 0, 1.6) + rot(118, 108, 0, R(-30, -10, 44, 20, RED, 3, 2) + F('M14,-10 L30,-16 L30,16 L14,10 Z', '#5A5F66', 2) + F('M30,-15 L196,-31 L196,31 L30,15 Z', '#FBE9A6', 0).replace('/>', ' opacity="0.7"/>')) +
    R(296, 134, 70, 7, WOOD, 1, 2) + R(326, 141, 9, 31, DW, 0, 1.6) + (no % 5 === 3 ? F('M306,134 L331,80 L356,134 Z', TEAL, 2.4) : no % 5 === 4 ? R(308, 86, 46, 48, BLUE, 2, 2.4) : E(331, 108, 26, 26, no % 2 ? CORAL : GREEN, 2.4) + L('M312,96 q18,-12 38,0', '#FFFFFF', 2.4));
  return flip ? `<g transform="translate(660 0) scale(-1 1)">${s}</g>` : s;
}
lampevegg.form = (no) => (no % 5 === 3 ? 'trekanten' : no % 5 === 4 ? 'klossen' : 'ballen');
/* ---------------------------------------------------------------- the bird table */
const FIGUR = (k) => (k[0] === 'w' ? B.OWN[k.slice(2)] : k[0] === 'P' ? PT.OBJ[k.slice(2)] : OWN[k.slice(1)]);
/** birds [[figure key, number]] on the roof, the table and the branches; the places differ by copy */
function fuglebrett(K, list, no) {
  const S = [[74, 92], [150, 58], [234, 161], [300, 161], [366, 161], [448, 60], [524, 92], [96, 170], [508, 172], [172, 176], [432, 178]], bag = list.flatMap(([k, n]) => Array(n).fill(k)), ord = K.S.B.makeRng('fuglebrett' + no + bag.join()).shuffle(S.map((_, i) => i)).slice(0, bag.length);
  return R(0, 0, 600, 260, '#DFEAF3', 0, 0) + F('M0,226 Q140,210 300,222 T600,216 L600,260 L0,260 Z', SNOW, 0) + L('M0,98 Q60,94 122,93 M0,72 Q80,64 184,59 M0,168 Q100,172 186,178', DW, 5) + L('M600,98 Q540,94 482,93 M600,72 Q520,64 414,60 M600,170 Q500,173 416,180', DW, 5) +
    R(292, 166, 16, 70, DW, 0, 2) + R(196, 162, 208, 8, WOOD, 1, 2.2) + L('M212,162 L212,66 M388,162 L388,66', WOOD, 7) + F('M178,72 L300,16 L422,72 Z', FALU, 2.4) + F('M178,72 L300,16 L422,72 L410,66 L300,24 L190,66 Z', '#FFFFFF', 1.4) + [[250, 160], [330, 160], [290, 161]].map(([x, y]) => E(x, y, 16, 3, '#C9A868', 0.8)).join('') +
    bag.map((k, i) => { const [x, y] = S[ord[i]], fl = ord[i] % 2; return `<g transform="translate(${fl ? x + 31 : x - 31} ${y - 57}) scale(${fl ? -0.62 : 0.62} 0.62)" data-fugl="${k}">${FIGUR(k)()}</g>`; }).join('');
}
/* ---------------------------------------------------------------- the votes */
function stemmer(K, rows, px) {
  const n = rows.length, h = Math.floor(px / n) - 7, tal = (k) => Array.from({ length: k }, (_, i) => { const g = Math.floor(i / 5), j = i % 5, x = 8 + g * 62; return j < 4 ? L(`M${x + j * 10},6 L${x + j * 10},38`, OUT, 3.4) : L(`M${x - 7},34 L${x + 37},10`, OUT, 3.4); }).join('');
  return rows.map(([f, t, k], i) => K.S.K.card(K.S.fig(f, Math.min(h - 8, 74), i) + `<div class="s1-sent" data-dk-box style="width:128px">${t}</div><svg xmlns="http://www.w3.org/2000/svg" width="200" height="44" viewBox="0 0 200 44" data-lcs-prim="ns-art" style="flex-shrink:0">${tal(k)}</svg><div style="flex:1 1 0"></div><div data-c3-item="n${i + 1}" data-c3-key="${k}" style="flex-shrink:0">${K.N.S.numBox(46)}</div>`, '100%', h, '', 'display:flex;align-items:center;gap:14px;padding:0 18px 0 12px;margin-bottom:7px;flex-shrink:0;')).join('');
}
/* ---------------------------------------------------------------- the way to school */
const STEDER = [['butikken', 'w:affar'], ['lekeplassen', 'P:parken'], ['biblioteket', '!bibliotek'], ['kirken', 'w:kyrkan'], ['idrettsplassen', '!idrettsplass']];
function skolevei(no) {
  const i = (no - 1) % 5, a = STEDER[i], b = STEDER[(i + 2) % 5], d = STEDER[(i + 3) % 5], flip = no % 2 === 0, X = (x) => (flip ? 660 - x : x), { skole } = require('./_no-world-1-art2.js');
  const ic = (f, x, y, s = 0.76) => { const n = f.slice(f[0] === '!' ? 1 : 2), g = f[0] === '!' ? OWN[n] : f[0] === 'w' ? B.OWN[n] : null; return g ? `<g transform="translate(${f1(x - 50 * s)} ${f1(y - 50 * s)}) scale(${s})">${g()}</g>` : `<svg x="${f1(x - 46)}" y="${f1(y - 35)}" width="92" height="69" viewBox="0 0 160 120">${PT.SC[n]()}</svg>`; };
  const ring = (n, x, y) => E(x, y, 14, 14, '#FFFFFF', 2.2) + TX(x, y + 6.6, n, 19), ord = [[1, 2, 3, 4], [3, 1, 4, 2], [2, 4, 1, 3], [4, 3, 2, 1], [1, 4, 2, 3]][i], road = '#C6CCD2';
  const vei = `M${X(70)},206 L${X(70)},186 L${X(594)},186 L${X(594)},206`, V = X(402);
  const svg = R(0, 0, 660, 300, '#D9ECC9', 0, 0) + [[146, 274], [300, 268], [330, 78], [110, 76], [480, 82], [560, 70], [620, 92]].map(([x, y]) => G(X(x), y + 14, 0.66, tree(0, 0, 1))).join('') + R(0, 112, 660, 46, road, 0, 0) + R(V - 23, 0, 46, 300, road, 0, 0) +
    L(`M8,135 L${V - 34},135 M${V + 34},135 L652,135 M${V},8 L${V},104 M${V},206 L${V},292`, '#FFFFFF', 2.4, ' stroke-dasharray="12 10"') + L(vei, '#8A6A12', 10) + L(vei, '#F9D423', 6.4) + [0, 1, 2, 3].map((k) => R(V - 20.5 + k * 11, 174, 7.4, 24, '#FFFFFF', 0, 0.8)).join('') +
    skilt('516', V + (flip ? 42 : -42), 212, 27) + G(X(70) - 26, 254, 1, hus(0, 0, 52, 32, '#C8574C', '#5A5F66', 16) + win(8, -24, 12) + R(32, -20, 11, 20, '#FFFFFF', 0, 1.4)) + TX(X(70), 276, 'hjem', 17) +
    ic(a[1], X(222), 242) + ic(b[1], X(500), 242) + ic(d[1], X(216), 60) + skole(X(596) - 34, 270, 0.92) + ring(ord[0], X(222) + 50, 212) + ring(ord[1], X(500) - (flip ? -48 : 48), 212) + ring(ord[2], X(216) + 50, 30) + ring(ord[3], X(596) + (flip ? -46 : 48), 206);
  const Q = [['Hva går du forbi først på vei til skolen?', a[0], [b[0], d[0]]], ['Hvor krysser du veien?', 'i gangfeltet', ['i en sving', 'mellom biler']], ['Hva går du ikke forbi?', d[0], [a[0], b[0]]]].map(([q, r0, w], j) => { const o = w.slice(), r = (no + (j === 2 ? 3 : j)) % 3; o.splice(r, 0, r0); return { q, o, r }; });
  return { svg, sign: [a, b, d].map((x) => x[0]).join() + flip, steder: [[a[0], ord[0], a[1]], [b[0], ord[1], b[1]], [d[0], ord[2], d[1]], ['skolen', ord[3], '!skolen']], sporsmal: [Q[(no - 1) % 2 ? 2 : 0], Q[1], Q[(no - 1) % 2 ? 0 : 2]] };
}
OWN.skolen = () => G(14, 92, 1.02, require('./_no-world-1-art2.js').skole(0, 0, 1));
module.exports = { vaapen, traer, sopp, tallerken, grader, timer, TIMER, striper, lampevegg, fuglebrett, stemmer, skolevei, STEDER, lim, FIGUR, marks, mark, enfant };
require('./_no-world-1-art4.js');
