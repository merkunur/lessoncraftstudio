/**
 * _nl-math-gaps-art.js: the drawings of batch nl-math-gaps (rekenen for groep 1-2, Daily Teaching System, 2026-12-22). Coins,
 * notes, clocks and the scale base come from fr-math-gaps-art.js, children and class scenes from the Swedish kits (only
 * imported). Everything a drawing SHOWS that a child has to read off (an amount, a level, an hour, a number of tiles) stands in
 * a data attribute data-nlg-…, so the gate (qa/verify-nl-math-gaps.js) reads the drawing and not the source.
 */
'use strict';
const FA = require('../fr-math-gaps-art.js');
const { svg, txt, f1, line, rect, circ, poly, C, T } = FA;
const INK = T.ink;
const path = (d, f = 'none', c = INK, w = 2, ex = '') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${ex}/>`;
const ell = (x, y, rx, ry, f, c = INK, w = 2) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const g = (x, y, s, inner, ex = '') => `<g transform="translate(${f1(x)} ${f1(y)})${s === 1 ? '' : ` scale(${s})`}${ex}">${inner}</g>`;
/** the same in a picture of its own */
const num = (n, px, o = {}) => svg(px * (o.wide || 1), px, txt((px * (o.wide || 1)) / 2, px * 0.53, String(n), Math.round(px * (o.k || 0.7)), { fill: o.c || INK }), `data-nlg-num="${n}"`);

/** the sign of a row: a flag (drawn here; the signs of the other kits have none) */
const vlag = (px) => svg(px, px, g(0, 0, (px / 100).toFixed(3), path('M26 94 V10', 'none', '#8E5F31', 8) + path('M28 12 Q48 2 62 14 T92 14 V52 Q76 64 62 54 T28 54 Z', '#E4605E', INK, 3)), 'data-nlg-vlag="1"');

/* ------------------------------------------------------------------ number cards and the row of numbers */
/** a number on a card; dots = as many dots under it */
const card = (n, px, o = {}) => { const h = o.dots ? px * 1.36 : px; let b = rect(2, 2, px - 4, h - 4, { f: o.f || '#FFFFFF', c: o.c || T.teal, w: 2.6, r: 9 }) + txt(px / 2, px * 0.52, String(n), Math.round(px * 0.56)); if (o.dots) { const k = 5, s = (px - 14) / k; for (let i = 0; i < n; i++) b += circ(7 + (i % k + 0.5) * s, px * 0.98 + Math.floor(i / k) * s, s * 0.36, { f: C.red, c: C.redD, w: 1 }); } return svg(px, h, b, `data-nlg-card="${n}"`); };
/** a row of stones with the numbers a … b; at = marked with a flag; hide = stones without a number */
function track(a, b, w, o = {}) {
  const n = b - a + 1, s = w / n, top = o.flag ? 34 : 2, h = o.h || Math.min(46, s); let q = '';
  for (let i = 0; i < n; i++) { const v = a + i, x = i * s, on = o.flag === v; q += rect(x + 1.5, top, s - 3, h, { f: on ? '#FFE9A8' : v % 2 ? '#FFFFFF' : '#EEF6F4', c: T.teal, w: 2, r: 7 }) + ((o.hide || []).includes(v) ? '' : txt(x + s / 2, top + h / 2 + 1, String(v), Math.round(Math.min(h * 0.6, s * 0.5)))); if (on) q += line(x + s / 2, 4, x + s / 2, top, { w: 2.4 }) + path(`M${f1(x + s / 2)} 4 l19 7 l-19 8 Z`, C.red, C.redD, 1.4); }
  return svg(w, top + h + 2, q, `data-nlg-track="${a}-${b}"`);
}
/** a short and a long arrow: close by / far away */
const near = (px) => svg(px, px, circ(px * 0.3, px * 0.68, px * 0.1, { f: C.red, c: C.redD, w: 1.5 }) + path(`M${px * 0.3} ${px * 0.5} q${px * 0.17} ${-px * 0.34} ${px * 0.36} ${px * 0.02} m${-px * 0.2} ${-px * 0.02} l${px * 0.2} ${px * 0.02} l${px * 0.05} ${-px * 0.2}`, 'none', INK, 3.4) + rect(px * 0.56, px * 0.58, px * 0.22, px * 0.22, { f: C.yel, c: C.yelD, w: 1.6, r: 3 }), 'data-nlg-near="1"');
const far = (px) => svg(px, px, circ(px * 0.12, px * 0.68, px * 0.1, { f: C.red, c: C.redD, w: 1.5 }) + path(`M${px * 0.14} ${px * 0.5} q${px * 0.36} ${-px * 0.66} ${px * 0.72} ${px * 0.02} m${-px * 0.2} ${-px * 0.04} l${px * 0.2} ${px * 0.04} l${px * 0.05} ${-px * 0.2}`, 'none', INK, 3.4) + rect(px * 0.76, px * 0.58, px * 0.22, px * 0.22, { f: C.yel, c: C.yelD, w: 1.6, r: 3 }), 'data-nlg-far="1"');

/* ------------------------------------------------------------------ things in a group (library pictures in one drawing) */
let SRC = null; const src = (p) => (SRC || (SRC = require('./_sv-lit-k-art2.js').src))(p);
const im = (p, x, y, s, ex = '') => `<image href="${src(p)}" x="${f1(x)}" y="${f1(y)}" width="${f1(s)}" height="${f1(s)}" data-nlg-pic="${p}"${ex}/>`;
/** n pictures in rows of per; cross = the last k are crossed out */
function many(p, n, o = {}) {
  const per = o.per || 5, s = o.s || 40, gx = o.gx === undefined ? 4 : o.gx, r = Math.max(1, Math.ceil((o.of || n) / per)), w = o.w || per * (s + gx) - gx + 4, h = o.h || r * (s + 3) + 1; let b = '';
  for (let i = 0; i < n; i++) { const c = i % per, q = Math.floor(i / per), inRow = Math.min(per, n - q * per), x0 = o.left ? 2 : (w - inRow * (s + gx) + gx) / 2, y0 = (h - Math.ceil(n / per) * (s + 3) + 3) / 2, x = x0 + c * (s + gx), y = y0 + q * (s + 3); b += im(p, x, y, s); if (o.cross && i >= n - o.cross) b += line(x + 3, y + 3, x + s - 3, y + s - 3, { c: C.red, w: 4 }) + line(x + 3, y + s - 3, x + s - 3, y + 3, { c: C.red, w: 4 }); }
  return svg(w, h, b, `data-nlg-n="${n}"${o.cross ? ` data-nlg-cross="${o.cross}"` : ''}`);
}
/** n pictures lying about in a field w x h, never on top of each other: places of a loose grid, moved a little (rng) */
function loose(p, n, w, h, rng, s = 38) {
  const cols = Math.max(2, Math.floor(w / (s + 9))), rows = Math.max(1, Math.floor(h / (s + 7))), cells = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push([c, r]);
  if (cells.length < n) throw new Error(`nl-math-gaps: ${n} pictures do not fit into ${w} x ${h}`);
  const cw = w / cols, ch = h / rows, b = rng.shuffle(cells).slice(0, n).map(([c, r]) => im(p, c * cw + (cw - s) * (0.1 + rng.next() * 0.8), r * ch + (ch - s) * (0.1 + rng.next() * 0.8), s)).join('');
  return svg(w, h, b, `data-nlg-n="${n}"`);
}
/** a row of n pictures, pitch px from one to the next (a long row need not have more in it) */
const spread = (p, n, w, pitch, s = 40) => svg(w, s + 4, Array.from({ length: n }, (_, i) => im(p, 6 + i * pitch, 2, s)).join(''), `data-nlg-n="${n}" data-nlg-long="${Math.round((n - 1) * pitch + s)}"`);
/** a plate with n things on it */
function plate(p, n, w = 150, o = {}) {
  const h = o.h || w * 0.72, rx = w / 2 - 3, ry = h / 2 - 3; let b = ell(w / 2, h / 2, rx, ry, '#FFFFFF', '#6E8FA6', 2.6) + ell(w / 2, h / 2, rx * 0.8, ry * 0.76, '#F6FAFC', '#B9CBD6', 1.4);
  const L = { 0: [], 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 3: [[-1.7, 0], [0, 0], [1.7, 0]], 4: [[-1, -0.9], [1, -0.9], [-1, 0.9], [1, 0.9]], 5: [[-1.8, -0.8], [0, -0.8], [1.8, -0.8], [-0.9, 0.95], [0.9, 0.95]], 6: [[-1.8, -0.9], [0, -0.9], [1.8, -0.9], [-1.8, 0.9], [0, 0.9], [1.8, 0.9]] }[n], s = Math.min(o.s || 99, n > 3 ? h * 0.385 : h * 0.6, n === 3 || n > 4 ? w * 0.27 : w * 0.36, o.s ? 99 : w * 0.23), t = s * 0.53;
  b += L.map(([x, y]) => im(p, w / 2 + x * t - s / 2, h / 2 + y * t - s / 2, s)).join('');
  return svg(w, h, b, `data-nlg-plate="${n}"`);
}
/** two bars of the same length: evenveel */
const same = (px) => svg(px, px, rect(px * 0.16, px * 0.28, px * 0.68, px * 0.15, { f: C.yel, c: C.yelD, w: 1.6, r: 3 }) + rect(px * 0.16, px * 0.57, px * 0.68, px * 0.15, { f: C.yel, c: C.yelD, w: 1.6, r: 3 }), 'data-nlg-same="1"');

/* ------------------------------------------------------------------ water: containers and levels */
const SHAPE = {
  hoog: { w: 0.42, h: 1, top: 1, bot: 0.92 }, smal: { w: 0.34, h: 0.9, top: 1, bot: 1 }, glas: { w: 0.52, h: 0.66, top: 1, bot: 0.84 }, breed: { w: 0.96, h: 0.5, top: 1, bot: 0.86 }, schaal: { w: 1.02, h: 0.4, top: 1, bot: 0.66 }, bak: { w: 0.86, h: 0.54, top: 1, bot: 1 }, pot: { w: 0.62, h: 0.78, top: 1, bot: 1 },
};
/** area of the inside of a shape up to share t of its height, in units of u² (round vessels: width² x height) */
const volume = (k, t = 1) => { const q = SHAPE[k]; let v = 0; const N = 60; for (let i = 0; i < N; i++) { const z = ((i + 0.5) / N) * t, w = q.w * (q.bot + (q.top - q.bot) * z); v += w * w * (q.h * t / N); } return v; };
/** the share of the height at which a shape holds the volume v */
const levelFor = (k, v) => { let a = 0, b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (volume(k, m) < v) a = m; else b = m; } return (a + b) / 2; };
/** a container of a shape, u = px of one unit, t = level (share of its height); foot stands at the bottom of the box w x h */
function water(k, t, u, o = {}) {
  const q = SHAPE[k], W0 = q.w * u, H = q.h * u, w = o.w || W0 + 8, h = o.h || H + 8, cx = w / 2, y1 = h - 4, y0 = y1 - H, half = (z) => (W0 / 2) * (q.bot + (q.top - q.bot) * z);
  const P = (z) => [[cx - half(z), y1 - H * z], [cx + half(z), y1 - H * z]]; const [a, b] = P(0), [c, d] = P(1);
  let s = poly([c, d, b, a], { f: '#F7FBFD', c: 'none', w: 0 });
  if (t > 0) { const [l, r] = P(t); s += poly([l, r, b, a], { f: o.juice || '#9CD0EE', c: 'none', w: 0 }) + line(l[0], l[1], r[0], r[1], { c: '#3D88BC', w: 2.4, cap: 'butt' }); }
  s += path(`M${f1(c[0])} ${f1(c[1])} L${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])} L${f1(d[0])} ${f1(d[1])}`, 'none', '#4C5B68', 3);
  return svg(w, h, s, `data-nlg-water="${k}" data-nlg-level="${f1(t * 100)}"`);
}
/** a small cup with a handle, full of water: the measuring cup of the class */
const beker = (x, y, s, full = true) => g(x, y, s, path('M3 4 L7 34 H27 L31 4 Z', full ? '#9CD0EE' : '#FFFFFF', '#4C5B68', 2.4) + path('M30 10 q11 1 9 10 q-2 8 -11 7', 'none', '#4C5B68', 2.4) + (full ? line(4, 8, 30, 8, { c: '#3D88BC', w: 2 }) : ''));
const bekers = (n, o = {}) => { const s = o.s || 0.8, per = o.per || 6, w = Math.min(per, Math.max(n, o.of || n)) * 44 * s + 2, r = Math.ceil(Math.max(n, o.of || 1) / per); return svg(o.w || w, r * 40 * s + 2, Array.from({ length: n }, (_, i) => beker(((o.w || w) - Math.min(per, n - Math.floor(i / per) * per) * 44 * s) / 2 + (i % per) * 44 * s + 1, 1 + Math.floor(i / per) * 40 * s, s, !o.empty)).join(''), `data-nlg-cups="${n}"`); };

/** things to fill, drawn EMPTY (the library bucket is full of sand, its pitcher half full of water, its jug has a narrow neck) */
const LEEG = {
  emmer: path('M22 34 Q24 6 50 6 Q76 6 78 34', 'none', '#D9483B', 5) + path('M14 34 L25 90 Q50 99 75 90 L86 34 Z', '#2F9FB5', INK, 3) + ell(50, 34, 36, 9, '#CDEBF1', INK, 3) + path('M20 38 Q50 53 80 38', 'none', '#7FB9C6', 2.4) + path('M19 56 Q50 68 81 56', 'none', '#1F7488', 3),
  kan: path('M74 26 Q98 26 95 48 Q92 68 72 68', 'none', '#4C7F96', 7) + path('M24 14 L16 6 M20 12 L27 90 Q48 97 70 90 L77 12 Z', '#EAF6FB', '#4C7F96', 3) + ell(48.5, 13, 28.5, 6.5, '#FFFFFF', '#4C7F96', 3) + path('M34 32 L37 78', 'none', '#FFFFFF', 5),
  pot: path('M22 18 V84 Q22 93 31 93 H69 Q78 93 78 84 V18 Z', '#EEF7F4', '#5C8A80', 3) + ell(50, 18, 28, 7, '#FFFFFF', '#5C8A80', 3) + path('M22 27 Q50 40 78 27', 'none', '#F2A33C', 5) + path('M33 46 V78', 'none', '#FFFFFF', 5),
  dienblad: path('M6 40 Q4 34 11 33 H89 Q96 34 94 40 L88 66 Q87 71 81 71 H19 Q13 71 12 66 Z', '#E9A25B', INK, 3) + path('M17 42 H83 L79 61 H21 Z', '#F6CE9A', '#9A6630', 2) + path('M1 46 Q-1 56 9 58 M99 46 Q101 56 91 58', 'none', INK, 4),
};
const ding = (k, px) => svg(px, px, g(0, 0, (px / 100).toFixed(3), LEEG[k]), `data-nlg-ding="${k}"`);

/* ------------------------------------------------------------------ people and scenes of this batch */
const PA = () => require('./_sv-p-themes-art.js');
/** a grown-up of the school, head and shoulders; v 0, 1, 2 = a woman (de juf) */
const juf = (v, px) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(px)}" height="${f1(px)}" viewBox="-28 -103 56 56" style="display:block;overflow:hidden" data-lcs-prim="ns-art" data-nlg-juf="1">${PA().big([1, 2, 4][((v % 3) + 3) % 3], 0, { y: 0, s: 1 })}</svg>`;
const TAFREEL = {
  /** asleep: the eyes are closed, the moon stands in the window */
  sover: (v) => { const Q = PA(); return rect(0, 0, 160, 96, { f: '#C9D3EC', c: 'none', w: 0 }) + rect(0, 96, 160, 24, { f: '#BBA27C', c: 'none', w: 0 }) + rect(96, 10, 40, 32, { f: '#2F3E66', c: '#8E5F31', w: 3, r: 2 }) + maan(114, 26, 18) + circ(127, 18, 1.4, { f: '#FFFFFF', c: 'none', w: 0 }) + rect(14, 50, 8, 58, { f: '#B07A48', r: 2 }) + rect(142, 66, 8, 42, { f: '#B07A48', r: 2 }) + rect(20, 84, 124, 16, { f: '#F5EFE4', r: 3 }) + Q.lie(v, 42, 78, '#8FB4DC', { mood: 'calm' }) + ['z', 'z'].map((z, i) => txt(56 + i * 9, 46 - i * 10, z, 11 + i * 4, { fill: '#5D7FA8' })).join(''); },
  /** stand up from the chair and sit down again */
  opstaan: (v) => { const Q = PA(), stoel = (x) => rect(x - 13, 58, 5, 50, { f: '#B07A48', r: 1.5, w: 1.6 }) + rect(x + 9, 84, 5, 24, { f: '#B07A48', r: 1.5, w: 1.6 }) + rect(x - 14, 80, 29, 6, { f: '#D8A35C', r: 2, w: 1.6 }); return rect(0, 0, 160, 96, { f: '#FBF1DF', c: 'none', w: 0 }) + rect(0, 96, 160, 24, { f: '#E3C9A2', c: 'none', w: 0 }) + stoel(38) + Q.kid(v, 40, { ll: [6, 4, 7, 22], rl: [9, 4, 10, 22], y: 104, s: 0.94 }) + stoel(114) + Q.kid(v, 126, { y: 111, s: 1 }) + path('M66 44 Q82 26 98 42 M98 42 l-11 -2 M98 42 l0 -11', 'none', '#D9483B', 3.4) + path('M98 62 Q82 76 66 62 M66 62 l11 1 M66 62 l1 11', 'none', '#D9483B', 3.4); },
};
const tafreel = (id, w, h, v) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" style="display:block;overflow:hidden" data-lcs-prim="ns-art" data-nlg-tafreel="${id}">${TAFREEL[id](v)}</svg>`;

/* ------------------------------------------------------------------ the balance; tilt -1 left goes down, 0 level, 1 right goes down */
/** the empty edge below a library picture (share of its height), so that the thing stands on the pan */
const SINK = { 'fruits/apple': 0.02, 'fruits/banana': 0.02, 'fruits/orange': 0.01, 'fruits/lemon': 0.16, 'classroom/book': 0.24, 'toys/ball': 0.02, 'vegetables/potato': 0.18, 'fruits/pear': 0.02, 'classroom/eraser': 0.08, 'toys/doll': 0.02, 'vegetables/pumpkin': 0.07, 'toys/balloon': 0.02, 'furniture/cushion': 0.22, 'toys/car': 0.2, 'toys/blocks': 0.05, 'classroom/pencil': 0.05, 'classroom/scissors': 0.13, 'vegetables/carrot': 0.05, 'tools/hammer': 0.02, 'miscellaneous/pinecone': 0.02, 'kitchen tools/mug': 0.06, 'accessories/sock': 0.02, 'fruits/strawberry': 0.02, 'clothing/boots': 0.05, 'toys/dice': 0.02, 'toys/lego': 0.05, 'kitchen tools/spoon': 0.02, 'around the house/pillow': 0.2, 'At the Supermarket/milk': 0.02 };
/** side = 'theme/noun' | { cubes: n } | null (an empty pan) */
function weeg(l, r, tilt, o = {}) {
  const w = o.w || 250, h = o.h || 150, cx = w / 2, base = h - 4, py = h * 0.6, arm = w * 0.3, dy = tilt * h * 0.1, S = o.pic || h * 0.42; let b = '';
  b += path(`M${f1(cx - 46)} ${f1(base)} H${f1(cx + 46)} L${f1(cx + 13)} ${f1(py + 24)} H${f1(cx - 13)} Z`, '#D8A35C', '#8E5F31', 2.2);
  const pan = (x, y, s) => {
    let q = path(`M${f1(x - w * 0.18)} ${f1(y)} H${f1(x + w * 0.18)} Q${f1(x + w * 0.13)} ${f1(y + 15)} ${f1(x)} ${f1(y + 15)} Q${f1(x - w * 0.13)} ${f1(y + 15)} ${f1(x - w * 0.18)} ${f1(y)} Z`, '#CFE0EC', '#4F6F87', 2.2) + line(x, y + 15, x, y + 22, { c: '#4F6F87', w: 4 });
    if (typeof s === 'string') q = im(s, x - S / 2, y - S * (1 - (SINK[s] === undefined ? 0.03 : SINK[s])) + 1, S) + q;
    else if (s) { const k = o.cube || 17, per = 4; for (let i = 0; i < s.cubes; i++) { const c = i % per, rr = Math.floor(i / per), n = Math.min(per, s.cubes - rr * per); q = rect(x - (n * k) / 2 + c * k, y - (rr + 1) * k, k, k, { f: [C.yel, C.red, C.blue, C.grn][(i + rr) % 4], w: 1.4, r: 2 }) + q; } }
    return `<g${s && s.cubes ? ` data-nlg-cubes="${s.cubes}"` : ''}>${q}</g>`;
  };
  b += line(cx - arm, py + 22 - dy, cx + arm, py + 22 + dy, { c: '#4F6F87', w: 7 }) + circ(cx, py + 22, 7, { f: '#F2C14E', c: '#8E5F31', w: 2 }) + pan(cx - arm, py - dy, l) + pan(cx + arm, py + dy, r);
  return svg(w, h, b, `data-nlg-balance="${tilt}"`);
}

/* ------------------------------------------------------------------ money: the coins and notes as they are */
const NAME = { 1: '1 euro', 2: '2 euro', 5: '5 euro', 10: '10 euro' };
const geld = (v, s = 1) => (v < 5 ? FA.coin(v * 100, Math.round((v === 1 ? 54 : 60) * s)) : FA.note(v, Math.round(58 * s))).replace(/aria-label="[^"]*"/, `aria-label="${NAME[v]}"`).replace(new RegExp(`>${v}\\s€<`), `>€\u00a0${v}<`).replace('data-fm-money', `data-nlg-money="${v}" data-fm-money`);
/** a price tag on a string */
const prijs = (v, w = 92) => svg(w, w * 0.52, path(`M${f1(w * 0.2)} 2 H${f1(w - 3)} V${f1(w * 0.52 - 3)} H${f1(w * 0.2)} L3 ${f1(w * 0.26)} Z`, '#FFF3C4', '#B4752A', 2.2) + circ(w * 0.17, w * 0.26, 3.6, { f: '#FFFFFF', c: '#B4752A', w: 1.8 }) + txt(w * 0.6, w * 0.27, `€\u00a0${v}`, Math.round(w * 0.3)), `data-nlg-price="${v}"`);
/** a purse with coins and notes: list of values */
function beurs(list, w, h, o = {}) {
  const S = o.s || 0.82, items = list.map((v) => (v === 1 ? [v, 54 * S * 0.903, 54 * S * 0.903] : v === 2 ? [v, 60 * S, 60 * S] : [v, 58 * S * (v === 5 ? 1.9 : 1.96), 58 * S])), rows = [[]]; let x = 0;
  for (const it of items) { if (x + it[1] > w - 4) { rows.push([]); x = 0; } rows[rows.length - 1].push(it); x += it[1] + 4; }
  return `<div data-nlg-purse="${list.reduce((a, b) => a + b, 0)}" style="display:flex;flex-direction:column;gap:3px;align-items:center;justify-content:center;width:${w}px;height:${h}px">${rows.map((r) => `<div style="display:flex;gap:4px;align-items:center;line-height:0">${r.map(([v]) => geld(v, S)).join('')}</div>`).join('')}</div>`;
}

/* ------------------------------------------------------------------ clocks */
/** the small hand is broad and dark, so that at twelve o'clock it is seen under the big one (native review, 2026-12-22) */
const klok = (h, px) => { const b = Math.max(8, Math.round(px * 0.1)), c = FA.clock(h, 0, px).replace(/<line[^>]*data-lcs-hourhand[^>]*>/, (m) => m.replace(/stroke-width="[^"]*"/, `stroke-width="${b}"`)); return `<div data-nlg-clock="${h}" data-nlg-hand="${b}" style="line-height:0">${c}</div>`; };
/** a digital alarm clock */
const digi = (h, px) => { const w = px * 1.5, H = px * 0.86; return svg(w, H, rect(2, 2, w - 4, H - 12, { f: '#3F78C8', c: '#2C5A99', w: 2.4, r: 12 }) + rect(10, 10, w - 20, H - 28, { f: '#10261C', c: '#0B1812', w: 1.6, r: 6 }) + `<text x="${f1(w / 2)}" y="${f1(H / 2 - 2)}" text-anchor="middle" dominant-baseline="central" font-family="'Courier New',monospace" font-weight="700" font-size="${Math.round(px * (h > 9 ? 0.37 : 0.42))}" fill="#8DF0A8">${h}:00</text>` + rect(w * 0.16, H - 10, 14, 7, { f: '#2C5A99', c: '#2C5A99', w: 1, r: 2 }) + rect(w * 0.84 - 14, H - 10, 14, 7, { f: '#2C5A99', c: '#2C5A99', w: 1, r: 2 }), `data-nlg-digital="${h}"`); };
/** the clock without its small hand: the child draws it */
const klokLeeg = (px) => `<div data-nlg-clock="open" style="line-height:0">${FA.clock(12, 0, px, 'minute')}</div>`;
/** an egg timer (sand): top = share of the sand still above */
const zand = (px, top = 0.7) => { const w = px * 0.62, h = px, cx = w / 2, a = w * 0.36, y0 = h * 0.12, y1 = h * 0.88, m = h / 2, yS = y0 + 4 + (m - y0 - 6) * (1 - top), k = (yS - y0) / (m - y0), hb = (m - y0) * (1 - top) * 0.62;
  return svg(w, h, path(`M${f1(cx - a)} ${f1(y0)} L${f1(cx - 2.5)} ${f1(m)} L${f1(cx - a)} ${f1(y1)} H${f1(cx + a)} L${f1(cx + 2.5)} ${f1(m)} L${f1(cx + a)} ${f1(y0)} Z`, '#F3FAFD', '#4C5B68', 2.2) + (top > 0 ? poly([[cx - a * (1 - k), yS], [cx + a * (1 - k), yS], [cx, m]], { f: '#E9B95A', c: 'none', w: 0 }) : '') + (top < 1 ? path(`M${f1(cx - a * 0.86)} ${f1(y1 - 1)} Q${f1(cx)} ${f1(y1 - 1 - 2 * hb)} ${f1(cx + a * 0.86)} ${f1(y1 - 1)} Z`, '#E9B95A', 'none', 0) : '') + rect(cx - w * 0.44, h * 0.04, w * 0.88, h * 0.08, { f: '#C98F55', c: '#8E5F31', w: 2, r: 3 }) + rect(cx - w * 0.44, h * 0.88, w * 0.88, h * 0.08, { f: '#C98F55', c: '#8E5F31', w: 2, r: 3 }), `data-nlg-sand="${f1(top * 100)}"`); };
/** two clapping hands */
const klap = (px) => svg(px, px, g(px / 2, px / 2, px / 60, path('M-3 20 q-15 -5 -14 -20 l1 -14 q3 -3 5 0 l1 9 l3 -17 q4 -3 5 1 l-1 16 Z', '#E8B48C', INK, 2) + path('M3 20 q15 -5 14 -20 l-1 -14 q-3 -3 -5 0 l-1 9 l-3 -17 q-4 -3 -5 1 l1 16 Z', '#8D5A3B', INK, 2) + path('M-20 -22 l-5 -5 M0 -27 v-3 M20 -22 l5 -5', 'none', C.red, 2.6)), 'data-nlg-clap="1"');

/* ------------------------------------------------------------------ rugs on squared floor: cells = [[c, r] …] */
function kleed(cells, s, o = {}) {
  const cols = o.cols || Math.max(...cells.map((c) => c[0])) + 1, rows = o.rows || Math.max(...cells.map((c) => c[1])) + 1, dx = (cols - Math.max(...cells.map((c) => c[0])) - 1) / 2, dy = (rows - Math.max(...cells.map((c) => c[1])) - 1) / 2, has = (c, r) => cells.some((q) => q[0] === c && q[1] === r), m = 3; let b = '';
  const X = (c) => m + (c + dx) * s, Y = (r) => m + (r + dy) * s, open = o.open || [];
  for (const [c, r] of cells) { const un = open.some((q) => q[0] === c && q[1] === r); b += rect(X(c), Y(r), s, s, { f: un ? '#FFFFFF' : o.f || C.yel, c: o.grid === false ? 'none' : un ? '#C9BFAE' : 'rgba(255,255,255,.95)', w: o.grid === false ? 0 : un ? 1.4 : 2.2, dash: un ? '4 4' : '' }); }
  for (const [c, r] of cells) { const e = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { c: INK, w: 3 }); if (!has(c, r - 1)) b += e(X(c), Y(r), X(c + 1), Y(r)); if (!has(c, r + 1)) b += e(X(c), Y(r + 1), X(c + 1), Y(r + 1)); if (!has(c - 1, r)) b += e(X(c), Y(r), X(c), Y(r + 1)); if (!has(c + 1, r)) b += e(X(c + 1), Y(r), X(c + 1), Y(r + 1)); }
  return svg(cols * s + 2 * m, rows * s + 2 * m, b, `data-nlg-area="${cells.length}"${open.length ? ` data-nlg-open="${open.length}"` : ''}`);
}

/* ------------------------------------------------------------------ building blocks, seen from the front. unit 1 = a cube */
const KL = { k: [1, 1, '#D9483B'], b: [2, 1, '#3F78C8'], l: [3, 1, '#5FA35A'], p: [1, 2, '#F2C14E'], d: [2, 1, '#E58A3A'], c: [1, 1, '#9B6BC0'], o: [3, 1.5, '#4FA8A0'] };
const KLNAAM = { k: 'kubus', b: 'balk', l: 'plank', p: 'pilaar', d: 'dak', c: 'rol', o: 'poort' };
/** one block at (x, y) = its lower left corner, in units; ghost = the empty place of a block */
function blok(k, x, y, u, H, ghost) {
  const [w, h, f] = KL[k], X = x * u, Y = H - (y + h) * u, o = ghost ? { f: '#FFFFFF', c: C.red, w: 2.6, dash: '6 5' } : { f, c: INK, w: 2.2 };
  if (k === 'd') return poly([[X, Y + h * u], [X + w * u, Y + h * u], [X + (w * u) / 2, Y]], o);
  if (k === 'c') return ghost ? circ(X + u / 2, Y + u / 2, u / 2, { ...o }) : circ(X + u / 2, Y + u / 2, u / 2, o) + circ(X + u / 2, Y + u / 2, u * 0.2, { f: 'none', c: INK, w: 1.4 });
  if (k === 'o') return `<path d="M${f1(X)} ${f1(Y + h * u)} V${f1(Y)} H${f1(X + w * u)} V${f1(Y + h * u)} H${f1(X + w * u * 0.76)} A${f1(w * u * 0.26)} ${f1(h * u * 0.62)} 0 0 0 ${f1(X + w * u * 0.24)} ${f1(Y + h * u)} Z" fill="${o.f}" stroke="${o.c}" stroke-width="${o.w}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linejoin="round"/>`;
  return rect(X, Y, w * u, h * u, { ...o, r: 2 });
}
/** a building [[kind, x, y] …]; gap = index of the block that is missing */
function bouw(B, u, o = {}) {
  const w = Math.max(...B.map(([k, x]) => x + KL[k][0])), h = Math.max(...B.map(([k, , y]) => y + KL[k][1])), H = h * u + 3, W = Math.max(o.w || 0, w * u + 16), off = (W - w * u) / 2;
  return svg(W, H + 8, `<g transform="translate(${f1(off)} 0)">${B.map(([k, x, y], i) => blok(k, x, y, u, H, o.gap === i)).join('')}</g>` + (o.floor === false ? '' : line(2, H + 3, W - 2, H + 3, { c: '#B08A5B', w: 5 })), `data-nlg-build="${B.filter((_, i) => i !== o.gap).map((b) => b[0]).join('')}"${o.gap === undefined ? '' : ` data-nlg-missing="${B[o.gap][0]}"`}`);
}
const los = (k, u) => { const [w, h] = KL[k]; return svg(w * u + 4, h * u + 4, `<g transform="translate(2 0)">${blok(k, 0, 0, u, h * u + 2)}</g>`, `data-nlg-block="${k}"`); };

/* ------------------------------------------------------------------ mirror pictures: a half, drawn left of x = 0 (0 to -50, y -50 to 50) */
const HALF = {
  vlinder: ['de vlinder', path('M0 -12 C-14 -46 -46 -44 -44 -20 C-43 -4 -22 0 0 2 Z', '#F2A33C') + path('M0 2 C-24 2 -38 14 -30 30 C-22 44 -6 32 0 14 Z', '#5BA7D9') + circ(-28, -22, 6, { f: '#FFFFFF', w: 1.6 }) + circ(-20, 20, 4.5, { f: '#D9483B', w: 1.6 }) + path('M0 -20 Q-6 -20 -6 -8 V20 Q-5 28 0 28 Z', '#5B4636') + path('M-2 -20 Q-8 -34 -16 -38', 'none', INK, 2.4)],
  boom: ['de boom', path('M0 -46 C-14 -48 -22 -36 -20 -28 C-36 -28 -42 -10 -30 -2 C-32 10 -14 16 0 10 Z', '#6DB06A') + path('M0 8 H-7 L-9 44 H0 Z', '#A9743F') + circ(-20, -14, 5, { f: '#D9483B', w: 1.6 }) + circ(-9, -32, 4, { f: '#D9483B', w: 1.6 })],
  huis: ['het huis', path('M0 -44 L-40 -10 H0 Z', '#D9483B') + path('M0 -10 H-34 V42 H0 Z', '#F6E2A8') + rect(-28, 0, 14, 14, { f: '#BFDDF0' }) + path('M0 14 H-9 V42 H0 Z', '#3F78C8') + rect(-31, -42, 9, 18, { f: '#A9743F' })],
  hart: ['het hart', path('M0 -24 C-10 -46 -44 -38 -42 -10 C-41 14 -16 30 0 44 Z', '#E4577E') + circ(-24, -12, 6, { f: '#FFFFFF', w: 1.6 })],
  kroon: ['de kroon', path('M0 30 H-40 L-44 -18 L-22 4 L0 -30 Z', '#F2C14E') + circ(-44, -21, 5, { f: '#D9483B', w: 1.8 }) + path('M0 18 H-41 V30 H0 Z', '#E58A3A') + circ(-21, 24, 4, { f: '#3F78C8', w: 1.6 })],
  gezicht: ['het gezicht', path('M0 -40 C-30 -40 -40 -18 -38 4 C-36 28 -18 42 0 42 Z', '#E8B48C') + path('M0 -42 C-34 -44 -44 -20 -40 -4 C-30 -20 -16 -24 0 -24 Z', '#5B4636') + circ(-15, 0, 4.5, { f: INK, w: 1 }) + path('M0 24 Q-12 24 -16 16', 'none', '#B2402E', 3) + circ(-26, 14, 5, { f: '#F2A9A0', c: 'none', w: 0 })],
  kever: ['het lieveheersbeestje', path('M0 -20 C-30 -22 -42 0 -36 18 C-30 36 -12 40 0 40 Z', '#D9483B') + path('M0 -20 C-18 -20 -20 -40 0 -40 Z', '#3A3530') + circ(-18, 0, 6, { f: '#3A3530', c: 'none', w: 0 }) + circ(-20, 20, 5, { f: '#3A3530', c: 'none', w: 0 }) + path('M-5 -38 Q-10 -48 -18 -48', 'none', INK, 2.4)],
  blad: ['het boomblad', path('M0 -46 C-24 -34 -40 -8 -30 14 C-24 28 -10 32 0 32 Z', '#8CC26A') + path('M0 -20 L-18 -28 M0 -2 L-26 -8 M0 16 L-22 12', 'none', '#4F8A3C', 2.2) + path('M0 30 V48', 'none', '#4F8A3C', 4)],
  paddenstoel: ['de paddenstoel', path('M0 -40 C-30 -40 -46 -18 -42 0 H0 Z', '#D9483B') + circ(-22, -18, 6, { f: '#FFFFFF', w: 1.4 }) + circ(-7, -28, 4.5, { f: '#FFFFFF', w: 1.4 }) + path('M0 0 H-13 L-16 40 H0 Z', '#F7EBD0')],
  raket: ['de raket', path('M0 -48 C-16 -32 -18 -8 -18 22 H0 Z', '#CFE0EC') + path('M-18 4 L-36 26 V36 L-18 24 Z', '#D9483B') + path('M0 -20 A10 10 0 0 0 0 0 Z', '#3F78C8') + path('M0 22 H-10 Q-12 36 0 46 Z', '#F2A33C')],
};
/** o.wrong 'kopie': the right half is the left one pushed over, not turned round; 'half': only the half; 'kaal': the right half without its colours */
function spiegel(k, px, o = {}) {
  const L = HALF[k][1], s = px / 104; let R = '';
  if (!o.half) R = o.wrong === 'schuif' ? `<g transform="translate(47 0)">${L}</g>` : o.wrong === 'kop' ? `<g transform="scale(-1 -1)">${L}</g>` : `<g transform="scale(-1 1)">${L}</g>`;
  const ln = o.line ? line(0, -51, 0, 51, { c: C.red, w: 3, dash: '7 5' }) : '';
  return svg(px, px, `<g transform="translate(${f1(px / 2)} ${f1(px / 2)}) scale(${s.toFixed(3)})">${L}${R}${ln}</g>`, `data-nlg-mirror="${k}" data-nlg-kind="${o.half ? 'half' : o.wrong || 'goed'}"`);
}
/** dots left of the red line; whole = what one sees with the mirror on the line */
function stippen(D, px, o = {}) { const u = px / 100, d = (x, y) => circ(x * u, y * u, 7.4 * u, { f: C.blue, c: C.blueD, w: 1.6 }), pts = D.concat(o.whole ? D.map(([x, y]) => [100 - x, y]) : []); return svg(px, px, rect(1, 1, px - 2, px - 2, { f: '#FFFFFF', c: '#C9BFAE', w: 1.6, r: 8 }) + pts.map(([x, y]) => d(x, y)).join('') + (o.whole === undefined || o.line ? line(50 * u, 3, 50 * u, px - 3, { c: C.red, w: 3, dash: '7 5' }) : ''), `data-nlg-dots="${pts.length}"`); }

/* ------------------------------------------------------------------ folding: a square sheet of 100 */
const PAP = '#F7B8A8', PAPB = '#FBE3DC', PAPC = '#C8604A';
/** what = the outline after folding; dash = the fold; arrow = where the paper goes */
function vouw(kind, px, o = {}) {
  const u = px / 100, P = (l) => l.map(([x, y]) => [x * u, y * u]), sheet = (l, f = PAP) => poly(P(l), { f, c: PAPC, w: 2.2 }), fold = (a, b) => line(a[0] * u, a[1] * u, b[0] * u, b[1] * u, { c: PAPC, w: 2.2, dash: '6 4' }), arr = (d, e) => path(d.replace(/-?\d+(\.\d+)?/g, (n) => f1(n * u)), 'none', INK, 3) + path(e.replace(/-?\d+(\.\d+)?/g, (n) => f1(n * u)), 'none', INK, 3), Q = [[8, 8], [92, 8], [92, 92], [8, 92]];
  const D = {
    vel: () => sheet(Q),
    rechthoek: () => sheet([[8, 50], [92, 50], [92, 92], [8, 92]]) + line(8 * u, 50 * u, 92 * u, 50 * u, { c: PAPC, w: 3.4 }),
    staand: () => sheet([[8, 8], [50, 8], [50, 92], [8, 92]]) + line(50 * u, 8 * u, 50 * u, 92 * u, { c: PAPC, w: 3.4 }),
    driehoek: () => sheet([[8, 8], [92, 92], [8, 92]]) + line(8 * u, 8 * u, 92 * u, 92 * u, { c: PAPC, w: 3.4 }),
    klein: () => sheet([[29, 29], [71, 29], [71, 71], [29, 71]]),
    kleindriehoek: () => sheet([[50, 34], [92, 76], [8, 76]].map(([x, y]) => [x * 0.86 + 7, y])),
    stappen_rechthoek: () => sheet(Q) + fold([8, 50], [92, 50]) + arr('M50 22 C78 26 78 70 56 76', 'M68 66 L55 76 L70 82'),
    stappen_staand: () => sheet(Q) + fold([50, 8], [50, 92]) + arr('M78 50 C74 22 30 22 24 44', 'M34 32 L24 45 L18 30'),
    stappen_driehoek: () => sheet(Q) + fold([8, 8], [92, 92]) + arr('M76 24 C54 24 26 48 26 72', 'M16 60 L26 74 L38 63'),
    // folded twice: what the sheet looks like after the first fold, with the second fold and its arrow
    dan_klein: () => sheet([[8, 8], [50, 8], [50, 92], [8, 92]]) + fold([8, 50], [50, 50]) + arr('M29 22 C44 34 44 62 31 76', 'M43 70 L30 77 L31 62'),
    dan_kleindriehoek: () => sheet([[8, 8], [92, 92], [8, 92]]) + fold([8, 92], [50, 50]) + arr('M18 34 C38 40 60 62 68 82', 'M54 77 L69 84 L72 69'),
    zestien: () => sheet(Q) + [29, 50, 71].map((x) => fold([x, 8], [x, 92]) + fold([8, x], [92, x])).join(''),
  };
  return svg(px, px, D[kind](), `data-nlg-fold="${kind}"${/^(stappen|dan)_/.test(kind) ? ' data-nlg-foldarrow="1"' : ''}`);
}
/** how the sheet is folded: one drawing per fold, each with its own fold line and arrow (a sheet folded twice = two drawings) */
const vouwStap = (k, w, h) => { const two = { klein: ['stappen_staand', 'dan_klein'], kleindriehoek: ['stappen_driehoek', 'dan_kleindriehoek'] }[k] || ['stappen_' + k], px = Math.min(h, two.length > 1 ? (w - 4) / 2 : w); return `<div data-nlg-folds="${two.length}" style="display:flex;gap:4px;align-items:center;line-height:0">${two.map((s) => vouw(s, px)).join('')}</div>`; };
/** what is cut from the folded edge (left half of the hole pattern, x 0 to -40): name, half shape */
const KNIP = {
  hart: ['een hart', 'M0 -12 C-8 -30 -32 -24 -30 -4 C-29 12 -10 22 0 32 Z'], boompje: ['een boom', 'M0 -34 L-20 -8 H-12 L-28 16 H-6 V32 H0 Z'], cirkel: ['een cirkel', 'M0 -26 A26 26 0 0 0 0 26 Z'], ruit: ['een ruit', 'M0 -32 L-24 0 L0 32 Z'], vierkant: ['een vierkant', 'M0 -24 H-24 V24 H0 Z'], driehoek: ['een driehoek', 'M0 -28 L-30 24 H0 Z'], vlinder: ['een vlinder', 'M0 -4 C-3 -20 -15 -36 -30 -33 C-42 -28 -36 -4 -21 1 C-34 5 -34 27 -23 31 C-11 32 -4 20 0 9 Z'], huisje: ['een huis', 'M0 -32 L-28 -6 H-20 V28 H0 Z'], peer: ['een peer', 'M0 -34 C-12 -34 -10 -16 -14 -6 C-34 8 -26 32 0 32 Z'],
};
/** state 'dicht' = the folded sheet with the cutting line; 'open' = the shape that has been cut out, unfolded; 'half' = only half of it; 'twee' = two loose halves */
function knip(k, state, px) {
  const u = px / 100, d = KNIP[k][1], at = (x, sx, f, c, w, dash) => `<path d="${d}" transform="translate(${f1(x * u)} ${f1(50 * u)}) scale(${(sx * u * 1.2).toFixed(3)} ${(u * 1.2).toFixed(3)})" fill="${f}" stroke="${c}" stroke-width="${w}" vector-effect="non-scaling-stroke" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const b = state === 'dicht' ? rect(20 * u, 6 * u, 56 * u, 88 * u, { f: PAP, c: PAPC, w: 2.2 }) + line(76 * u, 6 * u, 76 * u, 94 * u, { c: PAPC, w: 4.4 }) + at(76, 1, 'none', INK, 2.6, '6 5')
    : state === 'open' ? at(50, 1, PAP, PAP, 0) + at(50, -1, PAP, PAP, 0) + at(50, 1, 'none', PAPC, 0.1) + outline(k, u) : state === 'half' ? at(66, 1, PAP, PAPC, 2.4) : at(40, 1, PAP, PAPC, 2.2) + at(60, -1, PAP, PAPC, 2.2);
  return svg(px, px, b, `data-nlg-cut="${k}" data-nlg-state="${state}"`);
}
/** the outline of the whole shape: both halves without the fold line */
const outline = (k, u) => { const d = KNIP[k][1].replace(/ Z$/, ''); return [1, -1].map((s) => `<path d="${d}" transform="translate(${f1(50 * u)} ${f1(50 * u)}) scale(${(s * u * 1.2).toFixed(3)} ${(u * 1.2).toFixed(3)})" fill="none" stroke="${PAPC}" stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`).join('') + line(50 * u, 50 * u, 50 * u, 50 * u, { c: 'none', w: 0 }); };

/* ------------------------------------------------------------------ laying figures: pieces on squared paper (units) */
/** kinds: V square 2x2, v square 1x1, R rectangle 2x1, L rectangle 1x2, D triangle on its long side (4 wide, 2 high), d small triangle (2 wide, 1 high), H half square (right angle), O half circle */
const STUK = {
  V: { p: [[0, 0], [2, 0], [2, 2], [0, 2]], a: 4, f: '#3F78C8', w: 'het grote vierkant' }, v: { p: [[0, 0], [1, 0], [1, 1], [0, 1]], a: 1, f: '#5FA35A', w: 'het kleine vierkant' }, R: { p: [[0, 0], [3, 0], [3, 1], [0, 1]], a: 3, f: '#E58A3A', w: 'de lange rechthoek' }, L: { p: [[0, 0], [1, 0], [1, 2], [0, 2]], a: 2, f: '#9B6BC0', w: 'de rechthoek' },
  D: { p: [[0, 2], [2, 0], [4, 2]], a: 4, f: '#D9483B', w: 'de grote driehoek' }, d: { p: [[0, 1], [1, 0], [2, 1]], a: 1, f: '#F2C14E', w: 'de kleine driehoek' }, B: { p: [[0, 0], [4, 0], [3, 1], [1, 1]], a: 3, f: '#4FA8A0', w: 'het trapezium' }, C: { a: 1.571, f: '#E4577E', w: 'de halve cirkel', arc: true, p: [[0, 1], [2, 1]] },
};
const stuk = (k, x, y, u, o = {}) => { const q = STUK[k], P = q.p.map(([a, b]) => [(x + a) * u, (y + b) * u]), st = { f: o.flat ? '#5D6670' : o.ghost ? '#FFFFFF' : q.f, c: o.flat ? '#5D6670' : INK, w: o.flat ? 1 : 2.2, dash: o.ghost ? '6 5' : '' }; return q.arc ? `<path d="M${P[0].map(f1).join(' ')} A${f1(u)} ${f1(u)} 0 0 1 ${P[1].map(f1).join(' ')} Z" fill="${st.f}" stroke="${st.c}" stroke-width="${st.w}"${st.dash ? ` stroke-dasharray="${st.dash}"` : ''} stroke-linejoin="round"/>` : poly(P, st); };
const span = (L) => { const xs = L.flatMap(([k, x]) => [x, x + Math.max(...STUK[k].p.map((p) => p[0]))]), ys = L.flatMap(([k, , y]) => [y + (STUK[k].arc ? 0 : Math.min(...STUK[k].p.map((p) => p[1]))), y + Math.max(...STUK[k].p.map((p) => p[1]))]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
/** a figure [[kind, x, y] …]; flat = its shadow only; gap = index of the empty place */
const figuur = (L, u, o = {}) => { const [a, b, c, d] = span(L); return svg((c - a) * u + 6, (d - b) * u + 6, `<g transform="translate(${f1(3 - a * u)} ${f1(3 - b * u)})">${L.map(([k, x, y], i) => stuk(k, x, y, u, { flat: o.flat, ghost: o.gap === i })).join('')}</g>`, `data-nlg-figure="${L.map((q) => q[0]).join('')}"${o.gap !== undefined ? ` data-nlg-gap="${L[o.gap][0]}"` : ''}`); };
const stukLos = (k, u) => figuur([[k, 0, 0]], u).replace('data-nlg-figure', 'data-nlg-piece');

/* ------------------------------------------------------------------ arrows, a week strip, a small ruler of steps */
const pijl = (d, px, c = T.teal) => { const a = { R: 0, D: 90, L: 180, U: 270 }[d]; return svg(px, px, `<g transform="translate(${px / 2} ${px / 2}) rotate(${a}) scale(${(px / 40).toFixed(3)})"><path d="M-15 -5 H1 V-13 L16 0 L1 13 V5 H-15 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></g>`, `data-nlg-arrow="${d}"`); };
const maan = (x, y, s) => path(`M${f1(x + s * 0.2)} ${f1(y - s * 0.46)} A${f1(s * 0.48)} ${f1(s * 0.48)} 0 1 0 ${f1(x + s * 0.44)} ${f1(y + s * 0.24)} A${f1(s * 0.4)} ${f1(s * 0.4)} 0 0 1 ${f1(x + s * 0.2)} ${f1(y - s * 0.46)} Z`, '#F2C14E', '#A9862C', 1.4);

module.exports = { vlag, LEEG, ding, juf, TAFREEL, tafreel, vouwStap, FA, svg, txt, f1, line, rect, circ, poly, C, T, path, ell, g, num, card, track, near, far, src, im, many, loose, spread, plate, same, SHAPE, volume, levelFor, water, beker, bekers, SINK, weeg, geld, prijs, beurs, klok, digi, klokLeeg, zand, klap, kleed, KL, KLNAAM, bouw, los, HALF, spiegel, stippen, vouw, KNIP, knip, STUK, figuur, stukLos, span, pijl, maan };
