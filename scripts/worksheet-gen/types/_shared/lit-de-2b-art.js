/**
 * lit-de-2b-art.js — the drawings of Batch DE-2b (Daily Teaching System Stage F-3, German Deutsch Klasse 2, 2026-12-07):
 * the signs of the talk pages (loudspeaker loud / quiet, a pointing hand, the repeat arrow, «Aa?» for a word, a
 * microphone, a clipboard, an eye, a star, a house), two children talking (the listener with a big «?»), the
 * Rotkäppchen people (the girl with her red cap and cape, the mother, the grandmother, the hunter, a nightcap), the plan
 * of a children's library with its topic signs, the colouring thumbs and stars, the learning stairs, an envelope, the
 * invitation signs and the revising signs.
 * People are the figure set of dk-social-k-art.js person() and sv-b-art.js child() (neither is edited). Pure functions
 * returning SVG strings; nothing reads a picture or the cache while the module loads. Every svg is marked
 * data-lcs-prim="sk-art".
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const K = require('./dk-social-k-art.js');
const SV = require('./sv-b-art.js');
const T = TOK.color, C = TOK.codeColors;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const OUT = K.OUT;
const CL = K.CLOTH;
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible" data-lcs-prim="sk-art"${attrs ? ' ' + attrs : ''}>${body}</svg>`;
const txt = (x, y, s, size, fill = OUT, anchor = 'middle', weight = 800) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-family="Baloo 2, Nunito, sans-serif" font-weight="${weight}" font-size="${f1(size)}" fill="${fill}">${s}</text>`;

/* ================================================================ signs */
/** a loudspeaker: laut = three big waves, leise = one small wave and a finger over it (the «pst») */
function speaker(kind, px) {
  const p = px / 100;
  const box = `<path d="M${f1(10 * p)} ${f1(38 * p)} L${f1(26 * p)} ${f1(38 * p)} L${f1(48 * p)} ${f1(20 * p)} L${f1(48 * p)} ${f1(80 * p)} L${f1(26 * p)} ${f1(62 * p)} L${f1(10 * p)} ${f1(62 * p)} Z" fill="${T.teal}" stroke="${OUT}" stroke-width="${f1(3 * p + 0.6)}" stroke-linejoin="round"/>`;
  const wave = (r, w) => `<path d="M${f1(56 * p)} ${f1((50 - r) * p)} Q${f1((56 + r * 0.9) * p)} ${f1(50 * p)} ${f1(56 * p)} ${f1((50 + r) * p)}" fill="none" stroke="${T.coral}" stroke-width="${f1(w * p)}" stroke-linecap="round"/>`;
  const waves = kind === 'laut' ? wave(10, 7) + wave(24, 7) + wave(38, 7) : wave(10, 6);
  return svg(px, px, box + waves, `data-b2-sign="${kind}"`);
}
/** a hand with the pointing finger (pointing right) */
function pointHand(px) {
  const p = px / 100, S = '#F0C08F';
  return svg(px, px, `<rect x="${f1(44 * p)}" y="${f1(40 * p)}" width="${f1(48 * p)}" height="${f1(14 * p)}" rx="${f1(7 * p)}" fill="${S}" stroke="${OUT}" stroke-width="${f1(2.6 * p + 0.6)}"/>` +
    `<rect x="${f1(14 * p)}" y="${f1(38 * p)}" width="${f1(42 * p)}" height="${f1(40 * p)}" rx="${f1(12 * p)}" fill="${S}" stroke="${OUT}" stroke-width="${f1(2.6 * p + 0.6)}"/>` +
    [52, 61, 70].map((y) => `<path d="M${f1(44 * p)} ${f1(y * p)} L${f1(58 * p)} ${f1(y * p)}" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}" stroke-linecap="round"/>`).join('') +
    `<rect x="${f1(42 * p)}" y="${f1(41.5 * p)}" width="${f1(10 * p)}" height="${f1(11 * p)}" fill="${S}"/>`, 'data-b2-sign="zeigen"');
}
/** a circular arrow (once more) around a snail-slow «1 2 3» */
function repeatSign(px) {
  const p = px / 100, r = 34 * p, cx = 50 * p, cy = 52 * p;
  const a0 = -0.35 * Math.PI, a1 = 1.45 * Math.PI;
  const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
  return svg(px, px, `<path d="M${f1(x0)} ${f1(y0)} A${f1(r)} ${f1(r)} 0 1 1 ${f1(x1)} ${f1(y1)}" fill="none" stroke="${T.teal}" stroke-width="${f1(7 * p)}" stroke-linecap="round"/>` +
    `<path d="M${f1(x0 - 13 * p)} ${f1(y0 - 9 * p)} L${f1(x0 + 3 * p)} ${f1(y0 + 2 * p)} L${f1(x0 - 14 * p)} ${f1(y0 + 13 * p)}" fill="none" stroke="${T.teal}" stroke-width="${f1(7 * p)}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(9 * p)}" fill="${T.coral}"/>`, 'data-b2-sign="nochmal"');
}
/** «Aa?»: a word card with a question mark */
function wordAsk(px) {
  const p = px / 100;
  return svg(px, px, `<rect x="${f1(6 * p)}" y="${f1(30 * p)}" width="${f1(62 * p)}" height="${f1(40 * p)}" rx="${f1(8 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}"/>` +
    txt(37 * p, 63 * p, 'Aa', 34 * p, OUT) + txt(84 * p, 72 * p, '?', 56 * p, T.coral), 'data-b2-sign="wort"');
}
/** a big «?» (the listener does not understand) */
const askMark = (x, y, size) => txt(x, y, '?', size, T.coral);
/** an eye (open, looking right) */
function eyeSign(px) {
  const p = px / 100;
  return svg(px, px, `<path d="M${f1(8 * p)} ${f1(50 * p)} Q${f1(50 * p)} ${f1(8 * p)} ${f1(92 * p)} ${f1(50 * p)} Q${f1(50 * p)} ${f1(92 * p)} ${f1(8 * p)} ${f1(50 * p)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(4 * p + 0.5)}"/>` +
    `<circle cx="${f1(54 * p)}" cy="${f1(50 * p)}" r="${f1(17 * p)}" fill="${T.teal}" stroke="${OUT}" stroke-width="${f1(2 * p + 0.5)}"/><circle cx="${f1(56 * p)}" cy="${f1(50 * p)}" r="${f1(8 * p)}" fill="${OUT}"/><circle cx="${f1(60 * p)}" cy="${f1(45 * p)}" r="${f1(3 * p)}" fill="#FFFFFF"/>`, 'data-b2-sign="auge"');
}
/** a five-point star; fill: the colour (a white star is to colour in) */
function starPath(cx, cy, R, r) {
  const pts = [];
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r : R; pts.push(f1(cx + rr * Math.cos(a)) + ' ' + f1(cy + rr * Math.sin(a))); }
  return 'M' + pts.join(' L') + ' Z';
}
const starSign = (px, fill = '#F4C542') => svg(px, px, `<path d="${starPath(px / 2, px * 0.53, px * 0.47, px * 0.2)}" fill="${fill}" stroke="${OUT}" stroke-width="${f1(Math.max(1.6, px * 0.04))}" stroke-linejoin="round"/>`, 'data-b2-sign="stern"');
/** a house (where it lives) */
function houseSign(px) {
  const p = px / 100;
  return svg(px, px, `<path d="M${f1(18 * p)} ${f1(46 * p)} L${f1(50 * p)} ${f1(16 * p)} L${f1(82 * p)} ${f1(46 * p)}" fill="${C.codeRed}" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}" stroke-linejoin="round"/>` +
    `<rect x="${f1(26 * p)}" y="${f1(44 * p)}" width="${f1(48 * p)}" height="${f1(42 * p)}" fill="#FFF4DC" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}"/><rect x="${f1(43 * p)}" y="${f1(60 * p)}" width="${f1(14 * p)}" height="${f1(26 * p)}" fill="#8C5A2B" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}"/>`, 'data-b2-sign="haus"');
}
/** a microphone (the one who leads the talk) */
function micSign(px) {
  const p = px / 100;
  return svg(px, px, `<rect x="${f1(36 * p)}" y="${f1(8 * p)}" width="${f1(28 * p)}" height="${f1(46 * p)}" rx="${f1(14 * p)}" fill="#6E7884" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}"/>` +
    [20, 30, 40].map((y) => `<path d="M${f1(40 * p)} ${f1(y * p)} L${f1(60 * p)} ${f1(y * p)}" stroke="#C9CED4" stroke-width="${f1(2.4 * p)}"/>`).join('') +
    `<path d="M${f1(26 * p)} ${f1(40 * p)} Q${f1(26 * p)} ${f1(66 * p)} ${f1(50 * p)} ${f1(66 * p)} Q${f1(74 * p)} ${f1(66 * p)} ${f1(74 * p)} ${f1(40 * p)}" fill="none" stroke="${OUT}" stroke-width="${f1(3.4 * p + 0.5)}" stroke-linecap="round"/>` +
    `<path d="M${f1(50 * p)} ${f1(66 * p)} L${f1(50 * p)} ${f1(84 * p)} M${f1(36 * p)} ${f1(88 * p)} L${f1(64 * p)} ${f1(88 * p)}" stroke="${OUT}" stroke-width="${f1(4 * p + 0.5)}" stroke-linecap="round"/>`, 'data-b2-sign="mikro"');
}
/** a clipboard with three ticked rules (the rule keeper) */
function clipSign(px) {
  const p = px / 100;
  return svg(px, px, `<rect x="${f1(18 * p)}" y="${f1(12 * p)}" width="${f1(64 * p)}" height="${f1(82 * p)}" rx="${f1(6 * p)}" fill="#C9965E" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}"/><rect x="${f1(25 * p)}" y="${f1(22 * p)}" width="${f1(50 * p)}" height="${f1(66 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(1.6 * p + 0.4)}"/>` +
    `<rect x="${f1(38 * p)}" y="${f1(6 * p)}" width="${f1(24 * p)}" height="${f1(12 * p)}" rx="${f1(3 * p)}" fill="#8A929B" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}"/>` +
    [36, 54, 72].map((y) => `<path d="M${f1(30 * p)} ${f1(y * p)} l${f1(5 * p)} ${f1(5 * p)} l${f1(8 * p)} ${f1(-10 * p)}" fill="none" stroke="${C.codeGreen}" stroke-width="${f1(3.4 * p)}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${f1(48 * p)} ${f1(y * p)} L${f1(68 * p)} ${f1(y * p)}" stroke="${T.inkSoft}" stroke-width="${f1(3 * p)}" stroke-linecap="round"/>`).join(''), 'data-b2-sign="regeln"');
}
/** the topic sign: a ball drawn in two speech bubbles (two children talk about the same thing) */
function topicScene(w, h, v = 0) {
  const gy = h - 3, s = Math.min((h * 0.6) / 66, (w * 0.3) / 40);
  const a = SV.child(w * 0.3, gy, s, v, { mood: 'open', look: 1, turn: 1 }), b = SV.child(w * 0.7, gy, s, v + 3, { mood: 'open', look: -1, turn: -1 });
  const bub = (hh, dir) => {
    const bw = w * 0.24, bh = bw * 0.7, cx = Math.max(bw / 2 + 1, Math.min(w - bw / 2 - 1, hh.x + dir * (hh.r * 1.1 + bw / 2))), cy = Math.max(bh / 2 + 1, hh.y - hh.r * 1.6);
    const mx = hh.x + dir * hh.r * 0.6, my = hh.y - hh.r * 0.3;
    return `<path d="M${f1(cx - dir * bw * 0.2)} ${f1(cy + bh * 0.3)} L${f1(mx)} ${f1(my)} L${f1(cx)} ${f1(cy + bh * 0.42)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4" stroke-linejoin="round"/>` +
      `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(bw / 2)}" ry="${f1(bh / 2)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>` + ball(cx, cy, bh * 0.3);
  };
  return svg(w, h, a.svg + b.svg + bub(a.head, -1) + bub(b.head, 1), 'data-b2-scene="thema"');
}
/** a ball (red, two bands) */
const ball = (cx, cy, r) => `<g data-b2-ball="1"><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${C.codeRed}" stroke="${OUT}" stroke-width="1.4"/><path d="M${f1(cx - r)} ${f1(cy)} Q${f1(cx)} ${f1(cy + r * 0.5)} ${f1(cx + r)} ${f1(cy)}" fill="none" stroke="#FFFFFF" stroke-width="${f1(r * 0.25)}"/><path d="M${f1(cx)} ${f1(cy - r)} Q${f1(cx - r * 0.45)} ${f1(cy)} ${f1(cx)} ${f1(cy + r)}" fill="none" stroke="#FFD34D" stroke-width="${f1(r * 0.2)}"/></g>`;

/* ================================================================ two children talking (G2-655) */
/**
 * The talker (left, open mouth) and the listener (right, a big «?» over the head). The talker's bubble is HTML above
 * this drawing: a tail runs from the top edge (at tailX) down to the talker's mouth. Returns { svg, tailX }.
 * own: the listener has an empty bubble of their own (Stufe 3): a tail from the top edge to the listener's mouth.
 */
function talkPair(w, h, v, own = false) {
  const gy = h - 2, s = (h * 0.8) / 66;
  const xl = w * 0.3, xr = w * 0.72;
  const L = SV.child(xl, gy, s, v, { mood: 'open', look: 1, turn: 1 });
  const R = SV.child(xr, gy, s, v + 2, { mood: own ? 'open' : 'calm', look: -1, turn: -1 });
  const hl = L.head, hr = R.head;
  const tail = (x0, hx, hy, dir) => `<path d="M${f1(x0 - 9)} 0 L${f1(hx + dir * hl.r * 0.75)} ${f1(hy + hl.r * 0.3)} L${f1(x0 + 9)} 0 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${f1(x0 - 7.6)} 0 L${f1(x0 + 7.6)} 0" stroke="#FFFFFF" stroke-width="3"/>`;
  let over = tail(xl - hl.r * 0.2, hl.x, hl.y, 1);
  if (own) over += tail(xr + hr.r * 0.4, hr.x, hr.y, -1);
  else over += askMark(hr.x + hr.r * 1.9, hr.y + hr.r * 0.8, hr.r * 2.6);
  return { svg: svg(w, h, L.svg + R.svg + over, `data-b2-scene="pair"`), tailX: xl - hl.r * 0.2, ownX: xr + hr.r * 0.4 };
}

/* ================================================================ colouring marks */
/** a thumb to colour: up, side (mittel) or down */
function thumb(dir, px) {
  const rot = dir === 'hoch' ? 0 : dir === 'mittel' ? -90 : 180;
  const p = px / 100;
  const body = `<g transform="rotate(${rot} ${f1(50 * p)} ${f1(50 * p)})"><rect x="${f1(26 * p)}" y="${f1(44 * p)}" width="${f1(44 * p)}" height="${f1(44 * p)}" rx="${f1(10 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(3.2 * p + 0.5)}"/>` +
    `<path d="M${f1(38 * p)} ${f1(46 * p)} L${f1(38 * p)} ${f1(20 * p)} Q${f1(38 * p)} ${f1(10 * p)} ${f1(47 * p)} ${f1(10 * p)} Q${f1(56 * p)} ${f1(10 * p)} ${f1(55 * p)} ${f1(22 * p)} L${f1(53 * p)} ${f1(44 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(3.2 * p + 0.5)}" stroke-linejoin="round"/>` +
    [58, 70, 80].map((y) => `<path d="M${f1(54 * p)} ${f1(y * p)} L${f1(68 * p)} ${f1(y * p)}" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}" stroke-linecap="round"/>`).join('') +
    `<rect x="${f1(14 * p)}" y="${f1(48 * p)}" width="${f1(12 * p)}" height="${f1(38 * p)}" rx="${f1(3 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}"/></g>`;
  return svg(px, px, body, `data-b2-thumb="${dir}"`);
}

/* ================================================================ Rotkäppchen people */
const RED = '#C9302C';
/** Rotkäppchen: a girl with a red cap and a red cape; o: person options (la, ra, mood, look, turn, hold) */
function rotGirl(x, gy, s, o = {}) {
  const p = K.person({ age: 'child', skin: 's1', hair: 'braids', hairColor: 'blond', top: '#F4E3C3', bottom: 'skirt', bottomColor: '#3F5372', coat: RED, s, x, y: gy, mood: o.mood || 'smile', ...o });
  const h = p.head();
  const cap = `<path data-b2-rotcap="1" d="M${f1(h.x - h.r * 1.08)} ${f1(h.y - h.r * 0.05)} Q${f1(h.x - h.r * 1.12)} ${f1(h.y - h.r * 1.32)} ${f1(h.x)} ${f1(h.y - h.r * 1.3)} Q${f1(h.x + h.r * 1.12)} ${f1(h.y - h.r * 1.32)} ${f1(h.x + h.r * 1.08)} ${f1(h.y - h.r * 0.05)} Q${f1(h.x + h.r * 0.8)} ${f1(h.y - h.r * 0.62)} ${f1(h.x)} ${f1(h.y - h.r * 0.64)} Q${f1(h.x - h.r * 0.8)} ${f1(h.y - h.r * 0.62)} ${f1(h.x - h.r * 1.08)} ${f1(h.y - h.r * 0.05)} Z" fill="${RED}" stroke="${OUT}" stroke-width="1.4" stroke-linejoin="round"/>`;
  return { svg: p.svg + cap, head: h, p };
}
/** the mother (an adult woman, long dark hair, an apron) */
const mother = (x, gy, s, o = {}) => K.person({ age: 'adult', skin: 's2', hair: 'bun', hairColor: 'brown', top: 'teal', bottom: 'dress', bottomColor: 'teal', apron: '#FFFFFF', s, x, y: gy, mood: 'smile', ...o });
/** the grandmother (grey bun, glasses) */
const grandma = (x, gy, s, o = {}) => K.person({ age: 'elder', skin: 's1', hair: 'bun', hairColor: 'grey', top: 'lilac', bottom: 'skirt', bottomColor: 'navy', glasses: true, s, x, y: gy, mood: 'smile', ...o });
/** the hunter (beard, green coat, a green hat with a feather) */
function hunter(x, gy, s, o = {}) {
  const p = K.person({ age: 'adult', skin: 's3', hair: 'short', hairColor: 'dark', top: '#5E7F3A', bottom: 'pants', bottomColor: 'brown', beard: true, s, x, y: gy, mood: o.mood || 'calm', ...o });
  const h = p.head();
  const hat = `<g data-b2-hunterhat="1"><path d="M${f1(h.x - h.r * 1.5)} ${f1(h.y - h.r * 0.55)} L${f1(h.x + h.r * 1.5)} ${f1(h.y - h.r * 0.55)}" stroke="${OUT}" stroke-width="${f1(h.r * 0.34)}" stroke-linecap="round"/><path d="M${f1(h.x - h.r * 1.5)} ${f1(h.y - h.r * 0.55)} L${f1(h.x + h.r * 1.5)} ${f1(h.y - h.r * 0.55)}" stroke="#46612A" stroke-width="${f1(h.r * 0.22)}" stroke-linecap="round"/>` +
    `<path d="M${f1(h.x - h.r * 0.85)} ${f1(h.y - h.r * 0.55)} Q${f1(h.x - h.r * 0.9)} ${f1(h.y - h.r * 1.5)} ${f1(h.x)} ${f1(h.y - h.r * 1.45)} Q${f1(h.x + h.r * 0.9)} ${f1(h.y - h.r * 1.5)} ${f1(h.x + h.r * 0.85)} ${f1(h.y - h.r * 0.55)} Z" fill="#46612A" stroke="${OUT}" stroke-width="1.4"/>` +
    `<path d="M${f1(h.x + h.r * 0.5)} ${f1(h.y - h.r * 0.9)} Q${f1(h.x + h.r * 1.3)} ${f1(h.y - h.r * 2.1)} ${f1(h.x + h.r * 0.9)} ${f1(h.y - h.r * 2.2)}" fill="none" stroke="${C.codeBrown}" stroke-width="${f1(h.r * 0.2)}" stroke-linecap="round"/></g>`;
  return { svg: p.svg + hat, head: h, p };
}
/** a white nightcap with a bobble on a head at (x, y) of radius r (the wolf in the grandmother's bed) */
const nightcap = (x, y, r) => `<g data-b2-nightcap="1"><path d="M${f1(x - r)} ${f1(y)} Q${f1(x - r * 0.6)} ${f1(y - r * 1.4)} ${f1(x + r * 1.3)} ${f1(y - r * 1.2)} Q${f1(x + r * 0.7)} ${f1(y - r * 0.5)} ${f1(x + r)} ${f1(y)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${f1(x - r * 1.05)} ${f1(y)} L${f1(x + r * 1.05)} ${f1(y)}" stroke="#F2B8C6" stroke-width="${f1(r * 0.3)}" stroke-linecap="round"/><circle cx="${f1(x + r * 1.35)}" cy="${f1(y - r * 1.18)}" r="${f1(r * 0.22)}" fill="#F2B8C6" stroke="${OUT}" stroke-width="1.2"/></g>`;
/** «z z z» over a sleeper */
const zzz = (x, y, sz) => `<g data-b2-zzz="1">${[0, 1, 2].map((k) => txt(x + k * sz * 0.7, y - k * sz * 0.7, 'z', sz * (0.8 + k * 0.25), T.teal)).join('')}</g>`;
/** a path through grass, trees left and right, flowers (the wood) */
const tree = (x, gy, h, c) => K.tree(x, gy, h, c);
const flower = (x, y, r, c) => `<g data-b2-flower="1"><path d="M${f1(x)} ${f1(y)} L${f1(x)} ${f1(y + r * 2.6)}" stroke="#4E8A3C" stroke-width="${f1(r * 0.35)}"/>${[0, 1, 2, 3, 4].map((k) => { const a = k * Math.PI * 2 / 5; return `<circle cx="${f1(x + Math.cos(a) * r * 0.8)}" cy="${f1(y + Math.sin(a) * r * 0.8)}" r="${f1(r * 0.6)}" fill="${c}" stroke="${OUT}" stroke-width="1"/>`; }).join('')}<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.45)}" fill="#F4C542" stroke="${OUT}" stroke-width="1"/></g>`;

/* ================================================================ the library plan (G2-663) */
/** the topic signs, drawn in a px box: tiere (a paw), sport (a ball), weltraum (a rocket), maerchen (a crown), wissen (Natur und Wetter: a sun behind a cloud), bilder (an open picture book) */
function topicSign(id, px) {
  const p = px / 100;
  let b = '';
  if (id === 'tiere') b = `<ellipse cx="${f1(50 * p)}" cy="${f1(64 * p)}" rx="${f1(20 * p)}" ry="${f1(17 * p)}" fill="${C.codeBrown}"/>` + [[24, 40], [40, 26], [60, 26], [76, 40]].map(([x, y]) => `<ellipse cx="${f1(x * p)}" cy="${f1(y * p)}" rx="${f1(8 * p)}" ry="${f1(10 * p)}" fill="${C.codeBrown}"/>`).join('');
  if (id === 'sport') b = ball(50 * p, 52 * p, 34 * p);
  if (id === 'weltraum') b = `<g transform="rotate(35 ${f1(50 * p)} ${f1(50 * p)})"><path d="M${f1(50 * p)} ${f1(6 * p)} Q${f1(72 * p)} ${f1(26 * p)} ${f1(66 * p)} ${f1(70 * p)} L${f1(34 * p)} ${f1(70 * p)} Q${f1(28 * p)} ${f1(26 * p)} ${f1(50 * p)} ${f1(6 * p)} Z" fill="#E9EDF2" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}"/><circle cx="${f1(50 * p)}" cy="${f1(36 * p)}" r="${f1(9 * p)}" fill="${C.codeBlue}" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}"/><path d="M${f1(34 * p)} ${f1(56 * p)} L${f1(20 * p)} ${f1(76 * p)} L${f1(36 * p)} ${f1(70 * p)} Z M${f1(66 * p)} ${f1(56 * p)} L${f1(80 * p)} ${f1(76 * p)} L${f1(64 * p)} ${f1(70 * p)} Z" fill="${C.codeRed}" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}"/><path d="M${f1(40 * p)} ${f1(72 * p)} Q${f1(50 * p)} ${f1(98 * p)} ${f1(60 * p)} ${f1(72 * p)} Z" fill="${T.coral}"/></g>`;
  if (id === 'maerchen') b = `<path d="M${f1(14 * p)} ${f1(76 * p)} L${f1(10 * p)} ${f1(30 * p)} L${f1(32 * p)} ${f1(52 * p)} L${f1(50 * p)} ${f1(20 * p)} L${f1(68 * p)} ${f1(52 * p)} L${f1(90 * p)} ${f1(30 * p)} L${f1(86 * p)} ${f1(76 * p)} Z" fill="#F4C542" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}" stroke-linejoin="round"/>` + [[10, 30], [50, 20], [90, 30]].map(([x, y]) => `<circle cx="${f1(x * p)}" cy="${f1(y * p)}" r="${f1(5 * p)}" fill="${C.codeRed}" stroke="${OUT}" stroke-width="${f1(1.6 * p + 0.3)}"/>`).join('');
  if (id === 'wissen') b = K.sun(38 * p, 36 * p, 16 * p) + ((cl) => cl.map(([x, y, rx, ry]) => `<ellipse cx="${f1(x * p)}" cy="${f1(y * p)}" rx="${f1(rx * p)}" ry="${f1(ry * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(6 * p + 1)}"/>`).join('') + cl.map(([x, y, rx, ry]) => `<ellipse cx="${f1(x * p)}" cy="${f1(y * p)}" rx="${f1(rx * p)}" ry="${f1(ry * p)}" fill="#FFFFFF"/>`).join(''))([[40, 66, 20, 15], [60, 58, 22, 19], [78, 68, 16, 13]]);
  if (id === 'bilder') b = `<path d="M${f1(50 * p)} ${f1(26 * p)} Q${f1(30 * p)} ${f1(18 * p)} ${f1(8 * p)} ${f1(24 * p)} L${f1(8 * p)} ${f1(80 * p)} Q${f1(30 * p)} ${f1(74 * p)} ${f1(50 * p)} ${f1(82 * p)} Q${f1(70 * p)} ${f1(74 * p)} ${f1(92 * p)} ${f1(80 * p)} L${f1(92 * p)} ${f1(24 * p)} Q${f1(70 * p)} ${f1(18 * p)} ${f1(50 * p)} ${f1(26 * p)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}"/><path d="M${f1(50 * p)} ${f1(26 * p)} L${f1(50 * p)} ${f1(82 * p)}" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}"/>` +
    K.sun(28 * p, 42 * p, 7 * p) + `<path d="M${f1(16 * p)} ${f1(68 * p)} L${f1(28 * p)} ${f1(54 * p)} L${f1(42 * p)} ${f1(68 * p)} Z" fill="${C.codeGreen}"/><circle cx="${f1(71 * p)}" cy="${f1(52 * p)}" r="${f1(11 * p)}" fill="${C.codeRed}"/>`;
  return svg(px, px, b, `data-b2-topic="${id}"`);
}
/** the shelves of the plan: six places (x, y, w, h, the side the sign sits on) in a w x h room */
function planSpots(w, h) {
  const sw = w * 0.27, sh = h * 0.2;
  return [
    { x: w * 0.04, y: h * 0.06, w: sw, h: sh },
    { x: w * 0.365, y: h * 0.06, w: sw, h: sh },
    { x: w * 0.69, y: h * 0.06, w: sw, h: sh },
    { x: w * 0.04, y: h * 0.44, w: sw, h: sh },
    { x: w * 0.365, y: h * 0.44, w: sw, h: sh },
    { x: w * 0.69, y: h * 0.44, w: sw, h: sh },
  ];
}
/** the room: walls, the door, the counter (Ausleihe) and the reading corner; the shelves are drawn by the page (HTML) */
function planRoom(w, h) {
  const books = (x, y, ww, hh) => { let s = ''; const n = Math.floor(ww / 9); const cols = [C.codeRed, C.codeBlue, C.codeYellow, C.codeGreen, C.codePurple, C.codeOrange]; for (let i = 0; i < n; i++) s += `<rect x="${f1(x + 3 + i * 9)}" y="${f1(y + 3 + (i % 3))}" width="7" height="${f1(hh - 6 - (i % 3))}" fill="${cols[i % 6]}" stroke="${OUT}" stroke-width="0.8"/>`; return s; };
  let b = `<rect x="2" y="2" width="${f1(w - 4)}" height="${f1(h - 4)}" rx="6" fill="#FBF6EC" stroke="${OUT}" stroke-width="3"/>`;
  for (const s of planSpots(w, h)) b += `<rect x="${f1(s.x)}" y="${f1(s.y + s.h * 0.55)}" width="${f1(s.w)}" height="${f1(s.h * 0.45)}" fill="#C9965E" stroke="${OUT}" stroke-width="1.6"/>` + books(s.x, s.y + s.h * 0.55, s.w, s.h * 0.45);
  // the door (bottom left), the counter (bottom right), the reading corner (bottom middle: a rug and cushions)
  b += `<path d="M${f1(w * 0.08)} ${f1(h - 2)} L${f1(w * 0.2)} ${f1(h - 2)}" stroke="#FBF6EC" stroke-width="6"/><path d="M${f1(w * 0.08)} ${f1(h - 2)} A${f1(w * 0.12)} ${f1(w * 0.12)} 0 0 1 ${f1(w * 0.2)} ${f1(h - 2 - w * 0.12)}" fill="none" stroke="${T.inkSoft}" stroke-width="1.6" stroke-dasharray="4 3"/>`;
  b += `<rect x="${f1(w * 0.7)}" y="${f1(h * 0.8)}" width="${f1(w * 0.24)}" height="${f1(h * 0.13)}" rx="4" fill="#9AC7BF" stroke="${OUT}" stroke-width="1.6"/>`;
  b += `<ellipse cx="${f1(w * 0.5)}" cy="${f1(h * 0.84)}" rx="${f1(w * 0.12)}" ry="${f1(h * 0.08)}" fill="#F7C9B6" stroke="${OUT}" stroke-width="1.4"/>` + [[-0.08, 0], [0, -0.03], [0.08, 0]].map(([dx, dy]) => `<circle cx="${f1(w * (0.5 + dx))}" cy="${f1(h * (0.84 + dy))}" r="${f1(h * 0.03)}" fill="${[C.codeYellow, C.codeBlue, C.codeGreen][Math.round((dx + 0.08) / 0.08)]}" stroke="${OUT}" stroke-width="1"/>`).join('');
  return svg(w, h, b, 'data-b2-plan="1"');
}

/* ================================================================ the learning stairs (G2-675) */
/** four steps rising to the right; returns { svg, steps: [{x,y,w,h}] } (the box of each step's tread, for the labels) */
function stairs(w, h) {
  const n = 4, sw = w / n, sh = h / (n + 0.6);
  let b = '';
  const steps = [];
  for (let i = 0; i < n; i++) {
    const x = i * sw, top = h - (i + 1) * sh;
    b += `<rect x="${f1(x + 1)}" y="${f1(top)}" width="${f1(sw - 2)}" height="${f1(h - top - 1)}" fill="${['#DDEBE8', '#C9E2DC', '#B3D8D0', '#9CCDC3'][i]}" stroke="${OUT}" stroke-width="1.6"/>`;
    steps.push({ x, y: top, w: sw, h: sh });
  }
  // a flag on the top step
  const fx = w - sw * 0.25, fy = h - n * sh;
  b += `<path d="M${f1(fx)} ${f1(fy)} L${f1(fx)} ${f1(fy - sh * 0.55)}" stroke="${OUT}" stroke-width="2"/><path d="M${f1(fx)} ${f1(fy - sh * 0.55)} L${f1(fx - sw * 0.28)} ${f1(fy - sh * 0.42)} L${f1(fx)} ${f1(fy - sh * 0.3)} Z" fill="${T.coral}" stroke="${OUT}" stroke-width="1.2"/>`;
  return { svg: svg(w, h, b, 'data-b2-stairs="1"'), steps };
}

/* ================================================================ invitation, letter, revising signs */
/** a balloon (what is celebrated) */
function balloonSign(px) {
  const p = px / 100;
  return svg(px, px, `<path d="M${f1(50 * p)} ${f1(66 * p)} Q${f1(46 * p)} ${f1(80 * p)} ${f1(54 * p)} ${f1(94 * p)}" fill="none" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}"/><ellipse cx="${f1(50 * p)}" cy="${f1(36 * p)}" rx="${f1(26 * p)}" ry="${f1(31 * p)}" fill="${C.codePink}" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}"/><path d="M${f1(45 * p)} ${f1(67 * p)} L${f1(55 * p)} ${f1(67 * p)} L${f1(50 * p)} ${f1(73 * p)} Z" fill="${C.codePink}" stroke="${OUT}" stroke-width="${f1(1.6 * p + 0.4)}"/><ellipse cx="${f1(41 * p)}" cy="${f1(24 * p)}" rx="${f1(6 * p)}" ry="${f1(9 * p)}" fill="#FFFFFF" opacity="0.6"/>`, 'data-b2-sign="wozu"');
}
/** a wrapped present with a bow (Wozu? the party): a box, not a teardrop, so it never looks like the map pin of «Wo?» */
function giftSign(px) {
  const p = px / 100, sw = f1(3 * p + 0.5);
  return svg(px, px, `<rect x="${f1(14 * p)}" y="${f1(42 * p)}" width="${f1(72 * p)}" height="${f1(50 * p)}" rx="${f1(4 * p)}" fill="${C.codePink}" stroke="${OUT}" stroke-width="${sw}"/>` +
    `<rect x="${f1(8 * p)}" y="${f1(28 * p)}" width="${f1(84 * p)}" height="${f1(16 * p)}" rx="${f1(3 * p)}" fill="${C.codePink}" stroke="${OUT}" stroke-width="${sw}"/>` +
    `<rect x="${f1(43 * p)}" y="${f1(28 * p)}" width="${f1(14 * p)}" height="${f1(64 * p)}" fill="#F4C542" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}"/>` +
    `<path d="M${f1(50 * p)} ${f1(28 * p)} C${f1(36 * p)} ${f1(4 * p)} ${f1(16 * p)} ${f1(14 * p)} ${f1(30 * p)} ${f1(26 * p)} Z M${f1(50 * p)} ${f1(28 * p)} C${f1(64 * p)} ${f1(4 * p)} ${f1(84 * p)} ${f1(14 * p)} ${f1(70 * p)} ${f1(26 * p)} Z" fill="#F4C542" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}" stroke-linejoin="round"/>`, 'data-b2-gift="1"');
}
/** a clock face showing three o'clock (when) */
function clockSign(px) {
  const p = px / 100;
  return svg(px, px, `<circle cx="${f1(50 * p)}" cy="${f1(50 * p)}" r="${f1(42 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(4 * p + 0.5)}"/>` + Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<path d="M${f1(50 * p + Math.cos(a) * 34 * p)} ${f1(50 * p + Math.sin(a) * 34 * p)} L${f1(50 * p + Math.cos(a) * 39 * p)} ${f1(50 * p + Math.sin(a) * 39 * p)}" stroke="${OUT}" stroke-width="${f1(2 * p + 0.3)}"/>`; }).join('') +
    `<path d="M${f1(50 * p)} ${f1(50 * p)} L${f1(50 * p)} ${f1(20 * p)} M${f1(50 * p)} ${f1(50 * p)} L${f1(72 * p)} ${f1(50 * p)}" stroke="${OUT}" stroke-width="${f1(5 * p)}" stroke-linecap="round"/><circle cx="${f1(50 * p)}" cy="${f1(50 * p)}" r="${f1(4 * p)}" fill="${T.coral}"/>`, 'data-b2-sign="wann"');
}
/** a bag (what to bring) */
function bagSign(px) {
  const p = px / 100;
  return svg(px, px, `<path d="M${f1(34 * p)} ${f1(38 * p)} Q${f1(34 * p)} ${f1(12 * p)} ${f1(50 * p)} ${f1(12 * p)} Q${f1(66 * p)} ${f1(12 * p)} ${f1(66 * p)} ${f1(38 * p)}" fill="none" stroke="${OUT}" stroke-width="${f1(5 * p)}" stroke-linecap="round"/><path d="M${f1(18 * p)} ${f1(34 * p)} L${f1(82 * p)} ${f1(34 * p)} L${f1(88 * p)} ${f1(90 * p)} L${f1(12 * p)} ${f1(90 * p)} Z" fill="${C.codeOrange}" stroke="${OUT}" stroke-width="${f1(3.4 * p + 0.5)}" stroke-linejoin="round"/>`, 'data-b2-sign="was"');
}
/** an exclamation mark (what happened) */
const bangSign = (px) => svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.44)}" fill="#FFF1C9" stroke="${OUT}" stroke-width="${f1(Math.max(1.6, px * 0.04))}"/>` + `<path d="M${f1(px / 2)} ${f1(px * 0.2)} L${f1(px / 2)} ${f1(px * 0.56)}" stroke="${C.codeRed}" stroke-width="${f1(px * 0.13)}" stroke-linecap="round"/><circle cx="${f1(px / 2)}" cy="${f1(px * 0.76)}" r="${f1(px * 0.075)}" fill="${C.codeRed}"/>`, 'data-b2-sign="passiert"');
/** a heart (how I felt) */
const heartSign = (px) => svg(px, px, `<path d="M${f1(px * 0.5)} ${f1(px * 0.88)} C${f1(px * 0.12)} ${f1(px * 0.62)} ${f1(px * 0.04)} ${f1(px * 0.38)} ${f1(px * 0.18)} ${f1(px * 0.22)} C${f1(px * 0.3)} ${f1(px * 0.08)} ${f1(px * 0.46)} ${f1(px * 0.14)} ${f1(px * 0.5)} ${f1(px * 0.3)} C${f1(px * 0.54)} ${f1(px * 0.14)} ${f1(px * 0.7)} ${f1(px * 0.08)} ${f1(px * 0.82)} ${f1(px * 0.22)} C${f1(px * 0.96)} ${f1(px * 0.38)} ${f1(px * 0.88)} ${f1(px * 0.62)} ${f1(px * 0.5)} ${f1(px * 0.88)} Z" fill="${C.codeRed}" stroke="${OUT}" stroke-width="${f1(Math.max(1.6, px * 0.04))}"/>`, 'data-b2-sign="gefuehl"');
/** the revising signs: fehlt (a puzzle with a piece missing), gleich (three lines beginning with the same red block),
 *  reihe (1 -> 2 -> 3), schluss (a finishing flag) */
function reviseSign(id, px) {
  const p = px / 100;
  let b = '';
  if (id === 'fehlt') b = `<rect x="${f1(10 * p)}" y="${f1(20 * p)}" width="${f1(80 * p)}" height="${f1(60 * p)}" rx="${f1(6 * p)}" fill="#BFE0D9" stroke="${OUT}" stroke-width="${f1(3 * p + 0.5)}"/><rect x="${f1(50 * p)}" y="${f1(20 * p)}" width="${f1(40 * p)}" height="${f1(30 * p)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="${f1(2.4 * p + 0.4)}" stroke-dasharray="${f1(5 * p)} ${f1(4 * p)}"/>` + txt(70 * p, 44 * p, '?', 30 * p, T.coral);
  if (id === 'gleich') b = [22, 50, 78].map((y) => `<rect x="${f1(8 * p)}" y="${f1((y - 8) * p)}" width="${f1(22 * p)}" height="${f1(16 * p)}" rx="${f1(3 * p)}" fill="${T.coral}" stroke="${OUT}" stroke-width="${f1(1.6 * p + 0.4)}"/><path d="M${f1(36 * p)} ${f1(y * p)} L${f1(92 * p)} ${f1(y * p)}" stroke="${T.inkSoft}" stroke-width="${f1(5 * p)}" stroke-linecap="round"/>`).join('');
  if (id === 'reihe') b = txt(14 * p, 64 * p, '1', 38 * p, T.teal) + txt(50 * p, 64 * p, '2', 38 * p, T.teal) + txt(86 * p, 64 * p, '3', 38 * p, T.teal) + [24, 60].map((x) => `<path d="M${f1(x * p)} ${f1(52 * p)} L${f1((x + 14) * p)} ${f1(52 * p)} M${f1((x + 9) * p)} ${f1(46 * p)} L${f1((x + 14) * p)} ${f1(52 * p)} L${f1((x + 9) * p)} ${f1(58 * p)}" fill="none" stroke="${T.coral}" stroke-width="${f1(3 * p)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  if (id === 'schluss') b = `<path d="M${f1(24 * p)} ${f1(94 * p)} L${f1(24 * p)} ${f1(8 * p)}" stroke="${OUT}" stroke-width="${f1(4 * p)}" stroke-linecap="round"/>` + [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${f1((26 + c * 15) * p)}" y="${f1((10 + r * 11) * p)}" width="${f1(15 * p)}" height="${f1(11 * p)}" fill="${(r + c) % 2 ? '#FFFFFF' : OUT}"/>`).join('')).join('') + `<rect x="${f1(26 * p)}" y="${f1(10 * p)}" width="${f1(60 * p)}" height="${f1(44 * p)}" fill="none" stroke="${OUT}" stroke-width="${f1(2 * p + 0.4)}"/>`;
  return svg(px, px, b, `data-b2-sign="${id}"`);
}

/* ================================================================ the memory poem: a small draw box mark */
/** an arrow from (x0,y0) to (x1,y1) with a head that ends ON the target point */
function arrow(x0, y0, x1, y1, c = T.coral, w = 2.6) {
  const a = Math.atan2(y1 - y0, x1 - x0), hl = 10;
  return `<g data-b2-arrow="1"><path d="M${f1(x0)} ${f1(y0)} L${f1(x1 - Math.cos(a) * 3)} ${f1(y1 - Math.sin(a) * 3)}" stroke="${c}" stroke-width="${f1(w)}" stroke-linecap="round"/><path d="M${f1(x1)} ${f1(y1)} L${f1(x1 - Math.cos(a - 0.45) * hl)} ${f1(y1 - Math.sin(a - 0.45) * hl)} L${f1(x1 - Math.cos(a + 0.45) * hl)} ${f1(y1 - Math.sin(a + 0.45) * hl)} Z" fill="${c}" data-b2-head="${f1(x1)},${f1(y1)}"/></g>`;
}

module.exports = { svg, f1, OUT, RED, speaker, pointHand, repeatSign, wordAsk, askMark, eyeSign, starSign, starPath, houseSign, micSign, clipSign, topicScene, ball, talkPair, thumb, rotGirl, mother, grandma, hunter, nightcap, zzz, tree, flower, topicSign, planSpots, planRoom, stairs, balloonSign, giftSign, clockSign, bagSign, bangSign, heartSign, reviseSign, arrow, txt };
