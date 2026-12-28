/**
 * _da-lit-1-kit.js: the page kit of the Danish 1. klasse literacy pages (Batch da-lit-1, Daily Teaching System, 2026-12-28): the kit of
 * fi-lit-1 (layout, dealing over five copies, school lines) with Danish words. The root is data-dk="c3-da1-<mode>", so the DE-3c check
 * (keys, one right option, text fit, extra pages) and the DK check (stack 620-740, collisions) run on these pages.
 *
 * What is Danish here:
 *   - trykbogstaver on school lines, æ, ø and å included; J and I without bars; no joined writing (grundskrift comes in 2. klasse)
 *   - lydstreger: one box for each sound a child writes: sounds()
 *   - what a child can read is known from data/literacy/da-lit-1-ord.js (frozen from scripts/readers/gate.da.js); a word of a later trin
 *     stands in the frame «Læs disse sammen først»: firstTogether()
 *   - the teacher's page, «Til læreren»: teacher()
 *
 * Marks (never printed): data-c3-item / data-c3-key (a closed item and its answer), data-c3-opt / data-c3-right, data-c3-multi
 * (several right options, the key is their 1/0 string), data-no-calc (how the gate can compute the key again), data-no-read="1"
 * on every text the child reads alone (the gate proves that it can, qa/verify-da-lit-1.js), data-no-write="word" on what the child
 * writes alone, data-lc-open on an open task. The root carries data-no-stage (the trin of scripts/readers/scope.da.js that is known).
 */
'use strict';
const S = require('../su-de-1-kit.js');
const TP = require('../../../primitives/trace-path.js');
const TV = require('../../../data/literacy/da-lit-1-ord.js');
const LETTER = require('../../../data/tracing/letter-strokes.js');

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
function start(level, rng, o = {}) { S.startPage(o.variant || 1); PG = { lv: level, rng, v: Number(o.variant) || 1, sec: 0, letter: 0, row: null, keys: [], open: [], read: [], printed: [], sign: !!o.sign, sf: Number(o.sign) > 1 ? Number(o.sign) : 0, signs: 0, names: [], together: [], spelt: [], stage: o.stage || 0, lisa: o.lisa || [] }; return PG; }
/** a numbered exercise: the heading first, so that its items take the right number; the exercise stays one block */
const sec = (title, f, o = {}) => { PG.sec++; PG.letter = 0; PG.row = null; PG.mark = PG.keys.length; const h = S.part(PG.sec, title); PG.inside = true; const body = f(); PG.inside = false; PG.row = null; const g = o.grow ? 100 : roomy(body); return `<div class="no-sec" style="display:flex;flex-direction:column;gap:${o.gap || 7}px;width:${W}px${g ? `;flex:${g} 1 auto` : ''}">${h}${body}</div>`; };
/** how many rows of cards a section has: a page with room left makes these rows higher instead of leaving empty bands */
function roomy(body) { let rows = 0, inGrid = 0; for (const m of body.matchAll(/data-no-grid="(\d+),(\d+)"/g)) { rows += Number(m[1]); inGrid += Number(m[2]); } return rows + Math.max(0, (body.match(/class="l2-card"/g) || []).length - inGrid); }
const nextLab = () => { const i = PG.letter++, A = 'abcdefghijklmnopqrstuvwxyz'; return `${PG.sec || 1}${A[i % 26]}${i > 25 ? Math.floor(i / 26) : ''}`; };
const pushKey = (lab, k) => { PG.keys.push([lab, String(k), PG.row === null ? '' : rowName(PG.row)]); };
/* rows: a letter, or a sign a child can find without reading (start({ sign: true })): «Se på raden med firkant.» */
const SIGN = ['cirkel', 'firkant', 'trekant', 'stjerne', 'rude', 'måne', 'dråbe', 'pil', 'hjerte', 'plus'];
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

/** a picture: 'theme/noun', 'art:<noun>' = a page drawing, 'd:<kind>-<id>' = drawn in code (_da-lit-k-art.js), or 'slot:<key>:<ord>' = a drawing still to make */
function fig(spec, size) {
  if (spec.startsWith('art:')) return S.fig({ art: spec.slice(4) }, size);
  if (spec.startsWith('d:')) { const m = /^d:(\w+)-(.+)$/.exec(spec), D = require('./_da-lit-k-art.js').DRAWN; return `<div data-dk-box data-c3-icon="${esc(spec.slice(2))}" style="line-height:0;flex-shrink:0;width:${size}px;height:${size}px">${D[m[1]](m[2], size)}</div>`; }
  if (!spec.startsWith('slot:')) return K.picBox(spec, size);
  const [, key, no] = spec.split(':');
  return `<div class="s1-slot" data-dk-box data-s1-slot="${esc(key)}" lang="da" style="width:${size}px;height:${size}px;font-size:11px;line-height:1.15;overflow-wrap:anywhere">Billede kommer: ${esc(no)}</div>`;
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
 * one box for every letter of the word (a long sound has two); given = the indexes that are printed. parts = its spellings ['b', 'oe', 'k'].
 * The empty boxes are one item (its key = the word).
 */
function sounds(parts, given = [], o = {}) {
  const L = o.lab || nextLab(), w = parts.join(''), h = o.h || 38; pushKey(L, o.keyText || w); if (given.length < parts.length) PG.spelt.push(parts.map((s, i) => (given.includes(i) ? s.toUpperCase() : s)).join(''));
  const wd = (s) => (o.even ? o.w || 44 : (o.w || 34) + (s.length - 1) * 13);
  return `<div data-c3-item="${L}" data-c3-key="${esc(w)}" data-no-calc="${esc(o.calc || 'lyder:' + w + ':' + given.join(''))}" data-no-write="${esc(w)}" style="display:flex;gap:4px;align-items:center;flex-shrink:0">${parts.map((s, i) => `<div class="no-ans" data-dk-box data-no-box="1"${given.includes(i) ? ' data-no-given="1"' : ''} style="width:${wd(s)}px;height:${h}px;font-size:${o.fs || 23}px;line-height:${h - 4}px">${given.includes(i) ? esc(s) : ''}</div>`).join('')}</div>`;
}

/* ------------------------------------------------------------------ order without tells */
/**
 * One table for the five copies of a level (review of 25 December 2026): a slot never has its answer on the same side in all five
 * copies, and no row of four runs 1-2-2-1. Table = 5 rows (one a copy) of n places among m. Two options in four rows: the order the
 * reviewer wrote. Nothing here is drawn by chance, so what is true of the table is true of the printed copies.
 */
const TWO4 = [[1, 0, 1, 1], [0, 1, 0, 0], [1, 1, 0, 1], [0, 0, 1, 0], [1, 0, 0, 0]], TABLES = {};
const lcg = (s) => { let x = hash(s) + 1; return () => { x = (Math.imul(x, 1103515245) + 12345) & 0x7fffffff; return (x >>> 8) / 0x800000; }; };
const mirror = (q) => q.length > 3 && q.every((x, i) => x === q[q.length - 1 - i]);
const rowBad = (q, m) => (q.length > 2 && new Set(q).size < 2) || mirror(q) || (q.length > 3 && (q.every((x, i) => !i || x === (q[i - 1] + 1) % m) || q.every((x, i) => !i || x === (q[i - 1] + m - 1) % m))) || (q.length > 3 && m < q.length && K.patterned(q.map((x) => x === q[0])));
function table(n, m, salt) {
  const id = `${n}|${m}|${salt}`; if (TABLES[id]) return TABLES[id];
  if (n === 4 && m === 2) return (TABLES[id] = salt % 2 ? TWO4 : TWO4.map((q) => q.map((x) => 1 - x)));
  const r = lcg(id), shuffle = (l) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  for (let k = 0; k < 20000; k++) {
    const cols = Array.from({ length: n }, () => shuffle(shuffle(Array.from({ length: m }, (_, i) => i)).concat(shuffle(Array.from({ length: m }, (_, i) => i)), shuffle(Array.from({ length: m }, (_, i) => i))).slice(0, Math.max(5, m)).slice(0, 5)));
    const rows = Array.from({ length: 5 }, (_, c) => cols.map((q) => q[c]));
    if (rows.some((q) => rowBad(q, m)) || (n > 2 && new Set(rows.map(String)).size < 5) || new Set(rows.map((q) => q[0])).size < 2) continue;
    return (TABLES[id] = rows);
  }
  throw new Error('no table ' + id);
}
const copyRow = (n, m, salt) => table(n, m, salt)[(PG.v - 1) % 5].slice();
/** how many of four yes/no rows are right on this copy: the order of the table needs one or three */
const kyllaN = (v, sec = 1) => 4 - table(4, 2, sec)[(v - 1) % 5].reduce((a, x) => a + x, 0);
/** the next cnt(v) of a list for copy v, going on where the copy before it ended; two of six: starts that never give a pair twice */
const osa = (l, v, cnt) => { const c = (v - 1) % 5; if (cnt(1) === 2 && cnt(2) === 2 && l.length === 6) return rot(l, [0, 2, 4, 1, 3][c]).slice(0, 2); let s = 0; for (let i = 1; i <= c; i++) s += cnt(i); return rot(l, s).slice(0, cnt(v)); };
/** a title before more text: no colon or full stop after a question mark */
const otsi = (t) => (/[?!]$/.test(t) ? t : t + ':');
/** the second task of four rows with two options on a page takes the table the other way round */
const saltOf = (n, m) => { if (n !== 4 || m !== 2) return PG.sec; PG.two4 = (PG.two4 || 0) + 1; return PG.two4; };
/** n places of the right option among m: balanced, no simple run; the place moves on from copy to copy */
function positions(rng, n, m) {
  if (n <= 12 && m >= 2) return copyRow(n, m, saltOf(n, m));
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
  const N = list.length, isCells = list[0] && typeof list[0] === 'object' && 'right' in list[0], nT = list.filter((x) => f(x)).length;
  if (!isCells && N >= 3 && N <= 10 && nT && nT < N) {
    if (N > 4 && Math.min(nT, N - nT) === 1) { const lone = nT === 1, o = rng.shuffle(list.filter((x) => !!f(x) !== lone)); o.splice([1, 3, 0, 4, 2][(PG.v + (PG.row || 0) - 1) % 5] % N, 0, list.find((x) => !!f(x) === lone)); return o; }
    const want = copyRow(N, 2, saltOf(N, 2)), all = []; const go = (q, k) => { if (q.length === N) { if (!k) all.push(q); return; } if (k) go(q.concat(0), k - 1); if (N - q.length > k) go(q.concat(1), k); }; go([], nT);
    const good = all.filter((q) => (N > 4 || Math.min(nT, N - nT) < 2 ? !rowBad(q, 2) : !mirror(q) && !/^(0101|1010)$/.test(q.join('')))), pool = good.length ? good : all, cost = (q) => q.reduce((a, x, i) => a + (x === want[i] ? 0 : 1), 0) * 1000 + hash(q.join('') + PG.v) % 997;
    const q = pool.map((x) => [x, cost(x)]).sort((a, b) => a[1] - b[1])[0][0], one1 = rng.shuffle(list.filter((x) => f(x))), two1 = rng.shuffle(list.filter((x) => !f(x)));
    return q.map((x) => (x ? two1.shift() : one1.shift()));
  }
  if (isCells && N >= 3 && N <= 10 && nT && nT < N) { // the rows of one section: never the right cell in the same column all the way down
    const key = PG.sec + '|' + N, was = ((PG.rows = PG.rows || {})[key] = PG.rows[key] || []), all = [], first = (PG.v + PG.sec) % 2;
    const go = (q, k) => { if (q.length === N) { if (!k) all.push(q); return; } if (k) go(q.concat(1), k - 1); if (N - q.length > k) go(q.concat(0), k); }; go([], nT);
    const good = all.filter((q) => (N > 4 || Math.min(nT, N - nT) < 2 ? !mirror(q) : true) && !(N > 3 && q.every((x, i) => !i || x !== q[i - 1])) && !(N > 5 && (/^1+0+$/.test(q.join('')) || /^0+1+$/.test(q.join('')))));
    const col = (i) => was.reduce((t, r) => t + r[i], 0) / Math.max(1, was.length), pool = good.length ? good : all;
    const cost = (q) => (was.length ? (q[0] === was[was.length - 1][0] ? 2 : 0) + q.reduce((t, x, i) => t + (x ? col(i) * (i ? 1 : 2) : 0), 0) : q[0] === first ? 0 : 5) + (salted(q.join(''), PG.v + '|' + was.length + '|' + PG.sec) % 997) / 997;
    const q = pool.map((x) => [x, cost(x)]).sort((x, y) => x[1] - y[1])[0][0]; was.push(q);
    const y1 = rng.shuffle(list.filter((x) => f(x))), n1 = rng.shuffle(list.filter((x) => !f(x))); return q.map((x) => (x ? y1.shift() : n1.shift()));
  }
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
/** k of a small pool for copy v: what the copies before it used least comes first, and no two of five copies get the same set as long as the pool allows it */
function vuoro(list, k, v, salt = '') {
  const used = new Map(), sets = new Set(), five = Math.floor((v - 1) / 5); let out = [];
  for (let c = 1; c <= ((v - 1) % 5) + 1; c++) {
    const o = list.map((x) => [x, used.get(x) || 0, salted(x, `${salt}${five}${c}`)]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map((x) => x[0]), id = (l) => l.map((x) => asText(x)).sort().join('|');
    out = o.slice(0, k); for (let j = k; sets.has(id(out)) && j < o.length; j++) for (let i = k - 1; i >= 0 && sets.has(id(out)); i--) { const t = o.slice(0, k); t[i] = o[j]; out = t; }
    sets.add(id(out)); out.forEach((x) => used.set(x, (used.get(x) || 0) + 1));
  }
  return out;
}

/* ------------------------------------------------------------------ writing: trykbogstaver on school lines */
/** The tails of g, j, p, q and y are those of the shared table (data/tracing/letter-strokes.js) */
const deepD = (d) => d, deep = (svg) => svg;
const lane = (svg, w, h, attrs = '') => `<div data-dk-box data-lc-open="1"${attrs} style="line-height:0;flex-shrink:0;width:${w}px;height:${h}px;overflow:hidden">${deep(svg)}</div>`;
const gH = (h) => Math.round(h * 0.6);
/** Danish trykbogstaver: J has no bar on top and I is one stroke; the bars are taken out of the drawn letter */
const J2 = LETTER.glyphFor('J').strokes, J_BAR = J2[0].d, I3 = LETTER.glyphFor('I').strokes, I_BARS = new Set([I3[0].d, I3[2].d]);
const noBar = (svg) => svg.replace(/<path d="([^"]*)"[^>]*\/>/g, (m, d) => (I_BARS.has(d) ? '' : m)).replace(/<path d="([^"]*)"[^>]*\/>(?=<path d="([^"]*)")/g, (m, d, next) => (d === J_BAR && next === J2[1].d ? '' : m));
/**
 * How the letter is written: a pale letter in a small box, an arrow along each stroke and the numbers 1, 2, 3 where the letter
 * has more than one stroke. The writing lane beside it carries no dots or arrows, so nothing covers a small letter.
 */
const sample = (d) => { const n = (d.match(/-?[\d.]+/g) || []).map(Number), r = [[n[0], n[1]]]; if (/L/.test(d)) { for (let i = 2; i + 1 < n.length; i += 2) r.push([n[i], n[i + 1]]); return r; } let [px, py] = r[0]; for (let i = 2; i + 5 < n.length; i += 6) { const [a, b, c, e, x, y] = n.slice(i, i + 6); for (const q of [0.25, 0.5, 0.75, 1]) { const u = 1 - q; r.push([u * u * u * px + 3 * u * u * q * a + 3 * u * q * q * c + q * q * q * x, u * u * u * py + 3 * u * u * q * b + 3 * u * q * q * e + q * q * q * y]); } px = x; py = y; } return r; };
function strokeModel(text, w, h) {
  const it = LETTER.textGlyphs(text).items[0], st = (text === 'J' && it.strokes.length > 1 ? it.strokes.slice(-1) : text === 'I' && it.strokes.length > 2 ? [it.strokes[1]] : it.strokes).map((s) => (/[gjpqy]/.test(text) ? { ...s, d: deepD(s.d) } : s)), all = st.flatMap((s) => sample(s.d)), xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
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
const letterLane = (text, o = {}) => { const h = o.h || 62, w = Math.round(o.w || W); if (o.plain) return lane(noBar(TP.strokeWordLane({ text, w, h, glyphH: Math.round(h * 0.56), reps: 3 }).svg), w, h, ` data-no-lane="${esc(text)}"`); const m = h > 54 ? 60 : 52, lw = w - m - 4; return row(`<div data-dk-box data-no-strokes="${esc(text)}" style="line-height:0;flex-shrink:0;width:${m}px;height:${h}px">${strokeModel(text, m, h)}</div>` + lane(bare(TP.strokeLetterLane({ text, w: lw, h, glyphH: Math.round(h * 0.56), reps: o.reps || 6, emptyCount: o.empty === undefined ? 2 : o.empty, lowercase: text === text.toLowerCase() }).svg), lw, h, ` data-no-lane="${esc(text)}"`), 4); };

/* ------------------------------------------------------------------ the teacher's page */
const note = (s) => { PG.open.push(s); };
const readAloud = (label, s) => { PG.read.push({ label, text: s }); };
/** a list to dictate; tre and træ sound alike, so the adult is told which word it is */
const SAG = { tre: ['tre (tallet 3)', 'Sig: tre, som i tre bolde.'], 'træ': ['træ (med grene)', 'Sig: træ, som et træ i skoven.'] };
const readDict = (label, d) => { readAloud(label, d.map((w, i) => `${i + 1}. ${SAG[w] ? SAG[w][0] : w}`).join('   ')); d.forEach((w) => { PG.spelt.push(w); if (SAG[w]) note(SAG[w][1]); }); };
const SKP = 'Efter s lyder k næsten som g og p næsten som b. Skriver barnet »sgål« eller »sbise«, har det hørt rigtigt. Vis, at vi skriver k og p.';
const KUVANIMI = {};
const names = (given) => { if (!given.length) return; const list = given.map((w) => KUVANIMI[w] || w); const q = PG.inside ? PG.sec : PG.sec + 1, o = PG.names.find((x) => x[0] === q); if (o) o[1].push(...list); else PG.names.push([q, [...list]]); };
/** words the class reads together before the child reads alone (printed on the page in a small frame) */
const together = (list) => { PG.together.push(...list); const wide = list.reduce((a, w) => a + w.length * 9.6 + 20, 200) > W - 28; return cream(`<div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 20px">${small(list.length === 1 ? 'Læs dette ord sammen først:' : 'Læs disse sammen først:') + list.map((w) => `<span class="no-t" data-dk-box data-no-together="${esc(w)}" style="font-size:18px;line-height:23px">${esc(w)}</span>`).join('')}</div>`, W, wide ? 62 : 38, 'padding:0 14px;'); };
/** a frame above the sentences with the words of a later stage than the lesson; '' when the child can read every word */
const irti = (w) => (TV.NAVNE.has(w) ? w : w.toLowerCase());
const firstTogether = (texts, not = []) => { const l = [...new Set(texts.join(' ').split(/[^A-Za-zÆØÅæøåé]+/).filter(Boolean).map(irti))].filter((w, i, all) => w === w.toLowerCase() || !all.includes(w.toLowerCase())).filter((w) => !TV.osaa(w, PG.stage, PG.lisa) && !not.includes(w) && !PG.together.includes(w)); return l.length ? together(l) : ''; };
function teacher(titleText, aim, hint = '') {
  const byPart = {};
  for (const [L, k, r] of PG.keys) { const q = L.replace(/[a-z]+\d*$/, ''), l = (byPart[q] = byPart[q] || []), z = l[l.length - 1]; if (r && z && z.r === r) z.k.push(k); else l.push({ r, k: [k] }); }
  const EX = /^for eksempel:? /, joinK = (k) => k.join(k.length > 1 && k.some((s) => /[.!?…]$/.test(s)) ? ' · ' : ', ');
  for (const l of Object.values(byPart)) { const all = l.flatMap((x) => x.k); if (all.filter((s) => EX.test(s)).length > 1) { let seen = false; for (const x of l) x.k = x.k.map((s) => { if (!EX.test(s)) return s; const r = s.replace(EX, ''); if (seen) return r; seen = true; return 'for eksempel: ' + r; }); } }
  const keyText = Object.entries(byPart).map(([q, l]) => `Opgave ${q}: ${l.map((x) => `${x.r && l.length > 1 ? x.r + (PG.sign ? ': ' : ') ') : ''}${joinK(x.k)}`).join(' · ')}`).join('\n');
  const parts = [{ label: 'Hvad lærer eleven?', text: aim }];
  if (PG.sign && PG.signs > 1) parts.push({ label: 'Find rækken', text: `Hver række har et tegn: ${SIGN.slice(PG.sf, PG.signs).join(', ')}. Sig for eksempel: »Se på rækken med ${PG.sf ? 'stjernen' : 'cirklen'}.«`, small: true });
  if (PG.names.length) parts.push({ label: 'Billederne', text: 'Sæt først ord på billederne sammen.\n' + PG.names.map(([q, l]) => `Opgave ${q}: ${[...new Set(l)].join(', ')}`).join('\n'), pre: true, small: true });
  for (const r of PG.read) parts.push({ label: r.label, text: r.text, read: true, pre: true });
  if (PG.keys.length) parts.push({ label: 'Facit', text: keyText, pre: true, small: PG.keys.length > 16 || keyText.length > 700 });
  if (PG.open.length) parts.push({ label: 'Bemærk', text: [...new Set(PG.open)].join(' '), small: true });
  if (hint) parts.push({ label: 'Tip', text: hint, small: true });
  // a long page is set tighter: the text to read aloud, the names and the key must stand on one side of paper
  const rad = parts.reduce((n, x) => n + 29 + 7 + (x.text ? x.text.split('\n').reduce((q, s) => q + Math.max(1, Math.ceil(s.length / (x.small ? 92 : 86))), 0) * (x.read ? 24 : x.small ? 20 : 22) : 0), 0);
  let html = K.teacherPage(titleText, parts).bodyHtml; if (rad > 780) html = html.replace(/line-height:24px/g, 'line-height:20px').replace('gap:7px', 'gap:3px').replace(/font-size:16px/g, 'font-size:15px').replace(/line-height:22px;color:#4E483F/g, 'line-height:19px;color:#4E483F');
  return [{ title: 'Til læreren: ' + titleText, bodyHtml: html }];
}
/** the root of a page: at least 660 px tall, the exercises spread over it */
const root = (mode, inner, o = {}) => `<div class="dk-root" data-ws-content data-dk="c3-da1-${mode}" data-lc-band="G1" data-no-stage="${PG.stage}"${o.known ? ` data-no-known="${esc(o.known)}"` : ''} lang="da" style="display:flex;flex-direction:column;justify-content:space-between;gap:${o.gap || 10}px;width:${W}px;min-height:${o.minH || 668}px"><style>${CSS}${o.ring ? '.ws-head{padding-top:7px}' : ''}</style>${inner}</div>`;
/** an open drawing place that takes the room that is left */
const draw = (label, minH = 90) => `<div data-lc-open="1" style="display:flex;flex:1 1 auto;min-height:${minH}px">${K.drawBox(W, minH, label, '', 'flex:1 1 auto')}</div>`;
const drawRow = (labels, h) => row(labels.map((s) => `<div data-lc-open="1" style="display:flex">${K.drawBox(Math.floor((W - (labels.length - 1) * 10) / labels.length), h, s)}</div>`).join(''), 10);

/* ------------------------------------------------------------------ the in-page check (1. klasse floors) */
function noVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-da1-"]'); if (!R) return ['no da-lit-1 root'];
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < 40) f.push(`a picture ${Math.round(rect(im).width)} px wide (1. klasse: 40 or more)`); });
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
  const foreign = /\b(Zeichnung|Aufgabe|Lösung|Lehrkraft|Exercice|Corrigé|Uppgift|Answer|Teacher|Opdracht|Oppgave|Fasit|setning|læreren sier|ikkje|och|inte|Tehtävä|eleven skriver av|hvilken er|bokstav|hjerteord|noen|trinnet)\b/.exec(document.body.textContent); if (foreign) f.push('a foreign word on a Danish page: ' + foreign[0]);
  return f;
}
async function verifyAll(page) {
  const { dkVerifyInPage } = require('../dk-kinder.js');
  return [].concat(await page.evaluate(dkVerifyInPage), await page.evaluate(K.c3VerifyInPage), await page.evaluate(noVerifyInPage));
}
/** build one page: M = { fn, short, aim, hint, sign?, stage, root? } */
function buildPage(mode, M, { difficulty }, ctx, extra) {
  const v = Number(ctx.seedVariant || ctx.variant || 1); start(difficulty, ctx.rng, { variant: v, sign: M.sign, stage: M.stage, lisa: M.lisa });
  const inner = M.fn({ level: difficulty, v, ...(extra || {}) }, ctx.rng);
  if (mode !== 'toforst' && PG.spelt.some((w) => /s[kp]/.test(w))) note(SKP);
  const keys = PG.keys.map((k) => k.slice()), read = PG.read.map((r) => r.text), words = [...new Set(PG.printed)];
  const hint = Array.isArray(M.hint) ? M.hint[difficulty - 1] : M.hint;
  const extraPages = teacher(M.short, typeof M.aim === 'function' ? M.aim(difficulty) : M.aim, hint);
  return { bodyHtml: root(mode, inner, { known: M.known, ...(M.root || {}) }), extraPages, meta: { mode: 'da-' + mode, level: difficulty, variant: v, keys, read, words } };
}
const levelSetWords = (m) => m.keys.map((k) => k[1]).concat(m.read, m.words);

module.exports = { deep, S, K, T, W, esc, CSS, SIGN, sec, start, nextLab, pushKey: pushRow, num, rowNum, shape, rows, rowName, t, p, small, snd, row, col, between, grid, card, cream, title, fig, pick, multi, ans, open, sounds, positions, unpat, kyllaN, table, osa, otsi, place, window, deal, nth, rot, hash, keyOf,
  lines, word1, letterLane, lane, note, readAloud, readDict, names, together, firstTogether, vuoro, TV, noBar, teacher, root, draw, drawRow, noVerifyInPage, verifyAll, buildPage, levelSetWords, page: () => PG };
