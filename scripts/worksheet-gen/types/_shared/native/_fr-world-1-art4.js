/**
 * _fr-world-1-art4.js: drawings of the « Histoire, géographie, EMC » pages of batch fr-world-1, units 1 to 5: classroom and
 * school plans, the views of one object, the month with its events, the flag to colour, the monument, the wheel of the year,
 * the two strips of a morning. Adds to OWN and SC of _fr-world-1-art.js and to the functions of art2/art3.
 */
'use strict';
const M = require('./_fr-world-1-art.js');
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-1-art.js');
const D = require('./_fr-world-1-art3.js');
const { OWN, SC, tree, bare, crown, flower, smallFlag, FLAGS, building, C } = M;
const { R, E, L, F, G, TX, person, sun, OUT, f1, room, lawn } = A;
const { kid, big } = B;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, GREY, BLUE, STONE, FB, FR } = C;
const W = 675;
const svg = (w, h, vw, vh, inner) => `<svg width="${Math.round(w)}" height="${Math.round(h)}" viewBox="0 0 ${vw} ${vh}" data-lcs-prim="ns-art">${inner}</svg>`;

/* ---------------------------------------------------------------- one object, three views */
Object.assign(OWN, {
  tasseF: () => F('M20,30 L70,30 L66,78 Q64,84 56,84 L34,84 Q26,84 24,78 Z', '#7EC8C0', 2.4) + `<path d="M69,40 Q90,40 86,56 Q82,68 67,66" fill="none" stroke="${OUT}" stroke-width="8"/><path d="M69,40 Q90,40 86,56 Q82,68 67,66" fill="none" stroke="#7EC8C0" stroke-width="4"/>` + L('M23,48 L68,48', '#FFFFFF', 3),
  tasseD: () => R(70, 44, 24, 12, '#7EC8C0', 5, 2.2) + E(46, 50, 33, 33, '#7EC8C0', 2.4) + E(46, 50, 27, 27, '#FFFFFF', 1.8) + E(46, 50, 23, 23, '#8B5E3C', 1.4),
  tableF: () => R(6, 32, 88, 9, WOOD, 2, 2.2) + R(12, 41, 7, 48, '#8B5E3C', 0, 1.8) + R(81, 41, 7, 48, '#8B5E3C', 0, 1.8) + R(19, 41, 62, 9, '#C4915C', 0, 1.6),
  tableD: () => R(6, 24, 88, 52, WOOD, 3, 2.4) + L('M12,36 L88,36 M12,50 L88,50 M12,64 L88,64', '#8B5E3C', 1.3),
  cartableF: () => L('M38,26 Q38,14 50,14 Q62,14 62,26', OUT, 6) + L('M38,26 Q38,14 50,14 Q62,14 62,26', '#7A3B2E', 3) + R(12, 26, 76, 62, CORAL, 7, 2.4) + F('M12,33 Q12,26 19,26 L81,26 Q88,26 88,33 L88,54 Q50,66 12,54 Z', '#D9603A', 2.2) + R(26, 50, 9, 16, GOLD, 2, 1.6) + R(65, 50, 9, 16, GOLD, 2, 1.6),
  cartableC: () => L('M44,26 Q48,14 52,26', OUT, 5) + R(32, 26, 34, 62, CORAL, 6, 2.4) + F('M32,33 Q32,26 39,26 L60,26 Q66,26 66,33 L66,40 Q50,46 48,52 L32,54 Z', '#D9603A', 2) + `<path d="M34,34 Q12,52 34,80" fill="none" stroke="${OUT}" stroke-width="7"/><path d="M34,34 Q12,52 34,80" fill="none" stroke="#7A3B2E" stroke-width="3.6"/>` + R(66, 58, 6, 22, '#D9603A', 2, 1.6),
  cartableD: () => `<path d="M26,70 Q32,86 44,70 M56,70 Q68,86 74,70" fill="none" stroke="${OUT}" stroke-width="6"/><path d="M26,70 Q32,86 44,70 M56,70 Q68,86 74,70" fill="none" stroke="#7A3B2E" stroke-width="3"/>` + R(10, 34, 80, 36, '#D9603A', 7, 2.4) + R(38, 46, 24, 8, '#7A3B2E', 4, 1.8) + R(24, 29, 9, 9, GOLD, 2, 1.4) + R(67, 29, 9, 9, GOLD, 2, 1.4),
  chaiseF: () => R(26, 10, 8, 80, '#8B5E3C', 0, 2) + R(26, 50, 48, 8, WOOD, 1, 2) + R(66, 58, 8, 32, '#8B5E3C', 0, 2) + L('M34,74 L66,74', OUT, 3),
  chaiseD: () => R(22, 26, 56, 56, WOOD, 4, 2.4) + R(18, 16, 64, 11, '#8B5E3C', 3, 2.2),
  voitureF: () => G(50, 74, 2.05, M.car(0, 0, 1, BLUE)),
  voitureF2: () => R(18, 74, 12, 16, OUT, 2, 1) + R(70, 74, 12, 16, OUT, 2, 1) + F('M24,44 L32,20 Q34,16 40,16 L60,16 Q66,16 68,20 L76,44 Z', BLUE, 2.2) + F('M31,42 L37,24 L63,24 L69,42 Z', '#DDF1FA', 1.6) + R(12, 42, 76, 38, BLUE, 8, 2.4) + E(26, 56, 7, 7, '#FFF3B8', 1.8) + E(74, 56, 7, 7, '#FFF3B8', 1.8) + R(38, 62, 24, 9, '#FFFFFF', 1, 1.4),
  voitureD: () => R(8, 26, 84, 48, BLUE, 14, 2.4) + F('M30,32 L38,30 L38,70 L30,68 Q26,50 30,32 Z', '#DDF1FA', 1.6) + F('M76,33 L68,31 L68,69 L76,67 Q79,50 76,33 Z', '#DDF1FA', 1.6) + R(38, 30, 30, 40, '#6C97DE', 3, 1.4) + E(12, 36, 2.6, 4, '#FFF3B8', 1.2) + E(12, 64, 2.6, 4, '#FFF3B8', 1.2) + R(34, 20, 6, 7, BLUE, 2, 1.4) + R(34, 73, 6, 7, BLUE, 2, 1.4),
  maisonF: () => F('M8,46 L50,12 L92,46 Z', '#C0504D', 2.4) + R(16, 46, 68, 44, '#F7E9CC', 0, 2.2) + R(42, 60, 16, 30, TEAL, 1, 1.8) + R(22, 56, 14, 14, '#CDE9F8', 0, 1.6) + R(64, 56, 14, 14, '#CDE9F8', 0, 1.6),
  bleuet: () => F('M10,96 L24,14 L50,34 L76,14 L90,96 Z', '#4C6272', 2.4) + F('M24,14 L50,34 L38,58 L20,34 Z M76,14 L50,34 L62,58 L80,34 Z', '#5F7888', 2) + G(67, 66, 1, L('M0,4 L-3,22', DG, 3) + Array.from({ length: 9 }, (_, i) => `<path d="M0,0 L-4.6,-13 L0,-10 L4.6,-13 Z" fill="#2F6FD6" stroke="${OUT}" stroke-width="1" transform="rotate(${i * 40})"/>`).join('') + E(0, 0, 4.4, 4.4, '#23419A', 1)),
  friseico: () => R(4, 40, 82, 20, '#FFF3DC', 0, 2) + F('M86,32 L98,50 L86,68 Z', CORAL, 2) + [[20, RED], [44, TEAL], [68, GOLD]].map(([x, c]) => L(`M${x},36 L${x},64`, OUT, 2) + E(x, 26, 7, 7, c, 1.8)).join(''),
});
Object.assign(SC, {
  premierjour: (v) => R(0, 0, 160, 120, '#E4F2FA', 0, 0) + G(56, -2, 1.12, OWN.ecole()) + R(0, 100, 160, 20, '#D9CDB4', 0, 0) + kid(v, 34, { s: 1.12, y: 116, mood: 'happy' }) + R(22, 66, 5, 22, CORAL, 2, 1.4),
  premierspas: () => room('#FBEFE3') + person({ age: 'toddler', skin: 's3', hair: 'short', hairColor: 'black', top: 'yellow', bottomColor: 'denim', x: 54, y: 112, s: 1.24, ra: [8, -2, 16, -5], la: [-8, -2, -15, -6], rl: [4, 8, 9, 15], ll: [-4, 8, -8, 15] }).svg + big(3, 120, { s: 0.92, la: [-12, 5, -26, 7], turn: -1 }),
});

/* ---------------------------------------------------------------- the classroom from above (640 x 300) */
const COIN = [[88, 62], [552, 62], [88, 242], [552, 242]];
const nbTables = (l) => (l.mode === 'rang' ? (l.coin % 2 ? 9 : 6) : (l.armoire % 2 ? 12 : 8));
const desk = (x, y, w = 74, h = 26) => R(x - w / 2, y - h / 2, w, h, '#D9A86C', 2, 1.8);
const seat = (x, y) => R(x - 9, y - 7, 18, 14, '#7FB3C8', 4, 1.6);
const lab = (x, y, t, fs) => { const w = t.length * fs * 0.56 + 12; return R(x - w / 2, y - fs * 0.9, w, fs * 1.36, '#FFFFFF', 4, 1.2) + TX(x, y + fs * 0.14, t, fs); };
const MEUBLE = {
  bureau: (x, y) => desk(x, y, 92, 40).replace('#D9A86C', '#B07A48') + R(x - 30, y - 12, 24, 18, '#FFFFFF', 1, 1.2) + R(x + 6, y - 12, 26, 18, '#CDE9F8', 1, 1.4) + seat(x, y - 32),
  armoire: (x, y) => R(x - 48, y - 18, 96, 36, '#9C7BC4', 2, 2) + L(`M${x},${y - 18} L${x},${y + 18}`, OUT, 1.8) + E(x - 7, y + 10, 2.4, 2.4, GOLD, 1) + E(x + 7, y + 10, 2.4, 2.4, GOLD, 1),
  coin: (x, y) => R(x - 52, y - 34, 104, 68, '#F6C9A8', 12, 2) + E(x - 26, y + 8, 15, 15, '#E57F6B', 1.6) + E(x + 24, y + 10, 15, 15, '#6DB55C', 1.6) + [[-22, -20, BLUE], [4, -20, RED], [28, -20, GOLD]].map(([a, b, c]) => R(x + a - 8, y + b - 6, 17, 12, c, 1, 1.3) + L(`M${x + a + 0.5},${y + b - 6} L${x + a + 0.5},${y + b + 6}`, OUT, 1)).join(''),
};
const porteSVG = (i) => { const l = i % 2 === 0, y = i < 2 ? 62 : 238, x = l ? 8 : 632; return R(x - 6, y - 24, 12, 48, '#FFFFFF', 0, 0) + L(`M${x},${y - 24} L${x + (l ? 40 : -40)},${y + 8}`, OUT, 5) + L(`M${x},${y - 24} L${x + (l ? 40 : -40)},${y + 8}`, TEAL, 2.8) + `<path d="M${x + (l ? 40 : -40)},${y + 8} Q${x + (l ? 26 : -26)},${y + 26} ${x},${y + 24}" fill="none" stroke="${OUT}" stroke-width="1.6" stroke-dasharray="4 3"/>`; };
function murs(h = 300) { return R(8, 8, 624, h - 16, '#FBF7EC', 0, 5) + R(220, 12, 200, 12, '#2F6B52', 1, 1.8); }
function planClasse(l, { noms, at, fs = 16 } = {}) {
  const X0 = l.mode === 'rang' ? [212, 320, 428] : [236, 404], n = nbTables(l), cols = l.mode === 'rang' ? (n === 9 ? X0 : [248, 392]) : X0;
  const tables = l.mode === 'rang' ? [104, 166, 228].flatMap((y) => cols.map((x) => desk(x, y) + seat(x - 18, y + 23) + seat(x + 18, y + 23))).join('') : (n === 12 ? [[236, 112], [404, 112], [320, 216]] : [[222, 160], [418, 160]]).map(([x, y]) => [-1, 1].map((a) => [-1, 1].map((b) => R(x + (a < 0 ? -46 : 0), y + (b < 0 ? -26 : 0), 46, 26, '#D9A86C', 1, 1.8) + seat(x + a * 23, y + b * 36)).join('')).join('')).join('');
  const wx = l.fen === 'gauche' ? 8 : 632, win = [134, 168].slice(0, 0).concat([152]).map((y) => y), fen = win.map((y) => R(wx - 5, y - 14, 10, 28, '#8CC7E8', 0, 2)).join('');
  const portePos = l.porte, meme = (l.porte % 2 === 0) === (l.fen === 'gauche'), w2 = [44, 262].filter((_, i) => !(meme && i === (l.porte < 2 ? 0 : 1))).map((y) => R(wx - 5, y - 17, 10, 34, '#8CC7E8', 0, 2)).join('');
  const P = { porte: [portePos % 2 === 0 ? 62 : 578, portePos < 2 ? 116 : 184], tableau: [320, 44], fen: [l.fen === 'gauche' ? 58 : 582, 152] };
  const fx = l.fen === 'gauche' ? 26 : 614;
  let s = murs() + tables + fen + w2 + ['bureau', 'armoire', 'coin'].map((k) => MEUBLE[k](...COIN[l[k]])).join('') + porteSVG(l.porte);
  if (noms) s += lab(...[COIN[l.bureau][0], COIN[l.bureau][1] + 38], 'le bureau', fs) + lab(COIN[l.armoire][0], COIN[l.armoire][1] + 34, 'l’armoire', fs) + lab(COIN[l.coin][0] + (l.coin % 2 ? -6 : 6), COIN[l.coin][1] + (l.coin < 2 ? 47 : -46), 'le coin lecture', fs) + lab(l.porte % 2 === 0 ? 66 : 574, l.porte < 2 ? 106 : 200, 'la porte', fs) + lab(320, 42, 'le tableau', fs);
  if (at) s += Object.entries({ 'le tableau': [320, 46, 320, 24], 'la porte': [l.porte % 2 === 0 ? 72 : 568, l.porte < 2 ? 62 : 238], 'l’armoire': COIN[l.armoire], 'le coin lecture': COIN[l.coin], 'le bureau': COIN[l.bureau], 'une fenêtre': [fx + (l.fen === 'gauche' ? 14 : -14), 152, wx, 152] }).filter(([k]) => at[k]).map(([k, [x, y, tx, ty]]) => D.mark(x, y, at[k], tx, ty, 15)).join('');
  return s;
}
const planVide = (h = 200) => murs(h) + lab(320, 42, 'le tableau', 16) + TX(26, h / 2, '', 1);
const LEG = [['la table', () => R(4, 9, 38, 16, '#D9A86C', 2, 1.8)], ['le bureau', () => R(4, 6, 38, 22, '#B07A48', 2, 1.8) + R(9, 10, 12, 11, '#FFFFFF', 1, 1)], ['l’armoire', () => R(4, 8, 38, 18, '#9C7BC4', 2, 1.8) + L('M23,8 L23,26', OUT, 1.6)], ['le coin lecture', () => R(4, 4, 38, 26, '#F6C9A8', 7, 1.8) + R(12, 10, 9, 8, BLUE, 1, 1) + R(26, 14, 9, 8, RED, 1, 1)], ['la porte', () => L('M6,6 L36,26', OUT, 5) + L('M6,6 L36,26', TEAL, 2.8)], ['la fenêtre', () => R(4, 12, 38, 9, '#8CC7E8', 0, 2)]];
const legendePlan = () => `<div style="display:flex;justify-content:space-between;width:${W}px;height:32px">${LEG.map(([t, fn]) => `<div style="display:flex;align-items:center;gap:4px">${svg(32, 24, 46, 34, fn())}<span class="w1-cap" data-dk-box style="font-size:15px;line-height:16px;text-align:left;white-space:nowrap">${t.replace('coin lecture', 'coin<br>lecture')}</span></div>`).join('')}</div>`;
const deuxPlans = (a, b) => `<div data-w1-big="deuxplans" style="display:flex;flex-direction:column;gap:5px;width:${W}px"><div style="display:flex;justify-content:space-between">${[[a, 'classe A'], [b, 'classe B']].map(([l, t]) => `<div><div class="w1-cap" data-dk-box style="line-height:22px">${t}</div>${svg(330, 154, 640, 300, planClasse(l))}</div>`).join('')}</div>${legendePlan()}</div>`;

/* ---------------------------------------------------------------- the school from above (640 x 320) */
const SLOT = [[14, 14, 200, 92, 184, 106], [220, 14, 200, 92, 320, 106], [426, 14, 200, 92, 456, 106], [14, 112, 138, 92, 152, 158], [488, 112, 138, 92, 488, 158], [488, 210, 138, 96, 488, 258]];
const DEDANS = {
  'la classe': (w, h) => R(w / 2 - 34, 4, 68, 6, '#2F6B52', 0, 1.2) + [-1, 0, 1].map((a) => [0, 1].map((b) => R(w / 2 + a * 36 - 13, 22 + b * 22, 26, 12, '#D9A86C', 1, 1.3)).join('')).join(''),
  'la bibliothèque': (w, h) => [8, h - 22].map((y) => R(12, y, w - 24, 13, WOOD, 1, 1.4) + Array.from({ length: Math.floor((w - 30) / 9) }, (_, i) => R(15 + i * 9, y + 2, 7, 9, [RED, BLUE, GOLD, GREEN, '#8E6CC5'][i % 5], 0, 0.8)).join('')).join('') + E(w / 2, h / 2, 15, 9, '#F6C9A8', 1.4),
  'le bureau de la direction': (w, h) => R(w / 2 - 30, 10, 60, 24, '#B07A48', 2, 1.6) + R(w / 2 - 8, 14, 18, 12, '#CDE9F8', 1, 1.2) + E(w / 2, 5, 7, 5, '#7FB3C8', 1.2) + R(8, h - 20, 40, 13, '#9C7BC4', 1, 1.3),
  'les toilettes': (w, h) => [0, 1, 2].map((i) => R(12 + i * 26, 7, 22, 30, '#FFFFFF', 0, 1.3) + E(23 + i * 26, 20, 6, 8, '#DDF1FA', 1.3)).join('') + [0, 1].map((i) => R(w - 46 + i * 20, 9, 16, 12, '#FFFFFF', 3, 1.3) + E(w - 38 + i * 20, 15, 4, 3, '#8CC7E8', 1)).join(''),
  'la cantine': (w, h) => [12, 46].map((y) => R(16, y, w - 32, 18, '#E9C99B', 2, 1.4) + Array.from({ length: Math.floor((w - 40) / 24) }, (_, i) => E(32 + i * 24, y + 9, 6, 6, '#FFFFFF', 1.2)).join('')).join(''),
  'le gymnase': (w, h) => R(10, 8, w - 20, h - 16, '#E8B27C', 2, 1.4) + L(`M${w / 2},8 L${w / 2},${h - 8}`, '#FFFFFF', 2) + `<circle cx="${w / 2}" cy="${h / 2}" r="14" fill="none" stroke="#FFFFFF" stroke-width="2"/>` + R(14, h - 26, 28, 14, BLUE, 2, 1.2) + E(w - 24, 20, 6, 6, CORAL, 1.2),
};
const TON = { 'la classe': '#FFF0C9', 'la bibliothèque': '#E4DBF3', 'le bureau de la direction': '#F6DCD2', 'les toilettes': '#D6ECF7', 'la cantine': '#DDEFD0', 'le gymnase': '#FBE2C6' };
function chemin(i) { const [, , , , dx, dy] = SLOT[i]; return i < 3 ? `M320,300 L320,190 L${dx},${i === 1 ? 170 : 190} L${dx},${dy + 2}` : `M320,300 L320,${dy} L${dx + (i === 3 ? 2 : -2)},${dy}`; }
function planEcole(pos, { noms, at, but, trace } = {}) {
  let s = R(4, 4, 632, 308, '#EFE8D8', 2, 3) + R(4, 306, 632, 14, '#C9D3BE', 0, 0);
  pos.forEach((n, i) => { const [x, y, w, h, dx, dy] = SLOT[i]; s += R(x, y, w, h, TON[n], 1, 2.4) + G(x, y, 1, DEDANS[n](w, h)) + (i < 3 ? R(dx - 13, dy - 4, 26, 8, TEAL, 0, 1.4) : R(dx - 4, dy - 13, 8, 26, TEAL, 0, 1.4)); });
  s += R(14, 210, 138, 96, '#C9C6BE', 1, 0) + `<g stroke="#A9A59B" stroke-width="2">${[30, 54, 78, 102, 126].map((x) => `<path d="M${x},210 L${x},306"/>`).join('')}</g>` + `<rect x="14" y="210" width="138" height="96" fill="none" stroke="${OUT}" stroke-width="2.2" stroke-dasharray="8 5"/>` + R(34, 282, 60, 12, WOOD, 2, 1.4);
  s += crown(238, 246, 25, '#6DB55C') + E(238, 249, 4, 4, '#8B5E3C', 1.4) + R(378, 284, 52, 12, WOOD, 2, 1.6);
  s += R(290, 304, 60, 12, '#FFFFFF', 0, 0) + [292, 302, 312, 322, 332, 342].map((x) => L(`M${x},300 L${x},318`, TEAL, 3)).join('');
  if (but) { const i = pos.indexOf(but), d = chemin(i); s += trace === 'rouge' ? L(d, '#FFFFFF', 9) + L(d, RED, 5) : `<path d="${d}" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="3 10" stroke-linecap="round"/>`; }
  const fs = 16.5;
  if (noms) pos.forEach((n, i) => { const [x, y, w, h] = SLOT[i], cx = x + w / 2, cy = y + h * 0.62; s += n === 'le bureau de la direction' ? lab(cx, cy - 2, 'le bureau', fs) + lab(cx, cy + 20, 'de la direction', fs) : lab(cx, cy, n === 'le bureau de la direction' ? 'le bureau de la direction' : n, n.length > 20 ? 15 : fs); });
  if (at) pos.forEach((n, i) => { const [x, y, w, h] = SLOT[i]; s += D.mark(x + w - 24, y + h - 22, at[n], undefined, undefined, 15); });
  s += at ? D.mark(128, 236, at['le préau'], undefined, undefined, 15) : lab(83, 250, 'le préau', fs);
  s += lab(384, 236, 'la cour', fs) + lab(236, 300, 'le portail', fs);
  return s;
}

/* ---------------------------------------------------------------- the timetable, the month */
function emploiCP(c) {
  const J = ['lundi', 'mardi', 'jeudi', 'vendredi'], H = ['9 h', '10 h', '14 h', '15 h'], am = c.melange(['sport', 'musique', 'dessin', 'sciences', 'chorale', 'jardin', 'jeux', 'bibliothèque']);
  const T = [J.map(() => 'lecture'), J.map(() => 'maths'), am.slice(0, 4), am.slice(4)], COL = { lecture: '#FFF0C9', maths: '#DDEBFA' }, lw = 70, cw = Math.floor((W - lw - 6) / 4), rh = 36;
  const cell = (s, w, bg = '') => `<div class="w1-cap" data-dk-box style="width:${w}px;line-height:${rh - 2}px;font-size:16.5px;border-left:2px solid #D8CFBC;box-sizing:border-box;${bg ? 'background:' + bg : ''}">${s}</div>`;
  const html = () => `<div class="l2-card" style="width:${W}px;overflow:hidden;padding:0"><div style="display:flex;height:34px;background:#FFF3DC"><div style="width:${lw}px"></div>${J.map((j) => cell(j, cw)).join('')}</div>${T.map((r, i) => `<div style="display:flex;height:${rh}px;border-top:2px solid #D8CFBC;box-sizing:border-box"><div class="w1-cap" data-dk-box style="width:${lw}px;line-height:${rh - 2}px;font-size:16.5px">${H[i]}</div>${r.map((t) => cell(t, cw, COL[t] || '#FFFFFF')).join('')}</div>`).join('')}</div>`;
  const pick3 = (i) => [(i + 1) % 4, (i + 2) % 4], a = (c.no * 3) % 4, b = (c.no + 1) % 4, LE = { sport: 'le sport', musique: 'la musique', dessin: 'le dessin', sciences: 'les sciences', chorale: 'la chorale', jardin: 'le jardin', jeux: 'les jeux', 'bibliothèque': 'la bibliothèque' };
  const E1 = am[a], E2 = am[4 + b];
  return { part: { kind: 'table', h: 'Voici l’emploi du temps d’une classe de CP.', plain: true, min: 34 + 4 * rh + 6, max: 34 + 4 * rh + 6, w: 0, body: html, key: '', words: am },
    qs: [[`${E1 === 'sport' ? 'Quel jour est le sport' : E1 === 'dessin' ? 'Quel jour est le dessin' : E1 === 'jeux' ? 'Quel jour sont les jeux' : E1 === 'sciences' ? 'Quel jour sont les sciences' : E1 === 'jardin' ? 'Quel jour est le jardin' : 'Quel jour est la ' + E1} ?`, 'le ' + J[a], pick3(a).map((k) => 'le ' + J[k])], [`Qu’y a-t-il le ${J[b]} à 15 h ?`, LE[E2], [LE[am[4 + (b + 1) % 4]], LE[am[b]]]]] };
}
const semaineVide = (K, h) => D.tableTemp(K, h, ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'], null, ['le matin', 'l’après-midi']);

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const EVT = { biblio: ['la bibliothèque', 'P:bokhylla'], piscine: ['la piscine', '!bonnet'], sortie: ['la sortie en forêt', '!sapin'], spectacle: ['le spectacle', '!rideau'], anniv: ['l’anniversaire de Léa', '4th of July/cake'], fete: ['la fête de l’école', '!lampions'] };
Object.assign(OWN, {
  bonnet: () => E(50, 82, 44, 10, '#8CC7E8', 1.8) + L('M12,82 q8,-6 16,0 t16,0 t16,0 t16,0', '#FFFFFF', 3) + E(50, 48, 26, 28, '#EBB98E', 2.2) + F('M22,46 Q22,14 50,14 Q78,14 78,46 Q50,38 22,46 Z', RED, 2.4) + R(26, 48, 20, 12, '#CDE9F8', 5, 2.2) + R(54, 48, 20, 12, '#CDE9F8', 5, 2.2) + L('M46,53 L54,53', OUT, 2.4),
  sapin: () => R(44, 78, 12, 16, '#8B5E3C', 0, 2) + F('M50,6 L68,32 L60,32 L76,56 L66,56 L84,80 L16,80 L34,56 L24,56 L40,32 L32,32 Z', DG, 2.4),
  rideau: () => R(6, 10, 88, 78, '#33405E', 2, 2.2) + E(50, 74, 26, 8, '#FFF3B8', 1.4) + F('M6,10 L50,10 Q44,48 12,88 L6,88 Z', RED, 2) + F('M94,10 L50,10 Q56,48 88,88 L94,88 Z', RED, 2) + R(4, 6, 92, 12, GOLD, 3, 2),
  lampions: () => L('M4,16 Q50,48 96,16', OUT, 2.4) + [[18, 26, RED], [40, 35, GOLD], [62, 35, TEAL], [84, 25, '#8E6CC5']].map(([x, y, c]) => L(`M${x},${y} L${x},${y + 8}`, OUT, 1.8) + E(x, y + 24, 11, 16, c, 2)).join(''),
});
/** a month page: marks = { day: html } */
function mois(titre, n, start, marks, { w = W, ch = 50, today = 0, fs = 15, full = true, feries = [] } = {}) {
  const cw = Math.floor((w - 4) / 7), rows = Math.ceil((n + start) / 7), cells = Array.from({ length: rows * 7 }, (_, i) => i - start + 1);
  return `<div class="l2-card" style="width:${w}px;padding:0;overflow:hidden"><div class="w1-cap" data-dk-box style="background:#FFF3DC;height:27px;line-height:27px;width:${w - 4}px">${titre}</div><div style="display:flex;height:24px;border-top:1.6px solid #D8CFBC">${JOURS.map((j) => `<div class="w1-cap" data-dk-box style="width:${cw}px;line-height:23px;font-size:${full ? 16 : 14}px">${full ? j : j.slice(0, 2) + '.'}</div>`).join('')}</div>${Array.from({ length: rows }, (_, r) => `<div style="display:flex;height:${ch}px;border-top:1.6px solid #D8CFBC">${cells.slice(r * 7, r * 7 + 7).map((d, i) => `<div style="width:${cw}px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:3px;${i ? 'border-left:1.6px solid #D8CFBC;' : ''}${today && d === today ? 'background:#FFE27A;box-shadow:inset 0 0 0 3px #3A3530;' : feries.includes(d) ? 'background:#F9D9CF;' : i > 4 ? 'background:#F6F3EA;' : ''}">${d > 0 && d <= n ? `<span data-dk-box style="font-family:Nunito,sans-serif;font-weight:800;font-size:${fs}px;color:#33302B">${d}</span>${marks[d] || ''}` : ''}</div>`).join('')}</div>`).join('')}</div>`;
}
const FERIE = '<span class="w1-cap" data-dk-box style="font-size:14px;line-height:16px;color:#A23B2A">férié</span>';
function evenements(K, c, lv, poser) {
  const ic = (k) => K.S.fig(K.fig(EVT[k][1]), 48, 1), SCO = c.melange(['biblio', 'piscine', 'sortie', 'spectacle']);
  const cal = (h, ev, today, ch) => ({ kind: 'calendrier', h, plain: true, min: 54 + 5 * ch, max: 56 + 5 * ch, w: 0, body: () => mois('novembre', 30, 0, { ...Object.fromEntries([1, 11].map((d) => [d, FERIE])), ...Object.fromEntries(Object.entries(ev).map(([d, k]) => [d, ic(k)])) }, { ch, today, feries: [1, 11] }), key: '', words: Object.entries(ev).map((x) => x.join()) });
  const QU = (k) => (k === 'biblio' ? 'La bibliothèque' : EVT[k][0][0].toUpperCase() + EVT[k][0].slice(1));
  const leg = (ks) => ({ kind: 'legende', h: '', min: 52, max: 52, w: 0, body: () => `<div style="display:flex;justify-content:space-around;width:${W}px;height:50px">${ks.map((k) => `<div style="display:flex;align-items:center;gap:6px">${ic(k)}<span class="w1-cap" data-dk-box style="font-size:16px">${EVT[k][0]}</span></div>`).join('')}</div>`, key: '', words: [] });
  if (lv === 1) {
    const sets = [[9, 18, 26], [8, 16, 25], [12, 15, 23], [9, 19, 22], [12, 18, 30]][(c.no - 1) % 5], ev = Object.fromEntries(sets.map((d, i) => [d, SCO[i]])), jn = (d) => JOURS[(d - 1) % 7];
    const autre = (d) => { const j = ['lundi', 'mardi', 'jeudi', 'vendredi'].filter((x) => x !== jn(d)), s = (d + c.no) % 3; return [j[s], j[(s + 1) % 3]]; };
    return [cal('Voici le mois de novembre d’une classe.', ev, 0, 49), leg(SCO.slice(0, 3)), poser(c, 'Quel jour est-ce ? Coche.', sets.map((d) => [`${QU(ev[d])}, c’est le…`, `${jn(d)} ${d}`, autre(d).map((j) => `${j} ${d}`)]), { min: 66, max: 84 })];
  }
  if (lv === 2) {
    const t = c.no % 2 ? 18 : 25, nx = t === 18 ? [22, 23, 25][c.no % 3] : [29, 30][c.no % 4 ? 0 : 1], ev = { [t - 2]: SCO[0], [t - 1]: 'anniv', [t + 1]: SCO[1], [t + 2]: 'fete', [nx]: SCO[2] };
    const MOT = { [t - 2]: 'avant-hier', [t - 1]: 'hier', [t + 1]: 'demain', [t + 2]: 'après-demain', [nx]: 'la semaine prochaine' }, L0 = c.melange(Object.keys(ev)).slice(0, 4), all = Object.values(MOT);
    return [cal(`Nous sommes le jeudi ${t} novembre : la case jaune.`, ev, t, 51), leg(Object.values(ev).slice(0, 4)).words ? leg([SCO[0], 'anniv', SCO[1]]) : null, { ...leg(['fete', SCO[2]]) }, poser(c, 'C’est quand ? Coche.', L0.slice(0, 2).map((d, i) => { const w = all.filter((x) => x !== MOT[d]), s = (Number(d) + c.no) % 4; return [`${QU(ev[d])}, c’est…`, MOT[d], [w[s], w[(s + 1) % 4]]]; }), { min: 64, max: 80 })];
  }
  // school days only: from the 8th of November (end of the holidays), never the 11th, never a Wednesday or a weekend
  const [t, pA, pB, n1, dec] = [[18, 9, 15, 5, 9], [19, 8, 16, 6, 10], [23, 12, 18, 3, 14], [25, 15, 22, 4, 16], [16, 8, 12, 7, 13]][(c.no - 1) % 5], pa = [pA, pB], d1 = t + n1, inNov = d1 <= 30;
  const ch = 27, W2 = 332, tag = (x) => `<span style="display:inline-block;width:19px;height:19px;line-height:19px;border-radius:10px;background:#2A9D8F;color:#fff;font-family:Nunito,sans-serif;font-weight:900;font-size:14px;text-align:center">${x}</span>`;
  const nv = { [pa[0]]: tag('A'), [pa[1]]: tag('B') }, dc = { [dec]: tag('D') }; if (inNov) nv[d1] = tag('C'); else dc[d1 - 30] = tag('C');
  const nom = SCO.map((k) => EVT[k][0]), part = { kind: 'calendrier', h: `Nous sommes le ${JOURS[(t - 1) % 7]} ${t} novembre : la case jaune.`, plain: true, min: 54 + 5 * ch + 30, max: 54 + 5 * ch + 32, w: 0, body: () => `<div style="display:flex;justify-content:space-between;width:${W}px">${mois('novembre', 30, 0, nv, { w: W2, ch, today: t, full: false, feries: [1, 11] })}${mois('décembre', 31, 2, dc, { w: W2, ch, full: false, feries: [25] })}</div><div style="display:flex;justify-content:space-around;margin-top:6px"><div style="display:flex;align-items:center;gap:5px"><span style="width:19px;height:19px;background:#F9D9CF;border:1.6px solid #D8CFBC;box-sizing:border-box"></span><span class="w1-cap" data-dk-box style="font-size:16px">jour férié</span></div>${nom.map((x, i) => `<div style="display:flex;align-items:center;gap:5px">${tag('ABCD'[i])}<span class="w1-cap" data-dk-box style="font-size:16px">${x}</span></div>`).join('')}</div>`, key: '', words: [t, ...pa, d1, dec].map(String).concat(nom) };
  return [part, poser(c, 'Lis et coche.', [['Quel est le dernier évènement passé ?', nom[1], [nom[0], nom[2]]], ['Quel est le prochain évènement ?', nom[2], [nom[3], nom[1]]], ['Dans combien de jours est le prochain évènement ?', `dans ${n1} jours`, [`dans ${n1 - 2} jours`, `dans ${n1 + 3} jours`]]], {}), c.ecris('Écris un évènement de ta classe et sa date.', 2, 'Dans ma classe, le')];
}

/* ---------------------------------------------------------------- the flag, the months, the monument */
const drapeau = (px) => { const h = Math.floor(px), w = Math.round(h * 1.62); return `<div style="display:flex;justify-content:center;width:${W}px"><div data-w1-colour="1" data-w1-big="drapeau" style="line-height:0">${svg(w, h, 324, 200, L('M12,8 L12,198', OUT, 11) + L('M12,8 L12,198', '#C9A36B', 7) + E(12, 8, 7, 7, GOLD, 2) + [0, 1, 2].map((i) => R(20 + i * 98, 18, 98, 130, '#FFFFFF', 0, 3)).join(''))}</div></div>`; };
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const bandeMois = (px) => { const h = Math.floor(px / 2) - 4; return `<div data-w1-big="mois" style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;width:${W}px">${MOIS.map((m) => `<div data-w1-colour="1" class="w1-cap" data-dk-box style="height:${h}px;line-height:${h - 4}px;border:2.4px solid ${OUT};border-radius:8px;background:#fff;box-sizing:border-box">${m}</div>`).join('')}</div>`; };
const monument = (px) => { const h = Math.floor(px), w = Math.round(h * 620 / 240); return `<div style="display:flex;justify-content:center;width:${W}px"><div data-w1-big="monument" style="line-height:0;border-radius:10px;overflow:hidden">${svg(Math.min(W, w), h, 620, 240, R(0, 0, 620, 170, '#E1EBF1', 0, 0) + R(0, 168, 620, 72, '#CBD8B8', 0, 0) + G(6, 32, 1.5, OWN.mairie()) + tree(560, 190, 2.1, '#D9913C') + tree(486, 180, 1.5, '#C9A23C') + R(196, 196, 208, 20, STONE, 0, 2.2) + R(218, 176, 164, 20, '#D6D3CB', 0, 2.2) + F('M236,176 L242,44 L300,14 L358,44 L364,176 Z', '#E4E1D8', 2.6) + F('M300,24 L306,36 L319,37 L309,46 L312,59 L300,52 L288,59 L291,46 L281,37 L294,36 Z', '#D8B24A', 1.6) + TX(300, 78, '1914 - 1918', 17) + TX(300, 95, 'MORTS POUR LA FRANCE', 10) + ['JULES MARTIN', 'LOUIS PETIT', 'ÉMILE ROUX', 'PAUL GARNIER'].map((t, i) => TX(300, 113 + i * 15, t, 12.5)).join('') + [172, 412].map((x) => L(`M${x},204 L${x},116`, OUT, 4) + M.flag(x, 117, 54, 36, FLAGS.France[0])).join('') + G(300, 202, 1, E(0, 0, 58, 13, DG, 2) + [-44, -28, -12, 4, 20, 36].map((x, i) => Array.from({ length: 7 }, (_, k) => `<path d="M0,0 L-3,-9 L3,-9 Z" fill="#2F6FD6" stroke="${OUT}" stroke-width="0.7" transform="translate(${x + 4},${i % 2 ? 2 : -3}) rotate(${k * 51})"/>`).join('')).join('') + F('M-8,10 L-14,28 L-4,24 L2,30 L4,10 Z', FB, 1.2) + F('M2,10 L6,30 L14,24 L20,28 L10,10 Z', FR, 1.2)))}</div></div>`; };

/* ---------------------------------------------------------------- the wheel of the year, the strip of a life */
const roueAnnee = (px) => {
  const h = Math.floor(px), w = Math.round(h * 640 / 256), COUL = (i) => ['#DCE9F5', '#DCE9F5', '#DDEFD0', '#DDEFD0', '#DDEFD0', '#FFF0C9', '#FFF0C9', '#FFF0C9', '#F8DCC4', '#F8DCC4', '#F8DCC4', '#DCE9F5'][i], AB = ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const p = (a, r) => `${f1(320 + r * Math.sin(a))},${f1(128 - r * Math.cos(a))}`;
  const wheel = AB.map((m, i) => { const a = i * Math.PI / 6 - Math.PI / 12, b = a + Math.PI / 6, c = i * Math.PI / 6; return F(`M${p(a, 40)} L${p(a, 124)} A124,124 0 0 1 ${p(b, 124)} L${p(b, 40)} A40,40 0 0 0 ${p(a, 40)} Z`, '#FFFFFF', 2.2) + TX(f1(320 + 99 * Math.sin(c)), f1(128 - 99 * Math.cos(c) + 5), m, 15.5); }).join(''); void COUL;
  return `<div style="display:flex;justify-content:center;width:${W}px"><div data-w1-colour="1" data-w1-big="roue" style="line-height:0">${svg(Math.min(w, W), h, 640, 256, wheel + `<path d="M300,138 A22,22 0 1 1 328,148" fill="none" stroke="${CORAL}" stroke-width="5" stroke-linecap="round"/>` + F('M317,152.6 L331.4,156 L324.6,139.6 Z', CORAL, 1.4) + G(120, 96, 1.5, bare(0, 0)) + G(520, 96, 1.5, tree(0, 0, 1, '#F6C9DA')) + G(520, 226, 1.5, tree(0, 0, 1, DG)) + G(120, 226, 1.5, tree(0, 0, 1, '#E08A3C')))}</div></div>`;
};
const friseVide = (px, labs) => { const h = Math.floor(px) - 40; return `<div data-w1-big="frise" style="width:${W}px"><div style="display:flex;gap:10px;padding-right:26px">${labs.map((t) => `<div style="flex:1 1 0"><div class="w1-cap" data-dk-box style="line-height:22px">${t}</div><div class="c3-draw" data-dk-box data-w1-draw="1" style="height:${h}px;border:2.4px dashed ${OUT};border-radius:10px;background:#fff;box-sizing:border-box"></div></div>`).join('')}</div>${svg(W, 16, 675, 16, R(2, 4, 652, 8, '#F2B08E', 0, 1.4) + F('M652,0 L672,8 L652,16 Z', CORAL, 1.4))}</div>`; };

/* ---------------------------------------------------------------- two children, one morning */
const ACT = {
  dort: ['k:sover', 'dort', 'dormir'], douche: ['c:dusch', 'se douche'], habille: ['P:kladerpa', 's’habille'], dents: ['k:borsta', 'se brosse les dents'], lit: ['k:lashorna', 'lit'], peint: ['P:malar', 'peint'], velo: ['k:cyklar', 'fait du vélo'], boit: ['k:vatten', 'boit'], mains: ['k:tvatta', 'se lave les mains'], marche: ['k:gaut', 'se promène'],
};
const MATINS = [[['dort', 'habille', 'dents', 'lit'], ['douche', 'boit', 'peint', 'velo']], [['douche', 'habille', 'peint', 'mains'], ['dort', 'dents', 'lit', 'marche']], [['dort', 'boit', 'habille', 'marche'], ['habille', 'dents', 'velo', 'lit']], [['habille', 'lit', 'mains', 'velo'], ['dort', 'douche', 'boit', 'peint']], [['dort', 'douche', 'boit', 'peint'], ['habille', 'mains', 'lit', 'marche']]];
const HEU = ['8 h', '9 h', '10 h', '11 h'];
function bandes(K, h, rows, { ch = 104, vide = false } = {}) {
  const lw = 66, cw = Math.floor((W - lw) / 4), H = 28 + rows.length * ch;
  const pic = (k, v) => K.S.fig(K.fig(ACT[k][0] + '#' + v), ch - 12, v);
  return { kind: 'bandes', h, plain: true, min: H, max: H, w: 0, key: '', words: rows.map((r) => r[0] + (r[2] || []).join('-')), body: () => `<div data-w1-big="bandes" style="width:${W}px"><div style="display:flex;height:26px"><div style="width:${lw}px"></div>${HEU.map((t) => `<div class="w1-cap" data-dk-box style="width:${cw}px;line-height:25px">${t}</div>`).join('')}</div>${rows.map(([n, v, acts]) => `<div style="display:flex;height:${ch}px;align-items:center"><div class="w1-cap" data-dk-box style="width:${lw}px;font-size:18px">${n}</div>${HEU.map((_, i) => `<div ${acts ? '' : 'data-w1-draw="1"'} style="width:${cw}px;height:${ch - 5}px;box-sizing:border-box;border:2.2px ${acts ? 'solid #D8CFBC' : 'dashed ' + OUT};background:#fff;display:flex;align-items:center;justify-content:center;${i ? 'border-left-width:' + (acts ? 0 : 1) + 'px' : ''}">${acts ? pic(acts[i], v) : ''}</div>`).join('')}</div>`).join('')}</div>` };
}
function paralleles(K, c, lv, poser) {
  const [a, n] = MATINS[(c.no - 1) % 5], T = (k) => ACT[k][1], va = 3, vn = 0, cap = (s) => s[0].toUpperCase() + s.slice(1), autres = (acts, k, m) => { const w = acts.filter((x) => x !== k), s = (c.no + m) % w.length; return [cap('elle ' + T(w[s])), cap('elle ' + T(w[(s + 1) % w.length]))]; };
  const el = (k) => 'Elle ' + T(k) + '.', il = (k) => 'Il ' + T(k) + '.', w2 = (acts, k, ref, fn, m = 0) => { const w = acts.filter((x) => x !== k && x !== ref), s = (c.no + m) % w.length; return [fn(w[s]), fn(w[(s + 1) % w.length])].slice(0, 2); }; void autres;
  if (lv === 1) { const qs = [
    ['Que fait Awa en premier ?', el(a[0]), w2(a, a[0], '', el)], [`Awa ${T(a[1])}. Que fait-elle juste après ?`, el(a[2]), w2(a, a[2], a[1], el, 1)], [`Awa ${T(a[3])}. Que fait-elle juste avant ?`, el(a[2]), w2(a, a[2], a[3], el, 2)], ['Que fait Awa à 9 h ?', el(a[1]), w2(a, a[1], '', el, 1)]].filter((_, i) => i !== 1 + (c.no % 2)); let Q = poser(c, 'Regarde la bande et coche.', qs, { min: 66, max: 84 }); if (Q.min > 280) Q = poser(c, 'Regarde la bande et coche.', qs.slice(0, 2), { min: 66, max: 84 });
    return [bandes(K, 'C’est samedi. Voici la matinée d’Awa.', [['Awa', va, a]], { ch: 116 }), Q, c.dessine('Dessine ce que fait Awa à midi : à toi de choisir.', '', { min: 120, max: 210 })]; }
  if (lv === 2) { const p = (i) => `Pendant qu’Awa ${T(a[i])}, Noé ${T(n[i])}.`, f = (i, j) => `Pendant qu’Awa ${T(a[i])}, Noé ${T(n[j])}.`, i0 = c.no % 4, i1 = (i0 + 2) % 4;
    const QS = [[`Awa ${T(a[i0])}. Que fait Noé en même temps ?`, il(n[i0]), w2(n, n[i0], '', il)], [`Noé ${T(n[1])}. Que fait-il juste après ?`, il(n[2]), w2(n, n[2], n[1], il, 1)]], long = QS.some((q) => [q[1], ...q[2]].join('').length > 46);
    return [bandes(K, 'C’est samedi. Voici la matinée d’Awa et la matinée de Noé.', [['Awa', va, a], ['Noé', vn, n]], { ch: 98 }), poser(c, 'Lis et coche.', QS, {}), K.tf('Vrai ou faux ? Coche.', (c.no % 2 ? [[p(i1), true], [f((i0 + 1) % 4, (i0 + 3) % 4), false]] : [[f((i0 + 1) % 4, (i0 + 3) % 4), false], [p(i1), true]]).slice(0, long ? 1 : 2), { labels: ['vrai', 'faux'], min: 42, max: 52 })]; }
  return [bandes(K, 'C’est samedi. Voici la matinée d’Awa.', [['Awa', va, a]], { ch: 98 }), c.lis('Lis les phrases.', [0, 1, 2].map((i) => `Pendant qu’Awa ${T(a[i])}, Noé ${T(n[i])}.`).concat('À 11 h, choisis ce que fait Noé.')), { ...bandes(K, 'Dessine la matinée de Noé.', [['Noé', vn, null]], { ch: 118 }), plain: false, key: n.slice(0, 3).map((k, i) => HEU[i] + ' : ' + il(k)).join(' ') + ' 11 h : au choix.' }, c.ecris('Écris ce qui se passe à 11 h.', 2, `Pendant qu’Awa ${T(a[3])},`)];
}
module.exports = Object.assign(D, { planClasse, planVide, nbTables, deuxPlans, planEcole, emploiCP, semaineVide, evenements, drapeau, bandeMois, monument, roueAnnee, friseVide, paralleles, bandes, mois, svg, lab, EVT });
