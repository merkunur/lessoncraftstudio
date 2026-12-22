/**
 * fr-math-gaps-kit.js — the page parts of the French maths pages of Batch fr-math-gaps (GS, CP, CE1, CE2; Daily Teaching System,
 * 2026-12-22), on top of the CE1 page kit (fr-lit-2-kit.js, only imported: numbered exercises, one right option, French
 * typography, the teacher page in French) and fr-math-gaps-art.js (the drawings).
 *
 * Numbers print the French way: 1 234 (narrow no-break space), 2,05 €, × and ÷, the euro sign after the number.
 * data-fr-calc says how a key was made, so the gate works it out again on its own:
 *   eq:<whole line, answers in [ ]>   the line is true (units and money converted)      pb:<sum>|<story>   the sum gives the key
 *   other words                       a check of the gate with that name (qa/verify-fr-math-gaps.js)
 * GS pages: every row has a sign (rond, carré, triangle …), the teacher reads, the child writes no word.
 */
'use strict';
const X = require('./fr-lit-2-kit.js');
const D = require('./fr-math-gaps-art.js');
const { K, T, W, esc, NB, typo1, col, row, card, cream, t, grid } = X;
/** the letter (or sign) of row i; the kit notes how many rows an exercise has: one question alone needs no letter */
const num = (i) => { const p = X.page(); p.rowsOf = p.rowsOf || {}; p.rowsOf[p.sec] = Math.max(p.rowsOf[p.sec] || 0, i + 1); return X.num(i); };
const { nf, NN } = D;
const src = K.src;
/** cents -> « 12 € » or « 2,05 € » */
const eur = (c, full) => (c % 100 === 0 && !full ? `${nf(c / 100)}${NB}€` : `${nf(Math.floor(c / 100))},${String(c % 100).padStart(2, '0')}${NB}€`);
const u = (n, s) => `${nf(n)}${NB}${s}`;
/** typography of a printed text: thin space in numbers of four digits and more, no-break before units */
const ty = (s) => typo1(String(s)).replace(/(\d)\u00a0(\d{3})(?!\d)/g, `$1${NN}$2`).replace(/(\d) (€|c|kg|g|t|km|m|dm|cm|mm|L|dL|cL|h|min)(?![\p{L}’])/gu, `$1${NB}$2`).replace(/(\d) (h)(\d)/g, `$1${NB}$2${NB}$3`);
const box = (html, attrs = '') => `<div data-dk-box style="line-height:0;flex-shrink:0"${attrs ? ' ' + attrs : ''}>${html}</div>`;
/** an exercise; f gives its content. A page fills its body: exercises and their cards share the room that is left */
const sec = (title, f) => {
  const h = X.X.part(ty(title)); let b = f(); const p = X.page();
  if (!p.sign && (p.rowsOf || {})[p.sec] === 1) { const m = X.num(0); p.row = null; b = b.split(`<div style="align-self:flex-start;padding-top:2px">${m}</div>`).join('').split(m).join(''); p.keys.forEach((k) => { if (k[0].replace(/[a-z]+$/, '') === String(p.sec)) k[2] = ''; }); }
  return `<div class="fm-s">${h}${b}</div>`;
};
/** the tip of this copy: its numbers and words are those on the page */
const tip = (s) => { X.page().tip = s; };
/** four things [text, value] in an order that changes from copy to copy */
const ranked = (v, l, salt = 0) => { const s = l.slice().sort((a, b) => a[1] - b[1]); return X.nth([[2, 4, 1, 3], [3, 1, 4, 2], [1, 4, 2, 3], [4, 2, 3, 1], [2, 1, 4, 3]], v + salt).map((k) => s[k - 1]); };
/** the same list, begun at another place on each copy */
const turn = (l, v) => l.map((_, i) => l[(i + v) % l.length]);
/** several boxes that the teacher reads as one line: their keys become one text; n boxes, one key */
const oneKey = (f, text) => { const K0 = X.page().keys, z = K0.length, h = f(), n = K0.length - z; if (n > 1) { const [L, , r] = K0[z]; K0.length = z; K0.push([L, ty(text), r]); } else if (n === 1) K0[z][1] = ty(text); return `<div data-dk-box data-fm-onekey="${n}" data-fm-keytext="${esc(ty(text))}" style="flex-shrink:0">${h}</div>`; };
/** 1000 -> 1 000 on the key */
const k4 = (s) => (/^\d{4,}$/.test(String(s)) ? nf(+s) : String(s));
/** first names: Emma is a girl, « qu’Emma », « d’Emma » */
const GIRLS = ['Léa', 'Zoé', 'Nina', 'Inès', 'Emma', 'Jade', 'Lina', 'Rose', 'Aya', 'Lou', 'Aïcha', 'Louise', 'Alice', 'Lola', 'Anna', 'Julie', 'Sarah'];
const fem = (n) => GIRLS.includes(n), il = (n) => (fem(n) ? 'elle' : 'il'), vow = (n) => /^[AEIOUÉÈÊaeiouéèêh]|^H(?:ugo|élène|enri)/.test(n), qu = (n) => (vow(n) ? `qu’${n}` : `que ${n}`), de = (n) => (vow(n) ? `d’${n}` : `de ${n}`);
const FILL = `.fm-s{display:flex;flex-direction:column;gap:7px;flex:1 1 auto;width:${W}px}.fm-s>*:first-child{flex:0 0 auto}.fm-s>*:last-child:not([data-dk-box]):not(.l2-card){flex:1 1 auto}.fm-s>div:last-child>.l2-card{flex:1 1 auto}.fm-s>div[style*="grid"]:last-child{align-content:space-evenly}[data-fm-soft] .fr-chip{border-radius:14px!important}`;
/** a line with answer boxes [..]; the whole line is true (the gate computes it) */
function eq(s, o = {}) {
  const fs = o.fs || 20, S = ty(s); X.page().printed.push(S.replace(/\[[^\]]*\]/g, '…'));
  return `<span data-dk-box data-fr-whole="${esc(S.replace(/[[\]]/g, ''))}" style="display:inline-flex;align-items:center;gap:0">${S.split(/(\[[^\]]*\])/).map((b) => { const m = /^\[(.*)\]$/.exec(b); return m ? `<span style="padding:0 4px;display:flex">${X.X.ans(m[1], { w: o.w || Math.max(38, 22 + m[1].length * 12), h: o.h || 34, calc: `${o.calc || 'eq'}:${S}`, keyText: k4(m[1]) })}</span>` : b ? `<span class="fr-t" data-fr-glued="1" style="font-size:${fs}px;line-height:${Math.round(fs * 1.25)}px;white-space:pre">${esc(b)}</span>` : ''; }).join('')}</span>`;
}
/** lines in cards, cols side by side */
const eqs = (list, o = {}) => { const c = o.cols || 2, w = Math.floor((W - (c - 1) * 9) / c); return grid(list.map((s, i) => card(`${o.bare ? '' : num(i)}${o.pre ? o.pre(s, i) : ''}${eq(s, o)}`, { w, h: o.rh || 48, pad: '3px 11px' })), c, o.gap || 7); };
/** a story with its answer sentence: { s: story, e: the sum, k: the answer, a: 'Il reste [] bonbons.' , pic } ; calc room of h px */
function pb(rows, o = {}) {
  return col(rows.map((x, i) => { const nr = num(i), S = ty(x.s).replace(/(\d) (?=[a-zà-ÿ])/g, '$1\u00a0'), [a, b] = ty(x.a).split('[]'), im = x.pic ? X.fig(x.pic, o.ps || 54) : ''; X.page().printed.push(S, a, b);
    const w = W - 60 - (im ? (o.ps || 54) + 9 : 0), g = (z) => `<span class="fr-t" data-fr-glued="1" style="font-size:${o.fs || 18}px;line-height:24px;white-space:pre">${esc(z)}</span>`;
    const mid = typeof x.mid === 'function' ? x.mid() : x.mid || '';   // after the letter, before the answer: the key of the teacher reads in that order
    const answer = `<span data-dk-box style="display:inline-flex;align-items:center">${g(a)}<span style="padding:0 5px;display:flex">${X.X.ans(ty(x.k), { w: o.w || Math.max(48, 24 + String(x.k).length * 12), h: 32, calc: `pb:${x.e}|${S}`, keyText: ty(x.k) + (x.ku ? ` ${x.ku}` : '') })}</span>${g(b)}</span>`;
    return card(`<div style="align-self:flex-start;padding-top:2px">${nr}</div>${col([row([X.X.p(S, w, o.fs || 18, { lh: o.lh || 25, style: 'font-weight:700' }), im], 9), mid, o.room === 0 ? '' : work(o.room || 40, W - 60), answer], 5)}`, { pad: '7px 13px' }); }), o.gap || 8);
}
/** room to draw or to calculate */
const work = (h, w = W, lab = 'Je cherche') => `<div data-lc-open="1" style="display:flex">${K.drawBox(w, h, lab)}</div>`;
/** options in a row; right = index */
const pick = (opts, r, o = {}) => X.X.pick(opts.map((x) => (typeof x === 'string' ? ty(x) : x)), r, { read: false, ...o });
/** the right value among wrong ones, its place moves on from row to row; at = the places of the rows (X.X.positions) */
const among = (rng, right, wrongs, at, o = {}) => { const p = X.X.place(rng, right, wrongs, at); return pick(p.opts, p.right, o); };
/** rows of a question and its options: { q, r, w: [], pic?, c? } */
const choose = (rng, rows, o = {}) => X.choose(rng, rows.map((x) => ({ ...x, q: ty(x.q), r: ty(x.r), w: x.w.map(ty) })), o);
const ans = (key, calc, o = {}) => X.X.ans(ty(String(key)), { w: o.w || Math.max(46, 24 + String(key).length * 12), h: o.h || 34, calc: ty(calc), keyText: o.keyText || k4(key) });
const tx = (s, fs = 18, o = {}) => t(ty(s), fs, o);
const para = (s, w = W, fs = 18, o = {}) => X.X.p(ty(s), w, fs, o);
const rule = (lines, fs) => X.rule([].concat(lines).map(ty), fs);
/** a table: heads + rows of cells (html or text); ws = widths */
function table(rows, ws, o = {}) {
  const h = o.h || 34; return `<div data-dk-box data-fm-table="1" style="display:inline-block;border:2px solid ${T.ink};border-radius:4px;background:#FFFFFF">${rows.map((r, i) => `<div style="display:flex${i ? `;border-top:1.5px solid ${T.ink}` : ''}">${r.map((c, j) => `<div style="box-sizing:border-box;width:${ws[j]}px;height:${i === 0 && o.hh ? o.hh : h}px;display:flex;align-items:center;justify-content:center${j ? `;border-left:1.5px solid ${T.ink}` : ''}${(i === 0 && o.head !== false) || (j === 0 && o.side) ? `;background:${T.tealSoft}` : ''}">${typeof c === 'object' && c ? c.html : c === '' || c === null ? '' : `<span class="fr-t" data-fr-read="1" style="font-size:${o.fs || 17}px;line-height:${(o.fs || 17) + 4}px;text-align:center;white-space:${o.wrap ? 'normal' : 'nowrap'}">${esc(ty(c))}</span>`}</div>`).join('')}</div>`).join('')}</div>`;
}
/** a cell of a table to fill in: no frame of its own */
const cell = (key, calc, w, h = 30) => ({ html: X.X.ans(ty(String(key)), { w, h, calc: ty(calc), keyText: k4(key) }).replace('class="fr-ans"', 'class="fr-ans" data-fr-cell="1"') });
/** an open line of dots for a calculation */
const dots = (w = 200) => `<span data-lc-open="1" data-dk-box style="display:inline-block;width:${w}px;height:26px;border-bottom:2px dotted ${T.inkSoft}"></span>`;
const names = (l) => X.X.names(l);
const note = (s) => X.note(ty(s));

/* ------------------------------------------------------------------ choosing numbers */
const ri = (rng, a, b) => rng.int(a, b);
/** n different values of f(), at most 400 tries each; key(x) says what must differ */
function many(rng, n, f, key = JSON.stringify) { const out = [], seen = new Set(); for (let k = 0; k < 4000 && out.length < n; k++) { const x = f(out.length); if (x === null || x === undefined) continue; const q = key(x); if (seen.has(q)) continue; seen.add(q); out.push(x); } if (out.length < n) throw new Error(`fr-math-gaps: only ${out.length} of ${n}`); return out; }
/** like many, and no value of val() comes more than m times */
function capped(rng, n, f, key, val, m = 2) { for (let k = 0; k < 400; k++) { const l = many(rng, n, f, key), c = {}; if (l.every((x) => (c[val(x)] = (c[val(x)] || 0) + 1) <= m)) return l; } throw new Error('fr-math-gaps: capped'); }
/** wrong answers near the right one, no doubles */
const near = (rng, right, cands, n = 2) => rng.shuffle([...new Set(cands)].filter((x) => x !== right && x >= 0)).slice(0, n);

/* ------------------------------------------------------------------ the page */
const BAND = { K: 'gs', G1: 'cp', G2: 'ce1', G3: 'ce2' };
function root(def, inner) {
  return X.X.root(`fm-${BAND[def.band]}-${def.mode}`, inner, def.gap || 10, def.band === 'K' ? 660 : 700).replace('data-lc-band="G1"', `data-lc-band="${def.band}"`).replace('flex-direction:column;', 'flex-direction:column;justify-content:space-between;').replace('</style>', FILL + '</style>');
}
/** 6e, 1er, 1re → the ending is raised, as a French schoolbook prints it (outside pictures) */
const SUP = '<span style="font-size:.64em;line-height:0;position:relative;top:-.42em">';
const text = (h, f) => h.split(/(<svg[\s\S]*?<\/svg>|<style[\s\S]*?<\/style>)/).map((p, i) => (i % 2 ? p : p.replace(/>([^<]+)</g, (m, s) => `>${f(s)}<`))).join('');
/** a short calculation (three signs at most) stays on one line, also when a part of it is printed bold */
const CALC = /(?:^ ?[+−×÷=] )?\d[\d\u202f]*(?: [+−×÷=] \d[\d\u202f]*)*(?: [+−×÷=] ?$)?/gu, oneLine = (s) => s.replace(CALC, (m) => { const n = (m.match(/[+−×÷=]/g) || []).length; return n && n <= 3 ? m.replace(/ /g, NB) : m; });
/** what never breaks at the end of a line: « a) 6 », « 5 km », « rond : », « oui », « 60 − 7 = 53 » */
const nobreak = (h) => text(h, (s) => oneLine(s).replace(/(\d) (?=[\p{Ll}€])/gu, `$1${NB}`).replace(/(^|[^\p{L}])([a-l]\)) /gu, `$1$2${NB}`).replace(/ (?=[:;?!»])/g, NB).replace(/« /g, `«${NB}`));
const raise = (h) => h.split(/(<svg[\s\S]*?<\/svg>|<style[\s\S]*?<\/style>)/).map((p, i) => (i % 2 ? p : p.replace(/>([^<]+)</g, (m, s) => `>${s.replace(/(\d)(ers?|res?|es?)(?![\p{L}\d])/gu, `$1${SUP}$2</span>`)}<`))).join('');
/** an exercise of three or more answers that are all the same, or a row to put in order that already stands in order: the copy is drawn again */
const bland = (secs) => secs.some((h) => { const k = [...String(h).matchAll(/data-c3-key="([^"]*)"/g)].map((m) => m[1]); return k.length > 2 && (new Set(k).size === 1 || k.some((x, i) => x === '1' && k[i + 1] === '2' && k[i + 2] === '3' && (i + 3 === k.length || k[i + 3] === '4' || k[i + 3] === '1'))); });
/** def = { mode, band, title, aim, hint: {1,2,3} | text, fn({ level, v }, rng), gap? } → what a type's build returns */
function page(def, args, ctx) {
  const { difficulty } = args, v = Number(ctx.seedVariant || ctx.variant || 1), sign = def.band === 'K';
  let secs; for (let go = 0; go < 30; go++) { X.X.start(difficulty, ctx.rng, { variant: v, sign }); secs = [].concat(def.fn({ level: difficulty, v }, ctx.rng)); if (!bland(secs)) break; }
  const inner = secs.join(''), pg = X.page(), keys = pg.keys.map((k) => k.slice()), read = pg.read.map((r) => r.text), words = [...new Set(pg.printed)];
  const by = (h) => (h && typeof h === 'object' ? h[difficulty] : h || ''), extraPages = X.X.teacher(ty(def.title), ty(by(def.aim)), ty(pg.tip || by(def.hint))).map((x) => ({ ...x, bodyHtml: nobreak(x.bodyHtml.replace('Ce que la page apprend', 'Objectif de la fiche')) }));
  return { bodyHtml: raise(nobreak(root(def, inner)).replace(/>([^<{]+)</g, (m, s) => `>${s.replace(/ ([?!:;»])/g, NB + '$1').replace(/« /g, '«' + NB)}<`)), extraPages: extraPages.map((x) => (typeof x === 'string' ? raise(x) : { ...x, bodyHtml: x.bodyHtml ? raise(x.bodyHtml) : x.bodyHtml })), meta: { mode: `fm-${def.mode}`, level: difficulty, variant: v, keys, read, words } };
}
const levelSetWords = X.levelSetWords;
/** def (a page above) + { id, slug, exerciseType, i18n, skillSentence } → a type module */
const makeType = (o, def) => ({ id: o.id, slug: o.slug, gradeBand: o.gradeBand, assetClass: 'worksheet', exerciseType: o.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fr'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: o.i18n, skillSentence: o.skillSentence, build: (args, ctx) => page(def, args, ctx), verify: X.verify, levelSetWords });

module.exports = { ...X, X: X.X, num, D, src, nf, NN, eur, u, ty, box, sec, eq, eqs, pb, work, pick, among, choose, ans, tx, para, rule, table, cell, dots, names, note, ri, many, near, capped, tip, oneKey, ranked, turn, fem, il, qu, de, root, page, makeType, levelSetWords, esc, T, W, K, NB };
