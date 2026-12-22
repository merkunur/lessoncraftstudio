/**
 * _no-lit-2-deler.js: small page parts of the Norwegian 2. trinn pages (Batch no-lit-2, Daily Teaching System, 2026-12-22), on the page kit
 * and the parts of 1. trinn (no-lit-1-kit.js, _no-lit-1-deler.js; both only imported).
 * New here: the frame «Les disse sammen først» comes by itself with every page read before the spelling is taught (nyeord), the band
 * is G2, longer texts that wrap by sentence, sorting columns, gaps with a writing line.
 */
'use strict';
const D = require('./_no-lit-1-deler.js');
const { W, T, esc, H2 } = D, X0 = D.X;
/** how tight a page is set (0 to 4): a long text or an extra frame takes its room from the line heights; measured per page and level */
let TETT = {}; try { TETT = require('./_no-lit-2-tett.js'); } catch (e) { TETT = {}; }
const Z = { t: 0 }, hh = (h) => Math.max(Math.min(h, 45), Math.round(h - Z.t * 2.5));
/** the kit with writing lines and drawing places that follow the tightness */
const X = { ...X0, lines: (n, o = {}) => X0.lines(n, { ...o, h: hh(o.h || 46) }), word1: (s, o = {}) => X0.word1(s, { ...o, h: hh(o.h || 46) }), draw: (lab, m = 90) => X0.draw(lab, Math.max(70, Math.round(m - Z.t * 16))), grid: (c, n, g = 8) => X0.grid(c, n, Math.max(4, g - Z.t)) };
const start = (s, o = {}) => X.word1(s, { h: o.h || 52, w: o.w });
const P = { ...D.P, ...require('../../../data/literacy/no-lit-2-bilder.js') };
let NYE = {}; try { NYE = require('../../../data/literacy/no-lit-2-nyeord.js'); } catch (e) { NYE = {}; }
const third = (W - 16) / 3, fourth = (W - 24) / 4;

const pc = (w, sz = 56) => (P[w] ? X.fig(P[w].p, sz) : X.fig(w, sz));
const ppick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos), sz = o.sz || 52, nm = (w) => (o.name && o.name[w]) || w; return X.pick(q.opts.map((w) => ({ html: pc(w, sz), text: nm(w) })), q.right, { h: sz + 10, minW: sz + 22, pad: 2, gap: 10, cls: 'no-pos', ...o }); };
/** how far the next copy starts, so that copies that follow each other share as few entries as the bank allows, and no two of the five are the same */
const GAA = {};
function gaa(L, n, k) {
  const key = L + ',' + n + ',' + k; if (GAA[key] !== undefined) return GAA[key]; if (L <= n) return (GAA[key] = k);
  const sett = (q, v) => new Set(Array.from({ length: n }, (_, j) => (v * q + j) % L)), felles = (a, b) => [...a].filter((x) => b.has(x)).length; let best = null;
  for (let q = 1; q < L; q++) { const s = Array.from({ length: 5 }, (_, v) => sett(q, v)); let nabo = 0, like = 0, alle = 0; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) { const f = felles(s[a], s[b]); alle += f; if (b === a + 1) nabo = Math.max(nabo, f); if (f === n) like++; } const c = like * 1000 + nabo * 100 + alle + (q === k ? 0 : 0.5); if (!best || c < best.c) best = { q, c }; }
  return (GAA[key] = best.q);
}
/** n entries of a bank for copy v. plan = the number the start is reckoned with, where two exercises share one order */
/** the entries of a bank that hold none of the words already printed on the sheet */
const ordI = (x) => JSON.stringify(x).toLowerCase().split(/[^a-zæøåéò]+/).filter(Boolean);
const fri = (list, ...seen) => { const S = new Set(ordI(seen)); return list.filter((x) => !ordI(x).some((w) => w.length > 2 && S.has(w))); };
const step = (list, v, n, k = n, salt = 's', plan = n) => { if (step.logg) step.logg(list, n, salt); return X.rot(X.deal(list, 99, 1, salt), (v - 1) * gaa(list.length, plan, k)).slice(0, n); };
/** letters or words the child must find again: real red and a line under them, so that they show in black and white too */
const RM = 'color:#C2161C;text-decoration:underline;text-decoration-thickness:2.5px;text-underline-offset:4px;text-decoration-skip-ink:none';
const merk = (s) => `<span style="${RM}">${s}</span>`;
const pen = (s) => s.replace(/ - /g, ' – ');

/* ---------------------------------------------------------------- texts */
/** lines of at most max characters: a line breaks between sentences first, then at the last space */
function bryt(lines, max) {
  const out = [];
  for (const l of lines) { let r = l; while (r.length > max) { const cut = r.slice(0, max + 1), s = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! ')) + 1, at = s > max * 0.35 ? s : cut.lastIndexOf(' '); out.push(r.slice(0, at)); r = r.slice(at + 1); } out.push(r); }
  return out;
}
/** a text to read: title, lines, a picture beside it. numbers: every line of the text carries its number (a wrapped rest does not) */
function tekst(lines, o = {}) {
  const fs = o.fs || 19, lh = Math.round((o.lh || Math.round(fs * 1.5)) - Z.t * 1.4), sz = o.p ? o.sz || 96 : 0, inW = W - 36 - (sz ? sz + 14 : 0) - (o.numbers ? 26 : 0), max = Math.floor(inW / (fs * 0.535));
  const rowsOf = lines.map((l) => bryt([l], max)), n = rowsOf.flat().length, h = n * lh + (o.t ? 34 : 0) + 20;
  const one = (s, k, i) => X.row((o.numbers ? `<span class="no-t" data-dk-box style="font-size:15px;line-height:${lh}px;color:${T.teal};width:18px">${k ? '' : i + 1}</span>` : '') + X.t(s, fs, { read: o.read, style: `line-height:${lh}px`, ...(o.html ? { html: o.html(s) } : {}) }), 8);
  const body = X.col((o.t ? `<span class="no-t" data-dk-box${o.read === false ? '' : ' data-no-read="1"'} data-no-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(o.t)}</span>` : '') + rowsOf.map((r, i) => r.map((s, k) => one(s, k, i)).join('')).join(''), 0, `width:${inW + (o.numbers ? 26 : 0)}px`);
  return (o.white ? X.card : X.cream)(X.row(body + (o.p ? pc(o.p, sz) : ''), 14), W, h, 'padding:0 18px;', ' data-no-text="1"');
}
/** questions with their options under them, compact */
const spm = (rng, q, o = {}) => D.quiz(rng, q, { fs: 17, qs: 18, h: 74, oh: 32, n: Math.min(3, q[0].length - 1), ...o, gap: Math.max(3, (o.gap || 6) - Z.t) });
/** two columns of small questions */
function spm2(rng, items, o = {}) {
  const n = o.n || 3, pos = X.positions(rng, items.length, n);
  return X.grid(items.map((q, i) => X.card(X.col(X.row(X.num(i) + X.p(q[0], H2 - 58, o.qs || 17, { lh: 22 }), 8) + `<div style="padding-left:28px">${D.wpick(rng, q[1], q.slice(2, 1 + n), pos[i], { fs: o.fs || 16, h: 32, pad: 9, gap: 6, vertical: o.vertical, wrap: !o.vertical, calc: (o.calc || 'spm') + ':' + q[0] })}</div>`, 6), H2, o.h || (o.vertical ? 34 + n * 38 + 12 : 92), 'padding:4px 12px;')), 2, 8);
}

/* ---------------------------------------------------------------- words */
/** a strip of words */
const bank = (list, o = {}) => X.cream(list.map((w) => X.t(w, o.fs || 20, { read: o.read })).join(''), o.w || W, o.h || 44, 'justify-content:space-around;padding:0 10px;');
/** a heading over a column */
const hode = (s, w, o = {}) => X.cream(o.html || X.t(s, o.fs || 20, { read: o.read, style: `color:${T.teal}` }), w, o.h || 42, 'justify-content:center;');
/** columns to sort words into, with empty lines; heads = [label, words that belong there]; html = a head drawn otherwise */
function kolonner(heads, n, o = {}) {
  const k = heads.length, w = Math.floor((W - (k - 1) * 10) / k), hh = o.h || 48;
  return X.row(heads.map(([lab, words, html], i) => { X.pushKey(`${X.page().sec}${'abc'[i]}`, `${lab}: ${words.join(', ')}`); return `<div data-no-kol="${esc(lab)}" data-no-kol-ord="${esc(words.join('|'))}">` + X.col(hode(lab, w, { html, read: o.read }) + X.lines(n, { w, h: hh }), 4) + '</div>'; }).join(''), 10, 'align-items:flex-start');
}
/** picture cards with two or three spellings to choose from, a line under them when write is set. items = [word, right, wrongs, picture] */
function velg(rng, items, o = {}) {
  const cols = o.cols || 2, w = Math.floor((W - (cols - 1) * 10) / cols), n = items[0][2].length + 1, pos = X.positions(rng, items.length, n);
  X.names(items.map((x) => x[0]));
  return X.grid(items.map(([wd, r, x, pic], i) => { const ch = D.wpick(rng, r, x, pos[i], { fs: o.fs || 21, h: 38, minW: 58, pad: 9, gap: 8, read: o.read === undefined ? false : o.read, calc: `${o.calc || 'staves'}:${wd}` }), ln = o.write ? X.lines(1, { w: w - 26 - (o.side ? o.sz + 12 : 0), h: o.lh || 48, write: o.writeWord ? o.writeWord(wd) : wd }) : '';
    return X.card(cols > 2 ? X.col(pc(pic || wd, o.sz || 64) + ch + ln, 5, 'align-items:center') : X.row(pc(pic || wd, o.sz || 64) + X.col(ch + ln, 4), 12), w, o.h || 84, `padding:0 12px;${cols > 2 ? 'justify-content:center;' : ''}`); }), cols, 8);
}
/** sentences with a gap and the options beside it. items = [sentence with _, right, wrongs] */
function hull(rng, items, o = {}) {
  const n = items[0][2].length + 1, pos = X.positions(rng, items.length, n), sw = o.w || 380;
  return items.map(([s, r, x], i) => D.rowCard(i, `<div style="width:${sw}px;margin-right:auto">${X.p(s.replace('_', '____'), sw, o.fs || 19, { lh: 24 })}</div>` + D.wpick(rng, r, x, pos[i], { fs: o.ofs || 19, h: 36, minW: o.minW || 60, pad: 9, gap: 8, calc: `${o.calc || 'hull'}:${s}` }), o.h || 52, W, 'justify-content:space-between')).join('');
}
/** sentences with a gap; the child writes the word on a line at the end of the row. pre/after = the line stands inside the sentence */
function hullskriv(items, o = {}) {
  const lw = o.lw || 170;
  return items.map(([s, r], i) => D.rowCard(i, `<div style="width:${W - 36 - 34 - lw - 14}px;margin-right:auto">${X.p(s.replace('_', '____'), W - 36 - 34 - lw - 14, o.fs || 19, { lh: 24 })}</div>` + X.open(r, X.lines(1, { w: lw, h: o.lh || 46, write: r }), `${o.calc || 'hull'}:${s}`), o.h || 54, W, 'justify-content:space-between')).join('');
}
/** picture + empty line, the child writes the word. items = words, or [word to write, picture] */
const skriv = (items, o = {}) => { const cols = o.cols || 2, w = Math.floor((W - (cols - 1) * 10) / cols), sz = o.sz || 60, L = items.map((x) => (Array.isArray(x) ? x : [x, x])); X.names(L.map((x) => x[0])); return X.grid(L.map(([r, pic]) => X.card(X.row(pc(pic, sz) + X.open(r, X.lines(1, { w: w - sz - 40, h: o.lh || 50, write: r }), 'skriv:' + r), 12), w, o.h || 74, 'padding:0 12px;')), cols, 8); };
/** words whose letters the child colours. items = [word, letters] */
const farge = (items, o = {}) => { const cols = o.cols || 3, w = Math.floor((W - (cols - 1) * 8) / cols); return X.grid(items.map(([wd, b, pic]) => X.card(X.row((pic ? pc(pic, o.sz || 52) : '') + X.open(`${wd}: ${b}`, X.t(wd, o.fs || 28, { style: 'letter-spacing:3px;color:#8A857C' }), `farge:${wd}`), 10), w, o.h || 66, 'justify-content:center;padding:0 8px;')), cols, 8); };
/** a wrong word to mend: the word, an arrow, a line */
const rett = (items, o = {}) => X.grid(items.map(([bad, good]) => X.card(X.row(`<div style="width:${o.bw || 104}px">${X.t(bad, 21, { read: false, style: 'text-decoration:underline wavy #D9694F 2px;text-underline-offset:5px' })}</div>` + D.arrow + X.open(good, X.lines(1, { w: H2 - (o.bw || 104) - 74, h: 48, write: good }), 'rett:' + good), 8), H2, o.h || 60, 'padding:0 12px;')), 2, 7);
/** a sentence that wraps, then n lines */
const skrivsetn = (n = 1, h = 54) => X.lines(n, { h, gap: 3 });
/** a card with choices of whole sentences under one another */
const valg = (rng, right, wrongs, pos, o = {}) => X.card((o.q ? X.col(X.t(o.q, 18) + D.wpick(rng, right, wrongs, pos, { fs: 17, h: 34, vertical: true, gap: 6, cls: 'no-pos', ...o }), 6) : D.wpick(rng, right, wrongs, pos, { fs: 17, h: 34, vertical: true, gap: 6, cls: 'no-pos', ...o })), o.w || W, (wrongs.length + 1) * 40 + 14 + (o.q ? 28 : 0), 'padding:0 14px;');
const runder = (labels) => X.row(labels.map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:25px;color:${T.teal}">${i + 1}</span>` + X.small(s, third - 104) + D.ring(32), 10), third, 56, 'padding:0 12px;justify-content:space-between;')).join(''), 8);
/** sentences in a mixed order, a box before each for its number */
function nummer(rng, list, calc, o = {}) { let idx; for (let k = 0; k < 50; k++) { idx = D.mix(rng, list.map((_, i) => i)); if (idx[0] !== 0 && idx.some((x, i) => x !== list.length - 1 - i)) break; } const c = o.cols || 1, w = (W - (c - 1) * 10) / c; return X.grid(idx.map((k) => X.card(X.row(X.ans(k + 1, { w: 38, h: 34, calc: `${calc}:${k + 1}` }) + X.p(list[k], w - 80, o.fs || 18, { lh: 22 }), 12), w, o.h || 46, 'padding:0 10px;')), c, 6); }
const felt = (lab, w, h) => `<div data-lc-open="1" style="display:flex">${X.K.drawBox(w, h, lab)}</div>`;
/** a label with a writing line after it */
const linje = (lab, o = {}) => { const lw = o.lw || 150, w = o.w || W; return X.row(`<div style="width:${lw}px">${X.p(lab, lw, o.fs || 18, { lh: 22 })}</div>` + X.lines(1, { w: w - lw - 10, h: o.h || 52 }), 10); };
/** a small list to tick when it is done */
const huskeliste = (list, o = {}) => { const c = o.cols || 2, w = (W - (c - 1) * 8) / c; return X.grid(list.map((s) => X.cream(X.row(`<span data-dk-box data-lc-open="1" style="display:block;flex-shrink:0;width:24px;height:24px;border:2.5px solid ${T.ink};border-radius:6px;background:#FFFFFF;box-sizing:border-box"></span>` + X.p(s, w - 68, 16, { lh: 20 }), 10), w, o.h || 46, 'padding:0 12px;')), c, 6); };

/* ---------------------------------------------------------------- the page */
/** the text of every element the child reads: up to its own closing tag */
const lest = (h) => [...h.matchAll(/data-no-read="1"[^>]*>/g)].map((m) => { let i = m.index + m[0].length, d = 1, out = ''; const re = /<(\/?)(span|div)[^>]*>|<[^>]*>/g; re.lastIndex = i; let q; while (d && (q = re.exec(h))) { out += h.slice(i, q.index); i = re.lastIndex; if (q[2]) d += q[1] ? -1 : 1; } return out; });
const wordsIn = (h) => lest(h).flatMap((m) => m.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, ' ').replace(/[«».,!?:;…–()"/_]/g, ' ').split(/\s+/)).filter((w) => /[a-zæøå]/i.test(w));
/** the words of this page whose spelling comes later: one of each family, in the order of the page */
function nye(h, stage) { const out = []; for (const w of wordsIn(h)) { const q = w.toLowerCase(), n = NYE[q] || (NYE[w] || 0); if (n <= stage) continue; if (out.some((x) => { const a = x.toLowerCase(); return a === q || (q.startsWith(a) && q.length - a.length < 4) || (a.startsWith(q) && a.length - q.length < 4); })) { const i = out.findIndex((x) => x.toLowerCase().startsWith(q) && x.length > q.length); if (i >= 0) out[i] = q; continue; } out.push(NYE[w] && w !== q && !NYE[q] ? w : q); } return out; }
function sammen(list) { if (!list.length) return ''; if (list.length <= 6 && list.join('').length < 37) return X.together(list); X.page().together.push(...list); return X.cream(`<div class="no-p" data-dk-box data-c3-fit="1" style="width:${W - 30}px;font-size:17px;line-height:23px"><span style="font-size:15px;font-weight:700">Les disse sammen først:</span> ${list.map((w) => `<span data-no-together="${esc(w)}" style="font-weight:800;margin-left:9px;white-space:nowrap">${esc(w)}</span>`).join(' ')}</div>`, W, (list.join('').length + list.length * 2.4 > 92 ? 80 : 56), 'padding:0 14px;'); }
const builder = (PAGES) => (id, args, ctx) => {
  const M = PAGES[id]; if (!M) throw new Error('no page ' + id);
  Z.t = args.tett === undefined ? (TETT[id] || [0, 0, 0])[args.difficulty - 1] || 0 : args.tett;
  const fn = (a, rng) => { const h = M.fn(a, rng); return (M.stage < 17 && !M.noFrame ? sammen(nye(h, M.stage)) : '') + h; };
  const r = X.buildPage(M.mode, { sign: true, hj: 4, ...M, fn, root: { minH: 690, ...(M.root || {}) } }, args, ctx, {});
  r.bodyHtml = r.bodyHtml.replace('data-lc-band="G1"', 'data-lc-band="G2"');
  /* the key: «Safta er god nå (mellom linjene)», and a point between answers that end with a full stop */
  for (const p of r.extraPages || []) p.bodyHtml = p.bodyHtml.replace(/\.?, (på linja|mellom linjene)(?=[,\s<·])/g, ' ($1)').replace(/([.!?…]), /g, '$1 · ');
  return r;
};
module.exports = { ...D, X, start, Z, P, pc, ppick, third, fourth, step, fri, gaa, RM, merk, pen, bryt, tekst, spm, spm2, bank, hode, kolonner, velg, hull, hullskriv, skriv, farge, rett, skrivsetn, valg, runder, nummer, felt, linje, huskeliste, nye, sammen, wordsIn, builder };
