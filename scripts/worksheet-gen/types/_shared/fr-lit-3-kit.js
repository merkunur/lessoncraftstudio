/**
 * fr-lit-3-kit.js — the page parts of the French CE2 pages of Batch fr-lit-3 (Daily Teaching System, 2026-12-22), on top of the
 * CE1 kit (fr-lit-2-kit.js, only imported): Seyès, one right option, numbered lines, typography, teacher page in French.
 *
 * What is added here: rows with chips that wrap (lab), whole sentences to choose from (whole), a text to transform (change), a
 * table (table), sentences to put in order (order), a word box (bank), long texts of 150-250 words in numbered lines (long),
 * words to find in a sentence (cells), verses (verse), a grid to tick (tickGrid), the page factory with the CE2 floor (page).
 *
 * v = ctx.seedVariant: the five copies of a level walk through the banks; at(list, v, level): the three levels of one copy take
 * three different entries of a list of five.
 */
'use strict';
const X = require('./fr-lit-2-kit.js');
const { K, T, W, esc, NB, typo1, col, row, card, t, num, written, pick } = { ...X, pick: X.X.pick };
/** the ruling of every page fitted to the room it has: mode|unit|level -> px added to the interline (data/literacy/fr-lit-3-fit.js) */
const FIT = require('../../data/literacy/fr-lit-3-fit.js');
let LI = 0; let LG = 0; /* px taken from the space between the exercises */
const li = (i) => Math.max(8, Math.min(14, i + LI));
const seyes = (n, o = {}) => X.seyes(n, { ...o, i: li(o.i || 12) });
const lines = (n, i = 12, o = {}) => seyes(n, { i, ...o });
const begin = (s, w, n = 1, i = 12, m = 14) => row([`<span style="width:${w}px;display:flex">${t(typo1(s), 18)}</span>`, seyes(n, { i, w: W - w - 10, margin: m })], 10);
const columns = (heads, keys, h, o = {}) => X.columns(heads, keys, h, { ...o, i: li(o.i || 11) }).replace(/data-c3-key="[^"]*"/g, (m) => m.replace(/\., /g, ' ; '));

const at = (list, v, level) => X.nth(list, v + 2 * (level - 1));
const teal = (s, fs = 16) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:${fs}px;line-height:${fs + 5}px;color:${T.teal}">${esc(typo1(s))}</span>`;
/** a teal line that may wrap */
const say = (s, w = W, fs = 16) => { X.page().printed.push(s); return `<div class="fr-p" data-dk-box data-fr-read="1" style="width:${w}px;font-size:${fs}px;line-height:${Math.round(fs * 1.38)}px;color:${T.teal}">${esc(typo1(s))}</div>`; };
/** the chip labels at the end of a row; a long sentence wraps beside them. rows [text, kind, pic?] */
function lab(rng, rows, LAB, o = {}) {
  const cfs = o.cfs || 16, pad = o.cpad || 11, chips = LAB.reduce((s, x) => s + Math.max(o.cw || 44, x.length * cfs * 0.57 + 2 * pad + 4) + 7, 0), room = Math.floor(W - 26 - 23 - chips - 14), fs = o.fs || 17;
  return X.labels(rng, rows, LAB, { cfs, cpad: pad, ch: 31, pad: '5px 12px', gap: 5, ...o, fs, wrap: rows.some((r) => r[0].length * fs * 0.52 > room - (r[2] ? 52 : 0)) ? room : undefined });
}
/** two or three whole sentences to choose from, one under the other; rows [right, wrong[], question?] */
const whole = (rng, rows, o = {}) => col(rows.map(([r, w, q], i) => { const n = num(i), list = [].concat(w), p = X.place(rng, r, list, (X.page().v + X.page().sec + i * (1 + X.key(rows[0][0]) % 2)) % (list.length + 1)); return card(n + X.col((q ? X.p(q, W - 60, o.fs || 17) : '') + pick(p.opts, p.right, { vertical: true, fs: o.fs || 17, h: o.h || 31, gap: 5, pad: 12, calc: `${o.calc || 'phrase'}:${q || r}` }), 5)); }), 6);
/** given → the child's line: rows { a, k, lab?, pic? } */
const change = (rows, o = {}) => col(rows.map((x, i) => { const n = num(i); return written(x.k, `<div style="display:flex;flex-direction:column;gap:3px">${row([n, x.pic ? X.fig(x.pic, 40) : '', x.a.length > (o.long || 68) ? X.p(x.a, W - 40, o.fs || 18) : t(x.a, o.fs || 18), x.lab ? teal('→ ' + x.lab) : ''], 9)}${lines(o.n || 1, o.i || 11, { margin: 24 })}</div>`, `${o.calc || 'transforme'}:${x.a}${x.lab ? '|' + x.lab : ''}`); }), o.gap || 7);
/** the words of a sentence in cells; right = the words the child circles, in the order of the sentence */
const words = (s) => s.replace(/[.!?…]$/, '').replace(/[ \u00a0]$/, '').split(' ').filter(Boolean);
const cells = (s, right, calc, o = {}) => { const left = right.slice(); return X.X.multi(words(s).map((w) => { const c = w.replace(/[,;:]$/, ''), i = left.indexOf(c); if (i >= 0) left.splice(i, 1); return { text: w, right: i >= 0 }; }), { h: 33, minW: 24, pad: 6, gap: 4, fs: 17, wrap: true, justify: 'flex-start', calc, ...o }); };
/** heads + rows of ready cells; ws = widths */
const table = (heads, rows, ws, o = {}) => `<div style="width:${W}px;display:flex;flex-direction:column;gap:${o.gap || 5}px"><div style="display:flex;gap:6px;align-items:flex-end">${heads.map((h, i) => `<div class="fr-t" data-dk-box data-fr-read="1" style="width:${ws[i]}px;font-size:${o.hfs || 16}px;line-height:20px;color:${T.teal};text-align:${i || o.center ? 'center' : 'left'};white-space:normal">${esc(typo1(h))}</div>`).join('')}</div>${rows.map((r) => `<div style="display:flex;gap:6px;align-items:center;${o.line ? `border-top:1.5px solid ${T.grid};padding-top:${o.gap || 5}px` : ''}">${r.map((c, i) => `<div style="width:${ws[i]}px;display:flex;justify-content:${i ? 'center' : 'flex-start'};align-items:center;gap:7px">${c}</div>`).join('')}</div>`).join('')}</div>`;
const boxed = (key, w, calc, h = 33) => X.ans(key, { w, h, calc });
/** an empty box for the child's own number or tick */
const blank = (w = 60, h = 32) => `<div data-lc-open="1" style="display:inline-flex;flex-shrink:0"><div class="fr-ans" data-dk-box data-fr-box="1" style="width:${w}px;height:${h}px"></div></div>`;
/** sentences in a mixed order, a number box in front; keys = their places */
const order = (rng, list, calc, o = {}) => { let l; for (let k = 0; k < 60; k++) { l = rng.shuffle(list.map((s, i) => [s, i])); if (l[0][1] === (X.page().v + X.page().sec) % list.length && l.filter((x, i) => x[1] === i).length <= 1 && !l.every((x, i) => x[1] === list.length - 1 - i)) break; } const L2 = o.two ? (x) => X.grid(x, 2, 6) : (x) => col(x, 5), ww = o.two ? 332 : W; return L2(l.map(([s, k], i) => card(`${num(i)}${X.ans(String(k + 1), { w: 38, h: 32, calc: calc + ':' + s })}${s.length * (o.fs || 17) * 0.5 > ww - 100 ? X.p(s, ww - 98, o.fs || 17, { lh: 22 }) : t(s, o.fs || 17)}`, { w: ww, pad: '5px 11px' }))); };
/** a cream box of words */
const bank = (items, o = {}) => { items.forEach((s) => X.page().printed.push(s)); return X.cream(`<div data-dk-box data-fr-read="1" class="fr-p" style="width:${W - 32}px;font-size:${o.fs || 17}px;line-height:${o.lh || 25}px">${o.head ? `<span class="fr-t" style="font-size:${(o.fs || 17) - 1}px;color:${T.teal}">${esc(typo1(o.head))} </span>` : ''}${items.map((s) => `<span style="white-space:nowrap">${esc(s)}</span>`).join(' · ')}</div>`, { pad: '7px 14px' }); };
/** a long text: paragraphs (strings) flowing into numbered lines of at most n characters; a paragraph starts with an indent */
function long(title, paras, o = {}) {
  const fs = o.fs || 16, lh = o.lh || 23, n = o.n || Math.floor((W - 74) / (fs * 0.485)); X.page().printed.push(title || '', ...paras);
  const L = paras.flatMap((p) => X.flow([(o.indent === false ? '' : '\u2003') + p], n));
  const html = `${title ? `<div class="fr-t" data-dk-box data-fr-read="1" style="font-size:${fs + 3}px;line-height:${lh + 3}px;color:${T.teal};margin-left:30px">${esc(title)}</div>` : ''}${L.map((s, i) => `<div style="display:flex;gap:10px"><span class="fr-t" style="width:20px;font-size:15px;line-height:${lh}px;color:${T.teal};text-align:right">${(i + 1) % 5 === 0 || i === 0 || o.every ? i + 1 : ''}</span><div class="fr-p" data-dk-box data-c3-verse="1" data-fr-read="1" style="font-size:${fs}px;line-height:${lh}px;white-space:nowrap">${o.mark ? o.mark(s, i) : esc(s)}</div></div>`).join('')}`;
  return { html: K.card(`<div style="width:100%">${html}</div>`, W, 'auto', '', 'padding:8px 13px;box-sizing:border-box;'), lines: L, lineOf: (s) => X.lineOf(L, s) };
}
/** verses, one a line; strophes separated by '' */
const verse = (title, vs, o = {}) => { X.page().printed.push(title || '', ...vs.filter(Boolean)); const fs = o.fs || 17, lh = o.lh || 24; return `<div style="display:flex;flex-direction:column">${title ? `<div class="fr-t" data-dk-box data-fr-read="1" style="font-size:${fs + 2}px;line-height:${lh + 2}px;color:${T.teal}">${esc(title)}</div>` : ''}${vs.map((s) => (s ? `<div style="display:flex;gap:9px;align-items:center">${o.slot ? o.slot(s) : ''}<span class="fr-t" data-dk-box data-c3-verse="1" data-fr-read="1" style="font-size:${fs}px;line-height:${lh}px;${/^\u2003/.test(s) ? 'padding-left:22px' : ''}">${esc(s.trim())}</span></div>` : '<div style="height:9px"></div>')).join('')}${o.by ? `<div class="fr-t" data-dk-box style="font-size:15px;line-height:20px;color:#3A3530">${esc(typo1(o.by))}</div>` : ''}</div>`; };
/** criteria on the left, k boxes to tick on the right (heads) */
const tickGrid = (list, heads, o = {}) => { list.forEach((s) => X.page().printed.push(s)); const cw = o.cw || 84; return `<div style="width:${W}px;display:flex;flex-direction:column;gap:${o.gap || 4}px">${heads.length ? `<div style="display:flex">${[''].concat(heads).map((h, i) => `<div class="fr-t" data-dk-box style="width:${i ? cw : W - cw * heads.length}px;font-size:15px;line-height:19px;color:${T.teal};text-align:center">${esc(typo1(h))}</div>`).join('')}</div>` : ''}${list.map((s, r) => `<div style="display:flex;align-items:center;border-top:1.5px solid ${T.grid};padding-top:${o.gap || 4}px"><div class="fr-p" data-dk-box data-fr-read="1" style="width:${W - cw * Math.max(1, heads.length) - 6}px;padding-right:6px;font-size:${o.fs || 16}px;line-height:${o.lh || 21}px">${esc(typo1(s))}</div>${(heads.length ? heads : [0]).map((h, c) => `<div data-lc-open="1" style="width:${cw}px;display:flex;justify-content:center">${X.tickBox(22)}</div>`).join('')}</div>`).join('')}</div>`; };
/** columns or halves side by side */
const half = (a, b, gap = 14) => row([a, b], gap, 'align-items:flex-start;');
/** a titled writing field */
const field = (label, n, o = {}) => `<div data-lc-open="1" style="display:flex;flex-direction:column;gap:3px;width:${o.w || W}px">${say(label, o.w || W, o.fs || 16)}${seyes(n, { i: o.i || 11, w: o.w || W, margin: o.margin || (o.w ? 12 : 24) })}</div>`;
const drawn = (label, w, h) => `<div data-lc-open="1">${K.drawBox(w, h, label)}</div>`;

/** the keys as the teacher reads them: answers of one row separated by « ; », never « ., » ; « ligne 12 » after a colon */
function tidyKeys(keys) {
  const one = (k) => k.replace(/\.(?:, )/g, ' ; ').replace(/([!?…»])\s?, (?=\p{Lu}|«)/gu, '$1 ; '), out = [];
  for (const [L, k0, r] of keys) {
    const k = one(k0), z = out[out.length - 1], q = L.replace(/[a-z]+$/, '');
    if (r && z && z[2] === r && z[0].replace(/[a-z]+$/, '') === q) { const plain = !/[\s.,;:!?»]/.test(z[1] + k); z[1] = z[1].replace(/([^.])\.$/, '$1') + (/^ligne \d/.test(k) ? ' : ' : plain ? ', ' : ' ; ') + k; } else out.push([L, k, r]);
  }
  return out;
}
const root = (mode, inner, gap) => X.X.root('ce2-' + mode, inner, gap, 700).replace('data-lc-band="G1"', 'data-lc-band="G3"').replace('flex-direction:column;', 'flex-direction:column;justify-content:space-between;');
/**
 * def = { mode, title | fn(unit), aim, hint {1,2,3} | text | fn(unit, level), fn({ level, v, unit }, rng, B), gap? }
 * returns what a type's build returns; B = the bank (another language brings its own)
 */
function page(def, B, args, ctx) {
  if (!def) return X.page();
  const { difficulty, unit } = args, v = Number(ctx.seedVariant || ctx.variant || 1);
  { const k = `${def.mode}|${unit || ''}|${difficulty}`; LI = FIT[`${k}|${v}`] ?? (FIT[k] || 0); LG = FIT[`${k}|${v}|g`] || 0; }
  X.X.start(difficulty, ctx.rng, { variant: v });
  const inner = [].concat(def.fn({ level: difficulty, v, unit }, ctx.rng, B)).join(''), pg = X.page(), keys = pg.keys.map((k) => k.slice()), read = pg.read.map((r) => r.text), wordsOf = [...new Set(pg.printed)];
  const h = def.hint, ti = typeof def.title === 'function' ? def.title(unit) : def.title, f = (x) => typo1(typeof x === 'function' ? x(unit, difficulty) : x);
  for (const [q, list] of Object.entries(pg.rowText || {})) { const seen = []; pg.keys = pg.keys.filter(([L, , r]) => { if (L.replace(/[a-z]+$/, '') !== q || seen.includes(r)) return L.replace(/[a-z]+$/, '') !== q; seen.push(r); return true; }).map((k) => (k[0].replace(/[a-z]+$/, '') === q ? [k[0], list[seen.indexOf(k[2])], k[2]] : k)); }
  pg.keys = tidyKeys(pg.keys);
  const extraPages = X.teacher(typo1(ti), f(def.aim), typeof h === 'object' ? typo1(h[difficulty]) : f(h));
  return { bodyHtml: root(def.mode, inner, (def.gap || 9) - LG).replace(/<\/(span|b)>[ \u00a0]([?!:;])/g, `</$1><span>${NB}$2</span>`).replace(/>([^<{]+)</g, (m, s) => `>${s.replace(/ ([?!:;»])/g, NB + '$1').replace(/« /g, '«' + NB)}<`), extraPages, meta: { mode: 'ce2-' + def.mode, unit: unit || null, level: difficulty, variant: v, keys, read, words: wordsOf } };
}

/** a running text with boxes; an answer of two words stays in one box */
const gapText = (s, o) => X.gapText(s.replace(/\[[^\]]*\]/g, (m) => m.replace(/ /g, NB)), o);
/** questions with options under them: smaller chips, then one under the other, when a row would run out of its card */
function choose(rng, rows, o = {}) {
  const wide = (q) => Math.max(...rows.map((x) => [x.r, ...x.w].reduce((n, s) => n + Math.max(q.cw || 44, s.length * (q.cfs || 17) * 0.56 + 2 * (q.cpad || 12) + 4) + (q.cgap || 8), 0)));
  if (!o.beside && !o.vertical && wide(o) > W - 52) { o = { ...o, cfs: 15, cpad: 9, cgap: 6 }; if (wide(o) > W - 52) o = { ...o, vertical: true, ch: 30, cgap: 5 }; }
  return X.choose(rng, rows, o);
}
module.exports = { ...X, gapText, choose, seyes, lines, begin, columns, at, teal, say, lab, whole, change, words, cells, table, boxed, blank, order, bank, long, verse, tickGrid, half, field, drawn, root, page };
