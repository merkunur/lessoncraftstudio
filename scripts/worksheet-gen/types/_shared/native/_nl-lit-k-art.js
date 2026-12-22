/**
 * _nl-lit-k-art.js: the drawings of the Dutch groep 2 pages (batch nl-lit-k, Daily Teaching System, 2026-12-22): Dutch signs and
 * shop fronts, mouths that make a sound, the second meaning of a word, places of a cat, outline pictures to colour by ear,
 * a flower and a tree with numbers, open letters, posters, listeners and the reasons why people talk. Children, school scenes
 * and the three little pigs come from _fr-lit-k-art.js. Pure functions; library pictures are read only when a page is built.
 */
'use strict';
const FA = require('./_fr-lit-k-art.js');
const A = require('./_sv-lit-k-art2.js');
const ICON = require('../lit-de-2b-art.js');
const { R, E, L, F, TX, circ, f1, sq, svg, src, OUT, SVB, V2, ki, maitresse, adulte, wall, yard } = FA;
const { T } = A;
const TEAL = T.teal, CORAL = T.coral, SKIN = '#F0C49B';

/* ================================================================ a scene of layers: svg text, or [picture, x, y, size], 300 wide, H high */
const NS = 'xmlns="http://www.w3.org/2000/svg"';
function stage(w, h, layers, extra = '') {
  const k = w / 300, H = h / k, inner = (typeof layers === 'function' ? layers(H) : layers).filter(Boolean).map((l) => (Array.isArray(l) ? `<img src="${src(l[0])}" alt="" data-svk-inpic="${l[0]}" style="position:absolute;left:${f1(l[1] * k)}px;top:${f1(l[2] * k)}px;width:${f1(l[3] * k)}px;height:${f1(l[3] * k)}px;object-fit:contain${l[4] ? ';' + l[4] : ''}">` : `<svg data-lcs-story-panel="1" ${NS} width="${w}" height="${f1(h)}" viewBox="0 0 300 ${f1(H)}" style="position:absolute;left:0;top:0">${l}</svg>`)).join('');
  return `<div data-svk-panel="1"${extra} style="position:relative;width:${w}px;height:${f1(h)}px;border-radius:10px;overflow:hidden;line-height:0;flex-shrink:0">${inner}</div>`;
}
const say = (x, y, w = 62, h = 34, dir = -1, inner = '') => F(`M${f1(x + dir * 10)},${f1(y + h - 4)} l${dir * 14},15 l${-dir * 2},-17 Z`, '#FFFFFF', 1.6) + R(x - w / 2, y, w, h, '#FFFFFF', 15, 1.6) + `<path d="M${f1(x + dir * 10 - dir * 2)},${f1(y + h - 3)} l${dir * 4},0" stroke="#FFFFFF" stroke-width="3"/>` + (inner || [0.36, 0.62].map((q) => L(`M${f1(x - w / 2 + 13)},${f1(y + h * q)} H${f1(x + w / 2 - 13)}`, '#8B8479', 2.2)).join(''));
const pics = (id, px, p, inner) => { const k = px / 100; return `<div data-svk-panel="1" data-nlk-art="${id}" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0">${sq(px, inner)}${(p || []).map(([q, x, y, z, st]) => `<img src="${src(q)}" alt="" data-svk-inpic="${q}" style="position:absolute;left:${f1(x * k)}px;top:${f1(y * k)}px;width:${f1(z * k)}px;height:${f1(z * k)}px;object-fit:contain${st ? ';' + st : ''}">`).join('')}</div>`; };
/** half of the back layer, a picture, and what stands before it */
const sandwich = (id, px, back, p, front) => { const k = px / 100; return `<div data-svk-panel="1" data-nlk-art="${id}" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0"><div style="position:absolute;left:0;top:0">${sq(px, back)}</div>${p.map(([q, x, y, z]) => `<img src="${src(q)}" alt="" data-svk-inpic="${q}" style="position:absolute;left:${f1(x * k)}px;top:${f1(y * k)}px;width:${f1(z * k)}px;height:${f1(z * k)}px;object-fit:contain">`).join('')}<div style="position:absolute;left:0;top:0">${sq(px, front)}</div></div>`; };

/* ================================================================ signs and words on the street, without a brand */
const shop = (name, c, fs) => R(8, 30, 84, 62, '#F6E7CF', 0, 2) + R(8, 14, 84, 20, c, 2, 2) + TX(50, 28.6, name, fs, '#FFFFFF') + R(16, 42, 38, 36, '#DDF0FA', 1, 1.8) + R(62, 42, 22, 50, '#8FB9D0', 1, 1.8) + circ(80, 68, 1.8, '#F4C542') + `<path d="M8,34 h84" stroke="${OUT}" stroke-width="2"/>`;
const WR = {
  bakker: { w: 'de bakker', d: () => shop('BAKKER', '#8A5A2B', 15), pics: [['bakery/baguette', 18, 44, 34]] },
  bibliotheek: { w: 'de bibliotheek', d: () => shop('BIBLIOTHEEK', '#2F6F9F', 11), pics: [['classroom/book', 20, 44, 30]] },
  uit: { w: 'de uitgang', d: () => R(6, 26, 88, 48, '#1F8A4C', 4, 2.2) + TX(36, 60, 'UIT', 27, '#FFFFFF') + L('M66,50 H84 M77,42 L85,50 L77,58', '#FFFFFF', 5) },
  straat: { w: 'het straatnaambord', d: () => R(46, 58, 8, 38, '#8B9198', 0, 1.8) + R(4, 24, 92, 34, '#1F4E9E', 3, 2.2) + `<rect x="8" y="28" width="84" height="26" rx="2" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>` + TX(50, 46.4, 'Molenweg', 14, '#FFFFFF') },
  melk: { w: 'het pak melk', d: () => F('M28,30 L38,10 H70 L74,30 Z', '#EAF5FA', 2) + R(38, 3, 32, 8, '#4A7BD0', 1, 1.8) + R(28, 30, 46, 64, '#FFFFFF', 0, 2) + `<rect x="29" y="70" width="44" height="23" fill="#8CC47A"/>` + TX(51, 56, 'MELK', 13.5, '#2F5FA8') },
  brievenbus: { w: 'de brievenbus', d: () => R(42, 66, 16, 30, '#6B7280', 0, 1.8) + R(16, 12, 68, 56, '#E8642C', 5, 2.2) + R(24, 22, 23, 6, '#3A3530', 2, 0) + R(53, 22, 23, 6, '#3A3530', 2, 0) + R(29, 38, 42, 20, '#FFFFFF', 1, 1.6) + L('M35,44 H65 M35,51 H57', '#A79F93', 2.4) },
  apotheek: { w: 'de apotheek', d: () => A.SIGN.hjalp ? A.SIGN.hjalp.d() : '' },
  wc: { w: 'de wc', d: () => A.SIGN.toalett.d() }, lift: { w: 'de lift', d: () => A.SIGN.hiss.d() }, fietspad: { w: 'het fietspad', d: () => A.SIGN.cykel.d() }, zebrapad: { w: 'het zebrapad', d: () => A.SIGN.overgang.d() }, stop: { w: 'het bord met stop', d: () => A.SIGN.stopp.d() }, prullenbak: { w: 'de afvalbak', d: () => A.SIGN.papper.d() },
  bushalte: { w: 'de bushalte', d: () => FA.WR.metro.d().replace(/METRO/g, 'BUS') },
};
const bord = (id, px) => { const t = WR[id]; return pics('bord-' + id, px, t.pics, t.d()); };

/* ================================================================ the second meaning of a word */
const BIS = {
  muis: () => F('M50,22 Q50,8 62,6 Q74,4 78,-2', 'none', 3) + `<path d="M50,24 C74,24 80,44 78,64 C76,86 64,94 50,94 C36,94 24,86 22,64 C20,44 26,24 50,24 Z" fill="#E3E7EA" stroke="${OUT}" stroke-width="2.4"/>` + L('M50,24 V52 M22,54 Q50,62 78,54', OUT, 2.2) + R(46.5, 32, 7, 14, '#8FB9D0', 3.5, 1.8),
  bank: () => F('M8,34 L50,10 L92,34 Z', '#E9D7B0', 2.2) + R(12, 34, 76, 8, '#D8C18E', 0, 2) + [20, 38, 56, 74].map((x) => R(x - 3, 42, 9, 38, '#F6EBD0', 0, 1.8)).join('') + R(8, 80, 84, 12, '#D8C18E', 0, 2) + circ(50, 25, 6.5, '#F4C542') + TX(50, 29, '€', 11),
  veer: () => L('M34,8 H66 M34,92 H66', '#6B7280', 5) + L('M36,10 C76,14 76,22 32,26 C76,30 76,38 32,42 C76,46 76,54 32,58 C76,62 76,70 32,74 C76,78 76,86 62,90', '#8B9198', 5),
  kaart: () => FA.TXT.carte.d(),
  bloem: () => F('M26,20 Q50,10 74,20 L78,92 H22 Z', '#F6EBD6', 2.2) + F('M26,20 Q50,30 74,20 L73,12 Q50,3 27,12 Z', '#FFFFFF', 2) + TX(50, 58, 'BLOEM', 11.5) + L('M36,70 H64 M40,77 H60', '#A79F93', 2.4),
};
const bis = (id, px) => sq(px, BIS[id]());

/* ================================================================ mouths: what lips, teeth and tongue do */
const LIP = '#D9667A', IN = '#7A2430', TEETH = '#FFFFFF', TONG = '#F0909C';
const mouthBase = (inner) => `<path d="M8,30 Q50,-6 92,30 V72 Q82,98 50,98 Q18,98 8,72 Z" fill="${SKIN}" stroke="none"/>` + L('M41,16 Q36,23 44,23 M59,16 Q64,23 56,23', '#C98F62', 2.4) + inner;
const lips = (rx, ry, cy, lw = 8, inside = '') => `<ellipse cx="50" cy="${cy}" rx="${rx + lw}" ry="${ry + lw}" fill="${LIP}" stroke="${OUT}" stroke-width="1.8"/><clipPath id="m${rx}-${ry}"><ellipse cx="50" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><ellipse cx="50" cy="${cy}" rx="${rx}" ry="${ry}" fill="${IN}"/><g clip-path="url(#m${rx}-${ry})">${inside}</g><ellipse cx="50" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${OUT}" stroke-width="1.8"/>`;
const MOND = {
  m: { w: 'lippen op elkaar', uit: 'De lippen liggen op elkaar. Je voelt je neus trillen.', d: () => mouthBase(F('M20,58 Q34,46 50,51 Q66,46 80,58 Q66,72 50,72 Q34,72 20,58 Z', LIP, 1.8) + L('M22,58.5 Q36,60 50,58 Q64,60 78,58.5', OUT, 2.6)) },
  aa: { w: 'mond wijd open', uit: 'De mond staat wijd open. De tong ligt laag.', d: () => mouthBase(lips(23, 23, 60, 7, `<rect x="22" y="34" width="56" height="10" fill="${TEETH}"/><ellipse cx="50" cy="80" rx="19" ry="12" fill="${TONG}"/>`)) },
  oo: { w: 'ronde mond', uit: 'De lippen maken een rondje.', d: () => mouthBase(lips(11, 13, 60, 9)) },
  ie: { w: 'lachende mond', uit: 'De mondhoeken gaan opzij, alsof je lacht.', d: () => mouthBase(lips(32, 7, 60, 6, `<rect x="16" y="52" width="68" height="16" fill="${TEETH}"/>` + L('M26,60 H74', '#B9B2A6', 1.6))) },
  f: { w: 'tanden op de lip', uit: 'De boventanden rusten op de onderlip. Je blaast.', d: () => mouthBase(F('M20,54 Q34,40 50,45 Q66,40 80,54 Q66,53 50,53 Q34,53 20,54 Z', LIP, 1.8) + `<path d="M31,53 H69 V60 Q60,65 50,62 Q40,65 31,60 Z" fill="${TEETH}" stroke="${OUT}" stroke-width="1.6"/>` + L('M43.6,53 V62 M56.4,53 V62 M50,53 V62', '#B9B2A6', 1.3) + F('M22,60 Q30,62 34,62.6 Q50,66 66,62.6 Q70,62 78,60 Q68,78 50,78 Q32,78 22,60 Z', LIP, 1.8)) },
  s: { w: 'tanden op elkaar', uit: 'De tanden staan op elkaar. De lucht sist erlangs.', d: () => mouthBase(lips(25, 11, 60, 7, `<rect x="16" y="46" width="68" height="30" fill="${TEETH}"/>` + L('M22,60 H78 M34,48 V72 M42,47 V73 M50,47 V73 M58,47 V73 M66,48 V72', '#B9B2A6', 1.6))) },
  l: { w: 'tongpunt omhoog', uit: 'De punt van de tong tikt achter de boventanden.', d: () => mouthBase(lips(24, 17, 60, 7, `<path d="M32,84 Q36,52 50,48 Q64,52 68,84 Z" fill="${TONG}" stroke="${OUT}" stroke-width="1.4"/>` + `<rect x="22" y="40" width="56" height="9" fill="${TEETH}"/>` + L('M50,56 V76', '#C96A78', 2))) },
};
const mond = (id, px) => sq(px, MOND[id].d());

/* ================================================================ where the cat sits */
const table = (y = 44) => R(10, y, 80, 7, '#C98F4C', 2, 2) + R(16, y + 7, 7, 92 - y - 7, '#A8743A', 0, 1.6) + R(77, y + 7, 7, 92 - y - 7, '#A8743A', 0, 1.6);
const floor = L('M2,93 H98', '#CDB892', 2.4);
const crate = (front) => (front ? F('M14,50 H86 L82,92 H18 Z', '#D9A860', 2.2) + L('M16,64 H84 M17,78 H83', '#A8743A', 2) : F('M14,50 L22,42 H78 L86,50 Z', '#8A5A2B', 2));
const CAT = 'animals/cat';
const POES = {
  'op-tafel': { w: 'op de tafel', v: 'op', d: (px) => pics('op-tafel', px, [[CAT, 27, -1, 48]], floor + table()) },
  'onder-tafel': { w: 'onder de tafel', v: 'onder', d: (px) => pics('onder-tafel', px, [[CAT, 28, 49, 44]], floor + table(38)) },
  'naast-tafel': { w: 'naast de tafel', v: 'naast', d: (px) => pics('naast-tafel', px, [[CAT, 58, 50, 42]], floor + R(2, 50, 54, 7, '#C98F4C', 2, 2) + R(7, 57, 6, 35, '#A8743A', 0, 1.6) + R(45, 57, 6, 35, '#A8743A', 0, 1.6)) },
  'in-kist': { w: 'in de kist', v: 'in', d: (px) => sandwich('in-kist', px, floor + crate(false), [[CAT, 24, 6, 52]], crate(true)) },
  'naast-kist': { w: 'naast de kist', v: 'naast', d: (px) => pics('naast-kist', px, [[CAT, 55, 48, 45]], floor + `<g transform="translate(-4 24) scale(.74)">${crate(false) + crate(true)}</g>`) },
  'achter-kist': { w: 'achter de kist', v: 'achter', d: (px) => sandwich('achter-kist', px, floor, [[CAT, 24, 8, 52]], F('M14,44 H86 V92 H14 Z', '#D9A860', 2.2) + F('M10,36 H90 V46 H10 Z', '#B98544', 2.2) + L('M14,62 H86 M14,77 H86', '#A8743A', 2)) },
  'op-kist': { w: 'op de kist', v: 'op', d: (px) => pics('op-kist', px, [[CAT, 27, -1, 48]], floor + F('M18,52 H82 V92 H18 Z', '#D9A860', 2.2) + F('M14,43 H86 V53 H14 Z', '#B98544', 2.2) + L('M18,66 H82 M18,79 H82', '#A8743A', 2)) },
  'onder-stoel': { w: 'onder de stoel', v: 'onder', d: (px) => pics('onder-stoel', px, [[CAT, 27, 54, 39]], floor + R(16, 4, 7, 88, '#4A7BD0', 2, 1.8) + R(16, 40, 62, 8, '#4A7BD0', 2, 1.8) + R(70, 48, 7, 44, '#4A7BD0', 1, 1.8) + R(16, 6, 12, 22, '#7EA2E6', 2, 1.8)) },
  'op-stoel': { w: 'op de stoel', v: 'op', d: (px) => pics('op-stoel', px, [[CAT, 32, 7, 46]], floor + R(16, 4, 7, 88, '#4A7BD0', 2, 1.8) + R(16, 52, 66, 8, '#4A7BD0', 2, 1.8) + R(74, 60, 7, 32, '#4A7BD0', 1, 1.8) + R(16, 6, 12, 22, '#7EA2E6', 2, 1.8)) },
  'achter-boom': { w: 'achter de boom', v: 'achter', d: (px) => sandwich('achter-boom', px, floor, [[CAT, 42, 46, 48]], R(34, 42, 24, 50, '#A8743A', 2, 2.2) + `<path d="M46,2 C70,-2 84,14 76,28 C82,42 62,50 46,46 C28,50 10,42 16,28 C8,14 24,-2 46,2 Z" fill="#6FB05C" stroke="${OUT}" stroke-width="2.2"/>`) },
  'naast-boom': { w: 'naast de boom', v: 'naast', d: (px) => pics('naast-boom', px, [[CAT, 57, 50, 43]], floor + R(22, 42, 16, 50, '#A8743A', 2, 2.2) + `<path d="M30,2 C52,-2 62,14 56,28 C60,42 44,50 30,46 C16,50 0,42 4,28 C-2,14 12,-2 30,2 Z" fill="#6FB05C" stroke="${OUT}" stroke-width="2.2"/>`) },
  'in-mand': { w: 'in de mand', v: 'in', d: (px) => sandwich('in-mand', px, floor + E(50, 60, 42, 13, '#8A5A2B', 2.2), [[CAT, 26, 12, 50]], `<path d="M8,60 Q50,84 92,60 L86,84 Q50,100 14,84 Z" fill="#D9A860" stroke="${OUT}" stroke-width="2.2"/>` + L('M12,72 Q50,92 88,72 M26,70 V88 M42,75 V93 M58,75 V93 M74,70 V88', '#A8743A', 1.8)) },
};
const poes = (id, px) => POES[id].d(px);

/* ================================================================ outline pictures to colour by ear: one thing three times, at three places */
const OL = (d, w = 2.4) => `<path d="${d}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const DING = {
  bal: ['de bal', () => `<circle cx="0" cy="-15" r="15" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.4"/>` + L('M-15,-15 Q0,-24 15,-15 M0,-30 Q-8,-15 0,0', OUT, 1.8)],
  doos: ['de doos', () => OL('M-16,-24 H16 V0 H-16 Z') + L('M-16,-15 H16 M-4,-24 V-15 M4,-24 V-15', OUT, 1.8)],
  appel: ['de appel', () => OL('M0,-24 C-10,-32 -20,-22 -16,-10 C-14,-2 -6,2 0,-1 C6,2 14,-2 16,-10 C20,-22 10,-32 0,-24 Z') + L('M0,-24 Q1,-31 6,-34', OUT, 2.4)],
  boek: ['het boek', () => OL('M-17,-25 H15 V0 H-17 Z') + L('M-10,-25 V0 M-4,-18 H9', OUT, 1.8)],
  hoed: ['de hoed', () => OL('M-11,-8 V-26 Q0,-31 11,-26 V-8 Z') + OL('M-20,-8 Q0,-14 20,-8 Q14,1 0,1 Q-14,1 -20,-8 Z')],
  beker: ['de beker', () => OL('M-12,-26 H12 L9,0 H-9 Z') + L('M12,-21 q11,2 8,10 q-2,5 -9,5', OUT, 2.4)],
};
const MEUBEL = {
  tafel: ['de tafel', 72, () => OL('M52,72 H248 V84 H52 Z') + OL('M62,84 H74 V150 H62 Z') + OL('M226,84 H238 V150 H226 Z')],
  stoel: ['de stoel', 88, () => OL('M84,8 H98 V150 H84 Z') + OL('M98,88 H198 V101 H98 Z') + OL('M182,101 H196 V150 H182 Z') + OL('M98,20 H102 V60 H98 Z', 1.6)],
  bed: ['het bed', 72, () => OL('M52,42 H66 V150 H52 Z') + OL('M66,72 H234 V100 H66 Z') + OL('M234,60 H248 V150 H234 Z') + L('M176,72 V100', OUT, 1.8)],
};
/** the thing on, under and beside a piece of furniture; the page is white, the child colours */
function kleur(meubel, ding, w, h, side = 1) {
  const [, top, d] = MEUBEL[meubel], g = DING[ding][1](), at = (x, y, k = 1.16) => `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`, x0 = meubel === 'stoel' ? 146 : 150;
  return svg(w, h, '0 0 300 158', L('M6,151 H294', '#CDB892', 2.4) + `<g transform="translate(${side > 0 ? 0 : 300} 0) scale(${side} 1)">${d()}</g>` + `<g data-nlk-plek="op">${at(side > 0 ? x0 : 300 - x0, top - 1.2)}</g><g data-nlk-plek="onder">${at(side > 0 ? (meubel === 'stoel' ? 140 : 150) : 300 - (meubel === 'stoel' ? 140 : 150), 149.4)}</g><g data-nlk-plek="naast">${at(side > 0 ? 274 : 26, 149.4, 1.1)}</g>`);
}

/* ================================================================ a flower and a tree with numbered lines */
const DIA = {
  bloem: { w: 'de bloem', delen: { bloem: ['de bloem', 62, 26], blad: ['het blad', 70, 74], steel: ['de steel', 51, 58], wortel: ['de wortels', 56, 104] }, d: () => `<rect x="0" y="90" width="100" height="30" fill="#D9B98C"/>` + L('M0,90 H100', '#A8743A', 2) + L('M50,90 Q48,102 40,112 M50,90 Q52,104 60,114 M50,94 Q40,98 30,102 M50,94 Q62,98 70,103', '#F6EBD6', 3.4) + L('M50,90 Q48,102 40,112 M50,90 Q52,104 60,114 M50,94 Q40,98 30,102 M50,94 Q62,98 70,103', '#8A5A2B', 1.4) + L('M50,34 V92', '#3E8E41', 5) + F('M51,82 Q60,62 82,66 Q74,84 51,82 Z', '#6FB05C', 1.8) + F('M49,72 Q40,54 20,58 Q28,76 49,72 Z', '#6FB05C', 1.8) + [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="50" cy="15" rx="8.4" ry="12" transform="rotate(${a} 50 28)" fill="#F2A0B5" stroke="${OUT}" stroke-width="1.6"/>`).join('') + circ(50, 28, 8, '#F7C948') },
  boom: { w: 'de boom', delen: { kruin: ['de kruin', 70, 26], tak: ['de tak', 28.5, 65], stam: ['de stam', 55, 80], wortel: ['de wortels', 60, 105] }, d: () => `<rect x="0" y="94" width="100" height="26" fill="#D9B98C"/>` + L('M0,94 H100', '#A8743A', 2) + L('M46,94 Q42,106 30,112 M50,94 V116 M54,94 Q60,106 72,111', '#8A5A2B', 4) + F('M43,96 L45,48 H55 L57,96 Z', '#A8743A', 1.8) + L('M46,76 Q34,72 22,60', OUT, 7.6) + L('M46,76 Q34,72 22,60', '#A8743A', 4.6) + F('M50,4 C72,-2 92,14 84,32 C92,48 72,58 52,54 C32,58 10,48 17,32 C9,14 28,-2 50,4 Z', '#6FB05C', 2) + F('M22,60 q-10,-2 -12,-9 q9,-1 12,9 Z', '#6FB05C', 1.6) },
};
/** which: the parts in the order of their numbers; lines go to the edge of the drawing and end in a number */
function uitlegplaat(id, which, w, h) {
  const D = DIA[id], n = which.length, left = which.map((k, i) => D.delen[k][1] < 50);
  const ys = {}; [true, false].forEach((side) => { const a = which.map((k, i) => [k, i]).filter(([k, i]) => left[i] === side).sort((p, q) => D.delen[p[0]][2] - D.delen[q[0]][2]); let last = -99; a.forEach(([k]) => { ys[k] = Math.max(last + 21, Math.min(108, D.delen[k][2])); last = ys[k]; }); });
  const marks = which.map((k, i) => { const [, x, y] = D.delen[k], l = left[i], ex = l ? -22 : 122, ey = ys[k]; return L(`M${x},${y} L${l ? ex + 9 : ex - 9},${ey}`, CORAL, 2.2) + `<circle cx="${x}" cy="${y}" r="2.6" fill="${CORAL}"/>` + circ(ex, ey, 9.4, '#FFF6DA') + `<text x="${ex}" y="${f1(ey + 5)}" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="14" fill="${OUT}">${i + 1}</text>`; }).join('');
  return svg(w, h, '-36 -2 172 124', D.d() + marks);
}

/* ================================================================ letters to decorate, posters, small signs */
const OPENF = "'Baloo 2',cursive";
const openWoord = (s, w, h, size) => { const fs = size || Math.min(h * 0.92, (w * 0.98) / (s.length * 0.62)); return svg(w, h, `0 0 ${w} ${h}`, `<text x="${w / 2}" y="${f1(h / 2 + fs * 0.27)}" text-anchor="middle" font-family="${OPENF}" font-weight="800" font-size="${f1(fs)}" letter-spacing="${f1(fs * 0.07)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(2 * Math.max(2.4, fs * 0.02))}" stroke-linejoin="round" paint-order="stroke">${s}</text>`); };
const poster = (p, px, mark = '') => pics('poster', px, [[p, 27, 24, 46]], R(12, 4, 76, 92, '#FFF6DA', 2, 2.2) + R(12, 4, 76, 14, CORAL, 2, 2.2) + L('M24,11 H76', '#FFFFFF', 4) + L('M26,78 H74 M34,86 H66', '#8B8479', 3.6) + circ(16, 8, 2.4, '#8B9198') + circ(84, 8, 2.4, '#8B9198') + mark);
/** the open hand that tells a story: who, where, when, what, how it felt */
function hand(w, h) {
  const H = SVB.storyHand(w, h, [true, true, true, true, true]), S = [SVB.personSign, SVB.pinSign, SVB.sunMoonSign, ICON.bangSign, ICON.heartSign]; let g = '';
  H.fingers.forEach((f, i) => { const s = f.w * 0.92, cy0 = f.tipY + f.w * 0.62, a = (f.rot * Math.PI) / 180, dy = cy0 - f.baseY, cx = f.cx - dy * Math.sin(a), cy = f.baseY + dy * Math.cos(a); g += `<g transform="translate(${f1(cx - s / 2)} ${f1(cy - s / 2)})">${S[i](s)}</g>`; });
  return `<div data-dk-box data-nlk-hand="1" style="line-height:0;flex-shrink:0">${H.svg.replace(/<\/svg>$/, g + '</svg>')}</div>`;
}
/** where in the word: the first or the last block is filled */
const plek = (at, px) => svg(px, px * 0.44, '0 0 100 44', [0, 1, 2].map((i) => R(4 + i * 32, 8, 28, 28, (at === 'begin' ? i === 0 : i === 2) ? CORAL : '#FFFFFF', 4, 2.2)).join(''));
const eenmeer = (id, px) => sq(px, id === 'een' ? circ(50, 50, 17, CORAL) : [[28, 30], [70, 34], [36, 70], [72, 74]].map(([x, y]) => circ(x, y, 14, CORAL)).join(''));
const gelijk = (id, px) => sq(px, circ(28, 50, 22, '#F4C542') + (id === 'zelfde' ? circ(74, 50, 22, '#F4C542') : R(53, 28, 43, 43, '#4A7BD0', 4, 2)));
/** one written sign, a group of signs, a line of groups: a letter, a word, a sentence (no real letters: strokes) */
const HELP = {
  harder: (px) => V2.voiceSign(3, px),
  laten: (px) => pics('laten', px, [['toys/teddy_bear', 40, 2, 52]], L('M4,86 L30,74', '#4A7BD0', 18) + F('M26,66 Q38,56 58,50 Q70,48 72,54 Q70,60 58,62 L70,64 Q76,70 68,74 L44,82 Q34,86 28,82 Z', SKIN, 2.2)),
  uitleggen: (px) => pics('uitleggen', px, [['forest creatures/hedgehog', 26, 16, 34], ['spring/leaf', 58, 22, 22]], F('M30,66 l-10,20 l24,-15 Z', '#FFFFFF', 2.2) + R(8, 8, 84, 60, '#FFFFFF', 24, 2.2) + `<path d="M31,65 l12,4" stroke="#FFFFFF" stroke-width="4"/>`),
  doorgaan: (px) => sq(px, circ(50, 50, 42, '#DDF3EC') + F('M26,40 H52 V24 L80,50 L52,76 V60 H26 Z', TEAL, 2.4)),
};
/** a child and an adult: go and get someone */
const haal = (px) => svg(Math.round(px * 1.2), px, '0 0 120 100', ki('ines', { x: 32, y: 97, s: 0.84, turn: 1, mood: 'open', ra: [8, 0, 15, -5] }) + maitresse({ x: 86, y: 97, s: 0.9, turn: -1, la: [-9, 5, -17, 4] }));
/** a child, for "this can be real" */
const echtKind = (px) => face('awa', { mood: 'smile' })(px);
const PSIGN = {
  lachen: (px) => sq(px, circ(50, 50, 42, '#F7D154') + L('M27,42 q7,-10 14,0 M59,42 q7,-10 14,0', OUT, 4) + F('M26,56 H74 Q72,82 50,82 Q28,82 26,56 Z', '#8C2F2B', 2.4) + `<path d="M30,58 H70 V65 H30 Z" fill="#FFFFFF"/>`),
  uitleggen: (px) => sq(px, `<path d="M50,8 C28,8 18,24 20,40 C22,52 34,58 35,70 H65 C66,58 78,52 80,40 C82,24 72,8 50,8 Z" fill="#FBE38A" stroke="${OUT}" stroke-width="2.6"/>` + R(37, 71, 26, 8, '#B9C2C9', 2, 2.2) + R(40, 80, 20, 8, '#B9C2C9', 3, 2.2) + L('M45,69 V58 C36,50 42,42 47,48 C50,52 50,52 53,48 C58,42 64,50 55,58 V69', '#D98C3F', 2.4)),
  vragen: (px) => SVB.askSign(px),
  goedmaken: (px) => ICON.heartSign(px),
};
/* the listeners */
const face = (id, o, more = '') => (px) => { const { w, g, ...k } = FA.KIDS[id], p = FA.person({ age: 'child', ...k, x: 50, y: 142, s: 2, ...o }); return svg(px, px, '4 -4 92 92', p.svg + more); };
const brow = L('M36,18 l10,4 M64,18 l-10,4', OUT, 2.8);
const huid = (id) => ({ s1: '#F7D9C4', s2: '#F0C08F', s3: '#D9A066', s4: '#B97A45', s5: '#8A5530', s6: '#5E3A22' })[FA.KIDS[id].skin] || '#F0C08F';
const LUIS = {
  lacht: ['lacht mee', face('ines', { mood: 'smile' })],
  fronst: ['snapt het niet', face('malo', { mood: 'sad' }, brow + TX(86, 20, '?', 26, CORAL))],
  hoort: ['hoort het niet', (px) => face('karim', { mood: 'open', ra: [12, 2, 9, -11] }, `<path d="M76,22 Q71,34 77,45 Q84,50 91,44 Q95,32 89,20 Q82,14 76,22 Z" fill="${huid('karim')}" stroke="${OUT}" stroke-width="1.8"/>` + L('M81,24 v13 M86,24 v13', '#8A5F33', 1.4))(px)],
  wegkijkt: ['kijkt weg', face('lea', { mood: 'calm', turn: 1 }, `<g transform="translate(78 6) scale(.2)">${F('M50,44 C30,8 2,20 10,42 C16,60 40,54 50,46 C60,54 84,60 90,42 C98,20 70,8 50,44 Z', '#F2A0B5', 6) + L('M50,40 V66', OUT, 8)}</g>`)],
};
const luis = (id, px) => LUIS[id][1](px);

/* ================================================================ things the library has not, drawn so that only one word fits */
const LEAFD = 'M0,-13 Q14,-4 0,14 Q-14,-4 0,-13 Z', blaadje = (x, y, r, c, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${F(LEAFD, c, 1.6) + L('M0,-9 V18', '#6B431E', 1.4)}</g>`;
const DINGEN = {
  /* a mosquito: thin and grey, long legs, a long sting */
  mug: (px) => sq(px, `<g transform="rotate(-8 50 50)">` + F('M56,40 Q72,4 92,14 Q92,32 58,46 Z', '#EAF1F5', 1.8) + F('M50,38 Q52,0 74,2 Q80,20 56,42 Z', '#F5F9FB', 1.8) + L('M36,50 L24,64 L20,90 M42,52 L38,70 L38,94 M50,53 L56,70 L56,94 M58,52 L72,66 L76,92 M62,50 L84,58 L94,82', OUT, 2.2) + F('M52,41 Q74,42 95,58 Q72,60 50,54 Z', '#8B9198', 2) + L('M64,44 L62,55 M73,47 L71,57 M82,51 L80,58', OUT, 1.5) + E(45, 45, 12, 9.5, '#A3AAB0', 2) + circ(30, 47, 7.6, '#8B9198') + circ(27.4, 45.4, 2.6, '#FFFFFF') + circ(26.8, 45.4, 1.2, OUT) + L('M24,51 L4,72', OUT, 2.2) + L('M27,40 Q20,32 13,33 M31,39.6 Q28,29 21,26', OUT, 1.6) + '</g>'),
  /* a farm cart of wood with a load of hay */
  kar: (px) => sq(px, L('M74,60 L97,46', OUT, 6.4) + L('M74,60 L97,46', '#A8743A', 3.4) + F('M10,40 H78 L72,64 H16 Z', '#C98F4C', 2.2) + L('M13,48 H76 M14.6,56 H74 M30,41 V63 M46,41 V63 M62,41 V63', '#8A5A2B', 1.8) + [28, 60].map((x) => circ(x, 72, 15, '#E3C08A') + circ(x, 72, 11, '#FFFFFF') + L(`M${x - 10},72 H${x + 10} M${x},62 V82 M${x - 7},65 L${x + 7},79 M${x + 7},65 L${x - 7},79`, '#8A5A2B', 2) + circ(x, 72, 3, '#8A5A2B')).join('')),
  kraaien: (px) => pics('kraaien', px, [['birds 2/rooster', 2, 20, 74]], L('M72,30 L84,20 M76,40 L93,36 M74,50 L90,55', CORAL, 4.4)),
  /* a child with a small spoon at the mouth */
  proeven: (px) => face('lea', { mood: 'open', ra: [11, 6, 9, -3] }, L('M56,45 L84,53', OUT, 5.4) + L('M56,45 L84,53', '#B9C2C9', 3) + E(53, 44.6, 7.6, 4.6, '#D8DEE3', 1.6) + E(53, 43.4, 5, 2.4, CORAL, 0) + circ(83, 52, 5.4, huid('lea')))(px),
  /* fever: red cheeks, a wet cloth on the forehead; no thermometer, that is a word of its own */
  koorts: (px) => face('malo', { mood: 'sad' }, '<ellipse cx="35.5" cy="37.5" rx="6" ry="4.6" fill="#E4605E" opacity=".78"/><ellipse cx="64.5" cy="37.5" rx="6" ry="4.6" fill="#E4605E" opacity=".78"/>' + F('M29,17 Q50,8 71,17 L70,28 Q50,21 30,28 Z', '#BFE0F0', 1.8) + L('M37,17.6 L36,24 M50,14.6 V21 M63,17.6 L64,24', '#5AA9D6', 1.5) + F('M80,30 q6,9 0,12 q-6,-3 0,-12 Z', '#8FC3DE', 1.5) + F('M88,50 q5,8 0,10.6 q-5,-2.6 0,-10.6 Z', '#8FC3DE', 1.5))(px),
  /* a doctor's paper */
  recept: (px) => sq(px, F('M20,6 H66 L82,22 V94 H20 Z', '#FFFFFF', 2.4) + F('M66,6 V22 H82 Z', '#E3E7EA', 2) + F('M34,14 H42 V22 H50 V30 H42 V38 H34 V30 H26 V22 H34 Z', '#D9534F', 1.8) + L('M30,50 H70 M30,60 H72 M30,70 H60', '#8B8479', 3) + L('M52,86 q5,-10 8,-2 q3,6 7,-3 q3,-3 8,1', '#2F5FA8', 2.4)),
  /* a trunk that lies on the ground */
  boomstam: (px) => sq(px, L('M4,82 H96', '#8CB36F', 4) + F('M18,36 H80 Q92,40 92,58 Q92,76 80,80 H18 Z', '#A8743A', 2.4) + E(18, 58, 12, 22, '#EBCB95', 2.4) + E(18, 58, 7.4, 14, 'none', 1.6) + E(18, 58, 3, 6, 'none', 1.6) + L('M38,46 H58 M46,56 H78 M36,66 H54 M62,70 H80 M66,46 H80', '#7A4E22', 2.2) + F('M56,37 L60,22 H70 L70,36 Z', '#A8743A', 2.2) + E(65, 22, 5.4, 2.8, '#EBCB95', 1.6)),
  /* dry leaves that rub on each other */
  ritselen: (px) => sq(px, [[28, 70, -60, '#B5702F'], [70, 74, 70, '#8A5A2B'], [50, 78, 100, '#C98F4C'], [38, 56, 20, '#8A5A2B'], [62, 54, -30, '#C98F4C'], [50, 38, 60, '#B5702F']].map(([x, y, r, c]) => blaadje(x, y, r, c, 1.35)).join('') + L('M14,40 q-7,-7 0,-14 M22,38 q-4,-5 0,-10 M84,40 q7,-7 0,-14 M76,38 q4,-5 0,-10', CORAL, 3.6)),
  /* an animal sits dry under a low branch */
  beschutting: (px) => pics('beschutting', px, [['animals/rabbit', 16, 48, 44]], [[8, 34], [95, 42], [7, 60], [94, 64], [10, 84], [93, 88]].map(([x, y]) => L(`M${x},${y - 6} l-3,9`, '#5B8DB8', 3)).join('') + L('M4,93 H96', '#8CB36F', 4) + F('M66,92 L68,34 H80 L82,92 Z', '#A8743A', 2.2) + F('M50,4 C78,2 96,14 92,30 C94,42 72,46 50,40 C28,46 6,42 8,30 C4,14 22,2 50,4 Z', '#6FB05C', 2.4) + L('M24,28 q7,-8 14,0 M46,22 q7,-8 14,0 M66,30 q7,-8 14,0', '#3F7F46', 2.2)),
  /* a hedgehog asleep in a heap of leaves */
  winterslaap: (px) => { const k = px / 100; return `<div data-svk-panel="1" data-nlk-art="winterslaap" style="position:relative;width:${px}px;height:${px}px;line-height:0;flex-shrink:0"><img src="${src('forest creatures/hedgehog')}" alt="" data-svk-inpic="forest creatures/hedgehog" style="position:absolute;left:${f1(20 * k)}px;top:${f1(22 * k)}px;width:${f1(60 * k)}px;height:${f1(60 * k)}px;object-fit:contain"><div style="position:absolute;left:0;top:0">${sq(px, [[14, 74, 40, '#B5702F'], [30, 80, 95, '#C98F4C'], [46, 76, 60, '#8A5A2B'], [62, 80, 110, '#B5702F'], [78, 77, 75, '#C98F4C'], [88, 70, 20, '#8A5A2B'], [24, 88, 80, '#8A5A2B'], [54, 88, 95, '#C98F4C'], [80, 89, 100, '#B5702F']].map(([x, y, r, c]) => blaadje(x, y, r, c, 1.1)).join('') + circ(39.6, 46.4, 4.4, '#E3C2A0', 0).replace(/stroke-width="[^"]*"/, 'stroke-width="0"') + L('M36,46.4 q3.6,3 7.2,0', OUT, 1.8) + TX(70, 26, 'z', 17, '#2F5FA8') + TX(82, 17, 'z', 21, '#2F5FA8'))}</div></div>`; },
};

/* ================================================================ scenes of our own (300 wide) */
const KAMER = (H, c = '#EAF5F2') => wall(H, c), GRAS = (H, g = 34) => yard(H, g);
const MIJN = {
  /* why we talk */
  'grap-1': (H) => [KAMER(H) + ki('noe', { x: 92, y: H - 10, s: 1.4, turn: 1, mood: 'open' }) + say(100, 4, 66, 34, -1) + ki('awa', { x: 206, y: H - 10, s: 1.4, turn: -1 }) + L(`M172,${f1(H - 104)} l-7,-8 M236,${f1(H - 106)} l8,-8 M206,${f1(H - 118)} v-9`, CORAL, 3.4), ['fruits/banana', 84, 6, 30]],
  'grap-2': (H) => [GRAS(H) + ki('ines', { x: 88, y: H - 10, s: 1.4, turn: 1, mood: 'smile' }) + ki('malo', { x: 206, y: H - 10, s: 1.4, turn: -1 }) + L(`M170,${f1(H - 104)} l-7,-8 M238,${f1(H - 104)} l8,-8 M206,${f1(H - 120)} v-9`, CORAL, 3.4), ['accessories/party_hat', 66, H - 142, 44], ['around the house/pan', 104, H - 66, 40]],
  'uitleg-1': (H) => [KAMER(H, '#F3EFFA') + ki('lea', { x: 84, y: H - 10, s: 1.4, turn: 1, mood: 'open', ra: [8, 1, 17, -2] }) + ki('karim', { x: 230, y: H - 10, s: 1.4, turn: -1 }) + R(118, H - 52, 76, 7, '#C98F4C', 2, 1.8) + R(124, H - 45, 6, 34, '#A8743A', 0, 1.4) + R(182, H - 45, 6, 34, '#A8743A', 0, 1.4), ['toys/dice', 140, H - 84, 32]],
  'uitleg-2': (H) => [KAMER(H) + maitresse({ x: 78, y: H - 8, s: 1.02, turn: 1, mood: 'open', ra: [10, 2, 21, -4] }) + ki('awa', { x: 230, y: H - 10, s: 1.4, turn: -1 }) + R(112, H - 48, 84, 7, '#C98F4C', 2, 1.8) + R(118, H - 41, 6, 30, '#A8743A', 0, 1.4) + R(184, H - 41, 6, 30, '#A8743A', 0, 1.4) + F(`M138,${f1(H - 72)} h34 l-5,24 h-24 Z`, '#E07A4B', 2) + L(`M155,${f1(H - 72)} v-18`, '#3E8E41', 4) + F(`M155,${f1(H - 84)} q12,-14 22,-6 q-6,12 -22,6 Z M155,${f1(H - 78)} q-12,-12 -22,-4 q8,10 22,4 Z`, '#6FB05C', 1.6)],
  'vraag-1': (H) => [KAMER(H, '#F3EFFA') + ki('malo', { x: 84, y: H - 10, s: 1.4, turn: 1, mood: 'open', ra: [9, 1, 18, -4] }) + say(94, 3, 50, 36, -1) + maitresse({ x: 222, y: H - 8, s: 1.02, turn: -1, la: [-10, 4, -18, -2] }), ['classroom/scissors', 166, H - 82, 34]],
  'vraag-2': (H) => [GRAS(H) + ki('ines', { x: 70, y: H - 10, s: 1.4, turn: 1, mood: 'open' }) + say(88, 3, 50, 36, -1) + ki('noe', { x: 178, y: H - 10, s: 1.4, turn: -1 }) + ki('jeanne', { x: 256, y: H - 10, s: 1.4, turn: -1 }), ['toys/ball', 200, H - 40, 32]],
  'goed-1': (H) => [KAMER(H) + ki('karim', { x: 92, y: H - 10, s: 1.4, turn: 1, ra: [9, 3, 18, 0] }) + ki('jeanne', { x: 208, y: H - 10, s: 1.4, turn: -1, la: [-9, 3, -18, 0] }) + say(114, 3, 50, 36, -1), ['toys/ball', 134, H - 46, 34]],
  'goed-2': (H) => [KAMER(H, '#F9EFDD') + ki('lea', { x: 92, y: H - 10, s: 1.4, turn: 1, ra: [9, 3, 18, 0] }) + ki('malo', { x: 208, y: H - 10, s: 1.4, turn: -1, la: [-9, 3, -18, 0] }) + say(114, 3, 50, 36, -1), ['toys/blocks', 130, H - 46, 40]],
  'ruzie-bal': (H) => [GRAS(H) + ki('karim', { x: 92, y: H - 10, s: 1.4, turn: 1, mood: 'open', ra: [9, 0, 20, -2] }) + ki('jeanne', { x: 208, y: H - 10, s: 1.4, turn: -1, mood: 'open', la: [-9, 0, -20, -2] }) + L(`M116,${f1(H - 112)} l12,-8 M184,${f1(H - 112)} l-12,-8`, CORAL, 3.6), ['toys/ball', 128, H - 78, 44]],
  /* real or made up */
  'pratende-beer': (H) => [GRAS(H) + say(222, 8, 74, 38, -1), ['camping/bear', 78, H - 128, 122], ['accessories/bow_tie', 120, H - 72, 34], ['accessories/hat', 100, H - 146, 46]],
  'vliegend-huis': (H) => [`<rect width="300" height="${f1(H)}" fill="#DDF0FA"/>` + E(52, H - 24, 40, 12, '#FFFFFF', 0) + E(250, H - 40, 38, 11, '#FFFFFF', 0) + F(`M96,${f1(H / 2)} q-64,-34 -78,-6 q14,-4 20,6 q14,-4 20,8 q18,-4 38,10 Z M204,${f1(H / 2)} q64,-34 78,-6 q-14,-4 -20,6 q-14,-4 -20,8 q-18,-4 -38,10 Z`, '#FFFFFF', 2), ['miscellaneous/house', 96, H / 2 - 56, 108]],
  'boom-met-benen': (H) => [GRAS(H, 20) + L(`M138,${f1(H - 46)} L128,${f1(H - 12)} h-16 M162,${f1(H - 46)} L176,${f1(H - 14)} h16`, '#8A5A2B', 7) + `<path d="M150,6 c40,-6 62,18 50,40 c12,22 -18,38 -50,32 c-32,6 -62,-10 -50,-32 c-12,-22 10,-46 50,-40 Z" fill="#6FB05C" stroke="${OUT}" stroke-width="2.2"/>` + R(136, 74, 28, Math.max(20, H - 74 - 42), '#A8743A', 4, 2.2) + circ(136, 40, 6, '#FFFFFF') + circ(164, 40, 6, '#FFFFFF') + `<circle cx="137" cy="41" r="2.6"/><circle cx="165" cy="41" r="2.6"/>` + L('M138,56 q12,10 24,0', OUT, 3)],
  'vis-op-fiets': (H) => [GRAS(H, 26), ['spring/bicycle', 86, H - 118, 124], ['At the Supermarket/fish', 104, H - 146, 76]],
  'koe-leest': (H) => [KAMER(H, '#F3EFFA'), ['farm animals/cow', 70, H - 128, 124], ['accessories/sunglasses', 78, H - 118, 44], ['classroom/book', 186, H - 72, 54]],
  'draak-bakt': (H) => [KAMER(H) + R(196, H - 60, 76, 7, '#C98F4C', 2, 1.8) + R(202, H - 53, 6, 42, '#A8743A', 0, 1.4) + R(260, H - 53, 6, 42, '#A8743A', 0, 1.4), ['Things That Fly/dragon', 34, H - 134, 128], ['4th of July/cake', 208, H - 106, 52]],
  'kind-fietst': (H) => [GRAS(H, 26) + ki('ines', { x: 148, y: H - 34, s: 1.34, turn: 1 }), ['spring/bicycle', 92, H - 96, 102]],
  'kat-op-bank': (H) => [KAMER(H, '#F9EFDD'), ['furniture/sofa', 90, H - 116, 120], ['animals/cat', 123, H - 114, 54]],
  'kind-regen': (H) => [`<rect width="300" height="${f1(H)}" fill="#D3DEE6"/><rect y="${f1(H - 26)}" width="300" height="26" fill="#A9B8A0"/>` + [30, 70, 226, 264, 246, 50].map((x, i) => L(`M${x},${f1(18 + i * 13)} l-6,14`, '#5B8DB8', 3)).join('') + ki('malo', { x: 150, y: H - 10, s: 1.4, ra: [7, -4, 5, -12] }), ['accessories/umbrella', 100, H - 152, 104]],
  'hond-stok': (H) => [GRAS(H) + L(`M226,${f1(H - 24)} l36,-10`, '#8A5A2B', 7), ['animals/dog', 82, H - 124, 116]],
  'kip-ei': (H) => [GRAS(H, 30) + E(152, H - 22, 74, 13, '#E3C26E', 2), ['birds 2/chicken', 100, H - 126, 104], ['bakery/egg', 206, H - 54, 34]],
  /* the little duck */
  'eend-kwijt': (H) => [`<rect width="300" height="${f1(H)}" fill="#BFD8C2"/><path d="M0,${f1(H - 34)} H300 V${f1(H)} H0 Z" fill="#8FB9D0"/>` + [16, 40, 66, 214, 240, 268, 288].map((x) => L(`M${x},${f1(H - 30)} V${f1(H - 104 - (x % 5) * 6)}`, '#5E8F54', 5) + E(x, H - 106 - (x % 5) * 6, 5, 13, '#8A5A2B', 1.4)).join('') + TX(196, 40, '?', 34, CORAL), ['easter/duckling', 112, H - 96, 78]],
  'eend-water': (H) => [`<rect width="300" height="${f1(H)}" fill="#DDF0FA"/><path d="M0,${f1(H * 0.52)} H300 V${f1(H)} H0 Z" fill="#8FC3DE"/>` + L(`M20,${f1(H - 24)} q12,-7 24,0 M230,${f1(H - 40)} q12,-7 24,0 M150,${f1(H - 14)} q12,-7 24,0`, '#FFFFFF', 3), ['Things That Fly/duck', 46, H * 0.52 - 58, 96], ['easter/duckling', 152, H * 0.52 - 24, 50], ['easter/duckling', 208, H * 0.52 - 18, 50]],
  'eend-kikker': (H) => [`<rect width="300" height="${f1(H)}" fill="#DDF0FA"/><path d="M0,${f1(H - 40)} H300 V${f1(H)} H0 Z" fill="#8FC3DE"/>` + E(214, H - 32, 56, 12, '#6FB05C', 2), ['camping/frog', 176, H - 96, 74], ['easter/duckling', 58, H - 90, 72]],
  'eend-terug': (H) => [`<rect width="300" height="${f1(H)}" fill="#DDF0FA"/><path d="M0,${f1(H - 40)} H300 V${f1(H)} H0 Z" fill="#8FC3DE"/>` + `<path d="M150,30 c-14,-20 -34,-4 0,20 c34,-24 14,-40 0,-20 Z" fill="#D9534F" stroke="${OUT}" stroke-width="1.8"/>`, ['Things That Fly/duck', 58, H - 122, 108], ['easter/duckling', 158, H - 82, 66]],
};
/** the big picture of the autumn wood */
const HERFST = (w, h) => stage(w, h, (H) => { const tree = (x, s, c) => `<g transform="translate(${x} ${f1(H - 34)}) scale(${s})">` + F('M-9,0 L-6,-70 H6 L9,0 Z', '#8A5A2B', 2) + `<path d="M0,-150 c34,-6 56,18 46,42 c10,24 -16,40 -46,36 c-30,4 -56,-12 -46,-36 c-10,-24 12,-48 46,-42 Z" fill="${c}" stroke="${OUT}" stroke-width="2"/></g>`; return [`<rect width="300" height="${f1(H)}" fill="#E4EFF4"/><path d="M0,${f1(H - 48)} Q80,${f1(H - 62)} 160,${f1(H - 50)} T300,${f1(H - 54)} V${f1(H)} H0 Z" fill="#C9B27A"/>` + tree(34, 0.8, '#E0913A') + tree(96, 0.62, '#C8553D') + tree(262, 0.86, '#D9A23A') + [[60, 12], [118, 20], [150, 44], [206, 24], [180, 78], [226, 60]].map(([x, y], i) => `<g transform="translate(${x} ${y + 14}) rotate(${i * 47})">${F('M0,-7 Q8,-2 0,8 Q-8,-2 0,-7 Z', ['#E0913A', '#C8553D', '#D9A23A'][i % 3], 1.2)}</g>`).join('') + E(212, H - 24, 34, 12, '#C98F4C', 1.6) + [[190, 28], [204, 34], [220, 33], [234, 27], [212, 27]].map(([x, y], i) => `<g transform="translate(${x} ${f1(H - y)}) rotate(${i * 61})">${F('M0,-8 Q9,-2 0,9 Q-9,-2 0,-8 Z', ['#E0913A', '#C8553D', '#D9A23A'][i % 3], 1.2)}</g>`).join(''), ['forest creatures/hedgehog', 146, H - 56, 48], ['camping/squirrel', 72, H - 78, 50], ['miscellaneous/acorn', 118, H - 34, 20], ['miscellaneous/acorn', 60, H - 28, 18], ['At the Supermarket/mushroom', 18, H - 44, 34], ['forest creatures/mouse', 250, H - 40, 30]]; }, ' data-nlk-plaat="herfst"');

/* ================================================================ one door for scenes and drawings */
const scene = (id, w, h) => { if (id.startsWith('poes-')) return poes(id.slice(5), Math.min(w, h)); if (MIJN[id]) return stage(w, h, MIJN[id]); const TL = /^big-(.+)$/.exec(id); if (TL) return FA.talePanel(TL[1], w, h); if (!FA.SC[id]) throw new Error('nl-lit-k: no scene ' + id); return FA.scene(id, w, h); };
const KID = { sem: 'noe', noor: 'lea', mila: 'jeanne', omar: 'karim', elif: 'ines', bram: 'malo', joy: 'awa' };
/** a small cover without the line of the writer: with a long title that line ran over the edge */
const zonder = (html) => html.replace(/<span style="display:block;font-family:'Nunito'[^>]*>[^<]*<\/span>(?=<\/div>)/, '');
const DRAWN = {
  kind: (id, px) => FA.HEAD(KID[id] || id, px), stem: FA.voix, stap: (id, px) => (FA.PS[id] ? FA.step(id, px) : A.step(id, px)), blad: FA.txt, bord, bis, mond, luis, poster: (id, px) => poster(id, px),
  help: (id, px) => HELP[id](px), doel: (id, px) => PSIGN[id](px), eenmeer, gelijk, poes, mens: (id, px) => FA.gens(id, px), dier: (id, px) => FA.actor(id, px),
  ding: (id, px) => ({ voetbal: A.football, glas: A.glass, raap: A.turnip, koptelefoon: V2.headphones, ...DINGEN, watten: (q) => sq(q, `<path d="M18,74 C4,70 6,52 20,50 C16,34 36,26 46,36 C54,22 76,28 76,44 C94,44 96,66 82,72 C76,86 28,86 18,74 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.4"/>` + L('M30,52 q8,-8 16,0 M52,60 q8,-8 16,0 M34,68 q8,-6 14,0', '#C9D3DA', 2.4)) })[id](px),
  werk: (id, px) => A.HAPPENED[id] ? A.happened(id, px) : A.work(id, px),
};
module.exports = { zonder, FA, A, ICON, V2, SVB, T, OUT, stage, sq, svg, pics, bord, WR, bis, BIS, mond, MOND, POES, poes, DING, MEUBEL, kleur, DIA, uitlegplaat, openWoord, poster, hand, plek, eenmeer, gelijk, HELP, haal, echtKind, PSIGN, DINGEN, LUIS, luis, MIJN, HERFST, scene, KID, DRAWN, src };
