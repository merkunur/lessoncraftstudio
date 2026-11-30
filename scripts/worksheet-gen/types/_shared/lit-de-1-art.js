/**
 * lit-de-1-art.js — the drawings of the Batch DE-1 talk, listening and portrait pages (Daily Teaching System Stage F-3,
 * 2026-11-29): children in a Sitzkreis (seated on low stools, the figure set of dk-social-k-art.js person(), which is not
 * edited), speech bubbles (talking, shouting, quiet), an hourglass for "waiting", the traffic light a child colours, the
 * outline of a child for the language portrait, a face with a hand and a paper strip before the mouth, and the people of
 * the picture-book cinema. Pure functions returning SVG; nothing reads a picture or the cache while the module loads.
 * Every drawing is an svg marked data-lcs-prim="sk-art" (the governed figure palette of dk-social-k-art.js).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const K = require('./dk-social-k-art.js');
const T = TOK.color;
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const OUT = K.OUT;
const RED = K.CLOTH.red, YELLOW = K.CLOTH.yellow, GREEN = K.CLOTH.green, BLUE = K.CLOTH.sky, CORAL = K.CLOTH.coral;
const svg = (w, h, body, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 ${f1(w)} ${f1(h)}" style="display:block;overflow:visible" data-lcs-prim="sk-art"${attrs ? ' ' + attrs : ''}>${body}</svg>`;

/** a child seated on a low stool, front view: feet on the ground line gy; returns { svg, head, s } */
const LOOKS = [
  { skin: 's2', hair: 'pony', hairColor: 'brown', top: 'teal', bottomColor: 'denim' },
  { skin: 's4', hair: 'short', hairColor: 'black', top: 'coral', bottomColor: 'navy' },
  { skin: 's1', hair: 'braids', hairColor: 'blond', top: 'purple', bottomColor: 'denim' },
  { skin: 's5', hair: 'curly', hairColor: 'black', top: 'yellow', bottomColor: 'khaki' },
  { skin: 's3', hair: 'spiky', hairColor: 'dark', top: 'green', bottomColor: 'denim' },
  { skin: 's6', hair: 'puffs', hairColor: 'black', top: 'pink', bottomColor: 'navy' },
];
function seated(x, gy, s, look, o = {}) {
  const L = LOOKS[look % LOOKS.length];
  const liftU = 12;                                  // the feet of a sitting child are 12 units above where they stand
  const y = gy - 0 + liftU * s;
  const p = { age: 'child', ...L, bottom: 'pants', s, x, y, mood: o.mood || 'calm',
    ll: [-2, 5, -3.5, 14], rl: [2, 5, 3.5, 14],
    la: o.la || [-3, 9, -2.5, 16], ra: o.ra || [3, 9, 2.5, 16],
    ...(o.look ? { look: o.look } : {}), ...(o.turn ? { turn: o.turn } : {}), ...(o.back ? { back: true } : {}) };
  // the stool behind: a seat at hip height and two legs to the ground
  const hipY = y - 26 * s, sw = 13 * s;
  const stool = `<rect x="${f1(x - sw)}" y="${f1(hipY - 1 * s)}" width="${f1(2 * sw)}" height="${f1(4 * s)}" rx="${f1(1.5 * s)}" fill="#C9A66B" stroke="${OUT}" stroke-width="1.1"/>` +
    [-1, 1].map((d) => `<rect x="${f1(x + d * sw * 0.8 - 1.5 * s)}" y="${f1(hipY + 3 * s)}" width="${f1(3 * s)}" height="${f1(gy - hipY - 3 * s)}" fill="#A9864B" stroke="${OUT}" stroke-width="1"/>`).join('');
  const pr = K.person(p);
  return { svg: stool + pr.svg, head: pr.head(), s };
}
/** a speech bubble over (hx, hy): talk = three wavy lines, quiet = small with two short lines, shout = a jagged burst */
function bubble(hx, hy, size, kind, maxX = Infinity, o = {}) {
  const w = kind === 'quiet' ? size * 0.7 : size, h = w * 0.62;
  // the bubble stays inside the picture (maxX): it slides left, its tail still points at the mouth. o.beside (a low rule
  // card, 2026-11-30): the bubble sits up and to the side of the head, not over it, so the children need not shrink
  const cx = Math.min(hx + w * (o.beside ? 0.62 : 0.35), maxX - w * 0.6), cy = hy - h * (o.beside ? BESIDE_RISE : 0.95);
  if (kind === 'shout') {
    let pts = '';
    for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2, r = k % 2 ? 0.62 : 1; pts += `${f1(cx + Math.cos(a) * w * 0.56 * r)},${f1(cy + Math.sin(a) * h * 0.62 * r)} `; }
    const lines = [-1, 0, 1].map((k) => `<path d="M${f1(cx - w * 0.22)} ${f1(cy + k * h * 0.2)} L${f1(cx + w * 0.22)} ${f1(cy + k * h * 0.2)}" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/>`).join('');
    return `<g data-ld-bubble="shout"><polygon points="${pts.trim()}" fill="#FFFFFF" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round"/>${lines}<path d="M${f1(hx + 2)} ${f1(hy - 3)} L${f1(cx - w * 0.1)} ${f1(cy + h * 0.3)} L${f1(cx + w * 0.05)} ${f1(cy + h * 0.35)} Z" fill="#FFFFFF" stroke="${RED}" stroke-width="2"/></g>`;
  }
  const tail = `<path d="M${f1(cx - w * 0.12)} ${f1(cy + h * 0.42)} L${f1(hx + 2)} ${f1(hy - 2)} L${f1(cx + w * 0.06)} ${f1(cy + h * 0.46)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const n = kind === 'quiet' ? 2 : 3, lw = kind === 'quiet' ? 0.26 : 0.32;
  const lines = Array.from({ length: n }, (_, k) => { const yy = cy + (k - (n - 1) / 2) * h * 0.22; const x0 = cx - w * lw, x1 = cx + w * lw; return `<path d="M${f1(x0)} ${f1(yy)} q${f1((x1 - x0) / 4)} ${f1(-h * 0.07)} ${f1((x1 - x0) / 2)} 0 t${f1((x1 - x0) / 2)} 0" fill="none" stroke="${OUT}" stroke-width="${kind === 'quiet' ? 1.2 : 1.8}" stroke-linecap="round"/>`; }).join('');
  return `<g data-ld-bubble="${kind}">${tail}<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(w / 2)}" ry="${f1(h / 2)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6"/>${tail.replace('stroke="' + OUT + '"', 'stroke="none"')}${lines}</g>`;
}
/** how high a bubble over (hx, hy) reaches (its top edge) */
function bubbleTop(hy, size, kind, o = {}) { const w = kind === 'quiet' ? size * 0.7 : size, h = w * 0.62; return hy - h * (o.beside ? BESIDE_RISE : 0.95) - h * (kind === 'shout' ? 0.62 : 0.5) - 2; }
const BESIDE_RISE = 0.45;
/** a small hourglass (waiting) */
function hourglass(x, y, sz) {
  return `<g data-ld-hourglass="1"><path d="M${f1(x - sz * 0.4)} ${f1(y - sz * 0.5)} L${f1(x + sz * 0.4)} ${f1(y - sz * 0.5)} L${f1(x)} ${f1(y)} L${f1(x + sz * 0.4)} ${f1(y + sz * 0.5)} L${f1(x - sz * 0.4)} ${f1(y + sz * 0.5)} L${f1(x)} ${f1(y)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/><path d="M${f1(x - sz * 0.22)} ${f1(y + sz * 0.42)} L${f1(x + sz * 0.22)} ${f1(y + sz * 0.42)} L${f1(x)} ${f1(y + sz * 0.15)} Z" fill="${YELLOW}"/></g>`;
}
const RAISED_R = [4, -8, 6, -19];   // a hand up (child units, from the shoulder)
/**
 * A talk scene in w x h. Rule cards (three children): melden, zuhoeren, ausreden, leise. Judge pictures (two children,
 * the LEFT one speaking or listening, the RIGHT one judged): hand, look, quiet (keeps a rule); interrupt, away, shout
 * (breaks one). `v` varies who sits where (the looks of the children).
 */
function talkScene(kind, w, h, v = 0) {
  const three = ['melden', 'zuhoeren', 'ausreden', 'leise'].includes(kind);
  // the children leave the top of the picture to the bubbles: they shrink until every bubble lies inside the picture
  const gy = h - 4;
  let s = three ? (h - 14) / 62 : (h * 0.6) / 62;
  // a LOW rule card (levels 2 and 3 of G1-679: the card also holds the word to trace and the traffic light; 2026-11-30, a
  // German teacher: on level 3 the children of zuhören, ausreden lassen and leise sprechen were drawn at 38-66 % of the
  // melden children) shrinks its BUBBLE first, down to BZ_MIN of its size, and only then the children. A high card
  // (level 1) and the judge pictures keep the drawing they were published with.
  const low = three && h < 150, BZ_MIN = 0.6;
  let bz = 1;
  for (let tries = 0; ; tries++) {
  const tops = [];
  const xs = three ? [w * 0.18, w * 0.5, w * 0.82] : [w * 0.28, w * 0.72];
  const kids = [];
  let over = '';
  const L = (i) => (v + i * 2) % LOOKS.length;
  const bo = low ? { beside: true } : {};
  // beside the head, the bubble must also stay clear of the NEXT child's head (it is the speaker's, no one else's)
  const clears = [];
  const B = (k, sz, kd, maxX) => {
    const hx = kids[k].head.x + kids[k].head.r * 0.8, hy = kids[k].head.y - kids[k].head.r * 0.6;
    tops.push(bubbleTop(hy, sz, kd, bo));
    if (low && kids[k + 1]) { const wb = kd === 'quiet' ? sz * 0.7 : sz, right = Math.min(hx + wb * 0.62, maxX - wb * 0.6) + wb / 2, nb = kids[k + 1].head; clears.push(nb.x - nb.r * 1.45 - 2 - right); }
    return bubble(hx, hy, sz, kd, maxX, bo);
  };
  if (kind === 'melden') {
    kids.push(seated(xs[0], gy, s, L(0), { look: 1 }), seated(xs[1], gy, s, L(1), { ra: RAISED_R, mood: 'smile' }), seated(xs[2], gy, s, L(2), { look: -1 }));
  } else if (kind === 'zuhoeren') {
    kids.push(seated(xs[0], gy, s, L(0), { mood: 'open' }), seated(xs[1], gy, s, L(1), { look: -1, turn: -1 }), seated(xs[2], gy, s, L(2), { look: -1, turn: -1 }));
    over = B(0, w * 0.26 * bz, 'talk', w - 3);
  } else if (kind === 'ausreden') {
    kids.push(seated(xs[0], gy, s, L(0), { mood: 'open' }), seated(xs[1], gy, s, L(1), { look: -1, turn: -1, mood: 'calm' }), seated(xs[2], gy, s, L(2), { look: -1 }));
    over = B(0, w * 0.26 * bz, 'talk', w - 3) + hourglass(kids[1].head.x + kids[1].head.r * 1.6, kids[1].head.y - kids[1].head.r * 1.4, kids[1].head.r * 1.3);
    tops.push(kids[1].head.y - kids[1].head.r * 1.4 - kids[1].head.r * 0.65 - 2);
  } else if (kind === 'leise') {
    kids.push(seated(xs[0], gy, s, L(0), { look: 1, turn: 1 }), seated(xs[1], gy, s, L(1), { mood: 'open' }), seated(xs[2], gy, s, L(2), { look: -1, turn: -1 }));
    over = B(1, w * 0.26 * bz, 'quiet', w - 3);
  } else {
    // judge: left child, right child
    const left = { hand: { mood: 'smile', look: 1, turn: 1 }, look: { mood: 'open' }, quiet: { look: 1, turn: 1 }, interrupt: { mood: 'open' }, away: { mood: 'open' }, shout: { look: 1, turn: 1 } }[kind];
    const right = { hand: { ra: RAISED_R, look: -1, turn: -1, mood: 'calm' }, look: { look: -1, turn: -1, mood: 'calm' }, quiet: { mood: 'open' }, interrupt: { mood: 'open', look: -1 }, away: { back: true }, shout: { mood: 'open' } }[kind];
    if (!left) throw new Error('lit-de-1-art: no talk scene ' + kind);
    kids.push(seated(xs[0], gy, s, L(0), left), seated(xs[1], gy, s, L(1), right));
    const hb = (k, sz, b) => B(k, sz, b, w - 3);
    // hand: the left child has finished (no bubble) and the right child puts its hand up to speak next
    if (['look', 'interrupt', 'away'].includes(kind)) over += hb(0, w * 0.3, 'talk');
    if (kind === 'interrupt') over += hb(1, w * 0.3, 'talk');
    if (kind === 'quiet') over += hb(1, w * 0.32, 'quiet');
    if (kind === 'shout') over += hb(1, w * 0.3, 'shout');
  }
  if (!tops.length || (Math.min(...tops) >= 0 && !clears.some((c) => c < 0)) || tries > (low ? 90 : 30)) return svg(w, h, kids.map((k) => k.svg).join('') + over, `data-ld-scene="${kind}"`);
  if (low && bz * 0.95 >= BZ_MIN) bz *= 0.95; else s *= 0.95;
  }
}
/** a traffic light to colour: three empty circles with a red, a yellow and a green rim (top to bottom) */
function ampel(w, h) {
  const r = Math.min(w * 0.36, h * 0.13);
  const body = `<rect x="${f1(w / 2 - r * 1.5)}" y="1" width="${f1(r * 3)}" height="${f1(h - 2)}" rx="${f1(r * 0.8)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/>`;
  const cs = [RED, YELLOW, GREEN].map((c, k) => `<circle cx="${f1(w / 2)}" cy="${f1(h * (0.2 + k * 0.3))}" r="${f1(r)}" fill="#FFFFFF" stroke="${c}" stroke-width="3.2" data-ld-light="${['rot', 'gelb', 'gruen'][k]}"/>`).join('');
  return svg(w, h, body + cs, 'data-ld-ampel="1"');
}
/** the outline of a child (head, body, arms, legs) with a heart drawn thin in the chest: the language portrait */
function bodyOutline(w, h) {
  const cx = w / 2, u = h / 100;
  const head = `<ellipse cx="${f1(cx)}" cy="${f1(12 * u)}" rx="${f1(9.5 * u)}" ry="${f1(10.5 * u)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="3"/>`;
  const body = `<path d="M${f1(cx - 5 * u)} ${f1(21.5 * u)} L${f1(cx - 5 * u)} ${f1(25 * u)} Q${f1(cx - 16 * u)} ${f1(26 * u)} ${f1(cx - 19 * u)} ${f1(30 * u)} L${f1(cx - 31 * u)} ${f1(52 * u)} Q${f1(cx - 33 * u)} ${f1(56 * u)} ${f1(cx - 28 * u)} ${f1(57 * u)} L${f1(cx - 17 * u)} ${f1(40 * u)} L${f1(cx - 16 * u)} ${f1(60 * u)} L${f1(cx - 15 * u)} ${f1(95 * u)} Q${f1(cx - 14 * u)} ${f1(99 * u)} ${f1(cx - 8 * u)} ${f1(99 * u)} L${f1(cx - 3 * u)} ${f1(99 * u)} L${f1(cx - 2 * u)} ${f1(64 * u)} L${f1(cx + 2 * u)} ${f1(64 * u)} L${f1(cx + 3 * u)} ${f1(99 * u)} L${f1(cx + 8 * u)} ${f1(99 * u)} Q${f1(cx + 14 * u)} ${f1(99 * u)} ${f1(cx + 15 * u)} ${f1(95 * u)} L${f1(cx + 16 * u)} ${f1(60 * u)} L${f1(cx + 17 * u)} ${f1(40 * u)} L${f1(cx + 28 * u)} ${f1(57 * u)} Q${f1(cx + 33 * u)} ${f1(56 * u)} ${f1(cx + 31 * u)} ${f1(52 * u)} L${f1(cx + 19 * u)} ${f1(30 * u)} Q${f1(cx + 16 * u)} ${f1(26 * u)} ${f1(cx + 5 * u)} ${f1(25 * u)} L${f1(cx + 5 * u)} ${f1(21.5 * u)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`;
  const hx = cx - 5 * u, hy = 33 * u, hs = 5 * u;
  const heart = `<path d="M${f1(hx)} ${f1(hy + hs * 0.9)} C${f1(hx - hs * 1.4)} ${f1(hy)} ${f1(hx - hs * 0.7)} ${f1(hy - hs * 0.9)} ${f1(hx)} ${f1(hy - hs * 0.3)} C${f1(hx + hs * 0.7)} ${f1(hy - hs * 0.9)} ${f1(hx + hs * 1.4)} ${f1(hy)} ${f1(hx)} ${f1(hy + hs * 0.9)} Z" fill="none" stroke="${T.grid}" stroke-width="1.6" stroke-dasharray="4 3" data-ld-heart="1"/>`;
  return svg(w, h, body + head + heart, 'data-ld-body="1"');
}
/** a face with a hand before the mouth holding a paper strip: flutter (p, t, k) or still (b, d, g) */
function mouthStrip(w, h, flutter) {
  const cx = w * 0.42, cy = h * 0.5, r = Math.min(w, h) * 0.32;
  const face = `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${K.SKIN.s2}" stroke="${OUT}" stroke-width="2"/>` +
    `<path d="M${f1(cx - r * 1.02)} ${f1(cy - r * 0.15)} Q${f1(cx - r * 0.9)} ${f1(cy - r * 1.25)} ${f1(cx + r * 0.2)} ${f1(cy - r * 1.05)} Q${f1(cx + r)} ${f1(cy - r * 0.9)} ${f1(cx + r * 1.02)} ${f1(cy - r * 0.2)} Q${f1(cx + r * 0.5)} ${f1(cy - r * 0.55)} ${f1(cx - r * 1.02)} ${f1(cy - r * 0.15)} Z" fill="${K.HAIR.brown}" stroke="${OUT}" stroke-width="1.4"/>` +
    [-1, 1].map((d) => `<circle cx="${f1(cx + d * r * 0.35)}" cy="${f1(cy - r * 0.1)}" r="${f1(r * 0.09)}" fill="${OUT}"/>`).join('') +
    `<ellipse cx="${f1(cx + r * 0.05)}" cy="${f1(cy + r * 0.45)}" rx="${f1(r * 0.17)}" ry="${f1(r * 0.13)}" fill="#8C2F2B" stroke="${OUT}" stroke-width="1.2"/>`;
  // the strip hangs from a hand above the mouth, its lower end before the lips
  const sx = cx + r * 0.95, top = cy - r * 0.6, bot = cy + r * 0.62;
  const hand = `<ellipse cx="${f1(sx + 4)}" cy="${f1(top - 4)}" rx="${f1(r * 0.28)}" ry="${f1(r * 0.2)}" fill="${K.SKIN.s2}" stroke="${OUT}" stroke-width="1.4"/>`;
  const strip = flutter
    ? `<path d="M${f1(sx)} ${f1(top)} Q${f1(sx + r * 0.35)} ${f1((top + bot) / 2)} ${f1(sx + r * 0.75)} ${f1(bot - r * 0.15)} L${f1(sx + r * 0.95)} ${f1(bot - r * 0.3)} Q${f1(sx + r * 0.5)} ${f1((top + bot) / 2 - r * 0.15)} ${f1(sx + 10)} ${f1(top)} Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>` + [0, 1, 2].map((k) => `<path d="M${f1(sx + r * (1.05 + k * 0.12))} ${f1(bot - r * (0.55 - k * 0.12))} q${f1(r * 0.1)} ${f1(-r * 0.06)} ${f1(r * 0.2)} 0" fill="none" stroke="${OUT}" stroke-width="1.4" stroke-linecap="round"/>`).join('')
    : `<rect x="${f1(sx - 2)}" y="${f1(top)}" width="12" height="${f1(bot - top)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4"/>`;
  return svg(w, h, face + strip + hand, `data-ld-strip="${flutter ? 'flutter' : 'still'}"`);
}
/** Lena (yellow cap, blue raincoat), Mama, for the picture-book cinema: a figure standing at (x, gy) */
function lena(x, gy, s, o = {}) {
  // a girl with braids, a blue raincoat and a yellow knitted cap (Mütze) with a bobble
  const p = K.person({ age: 'child', skin: 's2', hair: 'braids', hairColor: 'brown', top: 'teal', coat: 'sky', bottom: 'skirt', bottomColor: 'navy', mood: o.mood || 'smile', s, x, y: gy, ...(o.ra ? { ra: o.ra } : {}), ...(o.la ? { la: o.la } : {}) });
  const h = p.head(), r = h.r;
  // a knitted cap: a round crown with two coral stripes, a folded cuff with ribs, a big bobble on top
  const crown = `<path d="M${f1(h.x - r * 1.06)} ${f1(h.y - r * 0.3)} Q${f1(h.x - r * 1.08)} ${f1(h.y - r * 1.5)} ${f1(h.x)} ${f1(h.y - r * 1.52)} Q${f1(h.x + r * 1.08)} ${f1(h.y - r * 1.5)} ${f1(h.x + r * 1.06)} ${f1(h.y - r * 0.3)} Z" fill="${YELLOW}" stroke="${OUT}" stroke-width="1.3" stroke-linejoin="round"/>`;
  const stripes = [0.72, 1.02].map((k) => `<path d="M${f1(h.x - r * 1.0)} ${f1(h.y - r * k)} Q${f1(h.x)} ${f1(h.y - r * (k + 0.16))} ${f1(h.x + r * 1.0)} ${f1(h.y - r * k)}" fill="none" stroke="${CORAL}" stroke-width="${f1(r * 0.16)}" stroke-linecap="round"/>`).join('');
  const cuffY = h.y - r * 0.52, cuffH = r * 0.42;
  const cuff = `<rect x="${f1(h.x - r * 1.16)}" y="${f1(cuffY)}" width="${f1(r * 2.32)}" height="${f1(cuffH)}" rx="${f1(r * 0.16)}" fill="${YELLOW}" stroke="${OUT}" stroke-width="1.3"/>` +
    Array.from({ length: 9 }, (_, k) => { const x = h.x - r * 1.0 + k * r * 0.25; return `<path d="M${f1(x)} ${f1(cuffY + 2)} L${f1(x)} ${f1(cuffY + cuffH - 2)}" stroke="${OUT}" stroke-width="0.8" opacity="0.6"/>`; }).join('');
  const bobble = `<circle cx="${f1(h.x)}" cy="${f1(h.y - r * 1.62)}" r="${f1(r * 0.36)}" fill="${CORAL}" stroke="${OUT}" stroke-width="1.3"/>`;
  const cap = `<g data-ld-cap="knitted">${crown}${stripes}${cuff}${bobble}</g>`;
  return p.svg + cap;
}
/** a speech burst with the word of a sound (Wau!) the child reads: returns the svg body (the word drawn by the caller) */
function burst(w, h) {
  let pts = '';
  for (let k = 0; k < 18; k++) { const a = (k / 18) * Math.PI * 2, r = k % 2 ? 0.8 : 1; pts += `${f1(w / 2 + Math.cos(a) * w * 0.48 * r)},${f1(h / 2 + Math.sin(a) * h * 0.46 * r)} `; }
  return `<polygon points="${pts.trim()}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2" stroke-linejoin="round" data-ld-burst="1"/>`;
}
function mama(x, gy, s) { return K.person({ age: 'adult', skin: 's2', hair: 'long', hairColor: 'brown', top: 'coral', bottom: 'skirt', bottomColor: 'navy', mood: 'smile', s, x, y: gy }).svg; }
/** rain: drops over a w x h box (deterministic) */
function rain(w, h, n = 22) {
  let out = '';
  for (let k = 0; k < n; k++) { const x = ((k * 37) % 97) / 97 * w, y = ((k * 53) % 89) / 89 * h * 0.8; out += `<path d="M${f1(x)} ${f1(y)} q-2 5 0 7 q2 -2 0 -7 Z" fill="${BLUE}" stroke="${OUT}" stroke-width="0.6"/>`; }
  return `<g data-ld-rain="1">${out}</g>`;
}
/** a doorbell for the sound "Ding, dong": a plate on the wall with a round button, and sound arcs (w x h) */
function doorbell(w, h) {
  const pw = w * 0.42, ph = h * 0.7, px = w * 0.12, py = (h - ph) / 2;
  const plate = `<rect x="${f1(px)}" y="${f1(py)}" width="${f1(pw)}" height="${f1(ph)}" rx="${f1(pw * 0.18)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2"/>`;
  const button = `<circle cx="${f1(px + pw / 2)}" cy="${f1(py + ph * 0.42)}" r="${f1(pw * 0.26)}" fill="${YELLOW}" stroke="${OUT}" stroke-width="2"/><circle cx="${f1(px + pw / 2)}" cy="${f1(py + ph * 0.42)}" r="${f1(pw * 0.12)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.2"/>`;
  const name = `<rect x="${f1(px + pw * 0.2)}" y="${f1(py + ph * 0.74)}" width="${f1(pw * 0.6)}" height="${f1(ph * 0.12)}" rx="2" fill="#EFE6D4" stroke="${OUT}" stroke-width="1"/>`;
  return `<g data-ld-doorbell="1">${plate}${button}${name}${soundArcs(px + pw + w * 0.06, py + ph * 0.42, h * 0.16)}</g>`;
}
/** splash drops round a point */
function splash(x, y, r) {
  return `<g data-ld-splash="1">${[-60, -30, 0, 30, 60, -80, 80].map((a, k) => { const rad = (a - 90) * Math.PI / 180, d = r * (k % 2 ? 1 : 0.75); return `<circle cx="${f1(x + Math.cos(rad) * d)}" cy="${f1(y + Math.sin(rad) * d * 0.6)}" r="${f1(r * 0.09)}" fill="${BLUE}" stroke="${OUT}" stroke-width="0.6"/>`; }).join('')}</g>`;
}
/** sound arcs coming out of a point (a dog barking, a bell ringing) */
function soundArcs(x, y, r, dir = 1) {
  return `<g data-ld-sound="1">${[0.5, 0.8, 1.1].map((k) => `<path d="M${f1(x + dir * r * k * 0.7)} ${f1(y - r * k * 0.7)} A${f1(r * k)} ${f1(r * k)} 0 0 ${dir > 0 ? 1 : 0} ${f1(x + dir * r * k * 0.7)} ${f1(y + r * k * 0.7)}" fill="none" stroke="${OUT}" stroke-width="2" stroke-linecap="round"/>`).join('')}</g>`;
}

module.exports = { svg, burst, doorbell, talkScene, ampel, bodyOutline, mouthStrip, lena, mama, rain, splash, soundArcs, seated, bubble, hourglass, LOOKS, f1 };
