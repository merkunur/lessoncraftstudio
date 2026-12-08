/**
 * lit-de-3c-art.js — the drawings of Batch DE-3c (German Klasse 3, Daily Teaching System Stage F-3, 2026-12-07): the
 * three Klassenrat roles and the steps of the Klassenrat, the two children of a quarrel, the six-pointed W-question
 * star, the tension curve, the eight checklist signs, the five steps of the writing conference, the four pictures of the
 * schoolyard accident, the two readers (Oma and the parallel class), the rucksacks and caps of the lost property office,
 * the six steps of sowing cress, the people of du or Sie and a child who talks. Built on the people of dk-social-k-art.js
 * and sv-b-art.js (not edited); simple shapes in the page palette. Every drawing stands next to a printed word on the
 * page: nothing has to be guessed.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const K = require('./dk-social-k-art.js');
const SV = require('./sv-b-art.js');
const T = TOK.color, C = TOK.codeColors;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const INK = T.ink, OUT = K.OUT;
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible" data-lcs-prim="sk-art"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
/** a drawing in a 100 x 100 box, scaled to px (checked in the page: it stays inside its frame) */
const icon = (px, body, name) => svg(px, px, `<g transform="scale(${f1(px / 100)})">${body}</g>`, `data-c3-icon="${name}"`);
const sw = 4;
const text = (x, y, s, size, fill = INK, anchor = 'middle', weight = 800) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-family="Nunito, sans-serif" font-weight="${weight}" font-size="${f1(size)}" fill="${fill}">${s}</text>`;

/* ================================================================ the Klassenrat */
const bell = (px = 40) => icon(px, `<rect x="45" y="8" width="10" height="20" rx="4" fill="${C.codeBrown}" stroke="${INK}" stroke-width="${sw}"/>` +
  `<path d="M50 24 C30 24 24 42 24 60 L16 74 L84 74 L76 60 C76 42 70 24 50 24 Z" fill="${C.codeYellow}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="50" cy="84" r="8" fill="${C.codeYellow}" stroke="${INK}" stroke-width="${sw}"/>`, 'bell');
const notebook = (px = 40) => icon(px, `<rect x="16" y="10" width="56" height="80" rx="4" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}"/>` +
  [28, 42, 56, 70].map((y) => `<path d="M26 ${y} L62 ${y}" stroke="${T.grid}" stroke-width="4"/>`).join('') +
  `<g transform="translate(-8 4) rotate(35 74 52)"><rect x="68" y="16" width="12" height="62" fill="${C.codeOrange}" stroke="${INK}" stroke-width="${sw}"/><path d="M68 78 L80 78 L74 92 Z" fill="${T.cream}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/></g>`, 'notebook');
const hourglass = (px = 40) => icon(px, `<rect x="22" y="8" width="56" height="9" rx="3" fill="${C.codeBrown}" stroke="${INK}" stroke-width="${sw}"/><rect x="22" y="83" width="56" height="9" rx="3" fill="${C.codeBrown}" stroke="${INK}" stroke-width="${sw}"/>` +
  `<path d="M30 17 L70 17 L52 50 L70 83 L30 83 L48 50 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M38 70 L62 70 L66 80 L34 80 Z" fill="${C.codeYellow}"/><path d="M40 26 L60 26 L52 40 L48 40 Z" fill="${C.codeYellow}"/>`, 'hourglass');
const paper = (px = 40) => icon(px, `<path d="M22 8 L64 8 L80 24 L80 92 L22 92 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M64 8 L64 24 L80 24" fill="none" stroke="${INK}" stroke-width="${sw}"/>` +
  [38, 52, 66, 80].map((y) => `<path d="M32 ${y} L70 ${y}" stroke="${T.inkSoft}" stroke-width="4" stroke-linecap="round"/>`).join(''), 'paper');
const bubbles = (px = 40) => icon(px, `<path d="M6 12 L60 12 L60 48 L28 48 L16 60 L18 48 L6 48 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
  `<path d="M40 44 L94 44 L94 80 L82 80 L84 92 L70 80 L40 80 Z" fill="${T.tealSoft}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`, 'bubbles');
const hand = (px = 40) => icon(px, `<path d="M34 92 L34 50 L26 38 C22 32 30 26 35 32 L40 40 L40 14 C40 8 50 8 50 14 L50 38 L52 10 C52 4 62 4 62 10 L62 40 L66 16 C66 10 76 10 75 16 L72 44 L76 30 C78 24 87 26 85 33 L78 62 C76 74 70 80 66 92 Z" fill="${K.SKIN.s2}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`, 'hand');
const ROLE_ICON = { leitung: bell, protokoll: notebook, zeit: hourglass };

/* ================================================================ children */
const LOOK = SV.LOOKS;
/** two children of a quarrel: the left one speaks (cross), the right one listens; v changes the looks */
function quarrel(w, h, v) {
  const gy = h - 2, s = (h * 0.82) / 66;
  const L = K.person({ x: w * 0.3, y: gy, s, age: 'child', ...LOOK[v % 6], bottom: 'pants', mood: 'open', look: 1, turn: 1, la: [-7, 7, -3, 14], ra: [7, 7, 3, 14] });
  const R = K.person({ x: w * 0.74, y: gy, s, age: 'child', ...LOOK[(v + 3) % 6], bottom: 'pants', mood: 'sad', look: -1, turn: -1 });
  return svg(w, h, L.svg + R.svg, 'data-c3-figure="quarrel"');
}
/** a child who talks (G3-707) */
function talker(w, h, v) {
  const gy = h - 2, s = (h * 0.85) / 66;
  const P = K.person({ x: w * 0.5, y: gy, s, age: 'child', ...LOOK[v % 6], bottom: 'pants', mood: 'open', ra: [5, 6, 12, 0] });
  return svg(w, h, P.svg, 'data-c3-figure="talker"');
}
/** a person of du or Sie, standing */
function personCard(look, w, h) {
  const gy = h - 2;
  const age = look.age || 'adult';
  const H = { adult: 100, elder: 96, teen: 88, child: 66, toddler: 50 }[age];
  const s = (h - 12) / 100;
  const P = K.person({ x: w / 2, y: gy, s, mood: 'smile', bottom: 'pants', bottomColor: 'denim', ...look });
  return svg(w, h, P.svg, `data-c3-figure="person-${age}" data-c3-height="${H}"`);
}
/** the two readers of G3-704: Oma (who was not there) and three children of the parallel class */
function oma(w, h) {
  const P = K.person({ x: w / 2, y: h - 2, s: (h - 6) / 96, age: 'elder', skin: 's2', hair: 'bun', hairColor: 'white', top: 'lilac', bottom: 'skirt', bottomColor: 'navy', glasses: true, mood: 'smile' });
  return svg(w, h, P.svg, 'data-c3-figure="oma"');
}
function classGroup(w, h) {
  const s = (h - 8) / 72;
  return svg(w, h, [0.2, 0.5, 0.8].map((k, i) => K.person({ x: w * k, y: h - 2, s, age: 'child', ...LOOK[(i * 2 + 1) % 6], bottom: 'pants', mood: 'smile' }).svg).join(''), 'data-c3-figure="class"');
}

/* ================================================================ the W-question star */
function wStar(px) {
  const c = px / 2, R = px / 2 - 4, r = R * 0.5;
  const pts = Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 6; const rr = i % 2 ? r : R; return `${f1(c + Math.cos(a) * rr)},${f1(c + Math.sin(a) * rr)}`; }).join(' ');
  return svg(px, px, `<polygon points="${pts}" fill="${C.codeYellow}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + text(c, c + px * 0.08, 'W', px * 0.26, INK), 'data-c3-icon="wstar"');
}

/* ================================================================ the tension curve */
/** the mountain of a story: slots (x, y on the curve) for the parts; returns { svg, slots } */
function curve(w, h, n) {
  // the line rises from the Einleitung to the Höhepunkt and falls to the Schluss
  const x0 = 18, x1 = w - 18, base = h - 30, top = 40;
  const peakX = n === 3 ? w * 0.5 : w * 0.62;
  const y = (x) => (x <= peakX ? base - (base - top) * Math.pow((x - x0) / (peakX - x0), 1.6) : base - (base - top) * Math.pow((x1 - x) / (x1 - peakX), 1.1));
  const d = Array.from({ length: 81 }, (_, i) => { const x = x0 + (x1 - x0) * i / 80; return `${i ? 'L' : 'M'}${f1(x)} ${f1(y(x))}`; }).join(' ');
  const xs = n === 3 ? [x0 + 60, peakX, x1 - 60] : n === 5 ? [w * 0.27, w * 0.42, peakX, w * 0.8, x1 - 50] : [x0 + 50, w * 0.27, w * 0.44, peakX, w * 0.8, x1 - 50];
  const slots = xs.map((x) => ({ x, y: y(x) }));
  const body = `<path d="${d}" fill="none" stroke="${T.coral}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M${f1(peakX - 13)} ${f1(top - 16)} l4 -10 l4 10 l10 0 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 Z" fill="${C.codeYellow}" stroke="${INK}" stroke-width="1.6"/>`;
  return { svg: svg(w, h, body, 'data-c3-figure="curve"'), slots, peakX, base };
}

/* ================================================================ the checklist signs */
const CHECK_ICON = {
  ueber: (px) => icon(px, `<rect x="10" y="14" width="80" height="72" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}"/><rect x="22" y="24" width="56" height="12" rx="3" fill="${T.coral}"/>` + [50, 62, 74].map((y) => `<path d="M22 ${y} L78 ${y}" stroke="${T.grid}" stroke-width="4"/>`).join(''), 'ueber'),
  einl: (px) => icon(px, `<circle cx="50" cy="50" r="40" fill="${T.tealSoft}" stroke="${INK}" stroke-width="${sw}"/>` + text(50, 64, 'W', 44, T.teal, 'middle', 900), 'einl'),
  hoeh: (px) => icon(px, `<path d="M6 88 L42 30 L54 46 L66 26 L94 88 Z" fill="#E8DCC2" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M66 6 l4 9 l10 1 l-7 6 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -6 l10 -1 Z" fill="${C.codeYellow}" stroke="${INK}" stroke-width="2.5"/>`, 'hoeh'),
  schluss: (px) => icon(px, `<path d="M24 92 L24 10" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><rect x="26" y="12" width="56" height="40" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}"/>` + [0, 1, 2, 3].map((i) => [0, 1].map((j) => ((i + j) % 2 ? '' : `<rect x="${26 + i * 14}" y="${12 + j * 20}" width="14" height="20" fill="${INK}"/>`)).join('')).join(''), 'schluss'),
  praet: (px) => icon(px, `<circle cx="54" cy="52" r="34" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}"/><path d="M54 52 L54 30 M54 52 L70 52" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M14 28 A44 44 0 0 1 40 10" fill="none" stroke="${T.coral}" stroke-width="6" stroke-linecap="round"/><path d="M8 18 L14 32 L28 26" fill="none" stroke="${T.coral}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, 'praet'),
  anf: (px) => icon(px, [[20, C.codeBlue], [46, T.coral], [72, C.codeGreen]].map(([y, c]) => `<rect x="8" y="${y - 8}" width="22" height="16" rx="3" fill="${c}" stroke="${INK}" stroke-width="2.5"/><path d="M38 ${y} L92 ${y}" stroke="${T.grid}" stroke-width="6" stroke-linecap="round"/>`).join(''), 'anf'),
  rede: (px) => icon(px, `<path d="M8 16 L92 16 L92 68 L40 68 L22 86 L26 68 L8 68 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` + text(50, 60, '„ “', 46, T.teal, 'middle', 900), 'rede'),
  gef: (px) => icon(px, `<path d="M50 86 C20 64 8 48 8 32 C8 18 20 10 32 10 C40 10 46 14 50 22 C54 14 60 10 68 10 C80 10 92 18 92 32 C92 48 80 64 50 86 Z" fill="${C.codeRed}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`, 'gef'),
};

/* ================================================================ the writing conference */
const bulb = (px) => icon(px, `<path d="M50 8 C29 8 18 24 18 40 C18 53 27 60 33 68 L67 68 C73 60 82 53 82 40 C82 24 71 8 50 8 Z" fill="${C.codeYellow}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/><rect x="34" y="70" width="32" height="10" rx="2" fill="${T.grid}" stroke="${INK}" stroke-width="${sw}"/><rect x="38" y="80" width="24" height="9" rx="3" fill="${T.grid}" stroke="${INK}" stroke-width="${sw}"/>`, 'bulb');
const ear = (px) => icon(px, `<path d="M34 30 C34 12 70 6 74 32 C76 46 64 52 60 62 C56 72 58 86 44 88 C34 89 30 80 32 74" fill="${K.SKIN.s2}" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 36 C48 26 64 28 62 40 C61 46 52 48 52 56" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>` +
  [0, 1, 2].map((i) => `<path d="M${16 - i * 6} ${40 - i * 6} Q${8 - i * 6} ${52} ${16 - i * 6} ${64 + i * 6}" fill="none" stroke="${T.teal}" stroke-width="4" stroke-linecap="round"/>`).join(''), 'ear');
const readAloud = (px) => icon(px, `<path d="M8 22 L48 30 L48 88 L8 80 Z M48 30 L88 22 L88 80 L48 88 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>` +
  [40, 52, 64].map((y) => `<path d="M16 ${y - 4} L40 ${y}" stroke="${T.grid}" stroke-width="4"/><path d="M56 ${y} L80 ${y - 4}" stroke="${T.grid}" stroke-width="4"/>`).join('') +
  [0, 1].map((i) => `<path d="M${36 + i * 14} ${12 - i * 4} Q${48} ${2 - i * 4} ${60 - i * 14} ${12 - i * 4}" fill="none" stroke="${T.coral}" stroke-width="4" stroke-linecap="round"/>`).join(''), 'read');
const thumbUp = (px) => icon(px, `<rect x="16" y="44" width="16" height="44" rx="4" fill="${T.teal}" stroke="${INK}" stroke-width="${sw}"/><path d="M32 48 L46 22 C48 12 60 12 60 24 L56 40 L80 40 C88 40 90 48 86 54 C90 58 88 64 84 66 C88 70 86 76 80 78 C82 84 78 88 72 88 L32 88 Z" fill="${K.SKIN.s2}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`, 'thumb');
const decide = (px) => icon(px, `<rect x="10" y="10" width="62" height="80" rx="4" fill="#FFFFFF" stroke="${INK}" stroke-width="${sw}"/>` + [28, 42, 56].map((y) => `<path d="M20 ${y} L60 ${y}" stroke="${T.grid}" stroke-width="4"/>`).join('') +
  `<path d="M22 70 L34 80 L56 60" fill="none" stroke="${C.codeGreen}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g transform="rotate(30 80 50)"><rect x="74" y="16" width="12" height="56" fill="${C.codeGreen}" stroke="${INK}" stroke-width="${sw}"/><path d="M74 72 L86 72 L80 86 Z" fill="${T.cream}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/></g>`, 'decide');
const KONF_ICON = { vorlesen: readAloud, zuhoeren: ear, loben: thumbUp, tipps: bulb, entscheiden: decide };

/* ================================================================ the schoolyard accident */
/** a school bag lying on the ground (at x, gy) */
const schoolBag = (x, gy, s = 1, fill = C.codeBlue) => `<g data-c3-drawn="tasche">` +
  `<path d="M${f1(x - 13 * s)} ${f1(gy - 24 * s)} Q${f1(x - 19 * s)} ${f1(gy - 12 * s)} ${f1(x - 13 * s)} ${f1(gy - 3 * s)} M${f1(x - 6 * s)} ${f1(gy - 24 * s)} Q${f1(x - 12 * s)} ${f1(gy - 12 * s)} ${f1(x - 6 * s)} ${f1(gy - 3 * s)}" fill="none" stroke="${OUT}" stroke-width="${f1(2.6 * s)}" stroke-linecap="round" data-c3-drawn="traeger"/>` +
  `<rect x="${f1(x - 15 * s)}" y="${f1(gy - 24 * s)}" width="${f1(30 * s)}" height="${f1(24 * s)}" rx="${f1(3 * s)}" fill="${fill}" stroke="${OUT}" stroke-width="1.4"/>` +
  `<path d="M${f1(x - 15 * s)} ${f1(gy - 21 * s)} Q${f1(x - 15 * s)} ${f1(gy - 24 * s)} ${f1(x - 12 * s)} ${f1(gy - 24 * s)} L${f1(x + 12 * s)} ${f1(gy - 24 * s)} Q${f1(x + 15 * s)} ${f1(gy - 24 * s)} ${f1(x + 15 * s)} ${f1(gy - 21 * s)} L${f1(x + 15 * s)} ${f1(gy - 11 * s)} Q${f1(x)} ${f1(gy - 5 * s)} ${f1(x - 15 * s)} ${f1(gy - 11 * s)} Z" fill="${C.codeYellow}" stroke="${OUT}" stroke-width="1.4" data-c3-drawn="klappe"/>` +
  `<rect x="${f1(x - 3.5 * s)}" y="${f1(gy - 10.5 * s)}" width="${f1(7 * s)}" height="${f1(5 * s)}" rx="1" fill="#C9CED6" stroke="${OUT}" stroke-width="1" data-c3-drawn="schloss"/></g>`;
/** four pictures: 1 Fangen, the bag on the ground; 2 the boy trips over it; 3 he sits and holds his knee, the girl runs
 * for help; 4 the teacher puts a plaster on the knee */
function accident(n, w, h) {
  const gy = h - 14, s = (h * 0.62) / 66;
  const boy = { age: 'child', skin: 's2', hair: 'short', hairColor: 'brown', top: 'blue', bottom: 'shorts', bottomColor: 'navy' };
  const girl = { age: 'child', skin: 's4', hair: 'pony', hairColor: 'black', top: 'pink', bottom: 'skirt', bottomColor: 'denim' };
  let b = `<rect x="0" y="0" width="${w}" height="${h}" fill="#EEF6F8"/><rect x="0" y="${f1(gy - 4)}" width="${w}" height="${f1(h - gy + 4)}" fill="#D9D2C4"/>` + K.sun(18, 16, 6);
  const sitY = gy + 21 * s;
  const kneeSpot = (x) => [x + 14.5 * s, sitY - 24 * s];
  if (n === 1) {
    b += K.person({ ...girl, x: w * 0.2, y: gy, s, mood: 'smile', ll: [-5, 11, -10, 22], rl: [5, 10, 12, 20], la: [-6, 8, -12, 2], ra: [6, 8, 12, 14] }).svg;
    b += K.person({ ...boy, x: w * 0.48, y: gy, s, mood: 'smile', ll: [-5, 11, -10, 22], rl: [5, 10, 12, 20], la: [-6, 8, -12, 14], ra: [6, 8, 12, 2] }).svg;
    b += schoolBag(w * 0.82, gy, s * 0.9);
  } else if (n === 2) {
    b += schoolBag(w * 0.56, gy, s * 0.9);
    b += K.person({ ...boy, x: w * 0.5, y: gy, s, mood: 'open', lean: 32, ll: [-5, 11, -12, 22], rl: [4, 10, 10, 22], la: [-3, 9, 4, 18], ra: [4, 9, 12, 16] }).svg;
    b += K.person({ ...girl, x: w * 0.18, y: gy, s, mood: 'open', la: [-4, 8, -8, 14], ra: [5, 6, 12, 0] }).svg;
  } else if (n === 3) {
    b += K.person({ ...boy, x: w * 0.28, y: sitY, s, mood: 'sad', ll: [10, 4, 22, 6], rl: [12, 2, 24, 4], la: [4, 10, 10, 18], ra: [6, 10, 13, 16] }).svg;
    const [kx, ky] = kneeSpot(w * 0.28);
    b += `<circle cx="${f1(kx)}" cy="${f1(ky)}" r="${f1(3.6 * s)}" fill="${C.codeRed}" stroke="${OUT}" stroke-width="1" data-c3-drawn="wunde"/>`;
    b += K.person({ ...girl, x: w * 0.76, y: gy, s, mood: 'open', look: 1, turn: 1, ll: [-5, 11, -10, 22], rl: [5, 10, 12, 20], la: [-6, 8, -12, 14], ra: [6, 6, 14, -2] }).svg;
  } else {
    b += K.person({ ...boy, x: w * 0.3, y: sitY, s, mood: 'smile', ll: [10, 4, 22, 6], rl: [12, 2, 24, 4], la: [4, 10, 10, 18], ra: [6, 10, 13, 16] }).svg;
    const [kx, ky] = kneeSpot(w * 0.3);
    b += K.person({ age: 'adult', skin: 's3', hair: 'bun', hairColor: 'dark', top: 'teal', bottom: 'skirt', bottomColor: 'navy', x: w * 0.62, y: gy, s: s * 0.86, mood: 'smile', look: -1, turn: -1, la: [-10, 12, -22, 30] }).svg;
    b += `<rect x="${f1(kx - 4.5 * s)}" y="${f1(ky - 2.8 * s)}" width="${f1(9 * s)}" height="${f1(5.5 * s)}" rx="1.5" fill="#F7E7C6" stroke="${OUT}" stroke-width="1" data-c3-drawn="pflaster"/>`;
  }
  return svg(w, h, b, `data-c3-figure="unfall-${n}"`);
}

/* ================================================================ the lost property office */
/** a stable id for a clip path (the same drawing always gets the same id: pages are built byte for byte the same) */
const hashId = (str) => { let x = 2166136261; for (const ch of str) { x ^= ch.codePointAt(0); x = Math.imul(x, 16777619) >>> 0; } return x.toString(36); };
/** a rucksack: o = { farbe (hex), muster: einfarbig | streifen | punkte, stern: bool, gross: bool } in a w x h box */
function rucksack(o, w, h) {
  const k = o.gross ? 1 : 0.72;
  const bw = w * 0.62 * k, bh = h * 0.74 * k, x = (w - bw) / 2, y = h - 4 - bh;
  const id = 'rk' + hashId([o.farbe, o.muster, o.stern, o.gross, w, h].join('|'));
  let p = `<clipPath id="${id}"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(bh)}" rx="${f1(bw * 0.22)}"/></clipPath>`;
  p += `<path d="M${f1(x + bw * 0.32)} ${f1(y + 2)} Q${f1(x + bw * 0.5)} ${f1(y - bh * 0.16)} ${f1(x + bw * 0.68)} ${f1(y + 2)}" fill="none" stroke="${OUT}" stroke-width="3"/>`;
  p += `<path d="M${f1(x + bw * 0.16)} ${f1(y + bh * 0.08)} Q${f1(x - bw * 0.2)} ${f1(y + bh * 0.5)} ${f1(x + bw * 0.1)} ${f1(y + bh * 0.94)} M${f1(x + bw * 0.84)} ${f1(y + bh * 0.08)} Q${f1(x + bw * 1.2)} ${f1(y + bh * 0.5)} ${f1(x + bw * 0.9)} ${f1(y + bh * 0.94)}" fill="none" stroke="${OUT}" stroke-width="${f1(Math.max(3, bw * 0.07))}" stroke-linecap="round" data-c3-drawn="traeger"/>`;
  p += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(bh)}" rx="${f1(bw * 0.22)}" fill="${o.farbe}"/>`;
  p += `<g clip-path="url(#${id})">${pattern(o.muster, x, y, bw, bh)}</g>`;
  p += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(bh)}" rx="${f1(bw * 0.22)}" fill="none" stroke="${OUT}" stroke-width="2"/>`;
  // the front pocket and the zip
  p += `<rect x="${f1(x + bw * 0.18)}" y="${f1(y + bh * 0.5)}" width="${f1(bw * 0.64)}" height="${f1(bh * 0.36)}" rx="${f1(bw * 0.08)}" fill="none" stroke="${OUT}" stroke-width="2"/>`;
  p += `<path d="M${f1(x + bw * 0.14)} ${f1(y + bh * 0.3)} Q${f1(x + bw * 0.5)} ${f1(y + bh * 0.2)} ${f1(x + bw * 0.86)} ${f1(y + bh * 0.3)}" fill="none" stroke="${OUT}" stroke-width="2"/>`;
  if (o.stern) { const sx = x + bw * 0.86, sy = y + bh * 0.3; p += `<path d="M${f1(sx)} ${f1(sy)} L${f1(sx + 6)} ${f1(sy + 12)}" stroke="${OUT}" stroke-width="1.6"/>` + starShape(sx + 8, sy + 20, bw * 0.13); }
  return svg(w, h, p, `data-c3-figure="rucksack" data-c3-obj="rucksack|${o.name}|${o.muster}|${o.stern ? 'stern' : 'ohne'}|${o.gross ? 'groß' : 'klein'}"`);
}
/** a woolly cap: o = { farbe, muster, bommel } */
function muetze(o, w, h) {
  const bw = w * 0.7, x = (w - bw) / 2, base = h - 6, top = h * 0.34;
  const id = 'mz' + hashId([o.farbe, o.muster, o.bommel, w, h].join('|'));
  const dome = `M${f1(x)} ${f1(base - 14)} Q${f1(x)} ${f1(top)} ${f1(w / 2)} ${f1(top)} Q${f1(x + bw)} ${f1(top)} ${f1(x + bw)} ${f1(base - 14)} Z`;
  let p = `<clipPath id="${id}"><path d="${dome}"/></clipPath>`;
  if (o.bommel) p += `<circle cx="${f1(w / 2)}" cy="${f1(top - 8)}" r="${f1(w * 0.1)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/>`;
  p += `<path d="${dome}" fill="${o.farbe}"/><g clip-path="url(#${id})">${pattern(o.muster, x, top, bw, base - top)}</g><path d="${dome}" fill="none" stroke="${OUT}" stroke-width="2"/>`;
  p += `<rect x="${f1(x - 3)}" y="${f1(base - 16)}" width="${f1(bw + 6)}" height="16" rx="5" fill="${o.farbe}" stroke="${OUT}" stroke-width="2"/>` + [0.2, 0.4, 0.6, 0.8].map((k) => `<path d="M${f1(x + bw * k)} ${f1(base - 14)} L${f1(x + bw * k)} ${f1(base - 2)}" stroke="${OUT}" stroke-width="1" opacity="0.5"/>`).join('');
  return svg(w, h, p, `data-c3-figure="muetze" data-c3-obj="muetze|${o.name}|${o.muster}|${o.bommel ? 'bommel' : 'ohne'}"`);
}
function pattern(m, x, y, w, h) {
  if (m === 'streifen') return Array.from({ length: 6 }, (_, i) => `<rect x="${f1(x)}" y="${f1(y + h * (0.12 + i * 0.17))}" width="${f1(w)}" height="${f1(h * 0.07)}" fill="#FFFFFF"/>`).join('');
  if (m === 'punkte') { let s = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) s += `<circle cx="${f1(x + w * (0.14 + c * 0.24 + (r % 2) * 0.12))}" cy="${f1(y + h * (0.12 + r * 0.19))}" r="${f1(Math.min(w, h) * 0.05)}" fill="#FFFFFF"/>`; return s; }
  return '';
}
const starShape = (cx, cy, r) => `<path d="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'}${f1(cx + Math.cos(a) * rr)} ${f1(cy + Math.sin(a) * rr)}`; }).join(' ')} Z" fill="${C.codeYellow}" stroke="${OUT}" stroke-width="1.4" data-c3-drawn="stern"/>`;

/* ================================================================ sowing cress */
const bowl = (cx, by, w) => `<path d="M${f1(cx - w / 2)} ${f1(by - 14)} L${f1(cx + w / 2)} ${f1(by - 14)} L${f1(cx + w * 0.38)} ${f1(by)} L${f1(cx - w * 0.38)} ${f1(by)} Z" fill="${C.codeOrange}" stroke="${OUT}" stroke-width="1.8" stroke-linejoin="round" data-c3-drawn="schale"/>`;
const tuft = (cx, cy, w, h, fillC, n = 7) => { const bw0 = w / n, yb = cy + h / 2, yt = Math.min(yb - 2, cy - h / 2 + bw0 * 0.55), x0 = cx - w / 2; let d = `M${f1(x0)} ${f1(yb)} L${f1(x0)} ${f1(yt)}`; for (let k = 0; k < n; k++) d += ` A${f1(bw0 * 0.56)} ${f1(bw0 * 0.56)} 0 0 1 ${f1(x0 + (k + 1) * bw0)} ${f1(yt)}`; d += ` L${f1(x0 + w)} ${f1(yb)} Q${f1(cx)} ${f1(yb + 3)} ${f1(x0)} ${f1(yb)} Z`; return `<path d="${d}" fill="${fillC}" stroke="${OUT}" stroke-width="1.2" stroke-linejoin="round"/>`; };
const cotton = (cx, y, w, wet) => `<g data-c3-drawn="watte">${tuft(cx, y, w * 0.92, w * 0.16, wet ? '#CFE6F5' : '#FFFFFF')}</g>`;
const seeds = (cx, y, w) => `<g data-c3-drawn="samen">${Array.from({ length: 9 }, (_, i) => `<circle cx="${f1(cx - w * 0.34 + (i % 9) * w * 0.085)}" cy="${f1(y - 3 + (i % 3) * 2)}" r="1.6" fill="#7A4A22"/>`).join('')}</g>`;
const sprouts = (cx, y, w, tall) => `<g data-c3-drawn="${tall ? 'kresse' : 'keimlinge'}">${Array.from({ length: 7 }, (_, i) => { const x = cx - w * 0.33 + i * w * 0.11, hh = tall ? 26 : 9; return `<path d="M${f1(x)} ${f1(y)} L${f1(x)} ${f1(y - hh)}" stroke="#5E9E3A" stroke-width="1.8"/><ellipse cx="${f1(x - 3)}" cy="${f1(y - hh)}" rx="3.4" ry="2" fill="#7CC243" stroke="${OUT}" stroke-width="0.8"/><ellipse cx="${f1(x + 3)}" cy="${f1(y - hh)}" rx="3.4" ry="2" fill="#7CC243" stroke="${OUT}" stroke-width="0.8"/>`; }).join('')}</g>`;
const drops = (x, y, n) => Array.from({ length: n }, (_, i) => `<path d="M${f1(x + (i % 3) * 7 - 7)} ${f1(y + i * 6)} q3 5 0 7 q-3 -2 0 -7 Z" fill="${C.codeBlue}"/>`).join('');
const windowFrame = (w, h) => `<rect x="${f1(w * 0.12)}" y="6" width="${f1(w * 0.76)}" height="${f1(h * 0.6)}" fill="#DCEFFA" stroke="${OUT}" stroke-width="2.4"/><path d="M${f1(w * 0.5)} 6 L${f1(w * 0.5)} ${f1(6 + h * 0.6)} M${f1(w * 0.12)} ${f1(6 + h * 0.3)} L${f1(w * 0.88)} ${f1(6 + h * 0.3)}" stroke="${OUT}" stroke-width="2.4"/>${K.sun(w * 0.3, 20, 6)}<rect x="${f1(w * 0.06)}" y="${f1(6 + h * 0.6)}" width="${f1(w * 0.88)}" height="7" fill="#C9A66B" stroke="${OUT}" stroke-width="1.6"/>`;
function kresse(id, w, h) {
  const cx = w / 2, by = h - 8, bw = w * 0.56;
  let b = '';
  if (id === 'watte') b = bowl(cx, by, bw) + `<g transform="translate(0 0)">${cotton(cx, by - 16, bw * 0.4, false)}</g>` + `<g data-c3-drawn="wattebausch">${tuft(cx + bw * 0.1, h * 0.24, bw * 0.5, bw * 0.26, '#FFFFFF', 5)}</g><path d="M${f1(cx + bw * 0.1)} ${f1(h * 0.36)} L${f1(cx + bw * 0.1)} ${f1(h * 0.52)} M${f1(cx + bw * 0.1 - 5)} ${f1(h * 0.47)} L${f1(cx + bw * 0.1)} ${f1(h * 0.53)} L${f1(cx + bw * 0.1 + 5)} ${f1(h * 0.47)}" fill="none" stroke="${T.coral}" stroke-width="2.4" stroke-linecap="round"/>`;
  else if (id === 'nass') b = bowl(cx, by, bw) + cotton(cx, by - 16, bw * 0.8, true) + `<g transform="rotate(-38 ${f1(cx + bw * 0.42)} ${f1(h * 0.24)})" data-c3-drawn="glas"><rect x="${f1(cx + bw * 0.32)}" y="${f1(h * 0.08)}" width="18" height="26" rx="2" fill="#E6F3FB" stroke="${OUT}" stroke-width="1.6"/><rect x="${f1(cx + bw * 0.32)}" y="${f1(h * 0.2)}" width="18" height="10" fill="#9FCFEE"/></g>` + drops(cx + bw * 0.12, h * 0.4, 4);
  else if (id === 'samen') b = bowl(cx, by, bw) + cotton(cx, by - 16, bw * 0.8, true) + seeds(cx, by - 26, bw * 0.8) + `<g transform="rotate(-30 ${f1(cx + bw * 0.4)} ${f1(h * 0.2)})" data-c3-drawn="tuete"><rect x="${f1(cx + bw * 0.3)}" y="${f1(h * 0.06)}" width="20" height="26" rx="2" fill="#F7E3B5" stroke="${OUT}" stroke-width="1.6"/><path d="M${f1(cx + bw * 0.3 + 4)} ${f1(h * 0.06 + 16)} l6 -6 l6 6" fill="none" stroke="#5E9E3A" stroke-width="2"/></g>` + Array.from({ length: 5 }, (_, i) => `<circle cx="${f1(cx + bw * 0.12 - i * 3)}" cy="${f1(h * 0.36 + i * 6)}" r="1.6" fill="#7A4A22"/>`).join('');
  else if (id === 'fenster') b = windowFrame(w, h) + bowl(cx, h * 0.6 + 6, bw * 0.8) + cotton(cx, h * 0.6 - 10, bw * 0.6, true) + seeds(cx, h * 0.6 - 18, bw * 0.6) + `<path d="M${f1(cx - 4)} ${f1(h - 6)} L${f1(cx - 4)} ${f1(h * 0.74)} M${f1(cx - 9)} ${f1(h * 0.79)} L${f1(cx - 4)} ${f1(h * 0.73)} L${f1(cx + 1)} ${f1(h * 0.79)}" fill="none" stroke="${T.coral}" stroke-width="2.4" stroke-linecap="round"/>`;
  else if (id === 'giessen') b = windowFrame(w, h) + bowl(cx - 6, h * 0.6 + 6, bw * 0.8) + cotton(cx - 6, h * 0.6 - 10, bw * 0.6, true) + sprouts(cx - 6, h * 0.6 - 14, bw * 0.6, false) +
    `<g data-c3-drawn="giesskanne" transform="rotate(-28 ${f1(cx + bw * 0.42)} ${f1(h * 0.2)})"><path d="M${f1(cx + bw * 0.26)} ${f1(h * 0.1)} L${f1(cx + bw * 0.6)} ${f1(h * 0.1)} L${f1(cx + bw * 0.56)} ${f1(h * 0.3)} L${f1(cx + bw * 0.3)} ${f1(h * 0.3)} Z" fill="${C.codeGreen}" stroke="${OUT}" stroke-width="1.6"/><path d="M${f1(cx + bw * 0.28)} ${f1(h * 0.24)} L${f1(cx + bw * 0.02)} ${f1(h * 0.16)}" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/><path d="M${f1(cx + bw * 0.6)} ${f1(h * 0.14)} q10 4 0 12" fill="none" stroke="${OUT}" stroke-width="2"/></g>` + drops(cx - bw * 0.12, h * 0.3, 4);
  else if (id === 'ernten') b = bowl(cx, by, bw) + cotton(cx, by - 16, bw * 0.8, true) + sprouts(cx, by - 20, bw * 0.8, true) + `<g data-c3-drawn="schere" transform="translate(${f1(cx + bw * 0.42)} ${f1(h * 0.3)}) rotate(160)"><circle cx="-14" cy="-5" r="5" fill="none" stroke="${C.codeRed}" stroke-width="3"/><circle cx="-14" cy="7" r="5" fill="none" stroke="${C.codeRed}" stroke-width="3"/><path d="M-9 -4 L18 4 M-9 6 L18 -2" stroke="#8C8C8C" stroke-width="3" stroke-linecap="round"/></g>`;
  return svg(w, h, b, `data-c3-figure="kresse-${id}"`);
}

/* ================================================================ a speech bubble (HTML) */
/** a bubble: its text in HTML, with a tail at the bottom left (tail: 'left' | 'right' | 'down') */
const tail = (dir) => (dir === 'left' ? `<svg width="16" height="14" viewBox="0 0 16 14" style="position:absolute;left:-13px;top:12px;display:block" data-lcs-prim="sk-art"><path d="M15 1 L1 7 L15 13" fill="#FFFFFF" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M15.5 2 L15.5 12" stroke="#FFFFFF" stroke-width="3"/></svg>`
  : `<svg width="16" height="14" viewBox="0 0 16 14" style="position:absolute;left:22px;bottom:-12px;display:block" data-lcs-prim="sk-art"><path d="M1 1 L7 13 L15 1" fill="#FFFFFF" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M2 0.5 L14 0.5" stroke="#FFFFFF" stroke-width="3"/></svg>`);

module.exports = { svg, icon, f1, bell, notebook, hourglass, paper, bubbles, hand, ROLE_ICON, quarrel, talker, personCard, oma, classGroup,
  wStar, curve, CHECK_ICON, KONF_ICON, bulb, schoolBag, accident, rucksack, muetze, kresse, tail };
