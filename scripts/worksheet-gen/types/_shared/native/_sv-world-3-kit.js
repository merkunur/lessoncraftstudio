/**
 * _sv-world-3-kit.js: the kit of the Swedish årskurs 3 pages in NO, teknik, SO and idrott och hälsa (batch sv-world-3,
 * Daily Teaching System, 2026-12-22). A copy of _sv-world-1-kit.js with its own seeds and drawings, a smaller text for
 * nine-year-olds and the parts that årskurs 3 needs: a table to read, a table to fill in, bars, gaps in sentences, sums, a
 * large drawing with letters, and page(): one lesson with its three levels.
 */
'use strict';
const DK = require('../dk-kinder.js');
const N = require('../noso-sv-1-kit.js');
const B = require('./_sv-lit-k-kit.js');
const KA = require('./_sv-world-k-art.js');
const ART = require('./_sv-world-3-art.js');
const K = N.K, W = 675, { esc } = N;

const CSS = `
.w3 .c3-optw{font-size:16px;line-height:19px}
.w3 .c3-letter{width:26px;height:26px;font-size:16px;line-height:18px}
.w3-body{display:flex;flex-direction:column;min-height:0;width:${W}px}
.w3-read{box-sizing:border-box;width:${W}px;background:#FFF9EC;border:2px solid #F0E4CB;border-radius:12px;padding:8px 14px;font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:22px;color:#33302B;display:flex;align-items:center;gap:12px}
.w3 .s1-sent{font-size:16px;line-height:21px}
.w3-cap{font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;line-height:20px;color:#33302B;text-align:center}
`;

/* ---------------------------------------------------------------- figures */
/** { pic } a library picture · { art } a colour drawing · { sym } a code symbol · { obj } / { sc } things and scenes of
 *  the förskoleklass batch · { own } a drawing of this batch (100 x 100) · { osc } a scene of this batch (160 x 120) */
const isScene = (f) => !!(f && (f.sc || f.osc));
function fig(f, size, v = 0) {
  if (f.sc || f.osc) { const w = Math.round(size * 4 / 3); return `<div data-dk-box style="line-height:0;flex-shrink:0;width:${w}px;height:${size}px">${f.sc ? KA.scene(f.sc, w, size, f.v !== undefined ? f.v : v) : ART.scene(f.osc, w, size, f.v !== undefined ? f.v : v)}</div>`; }
  if (f.obj) return `<div data-dk-box style="line-height:0;flex-shrink:0">${KA.obj(f.obj, size)}</div>`;
  if (f.form) return `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" data-lcs-prim="ns-art" data-w3-form="${f.form.join(' ')}">${FORMS[f.form[0]](COL[f.form[1]], f.form[2] === 'liten' ? 0.52 : 1)}</svg></div>`;
  if (f.own) return `<div data-dk-box style="line-height:0;flex-shrink:0">${ART.own(f.own, size)}</div>`;
  return N.fig(f, size);
}
const figW = (f, size) => (isScene(f) ? Math.round(size * 4 / 3) : size);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------------------------------------------------------------- texts */
const est = (s, w, px = 16) => Math.max(1, Math.ceil(String(s).length * px * 0.525 / w));
const sent = (s, w, extra = '') => `<div class="s1-sent" data-dk-box style="width:${w}px;${extra}">${esc(s)}</div>`;
/** a sentence that takes the room that is left in its row */
const flexSent = (s, extra = '') => `<div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;${extra}">${esc(s)}</div>`;
const cap = (s, w, extra = '') => `<div class="w3-cap" data-dk-box style="width:${w}px;${extra}">${esc(s)}</div>`;
const letter = (i) => K.letter('abcdefgh'[i]);
const card = (inner, style, attrs = '') => K.card(inner, '100%', 'auto', attrs, style);
const FORMS = { cirkel: (c, k) => `<circle cx="50" cy="50" r="${38 * k}" fill="${c}" stroke="#33302B" stroke-width="2.4"/>`, kvadrat: (c, k) => `<rect x="${50 - 35 * k}" y="${50 - 35 * k}" width="${70 * k}" height="${70 * k}" fill="${c}" stroke="#33302B" stroke-width="2.4"/>`, triangel: (c, k) => `<path d="M50,${50 - 38 * k} L${50 + 42 * k},${50 + 34 * k} L${50 - 42 * k},${50 + 34 * k} Z" fill="${c}" stroke="#33302B" stroke-width="2.4" stroke-linejoin="round"/>`, rektangel: (c, k) => `<rect x="${50 - 44 * k}" y="${50 - 24 * k}" width="${88 * k}" height="${48 * k}" fill="${c}" stroke="#33302B" stroke-width="2.4"/>` };
const COL = { röd: '#E0564F', blå: '#4A7BD0', gul: '#F4C542', grön: '#5FAF5B' };
const DOT = '<span class="s1-dot" data-dk-box></span>';

/* ---------------------------------------------------------------- the copies */
const noOf = B.noOf, pairOf = B.pairOf;
/** an order of n things for this copy (perm[place] = thing), never 1, 2, 3; five copies in a row all differ */
function perm(n, ctx, key) { const L = B.makeRng(`svw3|${key}|perm`).shuffle(B.orders(n)); return L[(noOf(ctx) - 1) % L.length]; }
/** the right-hand order of a matching board: no line runs straight across, five copies in a row differ */
function cross(n, ctx, key) { const L = B.makeRng(`svw3|${key}|cross`).shuffle(B.deranged(n)); return L[(noOf(ctx) - 1) % L.length]; }
/** true and false sentences: two copies of a pair share no sentence -> [[text, right, fig]] */
const truths = (yes, no, n, ctx, key) => B.sorted([yes, no], n, ctx, key).map(({ c, x }) => (Array.isArray(x) ? [x[0], c === 0, x[1]] : [x, c === 0]));

/** k things for this copy: two halves of the pool when it is large enough, else the two ends of it (the other copy of the pair in another order) */
function take(pool, k, ctx, key) {
  if (pool.length >= 2 * k) return B.deal(pool, k, ctx, key);
  const { p, half } = B.pairOf(ctx), a = B.makeRng(`svw3|${key}|${p}|take`).shuffle(pool.slice());
  const got = half ? a.slice(-k) : a.slice(0, k); return half ? got.slice(k > 2 ? 1 : 0).concat(k > 2 ? [got[0]] : []) : got;
}
/** rows for a table: pools[c] belongs to column c -> [{ c, x }]; sizes = rows per column. The two copies of a pair share no row when the pools allow it, and never the row of columns */
function T(pools, n, ctx, key, size = null) {
  const C = pools.length, { p, half } = B.pairOf(ctx), rng = B.makeRng(`svw3|${key}|${p}|T`), cols = rng.shuffle(Array.from({ length: C }, (_, i) => i));
  const base = size || (() => { const a = Array(C).fill(Math.floor(n / C)); cols.slice(0, n % C).forEach((c) => { a[c]++; }); return a; })(), bag = base.flatMap((k, c) => Array(k).fill(c));
  const run = (a) => a.some((x, i) => i > 1 && x === a[i - 1] && x === a[i - 2]), alt = (a) => C === 2 && n > 3 && (a.every((x, i) => !i || x !== a[i - 1]) || a.filter((x, i) => i && x !== a[i - 1]).length === 1);
  let seat = n === 1 ? [cols[half ? 1 : 0]] : null; if (n === 1) base.fill(1);
  for (let t = 0; t < 9000 && !seat; t++) { const a = rng.shuffle(bag.slice()), b = rng.shuffle(bag.slice()); if (t < 6000 && (run(a) || run(b) || alt(a) || alt(b))) continue; if (a.filter((x, i) => x !== b[i]).length < Math.min(2, n)) continue; seat = half ? b : a; }
  // four rows, two of each: the loop above knows only 1001 and 0110, so the first row gave the other three away. The pairs of copies now take
  // turns with 1001/0110, 1100/0011 and 1010/0101 (sv and fr; the Norwegian kit has its own orders, the Dutch keys begin with nl; sv-fr-defects-3 2026-12-23; the same sentences stand on the sheet)
  if (seat && C === 2 && n === 4 && base[0] === 2 && !/^(nl|no)/.test(String(key))) { const o = [[1, 0, 0, 1], [1, 1, 0, 0], [1, 0, 1, 0]][(p + [...String(key)].reduce((h, z) => h + z.charCodeAt(0), 0)) % 3]; seat = o.map((x) => (half ? 1 - x : x)); }
  if (!seat) throw new Error('sv-world-3: no places for ' + key);
  const left = pools.map((q, c) => { const s = B.makeRng(`svw3|${key}|${p}|T${c}`).shuffle(q.slice()), k = base[c]; if (q.length < k) throw new Error('sv-world-3: the pool is too small: ' + key); return half ? s.slice(-k) : s.slice(0, k); });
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
    key: C.map((c, j) => { const a = rows.map((r, i) => (r.key === j ? (r.f ? r.short || r.text : 'abcdefgh'[i]) : null)).filter(Boolean); return a.length ? `${c.key || c.text}: ${a.join(', ')}` : ''; }).filter(Boolean).join(' · '),
    words: rows.map((r) => r.short || r.text) };
}
/** match: draw a line. pairs: [{ l:{f,text}, r:{f,text} }] in the order of the left side; order = cross(n) */
function match(h, pairs, order, { lw = 270, rw = 300, min = 58, max = 104, figMax = 92, extra = [] } = {}) {
  const n = pairs.length, rights = order.map((k) => pairs[k].r).concat(extra), rowsN = Math.max(n, rights.length);
  const side = (x, w, px, right) => { const fs = x.f ? clamp(px - 10, 48, figMax) : 0; return `<div style="display:flex;align-items:center;gap:10px;flex:1 1 0;min-width:0;${right ? '' : ''}">${x.f ? fig(x.f, fs, 1) : ''}${x.text ? flexSent(x.text, x.big ? 'font-size:19px' : '') : ''}</div>`; };
  return { kind: 'match', h, min: rowsN * (min + 8), max: rowsN * (max + 8), w: rowsN,
    body: (px) => { const rh = Math.floor(px / rowsN) - 8; let o = '';
      for (let i = 0; i < rowsN; i++) o += `<div style="display:flex;justify-content:space-between;width:${W}px;${grow(rh)}">` +
        (pairs[i] ? K.card(side(pairs[i].l, lw, rh) + DOT, lw, 'auto', `data-c3-item="v${i + 1}" data-c3-key="${esc(pairs[i].r.key || pairs[i].r.text)}"`, 'display:flex;align-items:center;gap:8px;padding:0 10px;') : `<div style="width:${lw}px"></div>`) +
        (rights[i] ? K.card(DOT + side(rights[i], rw, rh, true), rw, 'auto', '', 'display:flex;align-items:center;gap:8px;padding:0 10px;') : `<div style="width:${rw}px"></div>`) + '</div>';
      return o; },
    key: pairs.map((p) => `${p.l.key || p.l.text} – ${p.r.key || p.r.text}`).join(' · '), words: pairs.map((p, i) => (p.l.key || p.l.text) + '>' + order.indexOf(i)) };
}
/** order: number cards. steps in the right order; order[place] = step */
function order(h, steps, ord, { cols = steps.length > 3 && steps.some((s) => (s.text || '').length > 26) ? 2 : steps.length, min, max = 330, figMax = 190, first = 1 } = {}) {
  const n = steps.length, rows = Math.ceil(n / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), tl = Math.max(...steps.map((s) => (s.text ? est(s.text, cw - 26) : 0))), wide = cols <= 2 && n > 2;
  const m = min || (wide ? 104 : 96 + tl * 21 + 46);
  return { kind: 'order', h, min: rows * (m + 10), max: rows * (max + 10), w: rows * 2,
    body: (px) => { const ch = Math.floor(px / rows) - 10; let o = '';
      for (let r = 0; r < rows; r++) o += `<div style="display:flex;justify-content:${wide ? 'flex-start' : 'center'};gap:10px;width:${W}px;${grow(ch)}">` + ord.slice(r * cols, (r + 1) * cols).map((k, j) => { const s = steps[k], i = r * cols + j;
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
      for (let r = 0; r < rows; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(ch)}">` + items.slice(r * cols, (r + 1) * cols).map((x, i) => { const fs = clamp(Math.min(ch - Math.max(tl * 20, num ? 38 : 28) - 16, isScene(x.f) ? (cw - 14) * 0.75 : cw - 24), 48, figMax); return K.card(fig(x.f, Math.floor(fs), r * cols + i) + `<div style="display:flex;align-items:center;justify-content:center;gap:8px;width:${cw - 12}px">${num ? N.S.numBox(32) : K.tick(26, 'data-ns-tick="1"')}<div class="w3-cap" data-dk-box style="text-align:left">${esc(x.text)}</div></div>`, cw, 'auto', '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:4px 5px;'); }).join('') + '</div>';
      return o; }, key: '', words: items.map((x) => x.text) };
}
/** sentences, each with two boxes. rows: [[text, right, fig]] */
function tf(h, rows, { labels = ['stämmer', 'stämmer inte'], min = 46, max = 72, ow, figMax = 64 } = {}) {
  const n = rows.length, o = ow || labels.map((l) => Math.round(l.length * 8.8 + 34)), leftW = W - 32 - o[0] - o[1] - 20, ln = Math.max(...rows.map((r) => est(r[0], leftW - 40 - (r[2] ? figW(r[2], 52) - 14 : 0)))), m = Math.max(min, ln * 22 + 12, rows.some((r) => r[2]) ? 58 : 0);
  return { kind: 'tf', h, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor(px / n) - 6, fs = clamp(rh - 8, 48, figMax);
      return rows.map(([s, right, f], i) => card((f ? fig(f, fs, i) : letter(i)) + flexSent(s) + `<div data-c3-item="s${i + 1}" data-c3-key="${esc(right ? labels[0] : labels[1])}" style="display:flex;gap:10px;flex-shrink:0">${labels.map((l, j) => `<div style="width:${o[j]}px">${K.opt(l, j === 0 ? right : !right, '', 24)}</div>`).join('')}</div>`, `${grow(rh)}display:flex;align-items:center;gap:10px;padding:0 12px;`)).join(''); },
    key: rows.map(([, r, f], i) => `${f ? i + 1 : 'abcdefgh'[i]} ${r ? labels[0] : labels[1]}`).join(', '), words: rows.map((r) => r[0]) };
}
/** questions with one right answer. rows: [{ q, f, o:[text], r }]; stack: the options stand under each other */
function ask(h, rows, { min, max = 130, stack = null, figMax = 96 } = {}) {
  const n = rows.length, A = rows.map((r) => { const fw = r.f ? 70 : 36, qw = W - 34 - fw, rowsO = (() => { let k = 1, x = 0; for (const s of r.o) { const b = s.length * 8.5 + 34; if (x && x + b > qw) { k++; x = 0; } x += b + 22; } return k; })(), one = r.o.some((s) => s.length * 8.5 + 34 > qw), st = stack === null ? one || rowsO >= r.o.length : stack; return { st, need: est(r.q, qw) * 22 + (st ? r.o.length * 29 : rowsO * 30) + 14 }; }), m = Math.max(min || 0, ...A.map((a) => a.need), rows.some((r) => r.f) ? 66 : 0);
  return { kind: 'ask', h, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor(px / n) - 6;
      return rows.map((r, i) => { const fs = clamp(rh - 10, 54, figMax); return card((r.f ? fig(r.f, fs, i) : letter(i)) + `<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:6px">${r.q ? sent(r.q, W - 40 - (r.f ? figW(r.f, fs) + 12 : 38)) : ''}<div style="display:flex;${A[i].st ? 'flex-direction:column;gap:5px' : 'gap:4px 22px;flex-wrap:wrap'}">${r.o.map((s, j) => K.opt(s, j === r.r, '', 24)).join('')}</div></div>`, `${grow(rh)}display:flex;align-items:center;gap:12px;padding:4px 12px;`, `data-c3-item="q${i + 1}" data-c3-key="${esc(r.o[r.r])}"`); }).join(''); },
    key: rows.map((r, i) => `${r.f ? i + 1 : 'abcdefgh'[i]} ${r.o[r.r]}`).join(' · '), words: rows.map((r) => (r.id || r.q) + '>' + r.o[r.r]) };
}
/** pick: cards with a picture, a word and a box; several are right. items: [{ f, text, right }] */
function pick(h, items, { cols = Math.min(items.length, items.length === 4 ? 4 : 3), min, max = 190, figMax = 130, id = 'k' } = {}) {
  const n = items.length, noF = items.every((x) => !x.f), rows = Math.ceil(n / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), slim = cw < 130, tl = Math.max(...items.map((x) => est(x.text, slim ? cw - 12 : cw - 48))), hh = slim ? tl * 20 + 34 : tl * 20 + 6, m = Math.max(min || 0, noF ? 0 : hh + 66), bits = items.map((x) => (x.right ? 1 : 0)).join('');
  return { kind: 'pick', h, min: rows * (m + 9), max: rows * (max + 9), w: rows * 1.5, attrs: `data-c3-item="${id}1" data-c3-multi="1" data-c3-key="${bits}"`,
    body: (px) => { const ch = Math.floor(px / rows) - 9; let o = '';
      for (let r = 0; r < rows; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(ch)}">` + items.slice(r * cols, (r + 1) * cols).map((x, i) => { const fs = noF ? 0 : clamp(Math.min(ch - hh - 16, isScene(x.f) ? (cw - 16) * 0.75 : cw - 24), isScene(x.f) ? 56 : 48, figMax); return K.card((noF ? '' : fig(x.f, Math.floor(fs), r * cols + i)) + (slim ? cap(x.text, cw - 6, 'font-size:16px') + N.S.tickOpt(x.text, x.right, 26) : `<div style="display:flex;align-items:center;justify-content:center;gap:8px;width:${cw - 16}px">${N.S.tickOpt(x.text, x.right, 26)}<div class="w3-cap" data-dk-box style="text-align:left">${esc(x.text)}</div></div>`), cw, 'auto', '', `display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:5px ${slim ? 2 : 6}px;`); }).join('') + '</div>';
      return o; },
    key: items.filter((x) => x.right).map((x) => x.text).join(', '), words: items.map((x) => x.text) };
}
/** a list to tick off: no right answer */
function check(h, items, { cols = 3, min = 60, max = 120, figMax = 84 } = {}) {
  const rows = Math.ceil(items.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), slim = cw < 180, tl = Math.max(...items.map((x) => est(x.text, cw - (slim ? 76 : 116))));
  const m = Math.max(min, tl * 20 + 14 + (slim ? 30 : 0));
  return { kind: 'check', h, min: rows * (m + 9), max: rows * (max + 9), w: rows,
    body: (px) => { const ch = Math.floor(px / rows) - 9; let o = '';
      for (let r = 0; r < rows; r++) o += `<div data-ns-check="1" style="display:flex;gap:10px;width:${W}px;${grow(ch)}">` + items.slice(r * cols, (r + 1) * cols).map((x, i) => { const fs = clamp(Math.min(ch - 10, isScene(x.f) ? (cw - 60) * 0.42 : cw * 0.45), 48, figMax); return K.card((x.f ? fig(x.f, Math.floor(fs), r * cols + i) : '') + (slim ? `<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px"><div class="w3-cap" data-dk-box style="font-size:16px;line-height:19px">${esc(x.text)}</div>${K.tick(26, 'data-ns-tick="1"')}</div>` : flexSent(x.text, 'font-size:16px;line-height:19px') + K.tick(26, 'data-ns-tick="1"')), cw, 'auto', '', 'display:flex;align-items:center;gap:7px;padding:4px 8px;'); }).join('') + '</div>';
      return o; }, key: '', words: [] };
}
/** write the word (from the word box) beside the picture. rows: [{ f, text, ans }] */
function fill(h, rows, bank, { cols = 1, min = 58, max = 84, figMax = 78, bankLab = 'Orden:' } = {}) {
  const n = Math.ceil(rows.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), bH = bank && bank.length ? 40 : 0;
  return { kind: 'fill', h, min: bH + n * (min + 7), max: bH + n * (max + 7), w: n,
    body: (px) => { const rh = Math.floor((px - bH) / n) - 7, fs = clamp(rh - 8, 48, figMax); let o = bH ? `<div style="display:flex;align-items:center;justify-content:center;gap:8px;height:${bH - 6}px;flex-shrink:0">${K.label(bankLab)}${bank.map(K.tile).join('')}</div>` : '';
      for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(rh)}">` + rows.slice(r * cols, (r + 1) * cols).map((x, i) => { const tw = x.text ? Math.round(x.text.length * 9.2 + 6) : 0, fw = x.f ? figW(x.f, fs) + 10 : 0; return K.card((x.f ? fig(x.f, fs, r + i) : '') + (x.text ? `<span class="s1-word" data-dk-box style="width:${tw}px;font-size:17px">${esc(x.text)}</span>` : '') + `<div data-c3-item="w${r * cols + i + 1}" data-c3-key="${esc(x.ans)}">${K.writeRow(cw - 32 - fw - (tw ? tw + 10 : 0), 44)}</div>`, cw, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:0 12px;'); }).join('') + '</div>';
      return o; },
    key: rows.map((x) => (x.text ? x.text + ' ' : '') + x.ans).join(' · '), words: rows.map((x) => x.ans) };
}
/** a box to draw in; labs: one box per label, side by side */
function draw(h, labs = '', { min = 120, max = 420 } = {}) {
  const L = [].concat(labs), w = Math.floor((W - (L.length - 1) * 12) / L.length);
  return { kind: 'draw', h, min, max, w: 3, body: () => `<div style="display:flex;gap:12px;flex:1 1 auto;min-height:0">${L.map((l) => K.drawBox(w, 'auto', l, 'data-w3-draw="1"', 'min-height:80px')).join('')}</div>`, key: '', words: [] };
}
/** lines to write on; start: a sentence to finish */
function write(h, n = 2, { start = '' } = {}) {
  const long = start.length > 30, lh = 44;
  return { kind: 'write', h, min: n * (lh + 3) + (long ? 26 : 0), max: n * (lh + 3) + (long ? 26 : 0), w: 0,
    body: () => (start ? (long ? `<div style="flex-shrink:0">${sent(start, W)}</div>` + K.writeRows(n, W, lh, 3) : K.fieldRow(start, W, lh) + (n > 1 ? K.writeRows(n - 1, W, lh, 3) : '')) : K.writeRows(n, W, lh, 3)), key: '', words: [] };
}
/** a text the child reads (or hears), with a picture beside it */
function text(h, s, f = null, { size = 84 } = {}) {
  const P = [].concat(s), tw = W - 32 - (f ? figW(f, size) + 14 : 0), lines = P.reduce((a, x) => a + est(x, tw, 16), 0), hh = Math.max(lines * 22 + 22, f ? size + 18 : 0);
  return { kind: 'text', h, min: hh, max: hh + 14, w: 0.4, body: () => `<div class="w3-read" data-dk-box style="flex:1 0 auto">${f ? fig(f, size, 0) : ''}<div style="flex:1 1 0;min-width:0">${P.map((x) => `<div>${esc(x)}</div>`).join('')}</div></div>`, key: '', words: [] };
}
/** a drawing of its own height; svg(w, px) */
function art(h, html, { min, max = min, key = '', words = [], wt = 1, attrs = '' }) { return { kind: 'art', h, min, max, w: max > min ? wt : 0, attrs, body: html, key, words }; }
/** the letters of a picture: a row of boxes, each with a thing to find. rows: [{ text, ans, f }] */
function letters(h, rows, { cols = 2, min = 46, max = 60, figMax = 52 } = {}) {
  const n = Math.ceil(rows.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), tl = Math.max(...rows.map((x) => est(x.text, cw - 76 - (x.f ? 56 : 0)))), m = Math.max(min, tl * 22 + 10);
  return { kind: 'letters', h, min: n * (m + 7), max: n * (Math.max(max, m) + 7), w: n, body: (px) => { const rh = Math.floor(px / n) - 7; let o = ''; for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(rh)}">` + rows.slice(r * cols, (r + 1) * cols).map((x, i) => K.card(`<div data-c3-item="b${r * cols + i + 1}" data-c3-key="${esc(x.ans)}" style="flex-shrink:0">${N.S.numBox(36)}</div>` + (x.f ? fig(x.f, clamp(rh - 6, 48, figMax), i) : '') + flexSent(x.text), cw, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:0 10px;')).join('') + '</div>'; return o; }, key: rows.map((x) => `${x.short || x.text}: ${x.ans}`).join(' · '), words: rows.map((x) => (x.short || x.text) + '>' + x.ans) };
}
/** a rule printed on the page */
const rule = (s) => ({ kind: 'rule', h: '', min: est(s, W - 50, 16) * 20 + 8, max: est(s, W - 50, 16) * 20 + 8, w: 0, body: () => N.safety(s), key: '', words: [] });

/* ---------------------------------------------------------------- parts of årskurs 3 */
/** a row of word tiles above a part */
const tiles = (lab, words) => `<div style="display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;flex-shrink:0;width:${W}px">${lab ? K.label(lab) : ''}${words.map(K.tile).join('')}</div>`;
const tileRows = (words) => { let r = 1, x = 70; for (const w of words) { const b = w.length * 9.6 + 26; if (x + b > W - 6) { r++; x = b; } else x += b; } return r; };
/** gaps: sentences with one word missing (___), the words in a row of tiles above. rows: [[sentence, answer]] */
function gaps(h, rows, words, { min = 44, max = 62, blank = 0 } = {}) {
  const n = rows.length, bl = blank || clamp(Math.max(...rows.map((r) => r[1].length)) * 11 + 24, 100, 190), bH = words && words.length ? tileRows(words) * 34 + 6 : 0;
  const lines = Math.max(...rows.map((r) => Math.ceil((r[0].replace('___', '').length * 8.5 + bl + 14) / (W - 78)))), m = Math.max(min, lines * 30 + 8);
  return { kind: 'gaps', h, min: bH + n * (m + 6), max: bH + n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor((px - bH) / n) - 6;
      return (bH ? `<div style="min-height:${bH - 6}px;display:flex;align-items:center;flex-shrink:0">${tiles('Orden:', words)}</div>` : '') + rows.map(([s, a], i) => { const [x, y] = s.split('___');
        return card(letter(i) + `<div data-dk-box style="flex:1 1 0;min-width:0;font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:29px;color:#33302B">${esc(x)}<span data-c3-item="g${i + 1}" data-c3-key="${esc(a)}" style="display:inline-block;width:${bl}px;height:26px;border-bottom:2px solid #8C857A;vertical-align:bottom;margin:0 3px 5px"></span>${esc(y || '')}</div>`, `${grow(rh)}display:flex;align-items:center;gap:10px;padding:0 12px;`); }).join(''); },
    key: rows.map(([, a], i) => `${'abcdefgh'[i]} ${a}`).join(' · '), words: rows.map((r) => r[1]) };
}
/** sums and measures: a number to write in a box. rows: [{ q, a, unit }] */
function nums(h, rows, { min = 50, max = 70 } = {}) {
  const n = rows.length, need = Math.max(...rows.map((r) => est(r.q, W - 220))) * 21 + 12, m = Math.max(min, need);
  return { kind: 'nums', h, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor(px / n) - 6; return rows.map((r, i) => card(letter(i) + flexSent(r.q) + `<div style="display:flex;align-items:center;gap:7px;flex-shrink:0;width:158px"><div data-c3-item="t${i + 1}" data-c3-key="${esc(r.a)}" data-dk-box style="width:76px;height:36px;background:#FFFFFF;border:2px solid #8C857A;border-radius:7px"></div><span class="s1-word" data-dk-box style="font-size:16px">${esc(r.unit || '')}</span></div>`, `${grow(rh)}display:flex;align-items:center;gap:10px;padding:0 12px;`)).join(''); },
    key: rows.map((r, i) => `${'abcdefgh'[i]} ${r.a}${r.unit ? ' ' + r.unit : ''}`).join(' · '), words: rows.map((r) => r.q + '>' + r.a) };
}
/** a printed table to read from. head: [text], rows: [[cell]]; the first cell may be { f, text } */
function table(h, head, rows, { min = 32, w0 = 0, figs = 48 } = {}) {
  const C = head.length, a = w0 || (rows.some((r) => r[0].f) ? 190 : 150), cw = Math.floor((W - a) / (C - 1)), tx = (c) => (typeof c === 'string' ? c : c.text), hasF = rows.some((r) => r[0].f);
  const lines = (r) => Math.max(...r.map((c, j) => est(tx(c), (j ? cw : a - (c.f ? figs + 8 : 0)) - 18, 15.4))), hh = Math.max(32, lines(head) * 19 + 10), H = rows.map((r) => Math.max(min, lines(r) * 19 + 10, hasF ? figs + 6 : 0)), sum = hh + H.reduce((x, y) => x + y, 0) + 4;
  const cell = (c, j, head0) => `<div style="width:${(j ? cw : a) - 1}px;box-sizing:border-box;padding:0 8px;display:flex;align-items:center;gap:8px;${j ? 'border-left:1.5px solid #D9CFBC;' : ''}">${c.f ? fig(c.f, figs) : ''}<div data-dk-box style="flex:1 1 0;min-width:0;font-family:'Nunito',sans-serif;font-weight:${head0 || !j ? 800 : 700};font-size:15.4px;line-height:19px;color:#33302B">${esc(tx(c))}</div></div>`;
  return { kind: 'table', h, min: sum, max: sum + rows.length * 8, w: 0.5, key: '', words: rows.flat().map(tx),
    body: () => `<div style="border:2px solid #CDBFA4;border-radius:10px;overflow:hidden;background:#FFFFFF;width:${W - 4}px;display:flex;flex-direction:column;flex:1 0 auto"><div style="display:flex;background:#FFF3D9;min-height:${hh}px">${head.map((c, j) => cell(c, j, true)).join('')}</div>${rows.map((r, i) => `<div style="display:flex;flex:1 0 ${H[i]}px;border-top:1.5px solid #D9CFBC">${r.map((c, j) => cell(c, j)).join('')}</div>`).join('')}</div>` };
}
/** a table the child fills in: empty cells to write in. rows: [[head cell, …]], head: [text] */
function form(h, head, rows, { rh = 46, w0 = 170, ex = null, figs = 44, tall = 0, cells = null } = {}) {
  const C = head.length, cw = Math.floor((W - w0) / (C - 1)), n = rows.length + (ex ? 1 : 0), hh = Math.max(...head.map((t, j) => est(t, (j ? cw : w0) - 14, 15.4))) * 19 + 10, tx = (c) => (typeof c === 'string' ? { text: c } : c), H = Math.max(rh, ...rows.map((r) => est(tx(r).text, w0 - 18 - (tx(r).f ? figs + 8 : 0), 16) * 20 + 10));
  const first = (r) => { const c = tx(r); return `<div style="width:${w0}px;box-sizing:border-box;padding:0 8px;display:flex;align-items:center;gap:8px">${c.f ? fig(c.f, figs) : ''}<div data-dk-box style="flex:1 1 0;min-width:0;font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:20px;color:#33302B">${esc(c.text)}</div></div>`; };
  return { kind: 'form', h, min: hh + n * H + 4, max: hh + n * Math.max(tall || H + 22, H) + 4, w: n * 0.8, key: '', words: rows.map((r) => tx(r).text),
    body: () => `<div style="border:2px solid #CDBFA4;border-radius:10px;overflow:hidden;background:#FFFFFF;width:${W - 4}px;display:flex;flex-direction:column;flex:1 0 auto"><div style="display:flex;background:#FFF3D9;min-height:${hh}px;align-items:center">${head.map((t, j) => `<div data-dk-box style="width:${j ? cw : w0}px;box-sizing:border-box;padding:0 8px;font-family:'Nunito',sans-serif;font-weight:800;font-size:15.4px;line-height:19px;color:#33302B">${esc(t)}</div>`).join('')}</div>${(ex ? [ex] : []).concat(rows).map((r, i) => { const e = ex && i === 0; return `<div style="display:flex;flex:1 0 ${H}px;border-top:1.5px solid #D9CFBC">${first(e ? r[0] : r)}${head.slice(1).map((_, j) => `<div style="width:${cw - 1}px;box-sizing:border-box;border-left:1.5px solid #D9CFBC;padding:0 8px;display:flex;align-items:center">${e ? `<div data-dk-box style="font-family:'Nunito',sans-serif;font-weight:700;font-size:15.4px;line-height:19px;color:#5C564D">${esc(r[j + 1])}</div>` : cells ? cells(i, j, cw) : ''}</div>`).join('')}</div>`; }).join('')}</div>` };
}
/** a bar chart on squares. data: [{ lab, v }]; given = the bars stand there already, else the child colours them; guess: a bar with a dashed edge */
const BARC = ['#E8925C', '#6FA8D8', '#7FBF7A', '#E3B94A', '#A98BD0'];
function bars(h, data, { step = 1, top, given = false, unit = '', min = 190, max = 310, guess = [] } = {}) {
  const T0 = top || Math.ceil(Math.max(...data.map((d) => d.v || 0)) / step + 1) * step, n = Math.round(T0 / step);
  return { kind: 'bars', h, min, max, w: 2, key: given ? '' : data.filter((d) => d.v !== undefined && !guess.includes(d.lab)).map((d) => `${d.lab} ${String(d.v).replace('.', ',')}${unit && unit.length < 4 ? ' ' + unit : ''}`).join(', '), words: data.map((d) => d.lab + d.v),
    body: (px) => { const w = W - 6, ht = Math.floor(px) - 4, x0 = 46, y1 = ht - 26, y0 = unit ? 28 : 16, sh = (y1 - y0) / n, bw = Math.floor((w - x0 - 16) / data.length), b = Math.min(86, bw - 18), T = (x, y, s, a = 'middle', z = 15) => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="'Nunito',sans-serif" font-weight="800" font-size="${z}" fill="#33302B">${esc(s)}</text>`;
      let o = `<rect x="0" y="0" width="${w}" height="${ht}" rx="10" fill="#FFFFFF" stroke="#CDBFA4" stroke-width="2"/>` + (unit ? T(8, 15, unit, 'start', 13.5) : '');
      const every = Math.max(1, Math.ceil(15 / sh)); for (let i = 0; i <= n; i++) o += `<path d="M${x0},${(y1 - i * sh).toFixed(1)} H${w - 10}" stroke="${i ? '#DCD4C4' : '#33302B'}" stroke-width="${i ? 1.2 : 2}"/>` + (i % every === 0 ? T(x0 - 7, (y1 - i * sh + 5).toFixed(1), String(Math.round(i * step * 10) / 10).replace('.', ','), 'end', 14) : '');
      data.forEach((d, i) => { const x = x0 + 8 + i * bw + (bw - b) / 2, g = guess.includes(d.lab); o += T(x + b / 2, ht - 8, d.lab, 'middle', d.lab.length * 8.2 > bw - 4 ? 13 : 15); if (given && !g) o += `<rect x="${x}" y="${(y1 - d.v / step * sh).toFixed(1)}" width="${b}" height="${(d.v / step * sh).toFixed(1)}" fill="${BARC[i % 5]}" stroke="#33302B" stroke-width="1.8"/>`; else for (let k = 0; k < n; k++) o += `<rect x="${x}" y="${(y1 - (k + 1) * sh).toFixed(1)}" width="${b}" height="${sh.toFixed(1)}" fill="none" stroke="${g ? '#E0703C' : '#A79C88'}" stroke-width="1.3"${g ? ' stroke-dasharray="5 4"' : ''}/>`; });
      return `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${ht}" viewBox="0 0 ${w} ${ht}" data-lcs-prim="ns-art" data-w3-bars="${data.map((d) => d.v).join(' ')}">${o}</svg></div>`; } };
}
/** a large drawing with letters or numbers in it, and rows of words to give the letter. places: [{ id, text, short }]; html(letters by id, h) */
function spots(h1, html, H, h2, places, ctx, key, { n = places.length, cols = 2, side = 0, min = 44, max = 58 } = {}) {
  const P = n < places.length ? take(places, n, ctx, key) : perm(n, ctx, key).map((i) => places[i]), at = perm(P.length, ctx, key + '|bokstav'), L = {};
  P.forEach((p, i) => { L[p.id] = 'ABCDEFGH'[at[i]]; });
  const a = art(h1, () => `<div style="display:flex;justify-content:center;width:${W}px">${html(L)}</div>`, { min: H }), b = letters(h2, P.map((p) => ({ text: p.text, short: p.short, ans: L[p.id] })), { cols, min, max });
  return [a, b];
}
/** the page of one lesson: spec(g) -> { how, know, safe, key, read, 1: () => parts, 2:, 3: }; g holds the parts with the seeds of this page */
const lvl = (x, lv) => (x && typeof x === 'object' && !Array.isArray(x) ? (x[lv] !== undefined ? x[lv] : x.all) : x);
/** ways to take away a row, in this order, until every copy of the level fits: [sentences, questions, table rows] */
const CUTS = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [2, 0, 0], [0, 1, 1], [2, 1, 0], [1, 1, 1], [1, 2, 0], [2, 1, 1], [0, 2, 1], [2, 2, 0], [2, 2, 1], [1, 2, 2], [2, 2, 2], [3, 3, 2]];
const CUT = {};
function page(mode, spec) {
  const fit = (lv) => { const id = mode + lv; if (CUT[id]) return CUT[id]; let last = null; for (const c of CUTS) { let ok = true; for (let v = 1; v <= 60 && ok; v++) { const ctx = { variant: v, seedVariant: v, seed: v }; try { ok = needOf(draw1(lv, ctx, c).parts) <= AVAIL + 6; } catch (e) { if (!/too small|no places/.test(e.message)) throw e; ok = false; last = e; } } if (ok) return (CUT[id] = c); } if (last) throw last; return (CUT[id] = CUTS[0]); };
  const run = (lv, ctx) => draw1(lv, ctx, fit(lv));
  const draw1 = (lv, ctx, cut) => {
    let k = 0; const key = () => `${mode}${lv}#${++k}`, side = (x) => (typeof x === 'string' ? { text: x } : Array.isArray(x) ? { f: x[0], text: x[1], key: x[2] } : x);
    const g = { lv, ctx, no: noOf(ctx), rng: (s = '') => B.makeRng(`svw3|${mode}|${s}|${noOf(ctx)}`), nth: (pool) => B.nth(pool, ctx, 1, -1),
      match: (h, pool, n, o) => match(h, ...board(pool.map(([l, r]) => ({ l: side(l), r: side(r) })), n || pool.length, ctx, key()), { min: 44, max: 84, ...o }),
      sort: (h, cols, pools, n, o = {}) => sort(h, cols, T(pools, o.size ? n : Math.max(Math.min(n, 4), n - cut[2]), ctx, key(), o.size).map(({ c, x }) => ({ ...side(x), key: c })), { min: 40, max: 66, ...o }),
      tf: (h, b, n, o) => tf(h, TF(b.ja, b.nej, Math.max(Math.min(n, 2), n - cut[0]), ctx, key()), { min: 38, max: 60, ...o }),
      ask: (h, pool, n, o = {}) => ask(Math.max(1, n - cut[1]) === 1 ? h.replace('frågorna', 'frågan') : h, Q(pool.map((x) => (Array.isArray(x) ? { q: x[0], a: x[1], w: x.slice(2) } : x)), Math.max(1, n - cut[1]), ctx, key(), o.k || 0), { min: 58, max: 96, ...o }),
      pick: (h, yes, no, nr, nw, o) => pick(h, mix(yes.map(side), no.map(side), nr, nw, ctx, key()), o),
      order: (h, list, o) => { const S = list.map(side); return order(h, S, perm(S.length, ctx, key()), o); },
      steps: (h, list, o) => { const S = list.map(side); return steps(h, S, perm(S.length, ctx, key()), { min: 38, max: 58, ...o }); },
      gaps: (h, pool, n, { extra = [], ...o } = {}) => { const kk = key(), r = take(pool, Math.max(Math.min(n, 3), n - cut[2]), ctx, kk); return gaps(h, r, B.makeRng(`svw3|${kk}|${noOf(ctx)}`).shuffle([...new Set(r.map((x) => x[1]).concat(extra))]), o); },
      nums: (h, pool, n, o) => nums(h, take(pool, n, ctx, key()), o),
      spots: (h1, html, H, h2, places, o) => spots(h1, html, H, h2, places, ctx, key(), o),
      take: (pool, n) => take(pool, n, ctx, key()),
      text, table, form, bars, draw, write: (h, n = 2, o) => write(h, n > 2 && cut[2] ? n - 1 : n, o), check: (h, items, o) => check(h, items.map(side), o), choose: (h, items, o) => choose(h, items.map(side), o), rule, art, raw: { sort, match, order, tf, ask, pick, nums, gaps, fill, letters, steps } };
    const s = spec(g);
    return { parts: s[lv]().flat(), how: lvl(s.how, lv), know: lvl(s.know, lv), safe: lvl(s.safe, lv), key: lvl(s.key, lv), read: lvl(s.read, lv), words: lvl(s.words, lv) };
  };
  return run;
}

/* ---------------------------------------------------------------- the page */
const AVAIL = 656, HEADW = 640;
const needOf = (P) => P.reduce((a, p) => a + headH(p) + p.min, 0) + (P.length - 1) * 10;
const headH = (p) => (p.h ? est(p.h, HEADW, 18) * 23 + 7 : 0);
/** out: { parts, how, read, know, safe, key, words } -> the page and "Till läraren" */
function compose(page, title, lv, out) {
  const P = out.parts, fixed = P.reduce((a, p) => a + headH(p), 0) + (P.length - 1) * 10, minSum = P.reduce((a, p) => a + p.min, 0);
  if (fixed + minSum > AVAIL + 6) throw new Error(`sv-world-3: ${page} level ${lv} is too full: ${Math.round(fixed + minSum)} of ${AVAIL} (${P.map((p) => p.kind + ' ' + Math.round(p.min + headH(p))).join(', ')})`);
  // the room that is left goes to the parts by weight, up to what each can use
  const px = P.map((p) => p.min); let left = AVAIL - fixed - minSum;
  for (let t = 0; t < 6 && left > 2; t++) { const open = P.map((p, i) => (p.w && px[i] < p.max ? p.w : 0)), sum = open.reduce((a, b) => a + b, 0); if (!sum) break; const give = left; P.forEach((p, i) => { if (!open[i]) return; const g = Math.min(p.max - px[i], give * open[i] / sum); px[i] += g; left -= g; }); }
  let k = 0; const nums = P.map((p) => (p.h && !p.plain ? ++k : 0));
  const gapOf = { sort: 6, steps: 6, choose: 9, match: 8, order: 10, tf: 6, ask: 6, gaps: 6, nums: 6, pick: 9, check: 9, fill: 7, letters: 7 };
  const html = P.map((p, i) => `<div data-w3-part="${p.kind}" style="flex:${p.w || 0} 0 auto;display:flex;flex-direction:column;gap:7px">${p.h ? `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${k > 1 && nums[i] ? K.num(nums[i]) : ''}${K.head(p.h, '', 'font-size:18px;line-height:22px')}</div>` : ''}<div class="w3-body"${p.attrs ? ' ' + p.attrs : ''} style="flex:1 0 auto;min-height:${Math.floor(px[i])}px;gap:${gapOf[p.kind] || 6}px">${p.body(Math.floor(px[i]))}</div></div>`).join('');
  const facit = P.map((p, i) => (p.key ? `${k > 1 && nums[i] ? nums[i] + '. ' : ''}${p.key}` : '')).filter(Boolean).concat(out.key || []).join('\n');
  const parts = [{ label: 'Så gör ni', text: out.how }, ...(out.read ? [{ label: 'Läs högt', text: [].concat(out.read).join('\n'), read: true, pre: true }] : []), ...(facit ? [{ label: 'Facit', text: facit, pre: true }] : []), ...(out.know ? [{ label: 'Bra att veta', text: out.know, small: true }] : []), ...(out.safe ? [{ label: 'Tänk på', text: out.safe, small: true }] : [])];
  const meta = { mode: page, level: lv, sv1: true, ord: P.flatMap((p) => p.words || []).concat(out.words || []) };
  return { html, meta, extraPages: [N.teacherPage(title, parts)] };
}
function buildMode(page, title, fn, lv, ctx) {
  const level = Number(lv) || 2; N.S.startPage(noOf(ctx));
  const out = compose(page, title, level, fn(level, ctx));
  return { bodyHtml: `<style>${DK.CSS}${N.S.CSS}${CSS}</style><div class="dk-root w3" data-ws-content data-dk="c3-s1-noso-w3-${page}" data-c3-level="${level}" lang="sv" style="justify-content:space-between;gap:10px">${out.html}</div>`, meta: out.meta, extraPages: out.extraPages };
}
const levelSetWords = (meta) => (meta.ord || []).map((x, i) => i + ':' + x);

/* ---------------------------------------------------------------- the render check */
function w3VerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="c3-s1-noso-w3-"]'); if (!R) return ['no sv-world-3 root'];
  const rect = (e) => e.getBoundingClientRect(), box = rect(R);
  R.querySelectorAll('.l2-card').forEach((c) => { const b = rect(c); if (b.right > box.right + 1 || b.left < box.left - 1) f.push('a card leaves the page side'); c.querySelectorAll('*').forEach((e) => { if (e.closest('svg') && e.tagName.toLowerCase() !== 'svg') return; const q = rect(e); if (q.width && (q.right > b.right + 1.5 || q.left < b.left - 1.5 || q.bottom > b.bottom + 1.5 || q.top < b.top - 1.5)) f.push(`something leaves its card (${e.tagName} «${(e.textContent || '').trim().slice(0, 24)}» ${Math.round(q.width)} x ${Math.round(q.height)} in ${Math.round(b.width)} x ${Math.round(b.height)})`); }); });
  R.querySelectorAll('.s1-sent, .w3-cap').forEach((e) => { if (e.scrollWidth > e.clientWidth + 1) f.push(`a word is wider than its box («${e.textContent.slice(0, 30)}»)`); });
  R.querySelectorAll('[data-swk-scene] > svg, [data-w3-scene] > svg').forEach((s) => { const b = rect(s); if (b.width < 72) f.push(`a scene ${Math.round(b.width)} px wide`); });
  R.querySelectorAll('[data-w3-draw]').forEach((e) => { if (rect(e).height < 90) f.push(`a drawing box ${Math.round(rect(e).height)} px high`); });
  R.querySelectorAll('[data-w3-part]').forEach((p) => { const b = rect(p); if (b.bottom > box.bottom + 1) f.push('a part runs out of the page (' + p.dataset.w3Part + ')'); });
  return f.slice(0, 12);
}
async function verify(page) {
  const s1 = (await page.evaluate(N.S.s1VerifyInPage)).filter((m) => !/a drawing slot without its name/.test(String(m)));
  return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(K.c3VerifyInPage), s1, await page.evaluate(N.nsVerifyInPage), await page.evaluate(w3VerifyInPage));
}
module.exports = { W, N, K, B, KA, ART, DK, esc, fig, figW, isScene, sent, flexSent, cap, letter, card, grow, clamp, est, noOf, pairOf, perm, cross, truths, take, T, TF, Q, board, mix, steps, choose, FORMS, COL, deal: B.deal, sorted: B.sorted, spots: B.spots, nth: B.nth, pairRng: B.pairRng, sort, match, order, tf, ask, pick, check, fill, draw, write, text, art, letters, rule, gaps, nums, table, form, bars, spots, page, tiles, CUT, compose, buildMode, levelSetWords, verify, w3VerifyInPage };
