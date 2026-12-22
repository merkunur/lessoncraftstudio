/**
 * no-lit-1-kit.js: the page kit of the Norwegian (bokmål) 1. trinn pages of Batch no-lit-1 (Daily Teaching System,
 * 2026-12-22), on top of the SU-1 and DE-3c kits (su-de-1-kit.js, lit-de-3c-kit.js; both only imported) and with the layout
 * ideas of nl-lit-1-kit.js (Dutch groep 3). The root is data-dk="c3-no1-<mode>", so the DE-3c check (keys, one right option,
 * text fit, extra pages) and the DK check (stack 620-740, collisions) run on these pages; noVerifyInPage adds the floors of 1. trinn.
 *
 * What is Norwegian here:
 *   - handwriting is trykkskrift in the letters of the published Norwegian tracing pages (primitives/trace-path.js, with æ, ø, å)
 *   - lydruter: one box for each sound, so ei, øy, au, ng and a double consonant get one wide box: sounds()
 *   - the teacher's page («Til læreren») is written in Norwegian: teacher()
 *
 * Marks (never printed): data-c3-item / data-c3-key (a closed item and its answer), data-c3-opt / data-c3-right, data-c3-multi
 * (several right options, the key is their 1/0 string), data-no-calc (how the gate can compute the key again), data-no-read="1"
 * on every text the child reads alone (the gate proves that it can, qa/verify-no-lit-1.js), data-no-write="word" on what the child
 * writes alone, data-lc-open on an open task. The root carries data-no-stage (the steg of scripts/readers/scope.no.js that is known).
 */
'use strict';
const S = require('./su-de-1-kit.js');
const TP = require('../../primitives/trace-path.js');
const HJ = require('../../data/literacy/no-lit-1-hjerteord.js');
const LETTER = require('../../data/tracing/letter-strokes.js');

const K = S.K, T = S.T, W = S.W, esc = S.esc;
const CSS = S.CSS + `
.no-sec > .l2-card:not(.l2-cream){flex:1 1 auto}
.no-sec > .no-grid:not([data-no-grid^="0,"]){flex:1 1 auto;grid-auto-rows:1fr}
.no-t{font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap}
.no-p{font-family:'Nunito',sans-serif;font-weight:700;color:${T.ink};white-space:normal}
.no-snd{font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal};white-space:nowrap}
.no-chip{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.teal};border-radius:999px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap;flex-shrink:0}
.no-cell{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:2px solid ${T.grid};border-radius:10px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap;flex-shrink:0}
.no-ans{box-sizing:border-box;border:2px solid ${T.ink};border-radius:7px;background:#FFFFFF;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink}}
.no-pos{border-radius:7px;border-color:${T.ink}}
.no-small{font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;line-height:19px;color:#3A3530}
`;

/* ------------------------------------------------------------------ the page */
let PG = null;
function start(level, rng, o = {}) { S.startPage(o.variant || 1); PG = { lv: level, rng, v: Number(o.variant) || 1, sec: 0, letter: 0, row: null, keys: [], open: [], read: [], printed: [], sign: !!o.sign, sf: Number(o.sign) > 1 ? Number(o.sign) : 0, signs: 0, names: [], together: [], stage: o.stage || 0, hj: o.hj === undefined ? 4 : o.hj }; return PG; }
/** a numbered exercise: the heading first, so that its items take the right number; the exercise stays one block */
const sec = (title, f, o = {}) => { PG.sec++; PG.letter = 0; PG.row = null; PG.mark = PG.keys.length; const h = S.part(PG.sec, title); PG.inside = true; const body = f(); PG.inside = false; PG.row = null; const g = o.grow ? 100 : roomy(body); return `<div class="no-sec" style="display:flex;flex-direction:column;gap:${o.gap || 7}px;width:${W}px${g ? `;flex:${g} 1 auto` : ''}">${h}${body}</div>`; };
/** how many rows of cards a section has: a page with room left makes these rows higher instead of leaving empty bands */
function roomy(body) { let rows = 0, inGrid = 0; for (const m of body.matchAll(/data-no-grid="(\d+),(\d+)"/g)) { rows += Number(m[1]); inGrid += Number(m[2]); } return rows + Math.max(0, (body.match(/class="l2-card"/g) || []).length - inGrid); }
const nextLab = () => { const i = PG.letter++, A = 'abcdefghijklmnopqrstuvwxyz'; return `${PG.sec || 1}${A[i % 26]}${i > 25 ? Math.floor(i / 26) : ''}`; };
const pushKey = (lab, k) => { PG.keys.push([lab, String(k), PG.row === null ? '' : rowName(PG.row)]); };
/* rows: a letter, or a sign a child can find without reading (start({ sign: true })): «Se på raden med firkant.» */
const SIGN = ['sirkel', 'firkant', 'trekant', 'stjerne', 'rute', 'måne', 'dråpe', 'pil', 'hjerte', 'pluss'];
const SIGN_DEF = ['sirkelen', 'firkanten', 'trekanten', 'stjerna', 'ruta', 'månen', 'dråpen', 'pila', 'hjertet', 'plusstegnet'];
const SHAPE = ['<circle cx="10" cy="10" r="7.5"/>', '<rect x="3" y="3" width="14" height="14" rx="1.5"/>', '<path d="M10 2.5 L18 17 L2 17 Z"/>', '<path d="M10 1.5 L12.5 7.3 L18.8 7.8 L14 11.9 L15.5 18.1 L10 14.8 L4.5 18.1 L6 11.9 L1.2 7.8 L7.5 7.3 Z"/>', '<path d="M10 1.5 L17 10 L10 18.5 L3 10 Z"/>',
  '<path d="M13.5 2 A8.4 8.4 0 1 0 17.6 14.6 A7.2 7.2 0 0 1 13.5 2 Z"/>', '<path d="M10 1.5 C13.5 7 16 9.6 16 12.7 A6 6 0 0 1 4 12.7 C4 9.6 6.5 7 10 1.5 Z"/>', '<path d="M2 7.5 H10.5 V3 L18.5 10 L10.5 17 V12.5 H2 Z"/>', '<path d="M10 17.5 C2 11.5 1.5 8.5 1.5 6.8 A4.3 4.3 0 0 1 10 5.4 A4.3 4.3 0 0 1 18.5 6.8 C18.5 8.5 18 11.5 10 17.5 Z"/>', '<path d="M7.3 2.5 H12.7 V7.3 H17.5 V12.7 H12.7 V17.5 H7.3 V12.7 H2.5 V7.3 H7.3 Z"/>'];
const ABC = 'abcdefghijkl';
/* sign: 3 starts at the star, for a page whose own signs are the circle, the square and the triangle */
const rowName = (i) => (PG.sign ? SIGN[i + PG.sf] : ABC[i]);
const shape = (i, s = 20, fill = T.teal) => { PG.signs = Math.max(PG.signs, i + 1); return `<svg data-no-sign="${SIGN[i]}" width="${s}" height="${s}" viewBox="0 0 20 20" fill="${fill}" style="display:block">${SHAPE[i]}</svg>`; };
/** the mark in front of row i; every key pushed after it belongs to this row */
const num = (i) => { PG.row = i; PG.mark = PG.keys.length; return PG.sign ? `<span data-dk-box style="width:20px;flex-shrink:0;line-height:0">${shape(i + PG.sf)}</span>` : `<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;color:${T.teal};width:14px">${ABC[i]}</span>`; };
/** the mark of a row whose items were made before it: the keys since the last mark belong to this row */
const rowNum = (i) => { const from = PG.mark || 0, h = num(i); for (const k of PG.keys.slice(from)) k[2] = rowName(i); PG.row = null; return h; };
/** a key written by hand: '3b' = the second row of exercise 3 */
const pushRow = (lab, k) => { const m = /\d([a-l])$/.exec(lab); PG.keys.push([lab, String(k), m ? rowName(ABC.indexOf(m[1])) : '']); };
/** what the teacher says, row by row */
const rows = (list, sep = '\n') => list.map((s, i) => (PG.sign ? `${SIGN[i + PG.sf]}: ${s}` : `${ABC[i]}) ${s}`)).join(sep);

/* ------------------------------------------------------------------ text */
const rd = (o) => (o.read === false ? '' : ' data-no-read="1"');
/** a text piece of one line; read: false = the teacher reads it */
const t = (s, size = 20, o = {}) => (PG.printed.push(String(s)), `<span class="no-t" data-dk-box${rd(o)}${o.attrs ? ' ' + o.attrs : ''} style="font-size:${size}px;line-height:${Math.round(size * 1.25)}px;${o.style || ''}">${o.html || esc(s)}</span>`);
/** a text that may wrap in a box of width w */
const p = (s, w, size = 19, o = {}) => (PG.printed.push(String(s)), `<div class="no-p" data-dk-box data-c3-fit="1"${rd(o)}${o.attrs ? ' ' + o.attrs : ''} style="width:${w}px;font-size:${size}px;line-height:${o.lh || Math.round(size * 1.4)}px;${o.style || ''}">${o.html || esc(s)}</div>`);
/** a line for the teacher or a label; never reading work */
const small = (s, w = null, style = '') => `<div class="no-small" data-dk-box style="${w ? `width:${w}px;` : 'white-space:nowrap;'}${style}">${esc(s)}</div>`;
const snd = (s, size = 26) => `<span class="no-snd" data-dk-box style="font-size:${size}px;line-height:${size + 6}px">${esc(s)}</span>`;
const row = (inner, gap = 10, style = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${style}">${inner}</div>`;
const col = (inner, gap = 8, style = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;${style}">${inner}</div>`;
const between = (inner, style = '') => `<div style="display:flex;justify-content:space-between;align-items:center;width:${W}px;${style}">${inner}</div>`;
const grid = (cards, cols, gap = 8) => { const n = cards.filter((c) => /^<div class="l2-card"/.test(c)).length; return `<div class="no-grid" data-no-grid="${n ? Math.ceil(n / cols) : 0},${n}" style="display:grid;grid-template-columns:repeat(${cols},max-content);justify-content:space-between;row-gap:${gap}px;width:${W}px">${(n ? cards.map((c) => c.replace(/(<div class="l2-card"[^>]*?[;"])height:(\d+)px/, '$1min-height:$2px')) : cards).join('')}</div>`; };
const card = (inner, w, h, style = '', attrs = '') => K.card(inner, w, h, attrs, `display:flex;align-items:center;box-sizing:border-box;${style}`);
const cream = (inner, w, h, style = '', attrs = '') => K.card(inner, w, h, attrs, `display:flex;align-items:center;box-sizing:border-box;${style}`, 'l2-card l2-cream');
const title = (s, read = true) => cream(t(s, 22, { read, style: `color:${T.teal}`, attrs: 'data-no-title="1"' }), W, 42, 'justify-content:center;');

/** a picture: 'theme/noun', 'art:<noun>' = a page drawing, or 'slot:<key>:<ord>' = a drawing still to make */
function fig(spec, size) {
  if (spec.startsWith('art:')) return S.fig({ art: spec.slice(4) }, size);
  if (!spec.startsWith('slot:')) return K.picBox(spec, size);
  const [, key, no] = spec.split(':');
  return `<div class="s1-slot" data-dk-box data-s1-slot="${esc(key)}" lang="no" style="width:${size}px;height:${size}px;font-size:11px;line-height:1.15;overflow-wrap:anywhere">Tegning kommer: ${esc(no)}</div>`;
}

/* ------------------------------------------------------------------ closed items */
/** options: strings or { html, text }; right = index. kind: chip (circle) or tick */
function pick(opts, right, o = {}) {
  const L = o.lab || nextLab(), fs = o.fs || 18, h = o.h || Math.round(fs * 1.9);
  const text = (x) => (typeof x === 'string' ? x : x.text);
  pushKey(L, o.keyText || text(opts[right]));
  opts.forEach((x) => PG.printed.push(text(x)));
  const one = (x, i) => {
    const inner = typeof x === 'string' ? `<span${rd(o)}>${esc(x)}</span>` : x.html;
    const st = `data-c3-opt="${esc(text(x))}" data-c3-right="${i === right ? 1 : 0}"`;
    if (o.kind === 'tick') return `<span class="c3-opt" data-dk-box ${st} style="gap:8px">${K.L2A.tickBox(24)}<span class="no-t" style="font-size:${fs}px;line-height:${fs + 6}px">${inner}</span></span>`;
    return `<span class="no-chip${o.cls ? ' ' + o.cls : ''}" data-dk-box ${st} style="height:${h}px;min-width:${o.minW || 44}px;padding:0 ${o.pad === undefined ? 12 : o.pad}px;font-size:${fs}px;line-height:${fs + 4}px">${inner}</span>`;
  };
  return `<div data-c3-item="${L}" data-c3-key="${esc(text(opts[right]))}"${o.calc !== undefined ? ` data-no-calc="${esc(o.calc)}"` : ''} style="display:flex;${o.wrap ? 'flex-wrap:wrap;' : ''}${o.vertical ? 'flex-direction:column;align-items:flex-start' : 'align-items:center'};gap:${o.gap === undefined ? 8 : o.gap}px${o.style ? ';' + o.style : ''}">${opts.map(one).join('')}</div>`;
}
/** several right cells: cells = [{ html, text, right }] */
function multi(cells, o = {}) {
  const L = o.lab || nextLab(), h = o.h || 38;
  pushKey(L, o.keyText || cells.filter((c) => c.right).map((c) => c.text).join(', '));
  return `<div data-c3-item="${L}" data-c3-multi="1" data-c3-key="${cells.map((c) => (c.right ? 1 : 0)).join('')}"${o.calc !== undefined ? ` data-no-calc="${esc(o.calc)}"` : ''} style="display:flex;align-items:center;${o.wrap === false ? '' : 'flex-wrap:wrap;'}justify-content:${o.justify || 'space-between'};gap:${o.gap || 6}px;${o.style || ''}">${cells.map((c) => { PG.printed.push(c.text); return `<span class="no-cell" data-dk-box data-c3-opt="${esc(c.text)}" data-c3-right="${c.right ? 1 : 0}" style="height:${h}px;min-width:${o.minW || h}px;padding:0 ${o.pad === undefined ? 6 : o.pad}px;font-size:${o.fs || 20}px;${c.style || ''}">${c.html || `<span${rd(o)}>${esc(c.text)}</span>`}</span>`; }).join('')}</div>`;
}
/** an answer box whose key is one value */
function ans(key, o = {}) {
  const L = o.lab || nextLab(); pushKey(L, o.keyText || key);
  return `<div data-c3-item="${L}" data-c3-key="${esc(key)}"${o.calc !== undefined ? ` data-no-calc="${esc(o.calc)}"` : ''}${o.write ? ` data-no-write="${esc(o.write)}"` : ''} style="display:inline-flex;flex-shrink:0"><div class="no-ans" data-dk-box data-no-box="1" style="width:${o.w || 44}px;height:${o.h || 38}px"></div></div>`;
}
/** an item answered with a pencil in the drawing or the text (a line, a cross, strokes): its key is on the teacher's page */
const open = (keyText, inner, calc, style = '') => { const lab = nextLab(); pushKey(lab, keyText); return `<div data-c3-item="${lab}" data-c3-key="${esc(keyText)}"${calc !== undefined ? ` data-no-calc="${esc(calc)}"` : ''}${style ? ` style="${style}"` : ''}>${inner}</div>`; };
/**
 * lydruter: one box for every sound of the word; given = the indexes that are printed. parts = its spellings ['b', 'oe', 'k'].
 * The empty boxes are one item (its key = the word).
 */
function sounds(parts, given = [], o = {}) {
  const L = o.lab || nextLab(), w = parts.join(''), h = o.h || 38; pushKey(L, o.keyText || w);
  const wd = (s) => (o.even ? o.w || 44 : (o.w || 34) + (s.length - 1) * 13);
  return `<div data-c3-item="${L}" data-c3-key="${esc(w)}" data-no-calc="${esc(o.calc || 'lyder:' + w + ':' + given.join(''))}" data-no-write="${esc(w)}" style="display:flex;gap:4px;align-items:center;flex-shrink:0">${parts.map((s, i) => `<div class="no-ans" data-dk-box data-no-box="1"${given.includes(i) ? ' data-no-given="1"' : ''} style="width:${wd(s)}px;height:${h}px;font-size:${o.fs || 23}px;line-height:${h - 4}px">${given.includes(i) ? esc(s) : ''}</div>`).join('')}</div>`;
}

/* ------------------------------------------------------------------ order without tells */
/** n places of the right option among m: balanced, no simple run; the first place moves on from copy to copy */
function positions(rng, n, m) {
  const first = (PG.v + PG.sec) % m;
  for (let k = 0; k < 400; k++) {
    const q = rng.shuffle(Array.from({ length: Math.ceil(n / m) * m }, (_, i) => i % m)).slice(0, n);
    if (k < 300 && q[0] !== first) continue;
    if (n >= 3 && new Set(q).size < 2) continue;
    if (n >= 4 && (q.every((x, i) => !i || x === (q[i - 1] + 1) % m) || q.every((x, i) => !i || x === (q[i - 1] + m - 1) % m))) continue;
    if (n >= 4 && m < n && K.patterned(q.map((x) => x === q[0]))) continue;
    return q;
  }
  return Array.from({ length: n }, (_, i) => (i * 2 + (i > 2 ? 1 : 0)) % m);
}
/** right and wrong mixed without a pattern; the kind that comes first changes from copy to copy */
function unpat(rng, list, f) {
  const one = list.filter((x) => f(x)), two = list.filter((x) => !f(x)), few = one.length === 1 ? one : two.length === 1 ? two : null;
  if (few && list.length > 2) { const o = rng.shuffle(few === one ? two : one); o.splice((PG.v + PG.sec) % list.length, 0, few[0]); return o; }
  const want = (PG.v + PG.sec) % 2 === 0; let out = null;
  for (let k = 0; k < 60; k++) { out = K.shuffleUnpatterned(rng, list, f); if (!!f(out[0]) === want) return out; }
  return out;
}
const place = (rng, right, wrongs, pos) => { const w = rng.shuffle(wrongs.slice()); w.splice(Math.min(pos, w.length), 0, right); return { opts: w, right: Math.min(pos, wrongs.length) }; };
/** k entries of a pool, one copy after the other; step = how far the next copy starts */
function window(pool, k, variant, salt = 0, step = k) {
  const n = pool.length; if (n <= k) return pool.slice();
  const q = ((Number(variant) || 1) - 1) * step, at = (q + Math.floor(q / n) + salt) % n; return Array.from({ length: k }, (_, j) => pool[(at + j) % n]);
}
const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 100003; return h; };
const keyOf = (x) => hash(typeof x === 'string' ? x : JSON.stringify(x));
/** the same, from an order that has nothing to do with the bank's own order */
const asText = (a) => (a && typeof a === 'object' && !Array.isArray(a) ? JSON.stringify(a) : a);
const salted = (a, salt) => { let x = (hash(asText(a)) + Math.imul(hash('z' + salt) + 1, 0x9E3779B1)) >>> 0; x ^= x >>> 15; x = Math.imul(x, 0x85ebca6b) >>> 0; x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35) >>> 0; return (x ^ (x >>> 16)) >>> 0; };
const deal = (pool, k, v, salt = '', step = k) => window(pool.slice().sort((a, b) => salted(a, salt) - salted(b, salt) || keyOf(a) - keyOf(b)), k, v, 0, step);
const rot = (l, k) => { const n = l.length || 1, r = ((k % n) + n) % n; return l.slice(r).concat(l.slice(0, r)); };
const nth = (list, v) => list[(v - 1) % list.length];

/* ------------------------------------------------------------------ writing: trykkskrift on school lines */
const lane = (svg, w, h, attrs = '') => `<div data-dk-box data-lc-open="1"${attrs} style="line-height:0;flex-shrink:0;width:${w}px;height:${h}px;overflow:hidden">${svg}</div>`;
const gH = (h) => Math.round(h * 0.6);
/** Norwegian trykkskrift writes J without the bar on top: the bar is taken out of the drawn letter */
const J2 = LETTER.glyphFor('J').strokes, J_BAR = J2[0].d;
const noBar = (svg) => svg.replace(/<path d="([^"]*)"[^>]*\/>(?=<path d="([^"]*)")/g, (m, d, next) => (d === J_BAR && next === J2[1].d ? '' : m));
/**
 * How the letter is written: a pale letter in a small box, an arrow along each stroke and the numbers 1, 2, 3 where the letter
 * has more than one stroke. The writing lane beside it carries no dots or arrows, so nothing covers a small letter.
 */
const sample = (d) => { const n = (d.match(/-?[\d.]+/g) || []).map(Number), r = [[n[0], n[1]]]; if (/L/.test(d)) { for (let i = 2; i + 1 < n.length; i += 2) r.push([n[i], n[i + 1]]); return r; } let [px, py] = r[0]; for (let i = 2; i + 5 < n.length; i += 6) { const [a, b, c, e, x, y] = n.slice(i, i + 6); for (const q of [0.25, 0.5, 0.75, 1]) { const u = 1 - q; r.push([u * u * u * px + 3 * u * u * q * a + 3 * u * q * q * c + q * q * q * x, u * u * u * py + 3 * u * u * q * b + 3 * u * q * q * e + q * q * q * y]); } px = x; py = y; } return r; };
function strokeModel(text, w, h) {
  const it = LETTER.textGlyphs(text).items[0], st = text === 'J' ? it.strokes.slice(1) : it.strokes, all = st.flatMap((s) => sample(s.d)), xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), many = st.length > 1, k = Math.min((h - (many ? 17 : 12)) / (y1 - y0), (w - (many ? 24 : 14)) / (x1 - x0), 0.66);
  const X0 = w / 2 - (x0 + x1) / 2 * k, Y0 = h / 2 + (many ? 2 : 0) - (y0 + y1) / 2 * k, at = ([x, y]) => [X0 + x * k, Y0 + y * k], f1 = (n) => n.toFixed(1), C = T.coral, used = [];
  const pale = st.map((s) => `<path d="${s.d}" transform="translate(${X0.toFixed(2)} ${Y0.toFixed(2)}) scale(${k.toFixed(4)})" fill="none" stroke="${T.grid}" stroke-width="${(6 / k).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const mid = [w / 2, Y0 + (y0 + y1) / 2 * k];
  const inkNear = (q, r) => all.some((z) => { const m = at(z); return Math.hypot(m[0] - q[0], m[1] - q[1]) < r; });
  const marks = st.map((s, i) => {
    const P0 = sample(s.d).map(at), len = P0.reduce((l, q, j) => (j ? l + Math.hypot(q[0] - P0[j - 1][0], q[1] - P0[j - 1][1]) : 0), 0); let line = '';
    if (len > 5) {
      const stop = Math.min(len - 1, Math.max(7, len * 0.86)); let L = 0; const seg = [P0[0]];
      for (let j = 1; j < P0.length && L < stop; j++) { const a = seg[seg.length - 1], b = P0[j], q = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!q) continue; const f = Math.min(1, (stop - L) / q); seg.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); L += q * f; }
      const e = seg[seg.length - 1], back = seg.slice().reverse().find((q) => Math.hypot(q[0] - e[0], q[1] - e[1]) > 3) || seg[0], ang = Math.atan2(e[1] - back[1], e[0] - back[0]), hd = (r, z) => `${f1(e[0] + Math.cos(ang) * r - Math.sin(ang) * z)},${f1(e[1] + Math.sin(ang) * r + Math.cos(ang) * z)}`;
      line = `<polyline points="${seg.map((q) => q.map(f1).join(',')).join(' ')}" fill="none" stroke="${C}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${hd(3.6, 0)} ${hd(-1.4, 2.7)} ${hd(-1.4, -2.7)}" fill="${C}"/>`;
    }
    if (!many) return line;
    let best = null; const a = P0[0], own = P0.find((q) => Math.hypot(q[0] - a[0], q[1] - a[1]) > 9) || P0[P0.length - 1];
    for (let g = 0; g < 24; g++) for (const r of [8, 9.5, 11]) { const an = g * Math.PI / 12, q = [a[0] + Math.cos(an) * r, a[1] + Math.sin(an) * r]; if (q[0] < 4 || q[0] > w - 4 || q[1] < 5 || q[1] > h - 5) continue; const cost = r + (inkNear(q, 6.6) ? 40 : 0) + (used.some((u) => Math.hypot(u[0] - q[0], u[1] - q[1]) < 9) ? 60 : 0) - Math.hypot(q[0] - mid[0], q[1] - mid[1]) * 0.15 + Math.hypot(q[0] - own[0], q[1] - own[1]) * 0.35; if (!best || cost < best.cost) best = { q, cost }; }
    const q = best ? best.q : a; used.push(q);
    return line + `<text x="${f1(q[0])}" y="${f1(q[1] + 3.4)}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="10" fill="${T.ink}">${i + 1}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-no-guides="${st.length}">${pale}${marks}</svg>`;
}
/** the lane of the shared primitive without its start points and arrow heads */
const bare = (svg) => noBar(svg).replace(/<circle [^>]*\/>/g, '').replace(/<polygon [^>]*\/>/g, '');
/** n empty writing lines */
const lines = (n, o = {}) => { const h = o.h || 46, w = Math.round(o.w || W); return col(Array.from({ length: n }, () => lane(TP.writingRow({ w, h, glyphH: gH(h), xHeight: true }).svg, w, h, ` data-no-lines="1"${o.write ? ` data-no-write="${esc(o.write)}"` : ''}`)).join(''), o.gap || 3); };
/** one writing line with a word printed on it: solid (to copy) or dashed (to trace) */
const word1 = (text, o = {}) => { const h = o.h || 46, w = Math.round(o.w || W); return lane(noBar(TP.strokeWordLane({ text, w, h, glyphH: gH(h), reps: 1, stack: true, modelless: !!o.trace }).svg), w, h, ` data-no-lane="${esc(text)}"${o.trace ? ' data-no-write="' + esc(text) + '"' : ' data-no-model="1"'}`); };
/** a letter: how it is written (arrows and numbers), then a solid one, dashed ones and `empty` free places */
const letterLane = (text, o = {}) => { const h = o.h || 62, w = Math.round(o.w || W); if (o.plain) return lane(TP.strokeWordLane({ text, w, h, glyphH: Math.round(h * 0.56), reps: 3 }).svg, w, h, ` data-no-lane="${esc(text)}"`); const m = h > 54 ? 60 : 52, lw = w - m - 4; return row(`<div data-dk-box data-no-strokes="${esc(text)}" style="line-height:0;flex-shrink:0;width:${m}px;height:${h}px">${strokeModel(text, m, h)}</div>` + lane(bare(TP.strokeLetterLane({ text, w: lw, h, glyphH: Math.round(h * 0.56), reps: o.reps || 6, emptyCount: o.empty === undefined ? 2 : o.empty, lowercase: text === text.toLowerCase() }).svg), lw, h, ` data-no-lane="${esc(text)}"`), 4); };

/* ------------------------------------------------------------------ the teacher's page */
const note = (s) => { PG.open.push(s); };
const readAloud = (label, s) => { PG.read.push({ label, text: s }); };
const names = (list) => { if (!list.length) return; const q = PG.inside ? PG.sec : PG.sec + 1, o = PG.names.find((x) => x[0] === q); if (o) o[1].push(...list); else PG.names.push([q, [...list]]); };
/** words the class reads together before the child reads alone (printed on the page in a small frame) */
const together = (list) => { PG.together.push(...list); return cream(row(small(list.length === 1 ? 'Les dette ordet sammen først:' : 'Les disse sammen først:') + list.map((w) => `<span class="no-t" data-dk-box data-no-together="${esc(w)}" style="font-size:18px;line-height:23px">${esc(w)}</span>`).join(''), 20), W, 38, 'padding:0 14px;'); };
/** the hjerteord of these sentences that no lesson has taught yet (PG.hj = how many of the four groups are taught before this page) */
const FREE = ['et', 'min', 'der', 'skal', 'hei', 'glad'];
const heartsIn = (texts, groups, stage) => { const taught = new Set(HJ.slice(0, groups).flatMap((g) => Object.keys(g.ord))), all = new Set(HJ.flatMap((g) => Object.keys(g.ord)).concat(stage < 10 ? FREE : [])); return [...new Set(texts.join(' ').toLowerCase().split(/[^a-zæøå]+/))].filter((w) => all.has(w) && !taught.has(w)); };
/** a frame above the sentences with the words the class reads together first; '' when every word is taught */
const firstTogether = (texts) => { const l = heartsIn(texts, PG.hj, PG.stage); return l.length ? together(l) : ''; };
function teacher(titleText, aim, hint = '') {
  const byPart = {};
  for (const [L, k, r] of PG.keys) { const q = L.replace(/[a-z]+\d*$/, ''), l = (byPart[q] = byPart[q] || []), z = l[l.length - 1]; if (r && z && z.r === r) z.k.push(k); else l.push({ r, k: [k] }); }
  const keyText = Object.entries(byPart).map(([q, l]) => `Oppgave ${q}: ${l.map((x) => `${x.r && l.length > 1 ? x.r + (PG.sign ? ': ' : ') ') : ''}${x.k.join(', ')}`).join(' · ')}`).join('\n');
  const parts = [{ label: 'Hva lærer eleven?', text: aim }];
  if (PG.sign && PG.signs > 1) parts.push({ label: 'Finn raden', text: `Hver rad har et tegn: ${SIGN.slice(PG.sf, PG.signs).join(', ')}. Si for eksempel: «Se på raden med ${PG.sf ? 'stjerne' : 'sirkel'}.»`, small: true });
  if (PG.names.length) parts.push({ label: 'Bildene heter', text: 'Si navnet på bildene sammen først.\n' + PG.names.map(([q, l]) => `Oppgave ${q}: ${[...new Set(l)].join(', ')}`).join('\n'), pre: true, small: true });
  for (const r of PG.read) parts.push({ label: r.label, text: r.text, read: true, pre: true });
  if (PG.keys.length) parts.push({ label: 'Fasit', text: keyText, pre: true, small: PG.keys.length > 16 || keyText.length > 700 });
  if (PG.open.length) parts.push({ label: 'Merk', text: [...new Set(PG.open)].join(' '), small: true });
  if (hint) parts.push({ label: 'Tips', text: hint, small: true });
  return [{ title: 'Til læreren: ' + titleText, bodyHtml: K.teacherPage(titleText, parts).bodyHtml }];
}
/** the root of a page: at least 660 px tall, the exercises spread over it */
const root = (mode, inner, o = {}) => `<div class="dk-root" data-ws-content data-dk="c3-no1-${mode}" data-lc-band="G1" data-no-stage="${PG.stage}"${o.known ? ` data-no-known="${esc(o.known)}"` : ''} lang="no" style="display:flex;flex-direction:column;justify-content:space-between;gap:${o.gap || 10}px;width:${W}px;min-height:${o.minH || 668}px"><style>${CSS}${o.ring ? '.ws-head{padding-top:7px}' : ''}</style>${inner}</div>`;
/** an open drawing place that takes the room that is left */
const draw = (label, minH = 90) => `<div data-lc-open="1" style="display:flex;flex:1 1 auto;min-height:${minH}px">${K.drawBox(W, minH, label, '', 'flex:1 1 auto')}</div>`;
const drawRow = (labels, h) => row(labels.map((s) => `<div data-lc-open="1" style="display:flex">${K.drawBox(Math.floor((W - (labels.length - 1) * 10) / labels.length), h, s)}</div>`).join(''), 10);

/* ------------------------------------------------------------------ the in-page check (1. trinn floors) */
function noVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-no1-"]'); if (!R) return ['no no-lit-1 root'];
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < 40) f.push(`a picture ${Math.round(rect(im).width)} px wide (1. trinn: 40 or more)`); });
  R.querySelectorAll('.no-t, .no-p, .no-chip, .no-cell').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 15) f.push(`a word below 15 px: "${e.textContent.slice(0, 30)}"`); });
  R.querySelectorAll('.no-t, .no-chip, .no-cell, .no-snd').forEach((s) => {
    if (s.scrollWidth > s.clientWidth + 1 && getComputedStyle(s).display !== 'inline') f.push(`a word runs out of its box: "${s.textContent.slice(0, 40)}"`);
    const b = s.parentElement.closest('[data-dk-box]') || R, r = rect(s), u = rect(b); if (r.right > u.right + 1 || r.left < u.left - 1) f.push(`a line is cut off: "${s.textContent.slice(0, 40)}"`);
  });
  R.querySelectorAll('.no-chip, .no-cell').forEach((e) => { if (rect(e).height < 30) f.push('a chip below 30 px'); });
  R.querySelectorAll('[data-no-box]').forEach((e) => { if (rect(e).height < 30 || rect(e).width < 26) f.push('an answer box too small'); });
  R.querySelectorAll('.l2-card').forEach((c) => { const u = rect(c); c.querySelectorAll('[data-dk-box]').forEach((e) => { const r = rect(e); if (r.width > 1 && (r.bottom > u.bottom + 1 || r.right > u.right + 1)) f.push(`a box runs out of its card: "${e.textContent.slice(0, 30)}"`); }); });
  R.querySelectorAll('[data-s1-slot]').forEach((e) => f.push('an open picture slot: ' + e.dataset.s1Slot));
  // a title never breaks inside a word
  document.querySelectorAll('.ws-title').forEach((h) => { const w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) for (const m of n.data.matchAll(/[^\s\u00a0]+/g)) { const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); if (new Set([...g.getClientRects()].map((r) => Math.round(r.top / 6))).size > 1) f.push('the title breaks inside a word: ' + m[0]); } });
  // the ring of a big Å stays on the page
  document.querySelectorAll('.ws-page').forEach((q) => { const h = q.querySelector('.ws-title'); if (h && /^Å/.test(h.textContent.trim()) && rect(h).top - rect(q).top < 6) f.push('the ring of Å in the title is cut off'); });
  const foreign = /\b(Zeichnung|Aufgabe|Lösung|Lehrkraft|Exercice|Corrigé|Dessin|Uppgift|Facit|Answer|Teacher|Opdracht|leerkracht|Antwoorden|och|inte|bokstäver)\b/.exec(document.body.textContent); if (foreign) f.push('a foreign word on a Norwegian page: ' + foreign[0]);
  return f;
}
async function verifyAll(page) {
  const { dkVerifyInPage } = require('./dk-kinder.js');
  return [].concat(await page.evaluate(dkVerifyInPage), await page.evaluate(K.c3VerifyInPage), await page.evaluate(noVerifyInPage));
}
/** build one page: M = { fn, short, aim, hint, sign?, stage, root? } */
function buildPage(mode, M, { difficulty }, ctx, extra) {
  const v = Number(ctx.seedVariant || ctx.variant || 1); start(difficulty, ctx.rng, { variant: v, sign: M.sign, stage: M.stage, hj: M.hj });
  const inner = M.fn({ level: difficulty, v, ...(extra || {}) }, ctx.rng);
  const keys = PG.keys.map((k) => k.slice()), read = PG.read.map((r) => r.text), words = [...new Set(PG.printed)];
  const hint = Array.isArray(M.hint) ? M.hint[difficulty - 1] : M.hint;
  const extraPages = teacher(M.short, typeof M.aim === 'function' ? M.aim(difficulty) : M.aim, hint);
  return { bodyHtml: root(mode, inner, { known: M.known, ...(M.root || {}) }), extraPages, meta: { mode: 'no-' + mode, level: difficulty, variant: v, keys, read, words } };
}
const levelSetWords = (m) => m.keys.map((k) => k[1]).concat(m.read, m.words);

module.exports = { S, K, T, W, esc, CSS, SIGN, sec, start, nextLab, pushKey: pushRow, num, rowNum, shape, rows, rowName, t, p, small, snd, row, col, between, grid, card, cream, title, fig, pick, multi, ans, open, sounds, positions, unpat, place, window, deal, nth, rot, hash, keyOf,
  lines, word1, letterLane, lane, note, readAloud, names, together, firstTogether, heartsIn, teacher, root, draw, drawRow, noVerifyInPage, verifyAll, buildPage, levelSetWords, page: () => PG };
