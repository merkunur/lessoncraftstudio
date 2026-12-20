/**
 * lit-de-c4-parts.js — the recurring parts of Batch DE-LIT-C4 (2026-12-17), on the C2 kit and parts (lit-de-c2-kit.js,
 * lit-de-c2-parts.js, only imported):
 *   sec / col / done     a numbered part, a column, a finished page with its teacher page
 *   mc                   closed items in cards (C2 mcCards) from bank rows [question, right, [wrongs], picture?]
 *   sortRows             n rows of a sort, every column used, never one column all the way (mixRows)
 *   yesNo                picture situations with «ja» (green tick) and «nein» (red cross), balanced and mixed
 *   mixNoBlock / gen     an answer order without a block; the genitive of a name (Max’)
 *   picPick              a closed item whose options are pictures (a Kita item asks no reading)
 *   multiPics            a row of pictures where several are right (the key is the row of ticks)
 *   openRow / lines      a labelled writing row, the flexible last field
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');
const P = require('./lit-de-c2-parts.js');
const ART = require('./lit-de-c4-art.js');

const { W, K, esc } = KIT;
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const sec = (title, html) => KIT.part(title) + (typeof html === 'function' ? html() : html);
const col = (items, gap = 6) => `<div style="display:flex;flex-direction:column;gap:${gap}px">${items.join('')}</div>`;
const row = (items, gap = 10, extra = '') => `<div style="display:flex;align-items:center;gap:${gap}px;flex-wrap:wrap;${extra}">${items.join('')}</div>`;
const done = (o, title, aim, hint = '', gap = 10) => ({ html: o.join(''), gap, extraPages: KIT.teacher(title, aim, hint) });
const hi = (s) => `<b style="font-weight:900;color:#146B5E">${esc(s)}</b>`;
const cardText = (html, w = W - 32, size = null) => K.wrap(html, w, size || (KIT.big() ? 17 : 16), (size || (KIT.big() ? 17 : 16)) + 5);
const note = (html, bg = '#FBF3E4') => KIT.cardAuto(cardText(html), `padding:6px 14px;background:${bg}`);

/** bank rows [q, r, [w …], fig?, calc?] → closed items in cards */
function mc(rng, rows, o = {}) {
  return P.mcCards(rng, rows.map((x) => ({ q: x[0], r: x[1], w: x[2].slice(), fig: x[3] || undefined, calc: x[4] === undefined ? null : x[4] })), o);
}
/** n rows of a sort: rows [{ q, c, fig? }], cols the heads; every column used (when n allows), mixed. o.plain = a test
 *  for a row WITHOUT the signal word of its column: from three rows on, at least one such row stands on the page, so
 *  the signal words (schon, noch, geholfen; vielleicht, also) never give every answer away */
function sortRows(rng, rows, cols, n, o = {}) {
  let pick = [];
  for (let t = 0; t < 60; t++) {
    const byC = cols.map((c, i) => rng.shuffle(rows.filter((r) => r.c === i)));
    pick = []; let i = 0;
    while (pick.length < n && byC.some((a) => a.length)) { const a = byC[i % cols.length]; if (a.length) pick.push(a.shift()); i++; }
    if (!o.plain || n < 3 || pick.some(o.plain)) break;
  }
  // the rest at random, so the columns do not come out even on every copy
  const mixed = P.mixRows(rng, pick, (r) => r.c === 0);
  return P.sortTable(mixed, cols, o);
}
/** an order of rows whose right answers (isA) never stand in one block (all «ja» first, then all «nein»), never in a
 *  run of three, and never simply alternate from five rows on */
function mixNoBlock(rng, items, isA) {
  for (let t = 0; t < 400; t++) {
    const s = rng.shuffle(items.slice()), b = s.map((x) => (isA(x) ? 1 : 0)).join('');
    if (b.length >= 4 && /^(1+0+|0+1+)$/.test(b)) continue;
    if (/111|000/.test(b)) continue;
    if (b.length >= 5 && (/^(10)+1?$/.test(b) || /^(01)+0?$/.test(b))) continue;
    return s;
  }
  return rng.shuffle(items.slice());
}
/** the genitive of a name: Max’, Jonas’, Fritz’ (a name ending in s, ß, x, z or ce takes an apostrophe), else Mias */
const gen = (name) => (/(s|ß|x|z|ce)$/.test(name) ? `${name}’` : `${name}s`);
/** Kita and Klasse 1: situations with a picture; tick «ja» (a green tick) or «nein» (a red cross), never a face. As
 *  many «ja» as «nein» (one more of one kind on an odd count), mixed (mixNoBlock), and no picture twice on a page */
function yesNo(rng, items, n, { fig = 56, read = true } = {}) {
  const key = (x) => x.fig || x.say;
  let chosen = null;
  for (let t = 0; t < 400 && !chosen; t++) {
    const kY = rng.int(0, 1) ? Math.ceil(n / 2) : Math.floor(n / 2), seen = new Set(), out = [];
    for (const x of rng.shuffle(items.filter((y) => y.yes)).concat(rng.shuffle(items.filter((y) => !y.yes)))) {
      const want = x.yes ? kY : n - kY; if (out.filter((y) => y.yes === x.yes).length >= want || seen.has(key(x))) continue;
      seen.add(key(x)); out.push(x);
    }
    if (out.length === n) chosen = mixNoBlock(rng, out, (x) => x.yes);
  }
  if (!chosen) throw new Error('yesNo: no balanced set of ' + n);
  return col(chosen.map((x, i) => {
    const opts = [{ html: ART.yesNoMark(true), text: 'ja' }, { html: ART.yesNoMark(false), text: 'nein' }];
    const p = KIT.pick(opts, x.yes ? 0 : 1, { kind: 'tick', gap: 18, calc: `jn:${x.yes ? 'ja' : 'nein'}` });
    const lab = KIT.page().keys[KIT.page().keys.length - 1][0];
    if (read) KIT.readAloud(`Bild ${lab}`, x.say);
    const words = x.show ? cardText(esc(x.show), W - 32 - fig - 140 - 24) : '';
    return KIT.cardAuto(`<div data-lc-say="${esc(x.say)}" style="display:flex;align-items:center;gap:12px">${x.fig ? KIT.fig(x.fig, fig) : ''}${x.html || ''}${words}<div style="margin-left:auto">${p}</div></div>`, 'padding:6px 14px');
  }), 6);
}
/** a picture option with its tick box (an option of picPick) */
const picOpt = (spec, name, size = 56) => ({ html: KIT.fig(spec, size), text: name });
/** a closed item whose options are pictures [spec, name]; the right one is placed by pos */
function picPick(rng, right, wrongs, pos, { size = 56, calc = null } = {}) {
  const pl = KIT.place(rng, right, wrongs, pos);
  return KIT.pick(pl.opts.map((x) => (typeof x === 'string' ? x : picOpt(x[0], x[1], size))), pl.right, { kind: 'tick', gap: 18, calc, keyText: null });
}
/** a row of pictures [spec, name] where several are right */
function multiPics(items, rights, label, size = 56) {
  const L = P.nextLab(), bits = items.map((x, i) => (rights.includes(i) ? '1' : '0')).join('');
  P.pushKey(L, items.filter((x, i) => rights.includes(i)).map((x) => x[1]).join(', '));
  const one = (x, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${KIT.fig(x[0], size)}${K.opt('', rights.includes(i), '', 22).replace(/data-c3-opt=""/, `data-c3-opt="${esc(x[1])}"`)}</div>`;
  return `<div data-c3-item="${L}" data-c3-key="${bits}" data-c3-multi="1" data-lc-calc="${esc(label)}" style="display:flex;justify-content:space-around;width:${W - 32}px">${items.map(one).join('')}</div>`;
}
/** a row of words to tick where several are right (the key is the row of ticks) */
function multiWords(words, rights, label) {
  const L = P.nextLab(), bits = words.map((x, i) => (rights.includes(i) ? '1' : '0')).join('');
  P.pushKey(L, words.filter((x, i) => rights.includes(i)).join(', '));
  return `<div data-c3-item="${L}" data-c3-key="${bits}" data-c3-multi="1" data-lc-calc="${esc(label)}" style="display:flex;flex-wrap:wrap;gap:8px 16px;width:${W - 32}px">${words.map((x, i) => K.opt(x, rights.includes(i), '', KIT.big() ? 26 : 22)).join('')}</div>`;
}
/** a labelled writing row (the label in front, one line to write) */
const openRow = (label, counts, lw = 170) => { if (counts) KIT.note(counts); return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${KIT.sent(label, lw)}${KIT.write(1, W - 32 - lw - 10, null, 38)}</div>`, 'padding:4px 14px'); };
/** a row with an answer box at its end */
const boxRow = (html, key, calc, bw = null) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${html}<div style="margin-left:auto">${KIT.ans(key, { calc, w: bw })}</div></div>`, 'padding:6px 14px');

module.exports = { take, sec, col, row, done, hi, cardText, note, mc, sortRows, mixNoBlock, gen, yesNo, picOpt, picPick, multiPics, multiWords, openRow, boxRow, P };
