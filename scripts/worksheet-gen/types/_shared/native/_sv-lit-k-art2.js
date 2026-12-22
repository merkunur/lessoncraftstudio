/**
 * _sv-lit-k-art2.js: the drawings added in the fix round of batch sv-lit-k (2026-12-22): a neutral sign for a row, more
 * scenes of what is fair, what has happened at school, games without the thing they need, more steps, moves and foods, the
 * die to draw the roll in. It carries everything of _sv-lit-k-art.js too, so the kit requires this file.
 */
'use strict';
const A = require('./_sv-lit-k-art.js');
const S = require('../dk-social-k-art.js');
const { T, OUT, svg, sq, look, kid, panel, src, person } = A;
const { circ, f1, CLOTH } = S;
const R = (x, y, w, h, c, rx = 0, sw = 1.6) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}"` : ''}/>`;
const E = (x, y, rx, ry, c, sw = 1.6) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}"` : ''}/>`;
const L = (d, c = OUT, w = 2, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const F = (d, c, sw = 1.6) => `<path d="${d}" fill="${c}"${sw ? ` stroke="${OUT}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
const meadow = (H, g = 40, sky = '#EAF5FA', grass = '#BFE0A8') => `<rect width="300" height="${f1(H)}" fill="${sky}"/><path d="M0,${f1(H - g - 8)} Q80,${f1(H - g - 22)} 160,${f1(H - g - 8)} T300,${f1(H - g - 10)} L300,${f1(H)} L0,${f1(H)} Z" fill="${grass}"/>`;
const room = (H, g = 34) => `<rect width="300" height="${f1(H)}" fill="#F7EEDD"/><rect y="${f1(H - g)}" width="300" height="${g}" fill="#E1CFAE"/><line x1="0" y1="${f1(H - g)}" x2="300" y2="${f1(H - g)}" stroke="#C9B48C" stroke-width="2"/>`;
const im = (p, px, extra = '') => `<img src="${src(p)}" alt="" data-svk-inpic="${p}" style="width:${Math.round(px)}px;height:${Math.round(px)}px;object-fit:contain;display:block;flex-shrink:0;${extra}">`;
/** a person whose hand reaches the point (x, y) of the panel */
const reaching = (o, side, x, y) => { const p = person(o), a = S.reachTo({ shoulder: p.shoulder, s: o.s }, side, x, y, 1); return person({ ...o, [side === 'l' ? 'la' : 'ra']: a }).svg; };

/* ================================================================ a neutral sign for a row: something the teacher can name */
const starD = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'}${f1(cx + q * Math.cos(a))},${f1(cy + q * Math.sin(a))}`; }).join(' ') + ' Z';
const ROWSIGN = {
  stjarna: { w: 'stjärnan', d: () => F(starD(50, 53, 42), '#F7C948', 2.6) },
  moln: { w: 'molnet', d: () => F('M22,74 Q4,72 8,56 Q12,42 28,44 Q32,24 52,26 Q70,28 73,44 Q92,42 93,58 Q93,74 76,74 Z', '#DCEBF4', 2.6) },
  hjarta: { w: 'hjärtat', d: () => F('M50,86 Q8,56 12,34 Q16,16 32,18 Q45,20 50,34 Q55,20 68,18 Q84,16 88,34 Q92,56 50,86 Z', '#E4605E', 2.6) },
  boll: { w: 'bollen', d: () => circ(50, 50, 38, '#5AA9D6') + '<path d="M13,42 Q50,62 87,42 L87,58 Q50,78 13,58 Z" fill="#FFFFFF"/>' + `<circle cx="50" cy="50" r="38" fill="none" stroke="${OUT}" stroke-width="2.6"/>` },
  lov: { w: 'lövet', d: () => F('M50,10 Q86,34 78,62 Q72,80 50,82 Q28,80 22,62 Q14,34 50,10 Z', '#7CC576', 2.6) + L('M50,26 V94 M50,46 L66,36 M50,46 L34,36 M50,64 L68,54 M50,64 L32,54', '#3F7F46', 2.6) },
  mane: { w: 'månen', d: () => F('M64,12 Q28,18 28,52 Q30,84 66,88 Q24,98 10,64 Q2,20 46,8 Q56,6 64,12 Z', '#F7D774', 2.6) },
};
const ROWKEYS = Object.keys(ROWSIGN);
const rowSign = (id, px) => sq(px, ROWSIGN[id].d());

/* ================================================================ K-083, level 3: the small sign of a question */
const ASKSIGN = {
  droppar: () => [[30, 40], [54, 24], [72, 48], [46, 66]].map(([x, y]) => F(`M${x},${y - 15} Q${x + 12},${y + 4} ${x},${y + 10} Q${x - 12},${y + 4} ${x},${y - 15} Z`, '#4F9ED0', 2.2)).join(''),
  sol: () => circ(50, 50, 20, '#F7C948') + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return L(`M${f1(50 + 28 * Math.cos(a))},${f1(50 + 28 * Math.sin(a))} L${f1(50 + 42 * Math.cos(a))},${f1(50 + 42 * Math.sin(a))}`, '#F2B233', 5); }).join(''),
  badboll: () => circ(50, 50, 38, '#FFFFFF') + `<path d="M50,12 A38,38 0 0 1 88,50 L50,50 Z M50,88 A38,38 0 0 1 12,50 L50,50 Z" fill="#D9534F"/><circle cx="50" cy="50" r="38" fill="none" stroke="${OUT}" stroke-width="2.6"/>`,
  farg: () => F('M18,44 Q12,20 38,20 Q50,6 64,20 Q90,18 86,44 Q98,62 78,72 Q68,92 50,80 Q28,94 24,70 Q6,60 18,44 Z', '#F7C948', 2.4) + F('M34,46 Q32,34 46,34 Q58,28 64,42 Q74,54 60,62 Q46,72 38,60 Q28,56 34,46 Z', '#F2923C', 0),
  stjarna: () => ROWSIGN.stjarna.d(),
};
const askSign = (id, px) => sq(px, ASKSIGN[id]());

/* ================================================================ what is fair (faces: m = 'sad' level 1, 'calm' level 2, 'even' level 3) */
const faces = (m) => ({ g: m === 'even' ? 'calm' : 'smile', b: m === 'even' ? 'calm' : m });
/** whole books, spines out, on a shelf board at height y */
const books = (y, x0, cols) => cols.map((c, i) => { const h = [27, 24, 28][i % 3]; return R(x0 + i * 11, y - h, 10.4, h, c, 1, 1.4); }).join('');
const shelf2 = (y) => R(30, y, 240, 7, '#B07A4E', 2, 1.6) + books(y, 42, ['#D9534F', '#4A7BD0', '#F4C542']) + books(y, 228, ['#6BB36B', '#8E6CC5', '#F2784B']);
const stool2 = (x, y, h, w = 40) => R(x - w / 2, y - h, w, 6, '#C98F4C', 2, 1.6) + L(`M${x - w / 2 + 5},${y - h + 6} V${y} M${x + w / 2 - 5},${y - h + 6} V${y}`, '#8B5E3C', 5) + (h > 24 ? L(`M${x - w / 2 + 5},${y - h * 0.45} H${x + w / 2 - 5}`, '#8B5E3C', 3.4) : '');
const paperRound = (x, y) => R(x - 17, y - 5, 34, 6, '#FFFFFF', 1, 1.4);
const table2 = (H, y, x = 14, w = 272) => R(x, y, w, 9, '#C9A66B', 3, 1.8) + R(x + 12, y + 9, 10, H - y - 12, '#B07A4E', 0, 1.6) + R(x + w - 22, y + 9, 10, H - y - 12, '#B07A4E', 0, 1.6);
const block = (x, y, c, z = 15) => R(x - z / 2, y - z, z, z, c, 1.5, 1.5);
const bag = (x, y, k, c = '#E4605E') => `<g transform="translate(${x} ${y}) scale(${k})">` + L('M-9,-34 Q-8,-46 0,-46 Q8,-46 9,-34', '#7A5230', 3) + F('M-17,-34 H17 L14,0 H-14 Z', c, 1.8) + F('M-10,-34 q3,-11 8,0 Z M0,-34 q6,-13 11,0 Z', '#7CC576', 1.4) + '</g>';
/** a jigsaw of 2 x 2 pieces seen from the front; n = how many lie in place */
const JC = ['#F2784B', '#5AA9D6', '#6BB36B', '#F4C542'];
const jig = (x, y, n, z = 17) => R(x - z - 2, y - 2 * z - 4, 2 * z + 4, 2 * z + 4, '#FFFFFF', 2, 1.6) + JC.slice(0, n).map((c, i) => R(x - z + (i % 2) * z, y - 2 * z - 2 + Math.floor(i / 2) * z, z, z, c, 2, 1.4)).join('');
/** a jar of crayons on a table */
const jar = (x, y) => ['#D9534F', '#F4C542', '#4A7BD0', '#6BB36B', '#8E6CC5'].map((c, i) => R(x - 15 + i * 6.4, y - 29, 5, 18, c, 1, 1.1)).join('') + R(x - 18, y - 18, 36, 18, '#F7F4EE', 2, 1.8);
const FAIR2 = {
  pall: (ok, v, m) => (H) => { const { g, b } = faces(m), y = H - 110, t = { age: 'teen', ...look(v), x: 92, y: H - 14, s: 1.2, mood: g }, c = { age: 'child', ...look(v + 2), x: 206, y: ok ? H - 50 : H - 14, s: 1.08, mood: ok ? g : b }; return room(H, 26) + shelf2(y) + (ok ? stool2(206, H - 12, 36) : '') + reaching(t, 'l', 60, y - 7) + (ok ? reaching(c, 'r', 238, y - 7) : reaching(c, 'r', 222, H - 80)); },
  pall2: (ok, v, m) => (H) => { const { g, b } = faces(m), y = H - 110, t = { age: 'teen', ...look(v), x: 92, y: ok ? H - 14 : H - 26, s: ok ? 1.2 : 1.14, mood: g }, c = { age: 'child', ...look(v + 2), x: 206, y: ok ? H - 50 : H - 26, s: ok ? 1.08 : 1.02, mood: ok ? g : b }; return room(H, 26) + shelf2(y) + (ok ? '' : stool2(92, H - 12, 12)) + stool2(206, H - 12, ok ? 36 : 12) + reaching(t, 'l', 60, y - 7) + (ok ? reaching(c, 'r', 238, y - 7) : reaching(c, 'r', 222, H - 88)); },
  kritor: (ok, v, m) => (H) => { const { g, b } = faces(m), y = H - 58, x = ok ? 150 : 34; return meadow(H, 40, '#FBF3E2', '#E6DBC6') + kid(v, { x: 74, y: H - 13, s: 1.6, mood: g }) + kid(v + 3, { x: 226, y: H - 13, s: 1.6, mood: ok ? g : b }) + table2(H, y) + paperRound(ok ? 74 : 82, y) + paperRound(226, y) + jar(x, y); },
  stada: (ok, v, m) => (H) => { const { g, b } = faces(m), box = R(128, H - 44, 48, 30, '#C98F4C', 2, 2) + block(140, H - 43, '#F4C542', 13) + block(156, H - 43, '#5AA9D6', 13) + R(128, H - 40, 48, 26, '#D9A766', 2, 1.8); return room(H, 30) + box + (ok ? kid(v, { x: 74, y: H - 12, s: 1.5, mood: g, turn: 1, ra: [9, 6, 17, 4], la: [4, 9, 15, 7] }) + block(106, H - 66, '#E4605E', 16) + kid(v + 1, { x: 236, y: H - 12, s: 1.5, mood: g, turn: -1, la: [-9, 6, -17, 4], ra: [-4, 9, -15, 7] }) + block(204, H - 66, '#6BB36B', 16) : kid(v + 1, { x: 74, y: H - 12, s: 1.5, mood: b, turn: 1, ra: [9, 6, 17, 4], la: [4, 9, 15, 7] }) + block(106, H - 66, '#E4605E', 16) + block(106, H - 82, '#8E6CC5', 14) + kid(v, { x: 246, y: H - 12, s: 1.5, mood: g, turn: 1, la: [-7, 7, -2, 13], ra: [7, 7, 2, 13] })) + [[24, '#6BB36B'], [44, '#F4C542']].map(([x, c]) => block(x, H - 8, c)).join(''); },
  pussel: (ok, v, m) => (H) => { const { g, b } = faces(m), y = H - 52; return room(H, 26) + (ok ? '' : person({ age: 'adult', skin: 's3', hair: 'long', hairColor: 'dark', top: 'blue', bottomColor: 'dark', x: 262, y: H - 10, s: 1.12, mood: 'calm', turn: -1, la: [-10, 8, -20, 6], ra: [-6, 10, -18, 8] }).svg) + kid(v, { x: 70, y: H - 13, s: 1.45, mood: g }) + kid(v + 1, { x: 176, y: H - 13, s: 1.45, mood: ok ? g : b }) + table2(H, y, 14, 214) + jig(70, y - 1, 4, 11) + (ok ? jig(166, y - 1, 2, 11) + R(186, y - 14, 13, 13, JC[2], 2, 1.4) + R(203, y - 14, 13, 13, JC[3], 2, 1.4) : jig(228, H - 74, 2, 14) + R(150, y - 14, 13, 13, JC[2], 2, 1.4) + R(172, y - 14, 13, 13, JC[3], 2, 1.4)); },
  vaska: (ok, v, m) => (H) => { const { g, b } = faces(m); return meadow(H, 36, '#EAF5FA', '#D9D3C4') + person({ age: 'teen', ...look(v), x: 92, y: H - 12, s: 1.36, mood: g, turn: 1 }).svg + bag(136, H - 14, ok ? 1.35 : 0.95) + (ok ? kid(v + 4, { x: 226, y: H - 12, s: 1.2, mood: g, turn: 1 }) + bag(254, H - 16, 0.62, '#5AA9D6') : kid(v + 4, { x: 214, y: H - 12, s: 1.2, mood: b, turn: 1, ra: [8, 7, 13, 11] }) + bag(248, H - 10, 1.35, '#5AA9D6')); },
  plats: (ok, v, m) => (H) => { const { g, b } = faces(m), tall = (x) => person({ age: 'teen', ...look(v), x, y: H - 12, s: 1.36, mood: g, turn: 1 }).svg, low = (x, md) => kid(v + 4, { x, y: H - 12, s: 1.18, mood: md, turn: 1 }); return room(H, 28) + R(216, H - 128, 70, 56, '#FFFFFF', 3, 2.4) + `<rect x="221" y="${f1(H - 123)}" width="60" height="26" fill="#BFE0F2"/><rect x="221" y="${f1(H - 97)}" width="60" height="20" fill="#8CC47A"/>` + circ(264, H - 113, 6, '#F7C948') + F(`M232,${f1(H - 97)} l10,-13 l10,13 Z`, '#D9534F', 1.4) + L(`M251,${f1(H - 72)} V${f1(H - 14)} M236,${f1(H - 14)} H266`, '#8B5E3C', 5) + (ok ? tall(66) + low(150, g) : low(66, b) + tall(146)) + L(ok ? `M168,${f1(H - 76)} L208,${f1(H - 92)}` : `M84,${f1(H - 74)} L110,${f1(H - 80)}`, T.coral, 3.4, ' stroke-dasharray="6 6"') + (ok ? '' : L(`M113,${f1(H - 88)} l10,16 M123,${f1(H - 88)} l-10,16`, T.coral, 3.4)); },
};
const fair = (kind, ok, w, h, v, m = 'sad', o = { n: 3, c: '#D9534F' }) => { if (FAIR2[kind]) return panel(w, h, FAIR2[kind](ok, v, m, o)); return panel(w, h, A.FAIR[kind](ok, v, m === 'even' ? 'calm' : m, o)); };

/* ================================================================ what has happened at school (K-932): never the person, never the tool */
const cover = (px, inner, c = '#4A7BD0') => `<div data-svk-panel="1" style="position:relative;width:${px}px;height:${px}px;line-height:0">${sq(px, F('M20,8 H82 V88 H20 Q13,88 13,81 V15 Q13,8 20,8 Z', c, 2.4) + `<rect x="13" y="8" width="8" height="80" fill="#00000022"/>` + R(29, 18, 45, 46, '#FFFFFF', 3, 1.8) + L('M34,75 H69', '#FFFFFF', 5) + L('M18,92 H82', '#E6DBC6', 5))}<div style="position:absolute;left:${f1(px * 0.33)}px;top:${f1(px * 0.21)}px">${im(inner, px * 0.37)}</div></div>`;
const HAPPENED = {
  matt: (px) => sq(px, R(34, 4, 26, 92, '#F7D774', 2, 2.4) + Array.from({ length: 9 }, (_, i) => L(`M34,${14 + i * 9} h${i % 2 ? 8 : 14}`, OUT, 2)).join('') + L('M74,14 V86 M74,14 l-6,9 M74,14 l6,9 M74,86 l-6,-9 M74,86 l6,-9', T.coral, 4)),
  taklampa: (px) => sq(px, L('M50,2 V30', OUT, 3) + F('M28,56 Q30,30 50,30 Q70,30 72,56 Z', '#8C9198', 2.4) + circ(50, 62, 9, '#6B6F75') + L('M44,60 l5,5 l3,-6 l5,5', '#FFFFFF', 1.8)),
  bordsben: (px) => sq(px, `<g transform="rotate(9 50 40)">` + R(8, 34, 84, 9, '#C9A66B', 2, 2.2) + R(14, 43, 9, 43, '#B07A4E', 0, 2) + '</g>' + R(38, 40, 8, 38, '#9B6A35', 0, 1.8) + `<g transform="translate(80 74) rotate(62)">` + R(-4.5, -21, 9, 42, '#B07A4E', 0, 2) + '</g>' + L('M66,52 l-6,6 M70,46 l8,4', T.coral, 3.4)),
  dorr: (px) => sq(px, R(14, 4, 60, 92, '#6B6F75', 1, 2.4) + F('M20,10 L62,16 V94 L20,90 Z', '#C98F4C', 2.2) + circ(54, 56, 3.4, '#F4C542') + L('M82,34 l8,-6 M84,48 h10 M82,62 l8,6', T.coral, 3.4)),
  bockerna: (px) => sq(px, [[14, 66, 70, '#D9534F'], [20, 48, 64, '#4A7BD0'], [16, 30, 66, '#6BB36B']].map(([x, y, w, c]) => R(x, y, w, 16, c, 3, 2.2) + R(x + 8, y + 3.4, w - 9, 9.4, '#FFFFFF', 1, 1.2)).join('')),
  rymdbok: (px) => cover(px, 'vehicles/rocket', '#3F5372'), sagobok: (px) => cover(px, 'Things That Fly/dragon', '#8E6CC5'),
  sprakbok: (px) => cover(px, 'classroom/globe', '#2A9D8F'),
  tallrik: (px) => sq(px, E(50, 58, 40, 24, '#F7F4EE', 2.4) + E(50, 56, 26, 14, '#FFFFFF', 1.4) + F('M50,64 q-13,-9 -8,-16 q5,-5 8,3 q3,-8 8,-3 q5,7 -8,16 Z', '#E4605E', 1.8)),
};
const happened = (id, px) => HAPPENED[id](px);

/* ================================================================ games without the thing they need (K-086, level 2) */
const asphalt = (H) => `<rect width="300" height="${f1(H)}" fill="#EAF5FA"/><rect y="${f1(H - 46)}" width="300" height="46" fill="#C9C6C0"/>`;
const GAMEPIC = {
  'hoppa rep': (v) => (H) => asphalt(H) + kid(v, { x: 150, y: H - 34, s: 1.35, la: [-9, 6, -15, 3], ra: [9, 6, 15, 3], ll: [-5, 8, -3, 16], rl: [5, 8, 3, 16] }) + L(`M116,${f1(H - 14)} h18 M166,${f1(H - 14)} h18`, T.coral, 4),
  'ha dragkamp': (v) => (H) => meadow(H) + `<g transform="rotate(-13 84 ${f1(H - 14)})">` + kid(v, { x: 84, y: H - 14, s: 1.35, turn: 1, ra: [9, 3, 17, 4], la: [6, 5, 14, 5], ll: [1, 11, 8, 22], rl: [6, 10, 14, 21] }) + '</g>' + `<g transform="rotate(13 216 ${f1(H - 14)})">` + kid(v + 1, { x: 216, y: H - 14, s: 1.35, turn: -1, la: [-9, 3, -17, 4], ra: [-6, 5, -14, 5], ll: [-6, 10, -14, 21], rl: [-1, 11, -8, 22] }) + '</g>',
  'spela fotboll': (v) => (H) => meadow(H) + L(`M214,${f1(H - 22)} V${f1(H - 104)} H292 V${f1(H - 22)}`, OUT, 9) + L(`M214,${f1(H - 22)} V${f1(H - 104)} H292 V${f1(H - 22)}`, '#FFFFFF', 5.4) + kid(v, { x: 104, y: H - 14, s: 1.35, turn: 1, la: [-10, 3, -16, 8], ra: [10, 0, 16, -4], ll: [-2, 12, -4, 23], rl: [10, 7, 21, 11] }),
  'spela brännboll': (v) => (H) => meadow(H) + `<g transform="translate(112 ${f1(H - 74)}) rotate(38)">` + R(-4, -44, 9, 46, '#C98F4C', 4, 1.8) + '</g>' + kid(v, { x: 96, y: H - 14, s: 1.35, turn: 1, ra: [7, -2, 12, -3], la: [8, 2, 16, -2] }) + kid(v + 1, { x: 236, y: H - 18, s: 1.15, turn: 1, la: [-12, 0, -17, 7], ra: [12, -2, 17, -8], ll: [-10, 8, -19, 14], rl: [8, 9, 11, 21] }),
  'kasta prick mot en vägg': (v) => (H) => asphalt(H) + R(212, H - 140, 88, 100, '#C98A6B', 0, 2) + circ(256, H - 92, 26, '#FFFFFF') + circ(256, H - 92, 16, '#E4605E') + circ(256, H - 92, 6, '#FFFFFF') + kid(v, { x: 88, y: H - 14, s: 1.35, turn: 1, ra: [8, -7, 15, -13] }),
  'hoppa hage': (v) => (H) => asphalt(H) + [[40, 0], [88, 0], [136, 1], [184, 0], [232, 1]].map(([x, two]) => (two ? `<path d="M${x},${f1(H - 42)} h40 v36 h-40 Z M${x},${f1(H - 24)} h40" fill="none" stroke="#FFFFFF" stroke-width="3"/>` : `<path d="M${x},${f1(H - 34)} h40 v20 h-40 Z" fill="none" stroke="#FFFFFF" stroke-width="3"/>`)).join('') + kid(v, { x: 108, y: H - 24, s: 1.3, la: [-10, -3, -16, -9], ra: [10, -3, 16, -9], ll: [-2, 12, -2, 23], rl: [7, 8, -1, 13] }),
  'rita en bana på asfalten': (v) => (H) => asphalt(H) + `<path d="M20,${f1(H - 12)} Q90,${f1(H - 40)} 150,${f1(H - 18)} T286,${f1(H - 34)}" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="10 7"/>` + kid(v, { x: 214, y: H - 22, s: 1.3, turn: -1, la: [-12, 1, -17, 7], ra: [12, -2, 17, -8], ll: [-8, 9, -14, 19], rl: [8, 9, 14, 19] }),
};
const gamePic = (id, w, h, v) => panel(w, h, GAMEPIC[id](v));

/* ================================================================ posters, media, films */
const FOLK = { gumma: ['-55 -108 110 110', { ...A.GUMMA, x: 0, y: 0, s: 1 }], gubbe: ['-55 -108 110 110', { ...A.GUBBE, x: 0, y: 0, s: 1 }], barn: ['-37 -72 74 74', { age: 'child', ...look(2), x: 0, y: 0, s: 1 }] };
/** the whole person, head to feet */
const whole = (id, px) => svg(px, px, FOLK[id][0], person(FOLK[id][1]).svg);
const goal = (px) => sq(px, `<rect x="2" y="74" width="96" height="20" rx="4" fill="#8CC47A"/>` + L([18, 30, 42, 54, 66, 78].map((x) => `M${x},24 V78`).join(' ') + [36, 48, 60, 72].map((y) => ` M12,${y} H88`).join(''), '#A8B2BA', 1.6) + L('M10,80 V20 H90 V80', OUT, 9) + L('M10,80 V20 H90 V80', '#FFFFFF', 5.4));
const arrowRight = (w, h) => svg(w, h, `0 0 ${w} ${h}`, L(`M6,${h / 2} H${w - 10} M${w - 24},${h / 2 - 11} L${w - 8},${h / 2} L${w - 24},${h / 2 + 11}`, T.coral, 6));
const island = (px) => sq(px, F('M4,78 Q20,48 50,50 Q82,48 96,78 Z', '#8CC47A', 2) + `<rect x="2" y="78" width="96" height="16" rx="4" fill="#8FCBE6"/>` + R(47, 34, 6, 20, '#7A5230', 0, 1.4) + [0, 1, 2].map((i) => F(`M50,${6 + i * 9} L${64 + i * 4},${24 + i * 10} H${36 - i * 4} Z`, '#3F8F5A')).join(''));
const redBall = (px) => sq(px, circ(50, 50, 40, '#D9534F') + '<path d="M13,42 Q50,66 87,42" fill="none" stroke="#FFFFFF" stroke-width="10"/>' + `<circle cx="50" cy="50" r="40" fill="none" stroke="${OUT}" stroke-width="2.4"/>`);
const WAY = { snigel: [(z) => im('forest creatures/snail', z, 'transform:scaleX(-1)'), (z) => im('spring/leaf', z)], bat: [(z) => im('vehicles/sailboat', z), island], boll: [redBall, goal], mus: [(z) => im('farm animals/mouse', z, 'transform:scaleX(-1)'), (z) => im('breakfast/cheese', z)] };
/** which way the thing of the film goes: thing, arrow, where it ends */
const filmWay = (id, z) => `<div data-svk-way="${id}" data-svk-panel="1" style="display:flex;align-items:center;gap:22px;line-height:0">${WAY[id][0](z)}${arrowRight(150, 34)}${WAY[id][1](z)}</div>`;
const RULE = {
  lite: (px) => sq(px, `<g opacity="0.38">${circ(24, 62, 15, '#D9534F')}</g>` + circ(50, 62, 15, '#D9534F') + L('M22,30 H54 M46,22 L56,30 L46,38', T.coral, 5) + L('M6,82 H94', '#8C7B62', 3)),
  still: (px) => sq(px, R(14, 14, 72, 50, '#3A3530', 6, 2) + '<rect x="21" y="20" width="58" height="38" rx="2" fill="#BFE0F2"/>' + circ(50, 39, 9, '#D9534F') + F('M34,64 H66 L78,90 H22 Z', '#C98F4C', 2.2)),
  manga: (px) => sq(px, [[8, 44], [26, 28], [44, 12]].map(([x, y], i) => R(x, y, 46, 40, '#FFFFFF', 3, 2.2) + circ(x + 14 + i * 8, y + 25, 7, '#D9534F')).join('')),
};
const ruleSign = (id, px) => RULE[id](px);

/* ================================================================ more steps (K-947) */
const cord = '#8B5E3C', bead = (x, y, c) => circ(x, y, 7.4, c), BEADS = [[26, 60, '#D9534F'], [38, 67, '#F4C542'], [51, 69, '#4A7BD0'], [64, 66, '#6BB36B'], [75, 58, '#8E6CC5']];
const face = (n) => (n >= 2 ? F('M20,40 L22,8 L46,22 Z M80,40 L78,8 L54,22 Z', '#FFFFFF', 2.4) : '') + circ(50, 54, 34, '#FFFFFF') + (n >= 3 ? circ(38, 48, 4, OUT) + circ(62, 48, 4, OUT) + F('M46,58 H54 L50,63 Z', '#E98AB0', 1.6) + L('M50,63 q-6,9 -12,3 M50,63 q6,9 12,3', OUT, 2.4) : '') + (n >= 4 ? L('M30,60 H6 M30,66 L8,74 M70,60 H94 M70,66 L92,74', OUT, 2.4) : '');
const sheet = (inner) => R(2, 2, 96, 96, '#FFFDF4', 3, 1.6) + inner;
const STEP2 = {
  band1: () => L('M8,70 Q30,44 52,66 T92,56', cord, 4) + `<g transform="translate(60 26) rotate(150)">` + `<circle cx="-7" cy="-14" r="7" fill="none" stroke="#D9534F" stroke-width="3.4"/><circle cx="7" cy="-14" r="7" fill="none" stroke="#D9534F" stroke-width="3.4"/>` + L('M-4,-8 L5,24 M4,-8 L-5,24', '#7D8790', 4) + '</g>',
  band2: () => L('M14,52 Q36,36 56,56 T92,50', cord, 4) + circ(15, 52, 8, '#8B5E3C') + L('M10,48 q5,5 10,1 M15,59 q-6,8 -9,16', '#5E3C22', 2.6),
  band3: () => L('M12,42 Q24,72 51,69 Q80,66 90,30', cord, 4) + circ(12, 42, 6, cord) + BEADS.slice(0, 4).map(([x, y, c]) => bead(x, y, c)).join('') + bead(86, 44, '#8E6CC5'),
  band4: () => `<ellipse cx="50" cy="54" rx="36" ry="32" fill="none" stroke="${cord}" stroke-width="4"/>` + Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.02 + i * 0.12); return bead(50 + 36 * Math.cos(a), 54 + 32 * Math.sin(a), ['#D9534F', '#F4C542', '#4A7BD0', '#6BB36B', '#8E6CC5'][i % 5]); }).join('') + F('M50,22 Q34,8 34,20 Q36,28 50,22 Q64,8 66,20 Q64,28 50,22 Z', cord, 1.8) + L('M50,22 l-6,14 M50,22 l7,13', cord, 3),
  katt1: () => sheet(face(1)), katt2: () => sheet(face(2)), katt3: () => sheet(face(3)), katt4: () => sheet(face(4)),
};
const step = (id, px) => (STEP2[id] ? sq(px, STEP2[id]()) : A.step(id, px));

/* ================================================================ works, materials and foods that were missing */
const WORK = { ...A.WORK,
  lera: { ...A.WORK.lera, w: 'en igelkott av lera', pica: 'sachunterricht/lerigelkott' },
  tofs: { ...A.WORK.tofs, w: 'en garntofs', m: 'garnnystan', pica: 'sachunterricht/garntofs' },
  strumpa: { w: 'en strumpdocka', m: 'strumpa, knappar och lim', a: () => F('M34,96 V58 Q12,54 12,34 Q14,12 44,12 Q78,12 78,44 V96 Z', '#5AA9D6', 2.4) + L('M34,86 H78 M34,76 H78', '#FFFFFF', 4) + circ(36, 26, 7, '#FFFFFF') + circ(56, 26, 7, '#FFFFFF') + circ(36, 27, 3, OUT) + circ(56, 27, 3, OUT) + L('M16,42 Q34,52 52,42', '#C8344B', 4) + L('M50,12 q2,-8 8,-8 M58,13 q4,-8 10,-6 M44,12 q-2,-8 -8,-8', '#D9534F', 3.4),
    b: () => F('M8,14 H34 V50 Q34,58 44,62 L56,68 Q62,76 52,82 H30 Q10,82 8,62 Z', '#5AA9D6', 2.2) + L('M8,22 H34 M8,30 H34', '#FFFFFF', 3.4) + [[58, 22, '#F4C542'], [78, 34, '#D9534F']].map(([x, y, c]) => circ(x, y, 9, c) + [[-3, -3], [3, -3], [-3, 3], [3, 3]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="1.4" fill="${OUT}"/>`).join('')).join('') + R(74, 56, 16, 34, '#F7F4EE', 3, 2) + F('M76,56 L80,44 H84 L88,56 Z', '#D9534F', 1.8) },
};
const work = (id, px) => (WORK[id].pica ? im(WORK[id].pica, px) : sq(px, WORK[id].a())), material = (id, px) => sq(px, WORK[id].b());
const CUT2 = {
  melon: { w: 'melonskivan', s: () => circ(50, 50, 42, '#4E9B4A') + '<circle cx="50" cy="50" r="37" fill="#DDF0C8"/><circle cx="50" cy="50" r="33" fill="#EE6B6B"/>' + [[34, 38], [62, 32], [68, 58], [40, 66], [30, 54], [56, 74]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.4" fill="${OUT}"/>`).join(''), R: 42, round: true },
  servett: { w: 'servetten', s: () => R(12, 12, 76, 76, '#CFE6F3', 2, 2) + [[28, 28], [66, 32], [36, 66], [70, 70], [30, 48], [68, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#5AA9D6"/>`).join(''), R: 38, rect: [12, 12, 76, 76] },
};
Object.assign(A.CUT, CUT2);   // cutFood reads the table of its own file

/* ================================================================ parts and things */
const glass = (px) => sq(px, F('M26,14 H74 L68,90 H32 Z', '#F4FAFD', 2.6) + F('M28.4,38 H71.6 L67.4,87.4 H32.6 Z', '#7FC0E0', 0) + L('M28.4,38 Q40,33 50,38 T71.6,38', '#4F9ED0', 2.6) + L('M36,48 L38.6,78', '#FFFFFF', 4) + `<path d="M26,14 H74 L68,90 H32 Z" fill="none" stroke="${OUT}" stroke-width="2.6"/>`);
const borste = (px) => sq(px, Array.from({ length: 11 }, (_, i) => L(`M${14 + i * 7.2},52 L${12 + i * 7.6},84`, i % 2 ? '#E8D5A8' : '#D2B97F', 5)).join('') + F('M8,38 Q8,30 16,30 H84 Q92,30 92,38 V50 Q92,54 88,54 H12 Q8,54 8,50 Z', '#C98F4C', 2.4) + F('M30,30 Q34,16 50,16 Q66,16 70,30 Z', '#B07A4E', 2.4));
/** a brook with a bank on both sides (the place where the pig waits) */
const back = (px) => sq(px, `<rect x="2" y="2" width="96" height="96" rx="10" fill="#A9D38F"/>` + F('M38,2 Q22,30 44,50 Q62,70 40,98 H72 Q90,66 70,46 Q54,28 66,2 Z', '#7FC0E0', 2) + L('M50,16 q6,-4 10,1 M52,46 q7,-4 11,2 M56,78 q7,-4 11,2', '#FFFFFF', 3) + [[18, 24], [20, 70], [84, 26], [86, 82]].map(([x, y]) => L(`M${x},${y} l-4,-10 M${x},${y} v-12 M${x},${y} l4,-10`, '#4F9A54', 2.6)).join(''));
/** a hole in the ground: an entrance under the grass */
const hal = (px) => sq(px, `<rect x="2" y="2" width="96" height="96" rx="10" fill="#DDF0FA"/>` + F('M2,40 Q50,28 98,40 V88 Q98,98 88,98 H12 Q2,98 2,88 Z', '#A06A42', 0) + F('M2,34 Q50,22 98,34 V46 Q50,34 2,46 Z', '#6BB36B', 1.6) + F('M34,42 Q30,66 44,74 Q58,82 74,78 Q84,72 72,62 Q62,56 62,40 Z', '#3F2A1E', 2.2) + [[16, 62], [24, 84], [86, 56], [84, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#7A4C2C"/>`).join(''));
const DIEPIPS = { 0: [], 1: [[0.5, 0.5]], 2: [[0.28, 0.28], [0.72, 0.72]], 3: [[0.26, 0.26], [0.5, 0.5], [0.74, 0.74]], 4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]], 5: [[0.26, 0.26], [0.74, 0.26], [0.5, 0.5], [0.26, 0.74], [0.74, 0.74]], 6: [[0.3, 0.22], [0.7, 0.22], [0.3, 0.5], [0.7, 0.5], [0.3, 0.78], [0.7, 0.78]] };
/** a die seen from the front and a little from above; n = 0: the front is empty, the child draws the roll there */
const die = (n, px) => sq(px, F('M10,26 L26,8 H92 L78,26 Z', '#F1E3C6', 2.6) + F('M78,26 L92,8 V74 L78,92 Z', '#E2CFA6', 2.6) + R(6, 26, 72, 68, '#FFFFFF', 9, 3.4) + [[40, 17], [62, 17]].map(([x, y]) => E(x, y, 5.4, 3, OUT, 0)).join('') + [[85, 30], [85, 48], [85, 66]].map(([x, y]) => E(x, y, 2.8, 5, OUT, 0)).join('') + DIEPIPS[n].map(([a, b]) => circ(6 + a * 72, 26 + b * 68, 6.6, OUT)).join(''));
const countSign = (kind, px) => (kind !== 'bakat' ? A.countSign(kind, px) : sq(px, [[18, '3'], [40, '4']].map(([x, t]) => circ(x, 44, 10, '#2A9D8F') + `<text x="${x}" y="49" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="14" fill="#FFFFFF">${t}</text>`).join('') + R(54, 24, 40, 40, '#F2784B', 8, 2) + `<text x="74" y="54" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="30" fill="#FFFFFF">5</text>` + L('M70,74 Q44,92 18,72 M18,72 l10,0 M18,72 l3,10', T.coral, 4)));

/* ================================================================ moves: a second set for inside and for the four seasons */
const leafDot = (x, y, i) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="9" ry="5" transform="rotate(${(i * 47) % 180} ${f1(x)} ${f1(y)})" fill="${['#D9534F', '#E08A3C', '#F4C542'][i % 3]}" stroke="${OUT}" stroke-width="1.2"/>`;
const MOVE = { ...A.MOVE,
  strack: { w: 'sträcka armarna upp mot taket', d: (H, v) => room(H, 26) + kid(v, { x: 150, y: H - 12, s: 1.5, la: [-4, -9, -3, -19], ra: [4, -9, 3, -19] }) + L(`M112,${f1(H - 74)} v-26 M106,${f1(H - 92)} L112,${f1(H - 101)} L118,${f1(H - 92)} M188,${f1(H - 74)} v-26 M182,${f1(H - 92)} L188,${f1(H - 101)} L194,${f1(H - 92)}`, T.coral, 4) },
  kna: { w: 'lyfta ett knä högt', d: (H, v) => room(H, 26) + kid(v, { x: 150, y: H - 12, s: 1.65, la: [-9, 5, -12, 15], ra: [9, 5, 12, 15], rl: [11, -1, 10, 11] }) + L(`M196,${f1(H - 30)} v-22 M190,${f1(H - 44)} L196,${f1(H - 53)} L202,${f1(H - 44)}`, T.coral, 4) },
  boj: { w: 'böja på knäna', d: (H, v) => room(H, 26) + kid(v, { x: 150, y: H + 2, s: 1.65, la: [-9, 2, -16, 0], ra: [9, 2, 16, 0], ll: [-10, 6, -5, 15], rl: [10, 6, 5, 15] }) + L(`M200,${f1(H - 70)} v22 M194,${f1(H - 57)} L200,${f1(H - 48)} L206,${f1(H - 57)}`, T.coral, 4) },
  kasta: { w: 'kasta upp löv i luften', d: (H, v) => meadow(H, 40, '#EEF1F0', '#D9C08A') + kid(v, { x: 150, y: H - 12, s: 1.35, coat: 'orange', la: [-7, -7, -10, -17], ra: [7, -7, 10, -17] }) + [[96, 118], [118, 128], [182, 128], [206, 116], [84, 92], [220, 90]].map(([x, y], i) => leafDot(x, H - y, i)).join('') + [[60, 14], [90, 8], [214, 10], [246, 16], [120, 6]].map(([x, y], i) => leafDot(x, H - y, i + 2)).join('') },
  spar: { w: 'ta stora kliv i snön', d: (H, v) => meadow(H, 40, '#DCEBF4', '#FFFFFF') + [[34, 16], [66, 22], [98, 15]].map(([x, y]) => E(x, H - y, 9, 4, '#A9C6D8', 1.2)).join('') + kid(v, { x: 172, y: H - 18, s: 1.5, coat: 'teal', turn: 1, la: [-10, 2, -17, 4], ra: [10, 2, 17, 4], ll: [-13, 8, -26, 20], rl: [13, 6, 26, 19] }) + [[40, 90], [90, 110], [236, 110], [264, 78]].map(([x, y]) => `<circle cx="${x}" cy="${f1(H - y)}" r="4" fill="#FFFFFF" stroke="#9DB9C9" stroke-width="1.2"/>`).join('') },
  gren: { w: 'hoppa över en gren', d: (H, v) => meadow(H, 40, '#DDF0FA', '#BFE0A8') + L(`M70,${f1(H - 16)} Q150,${f1(H - 24)} 232,${f1(H - 14)}`, '#7A5230', 8) + L(`M112,${f1(H - 19)} l-10,-12 M192,${f1(H - 18)} l12,-11`, '#7A5230', 4.4) + E(100, H - 33, 6, 3.6, '#7CC576', 1.2) + E(207, H - 31, 6, 3.6, '#7CC576', 1.2) + kid(v, { x: 150, y: H - 44, s: 1.35, coat: 'sky', la: [-9, -7, -13, -16], ra: [9, -7, 13, -16], ll: [-8, 7, -7, 15], rl: [8, 7, 7, 15] }) },
  groda: { w: 'hoppa som en groda i gräset', d: (H, v) => meadow(H, 44, '#C6E8F8', '#8CC47A') + circ(262, 26, 15, '#F7C948') + kid(v, { x: 150, y: H - 6, s: 1.55, bottom: 'shorts', la: [-3, 9, -4, 18], ra: [3, 9, 4, 18], ll: [-13, 1, -10, 13], rl: [13, 1, 10, 13] }) + L(`M212,${f1(H - 26)} q18,-34 38,-2 M238,${f1(H - 34)} L251,${f1(H - 26)} L254,${f1(H - 41)}`, T.coral, 4) + L([40, 62, 88, 232, 262].map((x) => `M${x},${f1(H - 12)} l-4,-12 M${x},${f1(H - 12)} l4,-13`).join(' '), '#4F9A54', 3) },
};
const INSIDE = new Set(['hoppa', 'klappa', 'stampa', 'strack', 'kna', 'boj']);
/** inside there is one child in the middle: the picture shows only as much room as the child needs */
const move = (id, w, h, v) => { if (!INSIDE.has(id)) return panel(w, h, (H) => MOVE[id].d(H, v)); const vw = Math.max(170, Math.min(300, 160 * w / h)), H = vw * h / w; return `<div data-svk-panel="1" style="width:${w}px;height:${h}px;border-radius:7px;overflow:hidden;line-height:0">${svg(w, h, `${f1(150 - vw / 2)} 0 ${f1(vw)} ${f1(H)}`, MOVE[id].d(H, v))}</div>`; };

module.exports = { ...A, whole, ROWSIGN, ROWKEYS, rowSign, askSign, fair, FAIR2, HAPPENED, happened, GAMEPIC, gamePic, goal, filmWay, ruleSign, STEP: { ...A.STEP, ...STEP2 }, step, WORK, work, material, glass, borste, back, hal, die, countSign, MOVE, move, im, CLOTH };
