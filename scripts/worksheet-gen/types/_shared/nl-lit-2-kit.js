/**
 * nl-lit-2-kit.js: the page parts of the Dutch groep 4 pages of Batch nl-lit-2 (Daily Teaching System, 2026-12-22), on top of the
 * groep 3 kit (nl-lit-1-kit.js, only imported). The root keeps data-dk="c3-nl1-g4-…", so all the checks of that kit run here too;
 * the band is G2. New here: the joined Dutch school hand (LCS Cursive nl on the Dutch ruling), a word with a gap, columns to
 * sort words into, texts with numbered lines, a rule card.
 */
'use strict';
const X = require('./nl-lit-1-kit.js');
const A = require('./native/_nl-lit-1-pages-a.js');
const { rulingGeometry, schoolRuling } = require('../../primitives/school-ruling.js');
const P = require('../../data/literacy/nl-lit-2-prent.js');
const { W, T, esc } = X, { rowCard, svgBox, wpick, again, goed, mix } = A;
const H2 = (W - 10) / 2;

/** 'goud:<picture>' = the same drawing in gold (the goose of the fairy tale) */
const pc = (w, sz = 56) => (/^goud:/.test(w) ? `<div data-dk-box style="line-height:0;flex-shrink:0;filter:sepia(1) saturate(4.2) hue-rotate(-2deg) brightness(.93)">${X.fig(w.slice(5), sz)}</div>` : X.fig(P[w] ? P[w].p : w, sz));
/** 'woord' or 'woord|zin met …' */
const it = (s, g) => { const [w, c] = String(s).split('|'); return { w: w.split(' ')[0], c: c || (P[w.split(' ')[0]] ? '' : null), g, more: w.split(' ').slice(1) }; };
/** a sentence ends with a mark */
const af = (s) => (/[.!?]$/.test(s) ? s : s + '.');
const cue = (x) => af(x.c.replace('…', '_____'));
const L = (items, title) => (items.some((x) => x.c) && !/^Luister/.test(title) ? 'Luister. ' + title : title);
/** what asks for the word: its picture or a sentence with a gap */
const ask = (x, sz = 56, w = 150) => (x.c ? X.p(cue(x), w, 16, { lh: 21 }) : pc(x.w, sz));
const secNo = () => (X.page().inside ? X.page().sec : X.page().sec + 1);
const named = (l) => X.names(l.filter((x) => !x.c).map((x) => x.w));
const say = (l) => { const c = l.filter((x) => x.c); if (c.length) X.readAloud(`Lees bij opdracht ${secNo()} de zin voor, met het woord`, c.map((x) => af(x.c.replace('…', x.w))).join(' · ')); };
const LN = (k, h = 50, w = W) => X.lines(k, { h, w });
const line1 = (w, write, h = 48) => X.lines(1, { w, h, write });
const arrow = `<span class="nl-t" data-dk-box style="font-size:20px;line-height:26px;color:${T.teal}">→</span>`;
/** a rule to remember, in one or two lines */
const regel = (lines) => { const l = [].concat(lines); return X.cream(X.col(l.map((s) => X.t(s, 17)).join(''), 2), W, 18 + l.length * 23, 'padding:0 16px;'); };
/** a word with one gap: before, the box, after */
const gap = (a, key, b, o = {}) => `<div style="display:flex;align-items:center;gap:2px;flex-shrink:0">${a ? X.t(a, o.fs || 21, { read: false }) : ''}${X.ans(key, { w: o.w || 20 + key.length * 15, h: o.h || 38, keyText: o.keyText, calc: o.calc })}${b ? X.t(b, o.fs || 21, { read: false }) : ''}</div>`;
const cards = (list, f, o = {}) => X.grid(list.map((x, i) => X.card(f(x, i), H2, o.h || 66, `padding:0 12px;${o.style || ''}`)), 2, o.gap || 7);
const spread = (inner, g = 8) => X.row(inner, g, 'width:100%;justify-content:space-between');
/** picture or sentence, then the whole word on a line */
function writeWords(items, title, o = {}) {
  named(items); say(items); return X.sec(L(items, title), () => cards(items, (x, i) => { X.pushKey(`${X.page().sec}${'abcdefghijkl'[i]}`, x.w); return spread(ask(x, 50, o.cw || 158) + line1(x.c ? 150 : 236, x.w)); }, { h: o.h || 62 }));
}
/** picture or sentence, the word with a gap for the letters that matter */
function gapWords(items, title, cut, o = {}) {
  const gw = 20 + Math.max(...items.map((x) => cut(x)[1].length)) * 15; // the box never tells how many letters it wants
  named(items); say(items); return X.sec(L(items, title), () => cards(items, (x) => { const [a, k, b] = cut(x); return spread(ask(x, 50, o.cw || 158) + gap(a, k, b, { w: gw, calc: `${o.calc || 'woord'}:${x.w}`, keyText: `${k} (${x.w})` })); }, { h: o.h || 62 }));
}
/** picture or sentence, the word with a gap and the letters to choose from */
function gapPick(rng, items, title, cut, opts, o = {}) {
  named(items); say(items); const pos = X.positions(rng, items.length, 2);
  return X.sec(L(items, title), () => cards(items, (x, i) => { const [a, k, b] = cut(x), q = X.place(rng, k, opts(x).filter((y) => y !== k).slice(0, 1), pos[i]); return spread(ask(x, 50, 132) + X.col(X.row(X.t(a + '__' + b, 20, { read: false }), 0) + X.pick(q.opts, q.right, { fs: 18, h: 32, minW: 46, pad: 5, gap: 8, read: false, keyText: `${k} (${x.w})`, calc: `${o.calc || 'woord'}:${x.w}` }), 3, 'align-items:flex-end')); }, { h: o.h || 76 }));
}
/** words in a store above, a column with lines for every group; key = the groups */
function sortWords(rng, groups, title, o = {}) {
  const names = Object.keys(groups), all = mix(rng, names.flatMap((g) => groups[g])), cw = Math.floor((W - 10 * (names.length - 1)) / names.length), n = Math.max(...names.map((g) => groups[g].length));
  return X.sec(title, () => { names.forEach((g, i) => X.pushKey(`${X.page().sec}${'abcdef'[i]}`, `${g}: ${groups[g].join(', ')}`)); return X.cream(`<div style="display:flex;flex-wrap:wrap;gap:3px 22px;width:${W - 32}px">${all.map((w) => X.t(w, o.fs || 18)).join('')}</div>`, W, o.sh || (Math.ceil(all.join('   ').length * 10.6 / (W - 32)) * 27 + 14), 'padding:0 16px;') + X.row(names.map((g) => X.card(X.col(X.t(g, 18, { style: `color:${T.teal}` }) + X.lines(n, { w: cw - 24, h: o.h || 42, gap: 1 }), 3), cw, n * (o.h || 42) + 40 + n, 'padding:5px 12px;', ` data-nl-sort="${esc(g + ':' + groups[g].join(','))}"`)).join(''), 10); });
}
const numDot = (s) => `<span class="nl-t" data-dk-box style="font-size:16px;line-height:20px;width:16px;flex-shrink:0;color:${T.teal}">${s}</span>`;
/** dictation of words; the cue sentence is on the teacher's page */
function dictee(items, title = 'Luister goed. Schrijf het woord.', o = {}) {
  return X.sec(title, () => { X.readAloud('Dictee: zeg de zin, dan nog een keer het woord', items.map((x, i) => `${i + 1}. ${x.c ? `${af(x.c.replace('…', x.w))} Schrijf op: ` : ''}${x.w}`).join('\n')); X.pushKey(`${X.page().sec}a`, items.map((x, j) => `${j + 1} ${x.w}`).join(', ')); return X.grid(items.map((x, i) => X.row(numDot(i + 1) + line1(H2 - 30, x.w, o.h || 50), 6)), 2, 5); });
}
function dicteeZin(list, title, o = {}) {
  return X.sec(title, () => { X.readAloud('Lees elke zin twee keer voor, daarna in stukjes', list.map((s, i) => `${i + 1}. ${s}`).join('\n')); X.pushKey(`${X.page().sec}a`, list.map((s, j) => `${j + 1} ${s}`).join(' ')); return X.col(list.map((s, i) => X.row(numDot(i + 1) + line1(W - 26, s, o.h || 54), 8)).join(''), o.gap || 6); });
}
/** a text with numbered lines; o.p a picture beside it */
function verhaal(t, lines, o = {}) {
  const fs = o.fs || 18, lh = o.lh || 27, hT = t ? (o.p ? 44 : 30) : 0;
  const head = t ? X.row(`<span class="nl-t" data-dk-box data-nl-read="1" data-nl-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(t)}</span>` + (o.p ? pc(o.p, 44) : ''), 14) : '';
  return X.cream(X.col(head + lines.map((s, i) => X.row((o.numbers === false ? '' : `<span class="nl-t" data-dk-box style="font-size:15px;line-height:${lh}px;color:${T.teal};width:20px">${i + 1}</span>`) + `<span class="nl-p" data-dk-box data-nl-read="1" style="font-size:${fs}px;line-height:${lh}px;white-space:nowrap">${esc(s)}</span>`, 8)).join(''), 0, `width:${W - 36}px`), W, lines.length * lh + hT + 18, 'padding:0 18px;', ' data-nl-text="1"');
}
/** a running text that wraps */
function lap(t, s, o = {}) {
  const fs = o.fs || 17, lh = o.lh || 25, w = o.w || W, sz = o.p ? o.sz || 64 : 0;
  // o.top: the picture stands beside the title, so that the text takes the whole width and larger letters
  if (o.top) return X.cream(X.col(spread(`<span class="nl-t" data-dk-box data-nl-read="1" data-nl-title="1" style="font-size:${o.ts || 20}px;line-height:28px;color:${T.teal}">${esc(t)}</span>` + (sz ? pc(o.p, sz) : '')) + X.p(s, w - 32, fs, { lh }), 1), w, 40, 'height:auto;padding:5px 16px 8px;', ' data-nl-text="1"');
  return X.cream(X.row(X.col((t ? `<span class="nl-t" data-dk-box data-nl-read="1" data-nl-title="1" style="font-size:${o.ts || 20}px;line-height:28px;color:${T.teal}">${esc(t)}</span>` : '') + X.p(s, w - 32 - (sz ? sz + 10 : 0), fs, { lh }), 0) + (sz ? pc(o.p, sz) : ''), 10), w, 40, 'height:auto;padding:8px 16px;', ' data-nl-text="1"');
}
/** one row: a text, then the options */
const kies = (rng, i, q, right, wrongs, pos, o = {}) => rowCard(i, spread(X.p(q, o.qw || 330, o.qs || 17, { lh: 22, read: o.read }) + wpick(rng, right, wrongs, pos, { fs: o.fs || 17, h: o.oh || 34, minW: o.minW || 50, pad: 9, gap: o.gap || 7, calc: o.calc, keyText: o.keyText })), o.h || 52);
/** a question above its options (options may be sentences) */
const vraag = (rng, i, q, right, wrongs, pos, o = {}) => { const all = [right, ...wrongs].join(''); return X.card(X.col(X.row(X.num(i) + X.t(q, o.qs || 17), 10) + `<div style="padding-left:24px">${wpick(rng, right, wrongs, pos, { fs: all.length > 62 ? 15 : o.fs || 16.5, h: o.oh || 32, minW: 50, pad: all.length > 60 ? 7 : 10, gap: all.length > 60 ? 6 : 9, calc: o.calc })}</div>`, 4), W, o.h || 74, 'padding:0 12px;'); };
/** a vertical choice between two or three sentences, a tick box in front */
const vink = (rng, i, q, right, wrongs, pos, o = {}) => { const a = X.place(rng, right, wrongs, pos); return X.card(X.col((q ? X.row(X.num(i) + X.t(q, 17), 10) : '') + `<div style="padding-left:${q ? 24 : 0}px">${X.pick(a.opts, a.right, { kind: 'tick', vertical: true, fs: o.fs || 17, gap: o.gap || 4, calc: o.calc })}</div>`, 5), o.w || W, o.h || (q ? 26 : 0) + (1 + wrongs.length) * 30 + 14, 'padding:0 14px;'); };
/** an answer that is the number of a line or a part */
const nummer = (i, q, key, o = {}) => rowCard(i, spread(X.t(q, o.qs || 17) + X.ans(key, { w: 46, h: 36, calc: o.calc, keyText: o.keyText || `zin ${key}` })), o.h || 48);
const woorden = (l, label = 'Kies uit:', o = {}) => X.cream((label ? X.small(label) : '') + l.map((w) => X.t(w, o.fs || 18)).join(''), W, 38, `padding:0 14px;gap:${o.gap || 20}px;`);
const veld = (label, w, o = {}) => X.row(X.small(label, null, `width:${o.lw || 92}px;`) + X.lines(1, { w: w - (o.lw || 92) - 8, h: o.h || 44 }), 8);
const drieen = (l, k, v, salt, step) => X.deal(l, k, v, salt, step);

/** the row patterns of groups with these sizes, no group more than twice in a row; copy v takes its own pattern */
function patroon(sizes, v) {
  const out = [], go = (l, left) => { if (!left.some(Boolean)) return out.push(l); left.forEach((n, i) => { if (n && !(l.length > 1 && l[l.length - 1] === i && l[l.length - 2] === i)) go([...l, i], left.map((x, j) => (j === i ? x - 1 : x))); }); };
  go([], sizes); return out[((v - 1) * Math.max(1, Math.floor(out.length / 5)) + (v - 1)) % out.length];
}

/* ------------------------------------------------------------------ joined Dutch school hand */
const G = {};
const geom = (X0, cap) => (G[X0 + '-' + cap] = G[X0 + '-' + cap] || rulingGeometry({ unit: 'nl', kind: 'lin4', X: X0, cap: !!cap }));
/** a ruled line; words = [[text, x, 'model'|'grijs']] */
function schrift(words, o = {}) {
  const g = geom(o.X || 15, o.cap), w = Math.round(o.w || W);
  const tx = words.map(([t, x, kind]) => `<text x="${x}" y="${g.yB}" font-family="'LCS Cursive nl'" font-size="${g.fs}" style="word-spacing:0.3em" fill="${kind === 'grijs' ? T.grid : T.ink}">${esc(t)}</text>`).join('');
  return `<div data-dk-box data-lc-open="1" data-nl-schrift="${esc(words.map((q) => q[0]).join(' '))}"${o.attrs || ''} style="position:relative;width:${w}px;height:${g.rowH}px;flex-shrink:0;overflow:hidden">${schoolRuling({ kind: 'lin4', w, geom: g, marginX: 1, dashHelpers: true })}<svg width="${w}" height="${g.rowH}" viewBox="0 0 ${w} ${g.rowH}" style="position:absolute;left:0;top:0;display:block">${tx}</svg></div>`;
}

/* ------------------------------------------------------------------ the page */
function buildPage(mode, M, args, ctx) {
  const r = X.buildPage('g4-' + mode, { stage: 20, ...M, root: { minH: 722, ...(M.root || {}) } }, args, ctx);
  if (/LCS Cursive nl/.test(r.bodyHtml)) r.bodyHtml = require('../../templates/components-b6/cursive-writing.js').cwFontFace('nl') + r.bodyHtml;
  r.bodyHtml = r.bodyHtml.replace('data-lc-band="G1"', 'data-lc-band="G2"'); r.meta.mode = 'nl-g4-' + mode; return r;
}
module.exports = { patroon, X, A, P, W, T, esc, H2, pc, it, cue, ask, named, say, secNo, LN, line1, arrow, regel, gap, cards, spread, writeWords, gapWords, gapPick, sortWords, numDot, dictee, dicteeZin, verhaal, lap, kies, vraag, vink, nummer, woorden, veld, drieen, schrift, geom, rowCard, svgBox, wpick, again, goed, mix, buildPage };
