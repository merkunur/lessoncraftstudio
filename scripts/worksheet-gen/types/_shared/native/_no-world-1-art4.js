/**
 * _no-world-1-art4.js: more big drawings of batch no-world-1: the child to draw reflectors on, the time line, a street in 1905,
 * the postcards, the hands, the children in swimwear, the park to clean and the flag to colour. Added to _no-world-1-art3.js.
 */
'use strict';
const D = require('./_no-world-1-art.js');
const Y = require('./_no-world-1-art3.js');
const { rot, flagg, win, hus, tree, bare, flower, kid, big, A, B } = D;
const { R, E, L, F, G, TX, f1, person, sun, cloud, spruce, OUT } = A;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, DW, GREY, WATER, SNOW, BLUE, SOIL, NIGHT, FR, FB, FALU } = D.C;
const NU = (x, y, t, s, o = '') => `<text x="${x}" y="${y}" font-family="'Nunito',sans-serif" font-weight="700" font-size="${s}" fill="${OUT}"${o}>${t}</text>`;

/** two children in pale clothes, one from the front and one from behind with a school bag */
function reflektegn(no) {
  const c = { top: '#F7F7F2', bottomColor: '#E6E8EA', coat: undefined }, L1 = [['s1', 'short', 'blond'], ['s4', 'curly', 'black'], ['s2', 'pony', 'brown'], ['s5', 'short', 'black'], ['s3', 'bun', 'dark']][(no - 1) % 5];
  return R(0, 0, 660, 230, '#C9D3E4', 0, 0) + R(0, 206, 660, 24, '#AEB9CC', 0, 0) + E(600, 34, 17, 17, '#FFF6D0', 2) + person({ age: 'child', skin: L1[0], hair: L1[1], hairColor: L1[2], ...c, x: 210, y: 222, s: 3.05, la: [-6, 8, -9, 17], ra: [6, 8, 9, 17] }).svg + person({ age: 'child', skin: L1[0], hair: L1[1], hairColor: L1[2], ...c, x: 430, y: 222, s: 3.05, back: true, la: [-6, 8, -9, 17], ra: [6, 8, 9, 17] }).svg +
    F('M394,96 Q394,84 430,84 Q466,84 466,96 L468,148 Q468,156 458,156 L402,156 Q392,156 392,148 Z', '#FFFFFF', 3) + R(404, 116, 52, 28, '#FFFFFF', 5, 2.4) + L('M420,84 Q430,74 440,84', OUT, 3.4) + TX(120, 120, 'foran', 18) + TX(522, 120, 'bak', 18);
}
/** a line with frames to draw in */
function tidslinje(labs) {
  const n = labs.length, w = Math.floor(630 / n) - 12; return R(0, 0, 660, 220, '#FFFFFF', 0, 0) + labs.map((t, i) => { const x = 8 + i * (w + 12); return R(x, 6, w, 146, '#FFFFFF', 8, 2.2) + L(`M${x + w / 2},152 L${x + w / 2},176`, OUT, 2.2) + E(x + w / 2, 176, 7, 7, CORAL, 2.2) + (t ? TX(x + w / 2, 208, t, 18) : L(`M${x + 14},208 L${x + w - 26},208`, GREY, 1.8) + TX(x + w - 10, 208, 'år', 16)); }).join('') + L('M6,176 L644,176', OUT, 3.4) + F('M640,167 L656,176 L640,185 Z', OUT, 0) + labs.map((t, i) => E(8 + i * (w + 12) + w / 2, 176, 7, 7, CORAL, 2.2)).join('');
}
/** a street in 1905: wooden houses, a horse with a cart, a gas lamp, people on foot */
function gammelgate(no) {
  const c = ['#F0DCB8', '#D9C9A6', '#E6CDB0', '#CFC0A2'], o = (no - 1) % 4, H = [0, 1, 2, 3].map((i) => c[(i + o) % 4]), flip = no % 2 === 0;
  const hatt = (x, y, s) => F(`M${x - 13 * s},${y} L${x + 13 * s},${y} L${x + 8 * s},${y - 3 * s} L${x + 7 * s},${y - 12 * s} L${x - 7 * s},${y - 12 * s} L${x - 8 * s},${y - 3 * s} Z`, '#4A3B30', 1.6);
  const s = R(0, 0, 660, 230, '#F1E6D0', 0, 0) + hus(16, 150, 120, 92, H[0], '#7A6450', 30) + hus(152, 150, 96, 106, H[1], '#6B5644', 26) + hus(410, 150, 108, 98, H[2], '#7A6450', 28) + hus(532, 150, 112, 88, H[3], '#6B5644', 30) + [30, 66, 102, 166, 204, 426, 468, 546, 590].map((x, i) => win(x, 78 + (i % 2) * 2, 20, '#CFC6B4')).join('') + [34, 172, 470, 560].map((x) => R(x, 112, 20, 38, '#8A6A4C', 0, 1.6)).join('') + spruce(330, 150, 1.4, '#8FA083') + spruce(294, 150, 1.1, '#9BAA8E') + spruce(368, 150, 1.2, '#9BAA8E') +
    R(0, 150, 660, 80, '#CDB894', 0, 0) + L('M20,206 q30,-5 60,0 M420,214 q34,-6 70,0 M250,182 q24,-4 44,0', '#B49C76', 2);
  const horse = `<g transform="translate(${flip ? 330 : 330} 0)${flip ? ' scale(-1 1)' : ''}">` + `<g transform="translate(24 122) scale(0.98)">${B.OWN.sto()}</g>` + `<g transform="translate(-86 128) scale(0.96)">${D.OWN.vogn()}</g>` + '</g>';
  return s + horse + `<g transform="translate(${flip ? 586 : 26} 92) scale(1.02)">${D.OWN.lyktestolpe()}</g>` + person({ age: 'adult', skin: 's1', hair: 'short', hairColor: 'dark', top: '#6B5644', bottomColor: '#4A3B30', x: flip ? 118 : 520, y: 214, s: 0.86 }).svg + hatt(flip ? 118 : 520, 135, 0.86) + person({ age: 'child', skin: 's1', hair: 'short', hairColor: 'blond', top: '#A08A6A', bottomColor: '#5E4B3C', x: flip ? 158 : 560, y: 214, s: 0.86 }).svg;
}
const KORT = [
  { sted: 'Lillehammer', ar: 1912, fra: 'Ole', til: 'Anna', sa: 'en elg', tekst: ['Vi er på fjellet.', 'I dag så vi en elg.'] },
  { sted: 'Ålesund', ar: 1909, fra: 'Marie', til: 'Nils', sa: 'en stor båt', tekst: ['Vi er ved havet.', 'I dag så vi en stor båt.'] },
  { sted: 'Røros', ar: 1915, fra: 'Peder', til: 'Ingrid', sa: 'en rev', tekst: ['Her er det mye snø.', 'I dag så vi en rev.'] },
  { sted: 'Tromsø', ar: 1921, fra: 'Solveig', til: 'Karl', sa: 'nordlys', tekst: ['Her er det mørkt nå.', 'I går så vi nordlys.'] },
  { sted: 'Voss', ar: 1908, fra: 'Johan', til: 'Gudrun', sa: 'en foss', tekst: ['Vi bor på en gård.', 'I dag så vi en foss.'] },
];
/** the back of a card: the greeting, the stamp and the postmark with place and year */
function postkort(no) {
  const i = (no - 1) % 5, k = KORT[i], w = (f) => [KORT[(i + 1) % 5][f], KORT[(i + 3) % 5][f]].map(String);
  const svg = R(0, 0, 660, 250, '#EDE3CF', 0, 0) + rot(330, 125, -1, R(-300, -112, 600, 224, '#F8EBD0', 4, 2.4) + L('M20,-96 L20,96', '#B9A478', 2) + ['Kjære ' + k.til + '!', ...k.tekst, 'Hilsen ' + k.fra].map((t, j) => `<text x="-276" y="${-62 + j * 42}" font-family="'Nunito',sans-serif" font-style="italic" font-weight="700" font-size="21" fill="#3E4C7A">${t}</text>`).join('') +
    R(212, -96, 66, 76, '#FFFFFF', 0, 1.6) + R(218, -90, 54, 64, '#A9C6A0', 0, 1.4) + G(245, -62, 1.2, F('M-13,10 L-15,-8 L-7,1 L0,-12 L7,1 L15,-8 L13,10 Z', GOLD, 1.4)) + TX(245, -32, '10 øre', 13) + `<circle cx="164" cy="-54" r="42" fill="none" stroke="#3A3530" stroke-width="3"/><circle cx="164" cy="-54" r="35" fill="none" stroke="#3A3530" stroke-width="1.4"/>` + TX(164, -58, k.sted, k.sted.length > 9 ? 12 : 14.5) + TX(164, -36, k.ar, 21) + L('M206,-70 q12,-5 24,0 t24,0 M206,-54 q12,-5 24,0 t24,0 M206,-38 q12,-5 24,0 t24,0', '#3A3530', 1.8) +
    `<text x="44" y="30" font-family="'Nunito',sans-serif" font-style="italic" font-weight="700" font-size="22" fill="#3E4C7A">Til ${k.til}</text>` + L('M42,38 L270,38 M42,66 L270,66 M42,92 L270,92', '#B9A478', 1.6));
  const Q = [['Hvilket år er kortet fra?', String(k.ar), w('ar')], ['Hvem skrev kortet?', k.fra, [k.til, w('fra')[0]]], ['Hvor er kortet sendt fra?', k.sted, w('sted')], ['Hva så de?', k.sa, w('sa')]], s = (no - 1) % 4, q = Q.slice(s).concat(Q.slice(0, s));
  return { svg, sign: k.sted + k.ar, sporsmal: q.map(([t, a, o0], j) => { const o = o0.slice(), r = (no + j) % 3; o.splice(r, 0, a); return { q: t, o, r }; }) };
}
const tomtkort = () => R(0, 0, 660, 200, '#EDE3CF', 0, 0) + R(20, 8, 620, 184, '#FFFFFF', 4, 2.4) + L('M352,20 L352,180', GREY, 2) + NU(36, 46, 'Hei', 21) + L('M74,48 L336,48 M36,88 L336,88 M36,128 L336,128', GREY, 1.8) + NU(36, 168, 'Hilsen', 21) + L('M106,170 L336,170', GREY, 1.8) + R(566, 22, 56, 66, '#FFFFFF', 0, 1.8) + TX(594, 60, 'frimerke', 11.5, '#6B665E') + NU(372, 126, 'Til', 21) + L('M404,128 L620,128 M372,166 L620,166', GREY, 1.8);
/** an open hand; fingers wide enough to write in. s = its outline */
function haand(c, w, cy) {
  const F5 = [[-w * 1.5, -8, -13, 118], [-w * 0.5, -14, -4, 140], [w * 0.5, -12, 5, 132], [w * 1.48, -2, 14, 108]], th = [-w * 1.9, 74, -52, 100];
  const p = (g) => F5.map(([x, y, a, h]) => rot(x, y + 34, a, `<rect x="${f1(-w / 2 + g)}" y="${-h + g}" width="${f1(w - 2 * g)}" height="${h + 26}" rx="${f1(w / 2 - g)}" fill="${c}"${g ? '' : ` stroke="${OUT}" stroke-width="5"`}/>`)).join('') + rot(th[0] + 14, th[1] + 26, th[2], `<rect x="${f1(-w / 2 + g)}" y="${-th[3] + g}" width="${f1(w - 2 * g)}" height="${th[3] + 34}" rx="${f1(w / 2 - g)}" fill="${c}"${g ? '' : ` stroke="${OUT}" stroke-width="5"`}/>`) + `<path d="M${f1(-w * 2.05 + g)},${20 - g} Q${f1(-w * 2.1 + g)},${cy + 40} ${f1(-w * 1.1)},${cy + 60 - g} L${f1(w * 1.1)},${cy + 60 - g} Q${f1(w * 2.1 - g)},${cy + 40} ${f1(w * 2.05 - g)},${20 - g} Z" fill="${c}"${g ? ' ' : ` stroke="${OUT}" stroke-width="5"`}/>`;
  return p(0) + p(2.4);
}
const pustehand = () => R(0, 0, 660, 220, '#EAF4F1', 0, 0) + `<g transform="translate(330 136) scale(0.86)">${haand('#F4D3B4', 42, 104)}</g>` + [[218, 74, 236, 34], [288, 58, 288, 16], [354, 56, 356, 14]].map(([a, b, c, d]) => '').join('') + L('M196,160 Q150,110 176,70', TEAL, 4) + F('M167,76 L179,60 L186,79 Z', TEAL, 0) + L('M470,70 Q500,110 470,156', CORAL, 4) + F('M462,146 L466,164 L481,152 Z', CORAL, 0) + TX(112, 98, 'opp:', 20, TEAL) + TX(112, 122, 'pust inn', 20, TEAL) + TX(556, 98, 'ned:', 20, '#C9552F') + TX(556, 122, 'pust ut', 20, '#C9552F') + TX(330, 200, 'fem fingrer, fem pust', 14);
const hjelpehand = () => R(0, 0, 660, 260, '#F6F1E6', 0, 0) + `<g transform="translate(338 152) scale(1 0.98)">${haand('#FFFFFF', 62, 104)}</g>`;
/** two children in swimwear, two more in the water */
const badetoy = (no) => R(0, 0, 660, 210, '#EAF4F8', 0, 0) + R(0, 172, 660, 38, '#F1DDB0', 0, 0) + sun(604, 38, 15) + G(146, 6, 0.78, Y.enfant(150, false, (no - 1) % 3) + Y.enfant(330, true, no % 3));
/* ---------------------------------------------------------------- the park to clean */
const RUSK = {
  brusboks: (x, y) => rot(x, y, 78, R(-10, -17, 20, 34, RED, 3, 2) + E(0, -17, 10, 3, '#DDE3E8', 1.4) + L('M-9,2 q9,-7 18,0', '#FFFFFF', 3)), plastflaske: (x, y) => rot(x, y, 82, R(-4, -30, 8, 7, BLUE, 1, 1.6) + F('M-4,-23 L4,-23 Q11,-17 11,-9 L11,22 L-11,22 L-11,-9 Q-11,-17 -4,-23 Z', '#CDE9F8', 2) + R(-11, -2, 22, 11, GOLD, 0, 1.4)),
  bananskall: (x, y) => G(x, y, 1, F('M-4,-12 L4,-12 Q8,0 24,8 Q10,10 3,2 Q6,12 0,20 Q-6,12 -3,2 Q-10,10 -24,8 Q-8,0 -4,-12 Z', '#F2D24B', 2) + R(-3, -17, 6, 6, DW, 0, 1.4)), avis: (x, y) => rot(x, y, -9, F('M-24,-12 L22,-15 L25,12 L-21,16 Z', '#FFFFFF', 2) + TX(0, -3, 'AVISA', 9) + L('M-17,3 L19,1 M-17,9 L19,7', GREY, 1.6)),
  plastpose: (x, y) => G(x, y, 1, F('M-18,-10 Q-22,16 -14,18 L15,18 Q22,14 18,-10 L11,-6 L9,-20 L4,-20 L3,-6 L-4,-6 L-5,-20 L-10,-20 L-11,-6 Z', '#FFFFFF', 2) + L('M-10,4 q10,6 20,0', GREY, 1.6)), pappkopp: (x, y) => rot(x, y, 100, F('M-12,-16 L12,-16 L8,17 L-8,17 Z', '#FFFFFF', 2) + E(0, -16, 12, 4, '#8A5A34', 1.6) + F('M-10.6,-4 L10.6,-4 L9.4,6 L-9.4,6 Z', TEAL, 1)),
  matpapir: (x, y) => G(x, y, 1, F('M-19,3 L-13,-11 L-3,-6 L5,-15 L18,-7 L14,5 L20,13 L4,11 L-5,17 L-14,11 Z', '#F6EBCF', 2) + L('M-9,1 L-2,5 L7,-3 M2,-9 L5,-2', '#B9A478', 1.6)), melkekartong: (x, y) => rot(x, y, -84, F('M-11,-14 L11,-14 L11,20 L-11,20 Z', '#FFFFFF', 2) + F('M-11,-14 L-6,-25 L6,-25 L11,-14 Z', '#DCEBF3', 1.8) + R(-11, 2, 22, 11, BLUE, 0, 1.2)),
};
/** a park with n pieces of rubbish; which ones and where differ by copy */
function rusk(no, n) {
  const N = Object.keys(RUSK), S = [[70, 250], [168, 214], [256, 262], [330, 222], [418, 258], [508, 218], [598, 252], [360, 172], [208, 170], [486, 172]], rng = (t) => require('./_sv-world-1-kit.js').B.makeRng('rusk' + t + no), navn = N.slice((no * 3) % 8).concat(N.slice(0, (no * 3) % 8)).slice(0, n), pl = rng('p').shuffle(S.slice()).slice(0, n);
  const svg = R(0, 0, 660, 290, '#DDF0FA', 0, 0) + sun(610, 34, 15) + cloud(180, 34, 1.4) + F('M0,132 Q160,112 330,128 T660,122 L660,290 L0,290 Z', '#BFDDA0', 0) + F('M250,290 Q300,200 390,160 Q430,142 440,126 L474,126 Q470,150 424,176 Q356,214 350,290 Z', '#E3D3AE', 0) + tree(64, 164, 2) + tree(566, 156, 2.1) + spruce(484, 140, 1.1) + spruce(286, 138, 1) +
    R(118, 138, 84, 8, WOOD, 1, 2) + R(118, 122, 84, 8, WOOD, 1, 2) + L('M126,122 L126,166 M194,122 L194,166', '#5E6872', 4.4) + R(238, 116, 24, 34, DG, 3, 2) + R(234, 110, 32, 8, '#2F6B47', 2, 2) + [[36, 208], [120, 268], [300, 168], [548, 268], [636, 208], [452, 226]].map(([x, y], i) => flower(x, y, [RED, GOLD, '#8E6CC5'][i % 3], 1.3)).join('') + navn.map((k, i) => `<g data-rusk="${k}">${RUSK[k](...pl[i])}</g>`).join('');
  return { svg, navn, sign: navn.join() + pl.map((p) => p[0]).join() };
}
/** the flag to colour, a letter in every field */
function fargeflagg() {
  const u = 10.6, x = 330 - 11 * u, y = 14, w = 22 * u, h = 16 * u, r = (a, b, c, d) => R(x + a * u, y + b * u, c * u, d * u, '#FFFFFF', 0, 0), M = `M${x},${y + 6 * u} L${x + 6 * u},${y + 6 * u} L${x + 6 * u},${y} M${x + 10 * u},${y} L${x + 10 * u},${y + 6 * u} L${x + w},${y + 6 * u} M${x + w},${y + 10 * u} L${x + 10 * u},${y + 10 * u} L${x + 10 * u},${y + h} M${x + 6 * u},${y + h} L${x + 6 * u},${y + 10 * u} L${x},${y + 10 * u}`, I = `M${x},${y + 7 * u} L${x + 7 * u},${y + 7 * u} L${x + 7 * u},${y} M${x + 9 * u},${y} L${x + 9 * u},${y + 7 * u} L${x + w},${y + 7 * u} M${x + w},${y + 9 * u} L${x + 9 * u},${y + 9 * u} L${x + 9 * u},${y + h} M${x + 7 * u},${y + h} L${x + 7 * u},${y + 9 * u} L${x},${y + 9 * u}`;
  const l = (a, b, t, s = 19) => TX(x + a * u, y + b * u + s * 0.36, t, s, '#6B665E');
  return R(0, 0, 660, 196, '#FFFFFF', 0, 0) + R(x, y, w, h, '#FFFFFF', 0, 2.6) + L(M, OUT, 2.2) + L(I, OUT, 2.2) + l(3, 3, 'R') + l(3, 13, 'R') + l(16, 3, 'R') + l(16, 13, 'R') + l(8, 8, 'B', 15) + l(16, 8, 'B', 15) + l(3, 8, 'B', 15) + L(`M${x + 13 * u},${y + 6.5 * u} L${x + 13 * u + 24},${y - 6 + 2 * u - 6}`, 'none', 0) +
    [['R', FR, 'rødt', 60], ['H', '#FFFFFF', 'hvitt', 110], ['B', FB, 'blått', 160]].map(([k, c, t, yy]) => R(508, yy - 20, 26, 26, c, 4, 2) + NU(542, yy, `${k} = ${t}`, 17)).join('') + L(`M${x - 24},${y + 6.5 * u} L${x + 4},${y + 6.5 * u}`, OUT, 1.6) + TX(x - 34, y + 6.5 * u + 6, 'H', 17, '#6B665E') + L(`M${x - 24},${y + 9.5 * u} L${x + 4},${y + 9.5 * u}`, OUT, 1.6) + TX(x - 34, y + 9.5 * u + 6, 'H', 17, '#6B665E');
}
Object.assign(Y, { reflektegn, tidslinje, gammelgate, postkort, KORT, tomtkort, pustehand, hjelpehand, badetoy, rusk, RUSK, fargeflagg });
module.exports = Y;
