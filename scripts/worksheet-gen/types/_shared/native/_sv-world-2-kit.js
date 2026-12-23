/**
 * _sv-world-2-kit.js: the kit of the Swedish årskurs 2 pages in NO, teknik, SO and idrott och hälsa (batch sv-world-2,
 * Daily Teaching System, 2026-12-22). The look and the answer stamps are those of the live Swedish åk 1 pages
 * (noso-sv-1-kit.js: data-c3-item / data-c3-key, options data-c3-opt / data-c3-right); the pairs of copies come from
 * _sv-lit-k-kit.js (copy 2 of a level never repeats copy 1). A mode gives a list of parts; compose() numbers them, shares
 * the height of the page between them and writes the facit on "Till läraren" from the same data that made the page.
 */
'use strict';
const DK = require('../dk-kinder.js');
const N = require('../noso-sv-1-kit.js');
const B = require('./_sv-lit-k-kit.js');
const KA = require('./_sv-world-k-art.js');
const ART = require('./_sv-world-2-art.js');
const K = N.K, W = 675, { esc } = N;

const CSS = `
.w1 .c3-draw .l2-small{font-size:16px;line-height:19px;font-weight:800;color:#33302B !important}
.w1 .c3-optw{font-size:16px;line-height:19px}
.w1 .c3-letter{width:26px;height:26px;font-size:16px;line-height:18px}
.w1-body{display:flex;flex-direction:column;min-height:0;width:${W}px}
.w1-read{box-sizing:border-box;width:${W}px;background:#FFF9EC;border:2px solid #F0E4CB;border-radius:12px;padding:8px 14px;font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:23px;color:#33302B;display:flex;align-items:center;gap:12px}
.w1-cap{font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;line-height:20px;color:#33302B;text-align:center}
`;

/* ---------------------------------------------------------------- figures */
/** { pic } a library picture · { art } a colour drawing · { sym } a code symbol · { obj } / { sc } things and scenes of
 *  the förskoleklass batch · { own } a drawing of this batch (100 x 100) · { osc } a scene of this batch (160 x 120) */
const isScene = (f) => !!(f && (f.sc || f.osc));
/** the curly hair of the shared figures without the three curls under the chin (they look like a beard) */
const CURLS = /(?:<circle cx="[^"]*" cy="[^"]*" r="[^"]*" fill="[^"]*" stroke="[^"]*" stroke-width="1\.2"\/>){12}(?=<circle)/g;
const curls = (h) => h.replace(CURLS, (run) => run.match(/<circle[^>]*>/g).filter((_, k) => k < 2 || k > 4).join(''));
function fig(f, size, v = 0) {
  if (f.raw) return f.raw(size);
  if (f.sc || f.osc) { size = Math.max(size, 55); const w = Math.round(size * 4 / 3); return `<div data-dk-box style="line-height:0;flex-shrink:0;width:${w}px;height:${size}px">${curls(f.sc ? KA.scene(f.sc, w, size, f.v !== undefined ? f.v : v) : ART.scene(f.osc, w, size, f.v !== undefined ? f.v : v))}</div>`; }
  if (f.obj) return `<div data-dk-box style="line-height:0;flex-shrink:0">${KA.obj(f.obj, size)}</div>`;
  if (f.form) return `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" data-lcs-prim="ns-art" data-w1-form="${f.form.join(' ')}">${FORMS[f.form[0]](COL[f.form[1]], f.form[2] === 'liten' ? 0.52 : 1)}</svg></div>`;
  if (f.own) return `<div data-dk-box style="line-height:0;flex-shrink:0">${ART.own(f.own, size)}</div>`;
  return N.fig(f, size);
}
const figW = (f, size) => (isScene(f) ? Math.round(size * 4 / 3) : size);
const bare = (t) => String(t || '').replace(/\.$/, '');   // a sentence inside a list of the Facit: no full stop before a comma
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------------------------------------------------------------- texts */
const est = (s, w, px = 17) => Math.max(1, Math.ceil(String(s).length * px * 0.525 / w));
const sent = (s, w, extra = '') => `<div class="s1-sent" data-dk-box style="width:${w}px;${extra}">${esc(s)}</div>`;
/** a sentence that takes the room that is left in its row */
const flexSent = (s, extra = '') => `<div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;${extra}">${esc(s)}</div>`;
const cap = (s, w, extra = '') => `<div class="w1-cap" data-dk-box style="width:${w}px;${extra}">${esc(s)}</div>`;
const letter = (i) => K.letter('abcdefgh'[i]);
const card = (inner, style, attrs = '') => K.card(inner, '100%', 'auto', attrs, style);
const FORMS = { cirkel: (c, k) => `<circle cx="50" cy="50" r="${38 * k}" fill="${c}" stroke="#33302B" stroke-width="2.4"/>`, kvadrat: (c, k) => `<rect x="${50 - 35 * k}" y="${50 - 35 * k}" width="${70 * k}" height="${70 * k}" fill="${c}" stroke="#33302B" stroke-width="2.4"/>`, triangel: (c, k) => `<path d="M50,${50 - 38 * k} L${50 + 42 * k},${50 + 34 * k} L${50 - 42 * k},${50 + 34 * k} Z" fill="${c}" stroke="#33302B" stroke-width="2.4" stroke-linejoin="round"/>`, rektangel: (c, k) => `<rect x="${50 - 44 * k}" y="${50 - 24 * k}" width="${88 * k}" height="${48 * k}" fill="${c}" stroke="#33302B" stroke-width="2.4"/>` };
const COL = { röd: '#E0564F', blå: '#4A7BD0', gul: '#F4C542', grön: '#5FAF5B' };
const DOT = '<span class="s1-dot" data-dk-box></span>';

/* ---------------------------------------------------------------- the copies */
const noOf = B.noOf, pairOf = B.pairOf;
/** an order of n things for this copy (perm[place] = thing), never 1, 2, 3; five copies in a row all differ */
function perm(n, ctx, key) { const L = B.makeRng(`svw2|${key}|perm`).shuffle(B.orders(n)); return L[(noOf(ctx) - 1) % L.length]; }
/** the right-hand order of a matching board: no line runs straight across, five copies in a row differ */
function cross(n, ctx, key) { const L = B.makeRng(`svw2|${key}|cross`).shuffle(B.deranged(n)); return L[(noOf(ctx) - 1) % L.length]; }
/** true and false sentences: two copies of a pair share no sentence -> [[text, right, fig]] */
const truths = (yes, no, n, ctx, key) => B.sorted([yes, no], n, ctx, key).map(({ c, x }) => (Array.isArray(x) ? [x[0], c === 0, x[1]] : [x, c === 0]));

/** k things for this copy: two halves of the pool when it is large enough, else the two ends of it (the other copy of the pair in another order) */
function take(pool, k, ctx, key) {
  if (pool.length >= 2 * k) return B.deal(pool, k, ctx, key);
  const { p, half } = B.pairOf(ctx), a = B.makeRng(`svw2|${key}|${p}|take`).shuffle(pool.slice());
  const got = half ? a.slice(-k) : a.slice(0, k); return half ? got.slice(k > 2 ? 1 : 0).concat(k > 2 ? got[0] : []) : got;
}
/** rows for a table: pools[c] belongs to column c -> [{ c, x }]; sizes = rows per column. The two copies of a pair share no row when the pools allow it, and never the row of columns */
function T(pools, n, ctx, key, size = null) {
  const C = pools.length, { p, half } = B.pairOf(ctx), rng = B.makeRng(`svw2|${key}|${p}|T`), cols = rng.shuffle(Array.from({ length: C }, (_, i) => i));
  const base = size || (() => { const a = Array(C).fill(Math.floor(n / C)); cols.slice(0, n % C).forEach((c) => { a[c]++; }); return a; })(), bag = base.flatMap((k, c) => Array(k).fill(c));
  const run = (a) => a.some((x, i) => i > 1 && x === a[i - 1] && x === a[i - 2]), alt = (a) => C === 2 && n > 3 && (a.every((x, i) => !i || x !== a[i - 1]) || a.filter((x, i) => i && x !== a[i - 1]).length === 1);
  let seat = n === 1 ? [cols[half ? 1 : 0]] : null; if (n === 1) base.fill(1);
  for (let t = 0; t < 9000 && !seat; t++) { const a = rng.shuffle(bag.slice()), b = rng.shuffle(bag.slice()); if (t < 6000 && (run(a) || run(b) || alt(a) || alt(b))) continue; if (a.filter((x, i) => x !== b[i]).length < Math.min(2, n)) continue; seat = half ? b : a; }
  // four rows, two of each: the loop above knows only 1001 and 0110, so the first row gave the other three away. The pairs of copies now take
  // turns with 1001/0110, 1100/0011 and 1010/0101 (sv and fr; the Norwegian kit has its own orders, the Dutch keys begin with nl; sv-fr-defects-3 2026-12-23; the same sentences stand on the sheet)
  if (seat && C === 2 && n === 4 && base[0] === 2 && !/^(nl|no)/.test(String(key))) { const o = [[1, 0, 0, 1], [1, 1, 0, 0], [1, 0, 1, 0]][(p + [...String(key)].reduce((h, z) => h + z.charCodeAt(0), 0)) % 3]; seat = o.map((x) => (half ? 1 - x : x)); }
  if (!seat) throw new Error('sv-world-2: no places for ' + key);
  const left = pools.map((q, c) => { const s = B.makeRng(`svw2|${key}|${p}|T${c}`).shuffle(q.slice()), k = base[c]; if (q.length < k) throw new Error('sv-world-2: the pool is too small: ' + key); return half ? s.slice(-k) : s.slice(0, k); });
  return seat.map((c) => ({ c, x: left[c].shift() }));
}
/** true and false (or good and bad) sentences for tf(): pools of text or [text, fig] */
const TF = (yes, no, n, ctx, key) => T([yes, no], n, ctx, key).map(({ c, x }) => (Array.isArray(x) ? [x[0], c === 0, x[1]] : [x, c === 0]));
/** questions for ask(): pool of { q, a, w: [wrong], f }; k = how many choices */
function Q(pool, n, ctx, key, k = 0) {
  const qs = take(pool, n, ctx, key), kk = k || 1 + Math.min(...qs.map((x) => x.w.length)), at = B.spots(n, kk, ctx, key);
  return qs.map((x, i) => { const o = x.w.slice(0, kk - 1); o.splice(at[i], 0, x.a); return { q: x.q, f: x.f, o, r: at[i] }; });
}
/** pairs for match(): the left side in another order in every copy, no line straight across: match(h, ...board(…)) */
function board(pool, n, ctx, key) { const L = n < pool.length ? take(pool, n, ctx, key) : perm(n, ctx, key).map((i) => pool[i]); return [L, cross(n, ctx, key)]; }
/** a set to pick from: nr right and nw wrong */
const mix = (yes, no, nr, nw, ctx, key) => T([yes, no], nr + nw, ctx, key, [nr, nw]).map(({ c, x }) => ({ ...x, right: c === 0 }));

/* ---------------------------------------------------------------- parts
 * A part: { h heading, min, max, w weight, body(px) html, key facit, words } */
const grow = (min, wt = 1) => `flex:${wt} 1 0;min-height:${min}px;`;

/** sort: one tick box under each column. cols: [text | {text,f}], rows: [{ f, text, key }] */
function sort(h, cols, rows, { colW, min = 58, max = 92, figMax = 86, big = false } = {}) {
  const C = cols.map((c) => (typeof c === 'string' ? { text: c } : c)), hasF = C.some((c) => c.f), headH = hasF ? 76 : C.some((c) => c.text.length > 12) ? 44 : 34, n = rows.length;
  const cw = colW || clamp(Math.floor(330 / C.length), 84, 130), leftW = W - 32 - C.length * cw;
  return { kind: 'sort', h, min: headH + n * (min + 6), max: headH + n * (max + 6), w: n,
    body: (px) => {
      const rh = Math.floor((px - headH) / n) - 6, fs = clamp(rh - 8, 48, figMax);
      const head = K.card(`<div style="width:${leftW}px"></div>` + C.map((c) => `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;gap:1px">${c.f ? fig(c.f, 48) : ''}<div class="s1-colhead" data-dk-box style="width:${cw - 4}px">${esc(c.text)}</div></div>`).join(''), '100%', headH, '', 'display:flex;align-items:center;padding:0 14px;flex-shrink:0;', 'l2-card l2-cream');
      return head + rows.map((r, i) => card(`<div style="display:flex;align-items:center;gap:12px;width:${leftW}px">${r.f ? fig(r.f, fs, i) : r.noLetter ? '' : letter(i)}${flexSent(r.text, big ? 'font-size:18px' : '')}</div>` + C.map((c, j) => `<div style="width:${cw}px;display:flex;justify-content:center">${N.S.tickOpt(c.text, j === r.key)}</div>`).join(''),
        `${grow(rh)}display:flex;align-items:center;padding:0 14px;`, `data-c3-item="r${i + 1}" data-c3-key="${esc(C[r.key].text)}"`)).join('');
    },
    key: C.map((c, j) => { const a = rows.map((r, i) => (r.key === j ? (r.f ? bare(r.short || r.text) : 'abcdefgh'[i]) : null)).filter(Boolean); return a.length ? `${c.key || c.text}: ${a.join(', ')}` : ''; }).filter(Boolean).join(' · '),
    words: rows.map((r) => r.short || r.text) };
}
/** match: draw a line. pairs: [{ l:{f,text}, r:{f,text} }] in the order of the left side; order = cross(n) */
function match(h, pairs, order, { lw = 270, rw = 300, min = 58, max = 104, figMax = 92, extra = [] } = {}) {
  const n = pairs.length, rights = order.map((k) => pairs[k].r).concat(extra), rowsN = Math.max(n, rights.length);
  const side = (x, w, px, right) => { const fs = x.f ? (x.f.sc || x.f.osc ? clamp(px - 4, 55, figMax) : clamp(px - 10, 48, figMax)) : 0; return `<div style="display:flex;align-items:center;gap:10px;flex:1 1 0;min-width:0;${right ? '' : ''}">${x.f ? fig(x.f, fs, 1) : ''}${x.text ? flexSent(x.text, x.big ? 'font-size:19px' : '') : ''}</div>`; };
  return { kind: 'match', h, min: rowsN * (min + 8), max: rowsN * (max + 8), w: rowsN,
    body: (px) => { const rh = Math.floor(px / rowsN) - 8; let o = '';
      for (let i = 0; i < rowsN; i++) o += `<div style="display:flex;justify-content:space-between;width:${W}px;${grow(rh)}">` +
        (pairs[i] ? K.card(side(pairs[i].l, lw, rh) + DOT, lw, 'auto', `data-c3-item="v${i + 1}" data-c3-key="${esc(pairs[i].r.key || pairs[i].r.text)}"`, 'display:flex;align-items:center;gap:8px;padding:0 10px;') : `<div style="width:${lw}px"></div>`) +
        (rights[i] ? K.card(DOT + side(rights[i], rw, rh, true), rw, 'auto', '', 'display:flex;align-items:center;gap:8px;padding:0 10px;') : `<div style="width:${rw}px"></div>`) + '</div>';
      return o; },
    key: pairs.map((p) => `${String(p.l.key || p.l.text).replace(/\.$/, '')} – ${p.r.key || p.r.text}`).join(' · '), words: pairs.map((p, i) => (p.l.key || p.l.text) + '>' + order.indexOf(i)) };
}
/** order: number cards. steps in the right order; order[place] = step */
function order(h, steps, ord, { cols = steps.length > 3 && steps.some((s) => (s.text || '').length > 26) ? 2 : steps.length, min, max = 330, figMax = 190, first = 1 } = {}) {
  const n = steps.length, rows = Math.ceil(n / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), tl = Math.max(...steps.map((s) => (s.text ? est(s.text, cw - 26) : 0))), wide = cols <= 2 && n > 2;
  const m = min || (wide ? 104 : 96 + tl * 21 + 46);
  return { kind: 'order', h, min: rows * (m + 10), max: rows * (max + 10), w: rows * 2,
    body: (px) => { const ch = Math.floor(px / rows) - 10; let o = '';
      for (let r = 0; r < rows; r++) o += `<div style="display:flex;justify-content:${wide ? 'flex-start' : 'space-between'};gap:10px;width:${W}px;${grow(ch)}">` + ord.slice(r * cols, (r + 1) * cols).map((k, j) => { const s = steps[k], i = r * cols + j;
        const box = `<div data-c3-item="n${i + 1}" data-c3-key="${k + first}" style="flex-shrink:0">${N.S.numBox(38)}</div>`;
        if (wide) { const fs = clamp(Math.min(ch - 14, isScene(s.f) ? 120 : 110), 60, figMax); return K.card(box + fig(s.f, fs, 0) + (s.text ? flexSent(s.text, 'font-size:16px;line-height:20px') : ''), cw, 'auto', '', 'display:flex;align-items:center;gap:9px;padding:4px 9px;'); }
        const room = ch - tl * 21 - 62, fs = clamp(Math.min(room, isScene(s.f) ? (cw - 14) * 0.75 : cw - 16), 60, figMax);
        return K.card(fig(s.f, Math.floor(fs), 0) + (s.text ? cap(s.text, cw - (cw < 130 ? 8 : 18), cw < 130 ? 'font-size:16px' : '') : '') + box, cw, 'auto', '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:6px 3px 8px;'); }).join('') + '</div>';
      return o; },
    key: steps.map((s, i) => `${i + first} ${s.short || s.text}`).join(' · '), words: ord.map((k) => steps[k].short || steps[k].text) };
}
/** steps to number, one under another. steps in the right order: [text | { f, text, short }] */
function steps(h, list, ord, { min = 46, max = 70, figMax = 66, cols = 1 } = {}) {
  const S = list.map((x) => (typeof x === 'string' ? { text: x } : x)), n = Math.ceil(S.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), hasF = S.some((x) => x.f), m = Math.max(min, hasF ? 58 : 0, Math.max(...S.map((x) => est(x.text, cw - 74 - (x.f ? figW(x.f, 52) + 10 : 0)))) * 22 + 10);
  return { kind: 'steps', h, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor(px / n) - 6, fs = clamp(rh - 6, 48, figMax); let o = '';
      for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(rh)}">` + ord.slice(r * cols, (r + 1) * cols).map((k, j) => K.card(`<div data-c3-item="n${r * cols + j + 1}" data-c3-key="${k + 1}" style="flex-shrink:0">${N.S.numBox(36)}</div>` + (S[k].f ? fig(S[k].f, fs, 0) : '') + flexSent(S[k].text), cw, 'auto', '', 'display:flex;align-items:center;gap:12px;padding:0 12px;')).join('') + '</div>';
      return o; },
    key: S.map((s, i) => `${i + 1} ${s.short || s.text.replace(/\.$/, '')}`).join(' · '), words: ord.map((k) => S[k].short || S[k].text) };
}
/** cards to choose from, each with a tick box or a number box; no right answer */
function choose(h, items, { cols = 4, max = 170, figMax = 110, num = false } = {}) {
  const n = items.length, rows = Math.ceil(n / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), tl = Math.max(...items.map((x) => est(x.text, cw - 50))), sc = items.some((x) => isScene(x.f)), m = (sc ? 60 : 54) + Math.max(tl * 20, num ? 38 : 28) + 16;
  return { kind: 'choose', h, min: rows * (m + 9), max: rows * (max + 9), w: rows * 1.5,
    body: (px) => { const ch = Math.floor(px / rows) - 9; let o = '';
      for (let r = 0; r < rows; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(ch)}">` + items.slice(r * cols, (r + 1) * cols).map((x, i) => { const fs = clamp(Math.min(ch - Math.max(tl * 20, num ? 38 : 28) - 16, isScene(x.f) ? (cw - 14) * 0.75 : cw - 24), 48, figMax); return K.card(fig(x.f, Math.floor(fs), r * cols + i) + `<div style="display:flex;align-items:center;justify-content:center;gap:8px;width:${cw - 12}px">${num ? N.S.numBox(32) : K.tick(26, 'data-ns-tick="1"')}<div class="w1-cap" data-dk-box style="text-align:left">${esc(x.text)}</div></div>`, cw, 'auto', '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:4px 5px;'); }).join('') + '</div>';
      return o; }, key: '', words: items.map((x) => x.text) };
}
/** sentences, each with two boxes. rows: [[text, right, fig]] */
function tf(h, rows, { labels = ['stämmer', 'stämmer inte'], min = 46, max = 72, ow, figMax = 64 } = {}) {
  const n = rows.length, o = ow || labels.map((l) => Math.round(l.length * 8.8 + 34)), leftW = W - 32 - o[0] - o[1] - 20, ln = Math.max(...rows.map((r) => est(r[0], leftW - 40 - (r[2] ? figW(r[2], 52) + 10 : 0)))), m = Math.max(min, ln * 22 + 12, rows.some((r) => r[2]) ? 58 : 0);
  return { kind: 'tf', h, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor(px / n) - 6, fs = clamp(rh - 8, 48, figMax);
      return rows.map(([s, right, f], i) => card(letter(i) + (f ? fig(f, fs, i) : '') + flexSent(s) + `<div data-c3-item="s${i + 1}" data-c3-key="${esc(right ? labels[0] : labels[1])}" style="display:flex;gap:10px;flex-shrink:0">${labels.map((l, j) => `<div style="width:${o[j]}px">${K.opt(l, j === 0 ? right : !right, '', 24)}</div>`).join('')}</div>`, `${grow(rh)}display:flex;align-items:center;gap:10px;padding:0 12px;`)).join(''); },
    key: rows.map(([, r], i) => `${'abcdefgh'[i]} ${r ? labels[0] : labels[1]}`).join(', '), words: rows.map((r) => r[0]) };
}
/** questions with one right answer. rows: [{ q, f, o:[text], r }]; stack: the options stand under each other */
function ask(h, rows, { min, max = 130, stack = null, figMax = 96 } = {}) {
  const n = rows.length, A = rows.map((r) => { const fw = r.f ? 108 : 36, qw = W - 34 - fw, line = r.o.reduce((a, s) => a + s.length * 8.8 + 52, 0), st = stack === null ? line > qw : stack; return { st, need: est(r.q, qw) * 22 + (st ? r.o.length * 30 : 34) + 14 }; }), m = Math.max(min || 0, ...A.map((a) => a.need), rows.some((r) => r.f) ? 66 : 0);
  return { kind: 'ask', h, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor(px / n) - 6;
      return rows.map((r, i) => { const fs = clamp(rh - 10, 54, figMax); return card(letter(i) + (r.f ? fig(r.f, fs, i) : '') + `<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:6px">${r.q ? sent(r.q, W - 40 - (r.f ? figW(r.f, fs) + 50 : 38)) : ''}<div style="display:flex;${A[i].st ? 'flex-direction:column;gap:5px' : 'gap:24px;flex-wrap:wrap'}">${r.o.map((s, j) => K.opt(s, j === r.r, '', 24)).join('')}</div></div>`, `${grow(rh)}display:flex;align-items:center;gap:12px;padding:4px 12px;`, `data-c3-item="q${i + 1}" data-c3-key="${esc(r.o[r.r])}"`); }).join(''); },
    key: rows.map((r, i) => `${'abcdefgh'[i]} ${r.o[r.r]}`).join(' · '), words: rows.map((r) => (r.id || r.q) + '>' + r.o[r.r]) };
}
/** pick: cards with a picture, a word and a box; several are right. items: [{ f, text, right }] */
function pick(h, items, { cols = Math.min(items.length, items.length === 4 ? 4 : 3), min, max = 190, figMax = 130, figMin = 0, id = 'k' } = {}) {
  const n = items.length, noF = items.every((x) => !x.f), rows = Math.ceil(n / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), slim = cw < 130, tl = Math.max(...items.map((x) => est(x.text, slim ? cw - 12 : cw - 48))), hh = slim ? tl * 20 + 34 : tl * 20 + 6, m = Math.max(min || 0, noF ? 0 : hh + Math.max(66, figMin + 18)), bits = items.map((x) => (x.right ? 1 : 0)).join('');
  return { kind: 'pick', h, min: rows * (m + 9), max: rows * (max + 9), w: rows * 1.5, attrs: `data-c3-item="${id}1" data-c3-multi="1" data-c3-key="${bits}"`,
    body: (px) => { const ch = Math.floor(px / rows) - 9; let o = '';
      for (let r = 0; r < rows; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(ch)}">` + items.slice(r * cols, (r + 1) * cols).map((x, i) => { const fs = noF ? 0 : clamp(Math.min(ch - hh - 16, isScene(x.f) ? (cw - 16) * 0.75 : cw - 24), isScene(x.f) ? 56 : 48, figMax); return K.card((noF ? '' : fig(x.f, Math.floor(fs), r * cols + i)) + (slim ? cap(x.text, cw - 6, 'font-size:16px') + N.S.tickOpt(x.text, x.right, 26) : `<div style="display:flex;align-items:center;justify-content:center;gap:8px;width:${cw - 16}px">${N.S.tickOpt(x.text, x.right, 26)}<div class="w1-cap" data-dk-box style="text-align:left">${esc(x.text)}</div></div>`), cw, 'auto', '', `display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:5px ${slim ? 2 : 6}px;`); }).join('') + '</div>';
      return o; },
    key: items.filter((x) => x.right).map((x) => bare(x.text)).join(', '), words: items.map((x) => x.text) };
}
/** a list to tick off: no right answer */
function check(h, items, { cols = 3, min = 60, max = 120, figMax = 84 } = {}) {
  const rows = Math.ceil(items.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), slim = cw < 180, tl = Math.max(...items.map((x) => est(x.text, cw - (slim ? 76 : 116))));
  const m = Math.max(min, tl * 20 + 14 + (slim ? 30 : 0));
  return { kind: 'check', h, min: rows * (m + 9), max: rows * (max + 9), w: rows,
    body: (px) => { const ch = Math.floor(px / rows) - 9; let o = '';
      for (let r = 0; r < rows; r++) o += `<div data-ns-check="1" style="display:flex;gap:10px;width:${W}px;${grow(ch)}">` + items.slice(r * cols, (r + 1) * cols).map((x, i) => { const fs = clamp(Math.min(ch - 10, isScene(x.f) ? (cw - 60) * 0.42 : cw * 0.45), 48, figMax); return K.card((x.f ? fig(x.f, Math.floor(fs), r * cols + i) : '') + (slim ? `<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px"><div class="w1-cap" data-dk-box style="font-size:16px;line-height:19px">${esc(x.text)}</div>${K.tick(26, 'data-ns-tick="1"')}</div>` : flexSent(x.text, 'font-size:16px;line-height:19px') + K.tick(26, 'data-ns-tick="1"')), cw, 'auto', '', 'display:flex;align-items:center;gap:7px;padding:4px 8px;'); }).join('') + '</div>';
      return o; }, key: '', words: [] };
}
/** write the word (from the word box) beside the picture. rows: [{ f, text, ans }] */
function fill(h, rows, bank, { cols = 1, min = 58, max = 84, figMax = 78, bankLab = 'Orden:' } = {}) {
  const n = Math.ceil(rows.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), bH = bank && bank.length ? 40 : 0;
  return { kind: 'fill', h, min: bH + n * (min + 7), max: bH + n * (max + 7), w: n,
    body: (px) => { const rh = Math.floor((px - bH) / n) - 7, fs = clamp(rh - 8, 48, figMax); let o = bH ? `<div style="display:flex;align-items:center;justify-content:center;gap:8px;height:${bH - 6}px;flex-shrink:0">${K.label(bankLab)}${bank.map(K.tile).join('')}</div>` : '';
      for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(rh)}">` + rows.slice(r * cols, (r + 1) * cols).map((x, i) => { const tw = x.text ? Math.round(x.text.length * 9.2 + 12) : 0, fw = x.f ? figW(x.f, fs) + 10 : 0; return K.card((x.f ? fig(x.f, fs, r + i) : '') + (x.text ? `<span class="s1-word" data-dk-box style="width:${tw}px;font-size:17px">${esc(x.text)}</span>` : '') + `<div data-c3-item="w${r * cols + i + 1}" data-c3-key="${esc(x.ans)}">${K.writeRow(cw - 32 - fw - (tw ? tw + 10 : 0), 44)}</div>`, cw, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:0 12px;'); }).join('') + '</div>';
      return o; },
    key: rows.map((x) => (x.text ? x.text + ' ' : '') + x.ans).join(' · '), words: rows.map((x) => x.ans) };
}
/** a box to draw in; labs: one box per label, side by side */
function draw(h, labs = '', { min = 120, max = 420 } = {}) {
  const L = [].concat(labs), w = Math.floor((W - (L.length - 1) * 12) / L.length);
  return { kind: 'draw', h, min, max, w: 3, body: () => `<div style="display:flex;gap:12px;flex:1 1 auto;min-height:0">${L.map((l) => K.drawBox(w, 'auto', l, 'data-w1-draw="1"', 'min-height:80px')).join('')}</div>`, key: '', words: [] };
}
/** lines to write on; start: a sentence to finish */
function write(h, n = 2, { start = '' } = {}) {
  const long = start.length > 30, lh = 44;
  return { kind: 'write', h, min: n * (lh + 3) + (long ? 26 : 0), max: n * (lh + 3) + (long ? 26 : 0), w: 0,
    body: () => (start ? (long ? `<div style="flex-shrink:0">${sent(start, W)}</div>` + K.writeRows(n, W, lh, 3) : K.fieldRow(start, W, lh) + (n > 1 ? K.writeRows(n - 1, W, lh, 3) : '')) : K.writeRows(n, W, lh, 3)), key: '', words: [] };
}
/** a text the child reads (or hears), with a picture beside it */
function text(h, s, f = null, { size = 84 } = {}) {
  const P = [].concat(s), tw = W - 32 - (f ? figW(f, size) + 14 : 0), lines = P.reduce((a, x) => a + est(x, tw, 17), 0), hh = Math.max(lines * 23 + 22, f ? size + 18 : 0);
  return { kind: 'text', h, min: hh, max: hh + 14, w: 0.4, body: () => `<div class="w1-read" data-dk-box style="flex:1 0 auto">${f ? fig(f, size, 0) : ''}<div style="flex:1 1 0;min-width:0">${P.map((x) => `<div>${esc(x)}</div>`).join('')}</div></div>`, key: '', words: [] };
}
/** a drawing of its own height; svg(w, px) */
function art(h, html, { min, max = min, key = '', words = [], wt = 1, attrs = '' }) { return { kind: 'art', h, min, max, w: max > min ? wt : 0, attrs, body: html, key, words }; }
/** the letters of a picture: a row of boxes, each with a thing to find. rows: [{ text, ans, f }] */
function letters(h, rows, { cols = 2, min = 46, max = 60, figMax = 52 } = {}) {
  const n = Math.ceil(rows.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), tl = Math.max(...rows.map((x) => est(x.text, cw - 76 - (x.f ? 56 : 0)))), m = Math.max(min, tl * 22 + 10);
  return { kind: 'letters', h, min: n * (m + 7), max: n * (Math.max(max, m) + 7), w: n, body: (px) => { const rh = Math.floor(px / n) - 7; let o = ''; for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(rh)}">` + rows.slice(r * cols, (r + 1) * cols).map((x, i) => K.card(`<div data-c3-item="b${r * cols + i + 1}" data-c3-key="${esc(x.ans)}" style="flex-shrink:0">${N.S.numBox(36)}</div>` + (x.f ? fig(x.f, clamp(rh - 6, 48, figMax), i) : '') + flexSent(x.text), cw, 'auto', '', 'display:flex;align-items:center;gap:8px;padding:0 6px 0 10px;')).join('') + '</div>'; return o; }, key: rows.map((x) => `${x.short || x.text}: ${x.ans}`).join(' · '), words: rows.map((x) => (x.short || x.text) + '>' + x.ans) };
}
/** a rule printed on the page */
const rule = (s) => ({ kind: 'rule', h: '', min: est(s, W - 50, 16) * 20 + 8, max: est(s, W - 50, 16) * 20 + 8, w: 0, body: () => N.safety(s), key: '', words: [] });

/* ---------------------------------------------------------------- the page */
const AVAIL = 656, HEADW = 640;
const headH = (p) => (p.h ? est(p.h, HEADW, 18) * 23 + 7 : 0);
/** out: { parts, how, read, know, safe, key, words } -> the page and "Till läraren" */
function compose(page, title, lv, out) {
  const P = out.parts, fixed = P.reduce((a, p) => a + headH(p), 0) + (P.length - 1) * 10, minSum = P.reduce((a, p) => a + p.min, 0);
  if (fixed + minSum > AVAIL + 6) throw new Error(`sv-world-2: ${page} level ${lv} is too full: ${Math.round(fixed + minSum)} of ${AVAIL} (${P.map((p) => p.kind + ' ' + Math.round(p.min + headH(p))).join(', ')})`);
  // the room that is left goes to the parts by weight, up to what each can use
  const px = P.map((p) => p.min); let left = AVAIL - fixed - minSum;
  for (let t = 0; t < 6 && left > 2; t++) { const open = P.map((p, i) => (p.w && px[i] < p.max ? p.w : 0)), sum = open.reduce((a, b) => a + b, 0); if (!sum) break; const give = left; P.forEach((p, i) => { if (!open[i]) return; const g = Math.min(p.max - px[i], give * open[i] / sum); px[i] += g; left -= g; }); }
  let k = 0; const nums = P.map((p) => (p.h && !p.plain ? ++k : 0));
  const gapOf = { sort: 6, steps: 6, choose: 9, match: 8, order: 10, tf: 6, ask: 6, pick: 9, check: 9, fill: 7, letters: 7 };
  const html = P.map((p, i) => `<div data-w1-part="${p.kind}" style="flex:${p.w || 0} 0 auto;display:flex;flex-direction:column;gap:7px">${p.h ? `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${k > 1 && nums[i] ? K.num(nums[i]) : ''}${K.head(p.h, '', 'font-size:18px;line-height:22px')}</div>` : ''}<div class="w1-body"${p.attrs ? ' ' + p.attrs : ''} style="flex:1 0 auto;min-height:${Math.floor(px[i])}px;gap:${gapOf[p.kind] || 6}px">${p.body(Math.floor(px[i]))}</div></div>`).join('');
  const facit = P.map((p, i) => (p.key ? `${k > 1 && nums[i] ? nums[i] + '. ' : ''}${p.key.replace(/\.(?= ·|$)/g, '')}` : '')).filter(Boolean).concat(out.key || []).join('\n');
  const parts = [{ label: 'Så gör ni', text: out.how }, ...(out.read ? [{ label: 'Läs högt', text: [].concat(out.read).join('\n'), read: true, pre: true }] : []), ...(facit ? [{ label: 'Facit', text: facit, pre: true }] : []), ...(out.know ? [{ label: 'Bra att veta', text: out.know, small: true }] : []), ...(out.safe ? [{ label: 'Tänk på', text: out.safe, small: true }] : [])];
  const meta = { mode: page, level: lv, sv1: true, ord: P.flatMap((p) => p.words || []).concat(out.words || []) };
  return { html, meta, extraPages: [N.teacherPage(title, parts)] };
}
function buildMode(page, title, fn, lv, ctx) {
  const level = Number(lv) || 2; N.S.startPage(noOf(ctx));
  const out = compose(page, title, level, fn(level, ctx));
  return { bodyHtml: `<style>${DK.CSS}${N.S.CSS}${CSS}</style><div class="dk-root w1" data-ws-content data-dk="c3-s1-noso-w2-${page}" data-c3-level="${level}" lang="sv" style="justify-content:space-between;gap:10px">${out.html}</div>`, meta: out.meta, extraPages: out.extraPages };
}
const levelSetWords = (meta) => (meta.ord || []).map((x, i) => i + ':' + x);

/* ---------------------------------------------------------------- the render check */
function w2VerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="c3-s1-noso-w2-"]'); if (!R) return ['no sv-world-2 root'];
  const rect = (e) => e.getBoundingClientRect(), box = rect(R);
  R.querySelectorAll('.l2-card').forEach((c) => { const b = rect(c); if (b.right > box.right + 1 || b.left < box.left - 1) f.push('a card leaves the page side'); c.querySelectorAll('*').forEach((e) => { if (e.closest('svg') && e.tagName.toLowerCase() !== 'svg') return; const q = rect(e); if (q.width && (q.right > b.right + 1.5 || q.left < b.left - 1.5 || q.bottom > b.bottom + 1.5 || q.top < b.top - 1.5)) f.push(`something leaves its card (${e.tagName} ”${(e.textContent || '').trim().slice(0, 24)}” ${Math.round(q.width)} x ${Math.round(q.height)} in ${Math.round(b.width)} x ${Math.round(b.height)})`); }); });
  R.querySelectorAll('.s1-sent, .w1-cap').forEach((e) => { if (e.scrollWidth > e.clientWidth + 1) f.push(`a word is wider than its box (”${e.textContent.slice(0, 30)}”)`); });
  R.querySelectorAll('[data-swk-scene] > svg, [data-w1-scene] > svg').forEach((s) => { const b = rect(s); if (b.width < 72) f.push(`a scene ${Math.round(b.width)} px wide`); });
  R.querySelectorAll('[data-w1-draw]').forEach((e) => { if (rect(e).height < 90) f.push(`a drawing box ${Math.round(rect(e).height)} px high`); });
  R.querySelectorAll('[data-w1-part]').forEach((p) => { const b = rect(p); if (b.bottom > box.bottom + 1) f.push('a part runs out of the page (' + p.dataset.w1Part + ')'); });
  return f.slice(0, 12);
}
async function verify(page) {
  const s1 = (await page.evaluate(N.S.s1VerifyInPage)).filter((m) => !/a drawing slot without its name/.test(String(m)));
  return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(K.c3VerifyInPage), s1, await page.evaluate(N.nsVerifyInPage), await page.evaluate(w2VerifyInPage));
}
module.exports = { W, N, K, B, KA, ART, DK, esc, fig, figW, isScene, sent, flexSent, cap, letter, card, grow, clamp, est, noOf, pairOf, perm, cross, truths, take, T, TF, Q, board, mix, steps, choose, FORMS, COL, deal: B.deal, sorted: B.sorted, spots: B.spots, nth: B.nth, pairRng: B.pairRng, sort, match, order, tf, ask, pick, check, fill, draw, write, text, art, letters, rule, compose, buildMode, levelSetWords, verify, w2VerifyInPage };
