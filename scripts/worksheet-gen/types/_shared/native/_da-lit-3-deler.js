/**
 * _da-lit-3-deler.js: page parts of the Danish 3. klasse pages (Batch da-lit-3, Daily Teaching System, 2026-12-28), on the page kit
 * _da-lit-3-kit.js and the parts of _da-lit-3-grund.js; after the parts of the Norwegian 3. trinn pages (_no-lit-3-deler.js): cards that
 * grow with their text, texts in paragraphs, questions that choose their own layout, joining by letter, tables with writing lines, and
 * velg(): entries of a bank whose answer stands nowhere else on the sheet. All page text is Danish and stands in the page files.
 */
'use strict';
const D = require('./_da-lit-3-grund.js');
const { W, T, esc, H2, Z, X } = D;
let SKIFT = {}; try { SKIFT = require('./_da-lit-3-skift.js'); } catch (e) { SKIFT = {}; }
let TETT = {}; try { TETT = require('./_da-lit-3-tight.js'); } catch (e) { TETT = {}; }
const P = { ...D.P, ...require('../../../data/literacy/da-lit-3-billeder.js') };
const third = (W - 16) / 3, fourth = (W - 24) / 4;
const pc = (w, sz = 56) => (P[w] ? X.fig(P[w].p, sz) : X.fig(w, sz));
const grow = (h) => h.replace(/([;"])height:(\d+)px/, '$1min-height:$2px');
/** cards that are at least h high and grow with a text that wraps */
const K = (inner, w = W, h = 40, st = 'padding:5px 12px;', at = '') => grow(X.card(inner, w, h, st, at));
const C = (inner, w = W, h = 40, st = 'padding:5px 12px;', at = '') => grow(X.cream(inner, w, h, st, at));
const tw = (s, fs) => String(s).length * fs * 0.545;
const norm = (s) => String(s === undefined || s === null ? '' : s).toLowerCase().trim();
const eskape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** the word or sentence s stands in the text t (whole words) */
const har = (t, s) => new RegExp(`(^|[^\\p{L}])${eskape(norm(s).replace(/[.!?]$/, ''))}(?!\\p{L})`, 'u').test(norm(t));

/* ---------------------------------------------------------------- choosing from a bank */
/** the text number of a level and copy: levels never start on the same text */
const tekstNr = (list, level, v, skift = [0, 5, 2]) => list[(v - 1 + skift[level - 1]) % list.length];
/**
 * n entries for level and copy: the five copies walk through the whole bank, and the three levels of a copy start a third of it apart. key(x) = the answer; an entry is passed over when its answer is printed already, when it prints an answer
 * of an earlier exercise, or when it and an entry already taken give each other away. o.fritt = the answers are small words that stand everywhere.
 */
function velg(list, level, v, n, salt = 's', o = {}) {
  const L = X.deal(list, 99, 1, salt), key = o.key || ((x) => x[1]), skridt = Math.max(1, Math.round(L.length / 5)), fra = (c) => X.rot(L, ((c - 1) % 5) * skridt + Math.floor((c - 1) / 5) + (level - 1) * Math.round(L.length / 3)), ord = fra(v), ut = [];
  if (o.fritt) {
    if (L.length < n) throw new Error(`bank ${salt}: ${L.length} of ${n}`);
    /* a small bank: when two of the five copies would share more than two thirds of their tasks, every copy takes what the others used least */
    const fem = [1, 2, 3, 4, 5].map((c) => fra(Math.floor((v - 1) / 5) * 5 + c).slice(0, n)), ens = fem.some((a, i) => fem.some((b, j) => j < i && a.filter((x) => b.includes(x)).length > Math.max(1, n * 0.6)));
    return ens ? X.vuoro(L, n, v, `${salt}${level}`) : ord.slice(0, n);
  }
  const trykt = X.page().printed.join(' | '), svar = X.page().keys.map((k) => norm(k[1])).filter((k) => k.length > 2 && k.length < 40), tekst = (x) => JSON.stringify(o.vis ? o.vis(x) : x);
  for (const x of ord) {
    if (ut.length === n) break; const s = [].concat(key(x)).filter((q) => String(q).length > 1);
    if (s.some((q) => har(trykt, q))) continue; if (svar.some((q) => har(tekst(x), q))) continue;
    if (ut.some((y) => s.some((q) => har(tekst(y), q)) || [].concat(key(y)).some((q) => String(q).length > 1 && har(tekst(x), q)))) continue;
    ut.push(x);
  }
  if (ut.length < n) throw new Error(`bank ${salt} level ${level} copy ${v}: only ${ut.length} of ${n} entries are free`);
  return ut;
}

/** a mixed order that is never the right order */
const bland = (rng, a) => { let b = a.slice(); for (let k = 0; k < 60 && a.length > 1 && b.every((x, i) => x === a[i]); k++) b = rng.shuffle(a.slice()); return b; };

/* ---------------------------------------------------------------- texts */
const lh = (fs, k = 1.44) => Math.round(fs * k - Z.t * 0.7);
const over = (s, o = {}) => `<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:${o.fs || 20}px;line-height:${(o.fs || 20) + 8 - Z.t}px;color:${T.teal};white-space:normal">${esc(s)}</span>`;
/** the key words of each paragraph, the first time they stand there */
const strekI = (nok) => (s, i) => { let h = esc(s); for (const w of nok[i]) h = h.replace(new RegExp(`(^|[^\\p{L}>])(${eskape(esc(w))})(?!\\p{L})`, 'iu'), (m, a, b) => `${a}<span style="${D.RM}">${b}</span>`); return h; };
/** words set off in a text: a line under them */
const strek = (ord) => (s) => { const re = new RegExp(`(^|[^\\p{L}])(${ord.slice().sort((a, b) => b.length - a.length).map(eskape).join('|')})(?!\\p{L})`, 'giu'); return esc(s).replace(re, (m, a, b) => `${a}<span style="${D.RM}">${b}</span>`); };
const nrBox = (s, c = T.teal) => `<span class="no-t" data-dk-box style="font-size:16px;line-height:24px;width:24px;height:24px;flex-shrink:0;text-align:center;border-radius:12px;background:${c};color:#FFFFFF">${esc(s)}</span>`;
/** a text in paragraphs; a paragraph = a string or { o: heading, t: text }. num = numbered, merk = letters or signs before them */
function avsnitt(list, o = {}) {
  const fs = o.fs || 17, sz = o.p ? o.sz || 92 : 0, w = o.w || W, inn = w - 32, l = lh(fs), one = (a, i, bw) => { const t = typeof a === 'string' ? a : a.t, h = typeof a === 'string' ? '' : a.o; const n = o.num ? nrBox(o.num === 'abc' ? 'ABCDEF'[i] : i + 1) : ''; const b = X.col((h ? `<span class="no-t" data-dk-box data-no-read="1" style="font-size:17px;line-height:22px;color:${T.teal}">${esc(h)}</span>` : '') + X.p(t, bw - (n ? 34 : 0), fs, { lh: l, ...(o.html ? { html: o.html(t, i) } : {}) }), 0); return n ? X.row(n + b, 10, 'align-items:flex-start') : b; };
  const kids = list.map((a, i) => one(a, i, i === 0 && sz ? inn - sz - 14 : inn)), first = sz ? X.row(kids[0] + pc(o.p, sz), 14, 'align-items:flex-start;justify-content:space-between') : kids[0];
  return (o.hvit ? K : C)(X.col((o.t ? over(o.t) : '') + [first, ...kids.slice(1)].join(''), o.gap === undefined ? Math.max(3, 7 - Z.t) : o.gap), w, 60, 'padding:8px 16px;', ' data-no-text="1"');
}
/** lines of speech or a poem: each string is one line, '' is an empty line */
function linjer(list, o = {}) {
  const fs = o.fs || 18, l = lh(fs, 1.5), sz = o.p ? o.sz || 92 : 0, w = o.w || W; let n = 0;
  const b = X.col((o.t ? over(o.t) : '') + list.map((s) => { if (!s) return `<div style="height:${Math.max(5, 11 - Z.t * 1.5)}px"></div>`; n++; return X.row((o.num ? `<span class="no-t" data-dk-box style="font-size:15px;line-height:${l}px;color:${T.teal};width:20px">${n}</span>` : '') + X.t(s, fs, { style: `line-height:${l}px`, ...(o.html ? { html: o.html(s) } : {}) }), 6); }).join(''), 0);
  return (o.hvit ? K : C)(X.row(b + (sz ? pc(o.p, sz) : ''), 14, 'width:100%;justify-content:space-between'), w, 50, 'padding:8px 18px;', ' data-no-text="1"');
}
const boks = (s, o = {}) => C(o.html || X.p(s, (o.w || W) - 28, o.fs || 16, { lh: o.lh || 21, read: true, ...(o.ph ? { html: o.ph } : {}), style: o.style || '' }), o.w || W, o.h || 38, `padding:6px 14px;${o.mid ? 'justify-content:center;text-align:center;' : ''}`);
/** a rule with words set in teal: «*skal*» between stars */
const regel = (s0, o = {}) => { const s = s0.replace(/ {3,}/g, ' · '); X.page().printed.push(s.replace(/\*/g, '')); return boks('', { ...o, ph: esc(s).replace(/\*([^*]+)\*/g, `<b style="color:${T.teal};font-weight:900">$1</b>`).replace(/\n/g, '<br>') }); };

/* ---------------------------------------------------------------- closed exercises */
const chipW = (opts, fs, pad, gap, minW) => opts.reduce((a, s) => a + Math.max(minW, tw(s, fs) + 2 * pad + 4), 0) + (opts.length - 1) * gap;
/** questions with options: [question, right, [wrong …]]. One line of options when they fit, otherwise one under the other */
function spm(rng, items, o = {}) {
  const n = Math.max(...items.map((q) => q[2].length + 1)), pos = X.positions(rng, items.length, Math.min(...items.map((q) => q[2].length + 1))), fs = o.fs || 16, w = o.w || W, inn = w - 24 - 28;
  void n;
  return items.map((q, i) => { const all = [q[1], ...q[2]], flat = !o.under && chipW(all, fs, 11, 8, 44) <= inn;
    return K(X.row((items.length > 1 ? X.num(i) : '') + X.col((q[0] ? X.p(q[0], inn, o.qs || 17, { lh: 22 }) : '') + D.wpick(rng, q[1], q[2], pos[i], { fs, h: Math.max(30, 32 - Z.t), pad: 11, gap: flat ? 8 : Math.max(3, 5 - Z.t), vertical: !flat, cls: 'no-pos', calc: `${o.calc || 't'}:${o.id ? o.id(q) : q[0]}` }), Math.max(2, 5 - Z.t)), 8, 'align-items:flex-start'), w, 50, `padding:${Math.max(3, 6 - Z.t)}px 12px;`); }).join('');
}
/** a sentence and its options on one row: [sentence with _, right, [wrong …]] */
function rad(rng, items, o = {}) {
  const pos = X.positions(rng, items.length, items[0][2].length + 1), fs = o.fs || 17;
  return items.map((q, i) => { const nr = X.num(i), cw = chipW([q[1], ...q[2]], fs, 10, 8, o.minW || 44), sw = W - 24 - 30 - cw - 12, pick = D.wpick(rng, q[1], q[2], pos[i], { fs, h: 34, pad: 10, gap: 8, minW: o.minW || 44, cls: 'no-pos', calc: `${o.calc || 'velg'}:${o.id ? o.id(q) : q[0]}` }), s = String(q[0]).replace(/_+/g, '____');
    const p = (bw) => X.p(s, bw, o.qs || 18, { lh: 23, ...(o.html ? { html: o.html(s, q) } : {}) });
    return sw > 230 ? K(X.row(nr + p(sw) + pick, 10, 'width:100%;justify-content:space-between'), W, o.h || 44, 'padding:4px 12px;') : K(X.row(nr + X.col(p(W - 60) + pick, 4), 8, 'align-items:flex-start'), W, 70, 'padding:5px 12px;'); }).join('');
}
/** every row belongs to one of the same groups: [text, number of the group] */
function gruppe(rng, items, navn, o = {}) {
  const it = o.fast ? items : X.unpat(rng, items, (x) => x[1] === items[0][1]), fs = o.fs || 16, cw = chipW(navn, fs, 9, 7, 40), sw = W - 24 - 30 - cw - 12;
  return it.map((x, i) => K(X.row(X.num(i) + X.p(x[0], sw, o.qs || 17, { lh: Math.max(22, (o.qs || 17) + 6) }) + X.pick(navn, x[1], { fs, h: 33, pad: 9, gap: 7, minW: 40, calc: `${o.calc || 'gruppe'}:${x[0]}` }), 10, 'width:100%;justify-content:space-between'), W, o.h || 42, 'padding:4px 12px;')).join('');
}
/** true or not: [sentence, 1 or 0] */
const stemmer = (rng, items, o = {}) => gruppe(rng, items.map((x) => [x[0], x[1] ? 0 : 1]), o.navn || ['ja', 'nej'], { calc: 'stemmer', ...o });
/** join by letter: pairs [left, right]; ekstra = right sides that fit nowhere */
function koble(rng, pairs, o = {}) {
  const R = pairs.map((p) => p[1]).concat(o.ekstra || []); let ord; for (let k = 0; k < 80; k++) { ord = rng.shuffle(R.slice()); if (!pairs.some((p, i) => ord[i] === p[1]) || pairs.length < 3) break; }
  const lw = o.lw || H2, rw = W - lw - 10, fs = o.fs || 17, h = o.h || 42;
  const left = pairs.map((p, i) => K(X.row(X.num(i) + (o.bilde ? pc(o.bilde(p), o.sz || 44) : '') + X.p(o.html ? p[0].replace(/\*/g, '') : p[0], lw - 24 - 30 - 54 - (o.bilde ? (o.sz || 44) + 10 : 0), fs, { lh: fs + 5, ...(o.html ? { html: o.html(p[0]) } : {}) }) + X.ans('ABCDEFGHIJ'[ord.indexOf(p[1])], { w: 40, h: 34, calc: `koble:${p[0]}=>${p[1]}` }), 9, 'width:100%;justify-content:space-between'), lw, h, 'padding:3px 11px;'));
  const right = ord.map((r, i) => C(X.row(`<span class="no-t" data-dk-box data-no-lab="${'ABCDEFGHIJ'[i]}" data-no-txt="${esc(r)}" style="font-size:18px;line-height:23px;color:${T.teal};width:18px">${'ABCDEFGHIJ'[i]}</span>` + X.p(r, rw - 24 - 30, o.rfs || fs, { lh: (o.rfs || fs) + 5 }), 9), rw, h, 'padding:3px 11px;'));
  return X.row(X.col(left.join(''), 6) + X.col(right.join(''), 6), 10, 'align-items:flex-start');
}
/** sentences or pictures in a mixed order with a box for the number */
const orden = (rng, list, o = {}) => D.nummer(rng, list, o.calc || 'orden', { h: 40, fs: 17, ...o });
/** cells to ring, several right: [text, 1 or 0] */
const flere = (rng, items, o = {}) => K(X.multi((o.fast ? items : X.unpat(rng, items, (x) => x[1])).map(([text, r]) => ({ text, right: !!r })), { fs: o.fs || 17, h: 34, pad: 10, gap: 7, justify: 'flex-start', calc: o.calc || 'flere' }), W, 48, 'padding:7px 12px;');

/** columns to sort into: the columns have no letters on the page, so the key names them by their heading only */
function kolonner(...a) { const pk = X.pushKey, keys = []; X.pushKey = (k, s) => keys.push(s); let h; try { h = D.kolonner(...a); } finally { X.pushKey = pk; } X.pushKey(String(X.page().sec), keys.join(' · ')); return h; }

/* ---------------------------------------------------------------- writing */
/** a line of the key that belongs to the whole exercise, not to one row */
const fasit = (s) => X.pushKey(String(X.page().sec), s);
const apen = (key, inner, calc = 'egne') => X.open(key, inner, calc);
/** a sentence with a gap or a task, and a line for one word at the end: [text, answer] */
const skrivrad = (items, o = {}) => items.map(([s, r], i) => { const lw = o.lw || 170; return K(X.row(X.num(i) + X.p(String(s).replace(/_+/g, '____'), W - 24 - 30 - lw - 14, o.qs || 18, { lh: 23, ...(o.html ? { html: o.html(String(s).replace(/_+/g, '____')) } : {}) }) + X.open(r, X.lines(1, { w: lw, h: o.lh || 46, write: String(r).split(' / ')[0] }), `${o.calc || 'skriv'}:${s}`), 10, 'width:100%;justify-content:space-between'), W, o.h || 52, 'padding:2px 12px;'); }).join('');
/** a question or a sentence, then n lines for a whole answer: [text, answer] */
const svar = (items, n = 1, o = {}) => X.col(items.map(([s, r], i) => X.col((s ? X.row((items.length > 1 ? X.num(i) : '') + X.p(s, W - (items.length > 1 ? 30 : 0), o.qs || 17, { lh: 22 }), 8) : '') + (r ? X.open(r, X.lines(n, { h: o.h || 47 }), `${o.calc || 'svar'}:${s}`) : X.lines(n, { h: o.h || 47 })), 1)).join(''), o.gap || 4);
/** printed cells and cells to write: a cell = 'text' or { k: answer, c: rule } or { html } or null */
function tabell(hode, rader, bredde, o = {}) {
  const w = bredde.map((b) => (b * (W - (bredde.length - 1) * 8)) / bredde.reduce((a, c) => a + c, 0));
  const head = hode ? X.row(hode.map((s, i) => `<div data-dk-box style="width:${w[i]}px">${s ? X.small(s, w[i], `font-weight:800;color:${T.teal}`) : ''}</div>`).join(''), 8) : '';
  return X.col(head + rader.map((r) => X.row(r.map((c, i) => (c === null || c === undefined ? `<div style="width:${w[i]}px"></div>` : typeof c === 'string' ? `<div style="width:${w[i]}px">${X.p(c, w[i], o.fs || 18, { lh: 22 })}</div>` : c.html ? `<div style="width:${w[i]}px">${c.html}</div>` : X.open(c.k, X.lines(o.n || 1, { w: w[i], h: o.h || 47, write: String(c.w || c.k).split(' / ')[0] }), c.c || 'tab'))).join(''), 8)).join(''), o.gap === undefined ? 3 : o.gap);
}
const tegn = (h = 110, lab = '') => X.draw(lab, h);
const felt = (lab, w, h) => `<div data-lc-open="1" style="display:flex">${X.K.drawBox(w, h, lab)}</div>`;
/** a box with a label and lines inside, for plans and cards */
const plan = (lab, n, w = H2, o = {}) => C(X.col(X.p(lab, w - 24, 16, { lh: 20, style: `color:${T.teal};font-weight:800` }) + (o.k ? X.open(o.k, X.lines(n, { w: w - 24, h: o.h || 44 }), o.c || 'plan') : X.lines(n, { w: w - 24, h: o.h || 44 })), 2), w, 60, 'padding:5px 12px;');
const par = (cells, gap = 10) => X.row(cells.join(''), gap, 'align-items:stretch');
const sjekk = (list, h = 44) => { const w = Math.floor((W - (list.length - 1) * 8) / list.length); return X.row(list.map((s) => C(X.row(D.ring(24) + X.p(s, w - 58, 15, { lh: 19 }), 8), w, h, 'padding:4px 11px;')).join(''), 8, 'align-items:stretch'); };
const kryss = (list, o = {}) => grow(D.huskeliste(list, { h: list.some((s) => tw(s, 16) * 0.93 > H2 - 72) ? 50 : 40, ...o }));
const ordrad = (list, o = {}) => C(list.map((w) => X.t(w, o.fs || 17)).join(''), o.w || W, o.h || 40, `justify-content:${o.tett ? 'center' : 'space-around'};flex-wrap:wrap;column-gap:${o.tett ? 34 : 14}px;padding:5px 12px;`);
/** the beginning of a sentence, a line for the rest, and n lines more */
const start = (s, n = 0, h = 47) => { const w = Math.round(String(s).length * 9.9) + 8; return X.row(`<div style="width:${w}px">${X.t(s, 18)}</div>` + X.lines(1, { w: W - w - 8, h }), 8) + (n ? X.lines(n, { h }) : ''); };
const linje = (lab, o = {}) => D.linje(lab, { h: 48, fs: 17, ...o });

/* ---------------------------------------------------------------- the page */
const builder = (PAGES) => (id, args, ctx) => {
  const M = PAGES[id]; if (!M) throw new Error('no page ' + id);
  Z.t = args.tett === undefined ? (TETT[id] || [0, 0, 0])[args.difficulty - 1] || 0 : args.tett;
  const s = (args.skift || SKIFT[id] || [0, 0, 0])[args.difficulty - 1] || 0, fn = (a, rng) => M.fn(s ? { ...a, v: Math.floor((a.v - 1) / 5) * 5 + ((a.v - 1 + s) % 5) + 1 } : a, rng);
  let r; try { r = X.buildPage(M.mode, { sign: M.sign === undefined ? false : M.sign, hj: 4, stage: 17, ...M, fn, root: { minH: 690, gap: Math.max(5, 10 - Z.t), ...(M.root || {}) } }, args, ctx, {}); } finally { Z.t = 0; }
  r.bodyHtml = r.bodyHtml.replace('<style>', '<style>\n/* the question stands beside its number, the answers at the right edge */\n.l2-card>div[style*="space-between"]>.no-t:first-child+*:not(:last-child){margin-right:auto}\n.l2-head{text-wrap:balance}');
  /* a time and the name of a class stay on one line */
  const fast = (h) => h.replace(/\bkl\. (?=\d)/g, 'kl.\u00a0').replace(/(\d\.) (?=klasse)/g, '$1\u00a0'); r.bodyHtml = fast(r.bodyHtml); for (const p of r.extraPages || []) p.bodyHtml = fast(p.bodyHtml);
  /* between two answers that end with their own mark stands a point */
  for (const p of r.extraPages || []) p.bodyHtml = p.bodyHtml.replace(/([.!?…»]), (?=\S)/g, (m, a, i, s) => (a === '»' && (!/[.!?…]»$/.test(s.slice(Math.max(0, i - 1), i + 1)) || /«…»$/.test(s.slice(Math.max(0, i - 2), i + 1))) ? m : `${a} · `));
  /* the same free answer several times in a row is written once */
  for (const p of r.extraPages || []) p.bodyHtml = p.bodyHtml.replace(/eleven (vælger|samler)((?:,| ·|;)? ?(?:[a-h]\) )?eleven \1)+/g, (m, a) => (a === 'vælger' ? 'Eleven vælger selv.' : 'Eleven samler egne ord.')).replace(/(?<=[a-h]\) )(på linjen|mellem linjerne|svensk|norsk|teksten|diagrammet), (?=\p{L}|\d)/gu, '$1: ');
  return r;
};
module.exports = { ...D, bland, fasit, X, P, pc, K, C, tw, norm, har, third, fourth, tekstNr, velg, lh, over, strek, strekI, nrBox, avsnitt, linjer, boks, regel, spm, rad, gruppe, stemmer, koble, orden, flere, kolonner, apen, skrivrad, svar, tabell, tegn, felt, plan, par, sjekk, kryss, ordrad, start, linje, builder, Z };

/* ---------------------------------------------------------------- proofreading */
/** a text with mistakes marked [wrong|right] (the same word twice = no mistake): { vis, ret, par: [[wrong, right]] } */
function fejl(s) { const par = []; const vis = s.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, a, b) => { if (a !== b) par.push([a, b]); return a; }), ret = s.replace(/\[([^|\]]*)\|([^\]]*)\]/g, '$2'); return { vis, ret, par }; }
/** the card with the text to proofread; the mistakes stand in data-no-fejl, so that the check reads the text as it should be */
function fejltekst(tekst, o = {}) {
  const f = fejl(tekst), fs = o.fs || 17, w = o.w || W; X.page().printed.push(f.vis);
  return grow(X.cream(X.col((o.t ? over(o.t) : '') + f.vis.split('\n').map((l) => `<div class="no-p" data-dk-box data-c3-fit="1" style="width:${w - 32}px;font-size:${fs}px;line-height:${o.lh || lh(fs, 1.62)}px">${esc(l)}</div>`).join(''), 3), w, 60, 'padding:8px 16px;', ` data-no-text="1" data-no-fejl="${esc(f.par.map((p) => p.join('>')).join(';'))}" data-no-ret="${esc(f.ret)}"`));
}
/** lines for the corrected words, as many as there are mistakes */
const fejllinjer = (tekst, o = {}) => { const f = fejl(tekst), c = o.cols || 3, w = (W - (c - 1) * 10) / c; return X.grid(f.par.map((p) => X.open(p[1], X.lines(1, { w, h: o.h || 46, write: p[1] }), `fejl:${p[0]}`)), c, 2); };
/** a text whose words stand as {one|other}: one = 0 or 1 */
const vaelgForm = (s, n) => s.replace(/\{([^|}]*)\|([^}]*)\}/g, (m, a, b) => (n ? b : a));
const former = (s) => [...s.matchAll(/\{([^|}]*)\|([^}]*)\}/g)].map((m) => [m[1], m[2]]);
Object.assign(module.exports, { fejl, fejltekst, fejllinjer, vaelgForm, former, esc });
/** a text with gaps, lettered (a) ____, and one short writing line for each gap */
function hultekst(tekst, svarene, o = {}) {
  let i = 0; const L = 'abcdefghij', vis = tekst.replace(/____/g, () => `(${L[i++]}) ____`), c = o.cols || 3, w = (W - (c - 1) * 10) / c;
  return avsnitt([vis], { t: o.t, fs: o.fs || 17 }) + X.grid(svarene.map((s, k) => X.row(X.num(k) + X.open(s, X.lines(1, { w: w - 34, h: 46, write: s }), `${o.calc || 'hul'}:${k}`), 4)), c, 2);
}
Object.assign(module.exports, { hultekst });
