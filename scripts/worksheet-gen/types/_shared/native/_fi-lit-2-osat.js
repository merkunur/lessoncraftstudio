/**
 * _fi-lit-2-osat.js: small page parts of the Finnish 2. luokka literacy pages (Batch fi-lit-2, Daily Teaching System, 2026-12-24),
 * after _no-lit-1-deler.js and _no-lit-2-deler.js: pictures, choices, texts that break by sentence, gaps, sorting columns, writing lines.
 */
'use strict';
const X0 = require('./_fi-lit-2-kit.js');
const { W, T, esc } = X0, H2 = (W - 10) / 2;
/** how tight a page is set (0 to 4): a long text or an extra frame takes its room from the line heights; measured per page and level */
let TETT = {}; try { TETT = require('./_fi-lit-2-tiiviys.js'); } catch (e) { TETT = {}; }
const Z = { t: 0 }, hh = (h) => Math.max(Math.min(h, 45), Math.round(h - Z.t * 2.5));
/** the kit with writing lines and drawing places that follow the tightness */
const X = { ...X0, lines: (n, o = {}) => X0.lines(n, { ...o, h: hh(o.h || 46) }), word1: (s, o = {}) => X0.word1(s, { ...o, h: hh(o.h || 46) }), draw: (lab, m = 90) => X0.draw(lab, Math.max(70, Math.round(m - Z.t * 16))), grid: (c, n, g = 8) => X0.grid(c, n, Math.max(4, g - Z.t)) };
const start = (s, o = {}) => X.word1(s, { h: o.h || 52, w: o.w });
const P = require('../../../data/literacy/fi-lit-2-kuvat.js');
const third = (W - 16) / 3, fourth = (W - 24) / 4;

const pc = (w, sz = 56) => (P[w] ? X.fig(P[w].p, sz) : X.fig(w, sz));
const ppick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos), sz = o.sz || 52, nm = (w) => (o.name && o.name[w]) || w; return X.pick(q.opts.map((w) => ({ html: pc(w, sz), text: nm(w) })), q.right, { h: sz + 10, minW: sz + 22, pad: 2, gap: 10, cls: 'no-pos', ...o }); };

const rowCard = (i, inner, h, w = W, style = '') => X.card(X.row((i === null ? '' : X.rowNum(i)) + inner, 12, 'width:100%;' + style), w, h, 'padding:0 12px;');
const svgBox = (svg, w, h, attrs = '') => `<div data-dk-box${attrs} style="line-height:0;flex-shrink:0;width:${w}px;height:${h}px;overflow:hidden">${svg}</div>`;
const wpick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos); return X.pick(q.opts, q.right, { fs: 20, h: 36, minW: 60, pad: 9, gap: 8, ...o }); };
/** a text to read: one line per sentence, a picture beside it; numbers = the lines carry their number */
function textCard(lines, o = {}) {
  const fs = o.fs || 20, lh = o.lh || Math.round(fs * 1.45), sz = o.sz === undefined ? 96 : o.sz, hT = (o.t ? 34 : 0), h = lines.length * lh + hT + 20, inW = W - 36 - (o.p ? sz + 14 : 0);
  const body = X.col((o.t ? `<span class="no-t" data-dk-box${o.read === false ? '' : ' data-no-read="1"'} data-no-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(o.t)}</span>` : '') + lines.map((s, i) => X.row((o.numbers ? `<span class="no-t" data-dk-box style="font-size:15px;line-height:${lh}px;color:${T.teal};width:18px">${i + 1}</span>` : '') + X.t(s, fs, { read: o.read, style: `line-height:${lh}px` }), 8)).join(''), 0, `width:${inW}px`);
  return X.cream(X.row(body + (o.p ? pc(o.p, sz) : ''), 14), W, h, 'padding:0 18px;', ' data-no-text="1"');
}
/** questions with options under them; items = [question, right, wrong…] */
function quiz(rng, items, o = {}) {
  const pos = X.positions(rng, items.length, Math.min(o.n || 3, items[0].length - 1));
  return X.col(items.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], o.qs || 19), 10) + `<div style="padding-left:28px">${wpick(rng, q[1], q.slice(2, o.n ? 1 + o.n : 4), Math.min(pos[i], (o.n || 3) - 1), { fs: o.fs || 18, h: o.oh || 34, calc: (o.calc || 'tekst') + ':' + (q.src || i) })}</div>`, 5), W, o.h || 82, 'padding:0 12px;')).join(''), o.gap || 6);
}
const ring = (s = 30) => `<span data-dk-box data-lc-open="1" style="display:block;flex-shrink:0;width:${s}px;height:${s}px;border:2.5px solid ${T.teal};border-radius:50%;box-sizing:border-box;background:#FFFFFF"></span>`;
/** circles to colour after practising */
const again = (n, label) => X.row(X.small(label) + Array.from({ length: n }, () => ring()).join(''), 12);
const tick = `<svg width="22" height="22" viewBox="0 0 22 22" style="display:block"><path d="M4 12 L9 17 L18 5" fill="none" stroke="${T.teal}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cross = `<svg width="22" height="22" viewBox="0 0 22 22" style="display:block"><path d="M5 5 L17 17 M17 5 L5 17" fill="none" stroke="${T.coral}" stroke-width="3.4" stroke-linecap="round"/></svg>`;
/** yes or no, as a tick and a cross */
const kylläEi = (ok, o = {}) => X.pick([{ html: tick, text: 'kyllä' }, { html: cross, text: 'ei' }], ok ? 0 : 1, { h: 36, minW: 48, pad: 4, gap: 10, ...o });
const kylläEiSana = (ok, o = {}) => X.pick(['kyllä', 'ei'], ok ? 0 : 1, { h: 34, minW: 56, fs: 18, gap: 10, ...o });
const face = (m, s = 40) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" data-lc-open="1"><circle cx="20" cy="20" r="17" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><circle cx="14" cy="16" r="2.2" fill="${T.ink}"/><circle cx="26" cy="16" r="2.2" fill="${T.ink}"/><path d="${['M12 24 Q20 33 28 24', 'M12 26 H28', 'M12 29 Q20 21 28 29'][m]}" fill="none" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const mix = (rng, list) => rng.shuffle(list.slice());
const arrow = `<span class="no-t" data-dk-box style="font-size:26px;line-height:30px;color:${T.teal}">→</span>`;
/** a numbered list of small circles with a label to colour: «Näin teen» */
const sjekk = (labels, h = 50) => X.cream(X.row(labels.map((s) => X.row(ring(26) + X.small(s), 6)).join(''), 14, 'width:100%;justify-content:space-between'), W, h, 'padding:0 14px;');
/** n picture cards with a box under them for the number of the order; order = the right numbers */
function ordne(rng, cards, o = {}) {
  const n = cards.length, w = Math.floor((W - (n - 1) * 8) / n), sz = o.sz || Math.min(w - 20, 120); let idx; const all = cards.map((_, i) => i);
  for (let k = 0; k < 60; k++) { idx = rng.shuffle(all.slice()); if (idx.some((x, i) => x !== i) && idx[0] !== (n === 3 ? -1 : 0) && idx.some((x, i) => x !== n - 1 - i)) break; }
  return X.row(idx.map((k) => X.card(X.col((o.html ? o.html(cards[k], sz, k) : pc(cards[k], sz)) + X.ans(k + 1, { w: 42, h: 38, calc: `${o.calc || 'rekke'}:${k + 1}` }), 6, 'align-items:center'), w, sz + (o.extra || 0) + 62, 'justify-content:center;')).join(''), 8);
}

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
const ordI = (x) => JSON.stringify(x).toLowerCase().split(/[^a-zäöåšž-]+/).filter(Boolean);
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
const spm = (rng, q, o = {}) => quiz(rng, q, { fs: 17, qs: 18, h: 74, oh: 32, n: Math.min(3, q[0].length - 1), ...o, gap: Math.max(3, (o.gap || 6) - Z.t) });
/** two columns of small questions */
function spm2(rng, items, o = {}) {
  const n = o.n || 3, pos = X.positions(rng, items.length, n);
  return X.grid(items.map((q, i) => X.card(X.col(X.row(X.num(i) + X.p(q[0], H2 - 58, o.qs || 17, { lh: 22 }), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], q.slice(2, 1 + n), pos[i], { fs: o.fs || 16, h: 32, pad: 9, gap: 6, vertical: o.vertical, wrap: !o.vertical, calc: (o.calc || 'spm') + ':' + q[0] })}</div>`, 6), H2, o.h || (o.vertical ? 34 + n * 38 + 12 : 92), 'padding:4px 12px;')), 2, 8);
}

/**
 * closed questions in the form their options need: short options beside each other in two columns, middle ones under one another in two
 * columns, whole sentences under one another over the full width. items = [question, right, wrong, wrong]
 */
function kys(rng, items, o = {}) {
  const n = o.n || Math.min(3, items[0].length - 1), opts = items.map((q) => q.slice(1, 1 + n)), longest = Math.max(...opts.flat().map((x) => x.length)), sum = Math.max(...opts.map((l) => l.join('').length + 5 * n));
  if ((o.wide || longest > 33) && sum <= 72) { const pos = X.positions(rng, items.length, n); return X.col(items.map((q, i) => X.card(X.col(X.row(X.num(i) + X.p(q[0], W - 70, o.qs || 18, { lh: 23 }), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], q.slice(2, 1 + n), pos[i], { fs: 15, h: 31, pad: 9, gap: 6, cls: 'no-pos', calc: (o.calc || 'spm') + ':' + q[0] })}</div>`, 5), W, 72, 'padding:4px 12px;')).join(''), Math.max(4, 7 - Z.t)); }
  if (longest > 33 || o.wide) { const pos = X.positions(rng, items.length, n); return X.col(items.map((q, i) => X.card(X.col(X.row(X.num(i) + X.p(q[0], W - 70, o.qs || 18, { lh: 23 }), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], q.slice(2, 1 + n), pos[i], { fs: 16, h: 31, pad: 10, gap: 4, vertical: true, cls: 'no-pos', calc: (o.calc || 'spm') + ':' + q[0] })}</div>`, 4), W, 34 + n * 35 + 8, 'padding:4px 12px;')).join(''), Math.max(4, 7 - Z.t)); }
  const flat = sum <= 33 && !o.vertical; return spm2(rng, items, { n, fs: flat ? 16 : 15, vertical: !flat, h: flat ? 84 : 30 + n * 37 + 8, calc: o.calc });
}
/** true or not: a statement and the two words to circle. items = [sentence, true?] */
const oikein = (rng, items, o = {}) => items.map(([s, r], i) => rowCard(i, `<div style="width:${o.w || 420}px;margin-right:auto">${X.p(s, o.w || 420, o.fs || 18, { lh: 23 })}</div>` + (!o.sanat || o.sanat[0] === 'oikein' ? X.ans(r ? 'O' : 'V', { w: 52, h: 36, calc: (o.calc || 'oikein') + ':' + s }) : X.pick(o.sanat, r ? 0 : 1, { fs: 17, h: 34, gap: 8, calc: (o.calc || 'oikein') + ':' + s })), o.h || 46)).join('');
/** what belongs to which: the child writes the number of the right card; left = labels with a number, right = the entries in a mixed order */
function parit(rng, pairs, o = {}) {
  let idx; for (let k = 0; k < 60; k++) { idx = mix(rng, pairs.map((_, i) => i)); if (idx.filter((x, i) => x === i).length <= (pairs.length > 3 ? 1 : 0) || pairs.length < 3) break; }
  if (pairs.length === 3) idx = (X.page().v + X.page().sec) % 2 ? [1, 2, 0] : [2, 0, 1];   // three rows have two mixed orders: they take turns
  const lw = o.lw || 200, rw = W - lw - 14, h = o.h || 46;
  return X.row(X.col(pairs.map(([a], i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:19px;line-height:24px;color:${T.teal};width:16px">${i + 1}</span>` + (o.kuva ? pc(o.kuva(pairs[i]), h - 10) : X.p(a, lw - 50, o.fs || 18, { lh: 21 })), 10), lw, h, 'padding:0 10px;')).join(''), 6)
    + X.col(idx.map((k) => X.card(X.row(X.ans(k + 1, { w: 38, h: 34, calc: `${o.calc || 'parit'}:${pairs[k][1]}` }) + X.p(pairs[k][1], rw - 78, o.fs2 || 17, { lh: 21 }), 12), rw, h, 'padding:0 10px;')).join(''), 6), 14, 'align-items:flex-start');
}

/* ---------------------------------------------------------------- words */
/** a strip of words */
const bank = (list, o = {}) => X.cream(list.map((w) => X.t(w, o.fs || 20, { read: o.read })).join(''), o.w || W, o.h || 44, 'justify-content:space-around;padding:0 10px;');
/** a heading over a column */
const hode = (s, w, o = {}) => X.cream(o.html || X.t(s, o.fs || 20, { read: o.read, style: `color:${T.teal}` }), w, o.h || 42, 'justify-content:center;');
/** columns to sort words into, with empty lines; heads = [label, words that belong there]; html = a head drawn otherwise */
function kolonner(heads, n, o = {}) {
  const k = heads.length, w = Math.floor((W - (k - 1) * 10) / k), hh = o.h || 48;
  return X.row(heads.map(([lab, words, html], i) => { X.pushKey(`${X.page().sec}${'abc'[i]}`, `${lab}: ${words.join(', ')}`);  { const y = X.page().keys; y[y.length - 1][2] = ''; } return `<div data-no-kol="${esc(lab)}" data-no-kol-ord="${esc(words.join('|'))}">` + X.col(hode(lab, w, { html, read: o.read }) + X.lines(n, { w, h: hh }), 4) + '</div>'; }).join(''), 10, 'align-items:flex-start');
}
/** picture cards with two or three spellings to choose from, a line under them when write is set. items = [word, right, wrongs, picture] */
function velg(rng, items, o = {}) {
  const cols = o.cols || 2, w = Math.floor((W - (cols - 1) * 10) / cols), n = items[0][2].length + 1, pos = X.positions(rng, items.length, n);
  X.names(items.map((x) => x[0]));
  return X.grid(items.map(([wd, r, x, pic], i) => { const ch = wpick(rng, r, x, pos[i], { fs: o.fs || 21, h: 38, minW: 58, pad: 9, gap: 8, read: o.read === undefined ? false : o.read, calc: `${o.calc || 'staves'}:${wd}` }), ln = o.write ? X.lines(1, { w: w - 26 - (o.side ? o.sz + 12 : 0), h: o.lh || 48, write: o.writeWord ? o.writeWord(wd) : wd }) : '';
    return X.card(cols > 2 ? X.col(pc(pic || wd, o.sz || 64) + ch + ln, 5, 'align-items:center') : X.row(pc(pic || wd, o.sz || 64) + X.col(ch + ln, 4), 12), w, o.h || 84, `padding:0 12px;${cols > 2 ? 'justify-content:center;' : ''}`); }), cols, 8);
}
/** sentences with a gap and the options beside it. items = [sentence with _, right, wrongs] */
function hull(rng, items, o = {}) {
  const n = items[0][2].length + 1, pos = X.positions(rng, items.length, n), sw = o.w || 380;
  return items.map(([s, r, x], i) => rowCard(i, `<div style="width:${sw}px;margin-right:auto">${X.p(s.replace('_', '____'), sw, o.fs || 19, { lh: 24 })}</div>` + wpick(rng, r, x, pos[i], { fs: o.ofs || 19, h: 36, minW: o.minW || 60, pad: 9, gap: 8, calc: `${o.calc || 'hull'}:${s}` }), o.h || 52, W, 'justify-content:space-between')).join('');
}
/** sentences with a gap; the child writes the word on a line at the end of the row. pre/after = the line stands inside the sentence */
function hullskriv(items, o = {}) {
  const lw = o.lw || 170;
  return items.map(([s, r], i) => rowCard(i, `<div style="width:${W - 36 - 34 - lw - 14}px;margin-right:auto">${X.p(s.replace('_', '____'), W - 36 - 34 - lw - 14, o.fs || 19, { lh: 24 })}</div>` + X.open(r, X.lines(1, { w: lw, h: o.lh || 46, write: r }), `${o.calc || 'hull'}:${s}`), o.h || 54, W, 'justify-content:space-between')).join('');
}
/** picture + empty line, the child writes the word. items = words, or [word to write, picture] */
const skriv = (items, o = {}) => { const cols = o.cols || 2, w = Math.floor((W - (cols - 1) * 10) / cols), sz = o.sz || 60, L = items.map((x) => (Array.isArray(x) ? x : [x, x])); X.names(L.map((x) => x[0])); return X.grid(L.map(([r, pic]) => X.card(X.row(pc(pic, sz) + X.open(r, X.lines(1, { w: w - sz - 40, h: o.lh || 50, write: r }), 'skriv:' + r), 12), w, o.h || 74, 'padding:0 12px;')), cols, 8); };
/** words whose letters the child colours. items = [word, letters] */
const farge = (items, o = {}) => { const cols = o.cols || 3, w = Math.floor((W - (cols - 1) * 8) / cols); return X.grid(items.map(([wd, b, pic]) => X.card(X.row((pic ? pc(pic, o.sz || 52) : '') + X.open(`${wd}: ${b}`, X.t(wd, o.fs || 28, { style: 'letter-spacing:3px;color:#8A857C' }), `farge:${wd}`), 10), w, o.h || 66, 'justify-content:center;padding:0 8px;')), cols, 8); };
/** a wrong word to mend: the word, an arrow, a line */
const rett = (items, o = {}) => X.grid(items.map(([bad, good]) => X.card(X.row(`<div style="width:${o.bw || 104}px">${X.t(bad, 21, { read: false, style: 'text-decoration:underline wavy #D9694F 2px;text-underline-offset:5px' })}</div>` + arrow + X.open(good, X.lines(1, { w: H2 - (o.bw || 104) - 74, h: 48, write: good }), 'rett:' + good), 8), H2, o.h || 60, 'padding:0 12px;')), 2, 7);
/** a sentence that wraps, then n lines */
const skrivsetn = (n = 1, h = 54) => X.lines(n, { h, gap: 3 });
/** a card with choices of whole sentences under one another */
const valg = (rng, right, wrongs, pos, o = {}) => X.card((o.q ? X.col(X.t(o.q, 18) + wpick(rng, right, wrongs, pos, { fs: 17, h: 34, vertical: true, gap: 6, cls: 'no-pos', ...o }), 6) : wpick(rng, right, wrongs, pos, { fs: 17, h: 34, vertical: true, gap: 6, cls: 'no-pos', ...o })), o.w || W, (wrongs.length + 1) * 40 + 14 + (o.q ? 28 : 0), 'padding:0 14px;');
const runder = (labels) => X.row(labels.map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:25px;color:${T.teal}">${i + 1}</span>` + X.small(s, third - 104) + ring(32), 10), third, 56, 'padding:0 12px;justify-content:space-between;')).join(''), 8);
/** sentences in a mixed order, a box before each for its number */
function nummer(rng, list, calc, o = {}) { let idx; for (let k = 0; k < 50; k++) { idx = mix(rng, list.map((_, i) => i)); if (idx[0] !== 0 && idx.some((x, i) => x !== list.length - 1 - i)) break; } const c = o.cols || 1, w = (W - (c - 1) * 10) / c; return X.grid(idx.map((k) => X.card(X.row(X.ans(k + 1, { w: 38, h: 34, calc: `${calc}:${k + 1}` }) + X.p(list[k], w - 80, o.fs || 18, { lh: 22 }), 12), w, o.h || 46, 'padding:0 10px;')), c, 6); }
const felt = (lab, w, h) => `<div data-lc-open="1" style="display:flex">${X.K.drawBox(w, h, lab)}</div>`;
/** a label with a writing line after it */
const linje = (lab, o = {}) => { const lw = o.lw || 150, w = o.w || W; return X.row(`<div style="width:${lw}px">${X.p(lab, lw, o.fs || 18, { lh: 22 })}</div>` + X.lines(1, { w: w - lw - 10, h: o.h || 52 }), 10); };
/** a small list to tick when it is done */
const huskeliste = (list, o = {}) => { const c = o.cols || 2, w = (W - (c - 1) * 8) / c; return X.grid(list.map((s) => X.cream(X.row(`<span data-dk-box data-lc-open="1" style="display:block;flex-shrink:0;width:24px;height:24px;border:2.5px solid ${T.ink};border-radius:6px;background:#FFFFFF;box-sizing:border-box"></span>` + X.p(s, w - 68, 16, { lh: 20 }), 10), w, o.h || 46, 'padding:0 12px;')), c, 6); };

/* ---------------------------------------------------------------- the page */

/* ---------------------------------------------------------------- the page */
const builder = (PAGES) => (id, args, ctx) => {
  const M = PAGES[id]; if (!M) throw new Error('no page ' + id);
  Z.t = args.tett === undefined ? (TETT[id] || [0, 0, 0])[args.difficulty - 1] || 0 : args.tett;
  const r = X.buildPage(M.mode, { sign: true, stage: 17, ...M, root: { minH: 690, ...(M.root || {}) } }, args, ctx, {});
  for (const p of r.extraPages || []) p.bodyHtml = p.bodyHtml.replace(/([.!?…]”?), /g, '$1 · ');
  return r;
};
module.exports = { X, W, T, esc, H2, third, fourth, start, Z, P, pc, ppick, rowCard, svgBox, wpick, textCard, quiz, ring, again, tick, cross, kylläEi, kylläEiSana, face, mix, arrow, sjekk, ordne, step, fri, gaa, RM, merk, pen, bryt, tekst, spm, spm2, kys, oikein, parit, bank, hode, kolonner, velg, hull, hullskriv, skriv, farge, rett, skrivsetn, valg, runder, nummer, felt, linje, huskeliste, builder };
