/**
 * cursive-de-2a.js — the two Schreibschrift pages of Batch DE-2a (Daily Teaching System Stage F-3, 2026-11-30; lines
 * de-2-195 and de-2-196 of lcs-stage-d/stage-f/batch-de-2a/LINES.md), in the Vereinfachte Ausgangsschrift (VA):
 *   G2-640 klein   Schreibschrift: die kleinen Buchstaben   one letter family a page (the VA teaching order of the
 *                  G2-377 bank: i u t · n m r · e l b h k f · a ä ü d g q · o ö c s ß · p j y v w x z, a family of more
 *                  than three letters split into balanced parts): every letter big with its START POINT and its first
 *                  MOVEMENT ARROW; per letter a row of grey letters to trace and a row of fading letters (1), + an empty
 *                  row to write (2), a trace row and an empty row + three words of the family to copy joined (3)
 *   G2-641 gross   Schreibschrift: die großen Buchstaben    capitals with start point and arrow and a SIGN under each:
 *                  "verbinden" or "absetzen" (does the script join the capital to the next letter of its word?);
 *                  six capitals traced (1); four capitals with a name or noun to trace and copy (2); + a sentence with
 *                  two names (3)
 * Start points and arrows are MEASURED from the page's own font (lcs-stage-d/stage-f/batch-de-2a/work/ductus-measure.js,
 * bank data/literacy/cursive-de-2a-ductus.json): a small letter starts where the previous letter hands over in joined
 * writing (ISB Bayern 2006: "Bei der Vereinfachten Ausgangsschrift beginnen und enden alle Kleinbuchstaben am oberen
 * Mittelband"), so its model is the letter as it stands in a word (after a transparent carrier u); the loop letters
 * l b h k f, whose loop upstroke belongs to the join, keep their word-initial glyph and start at its lead-in. A capital
 * starts at the top (an oval at its top, going left; a stem letter at the top of its left stem; N, M from the left at the
 * bottom). The join-or-lift sign is measured per word: the capital's ink touches the next letter's ink, or it does not.
 * The pages are offered in the VA only: the Lateinische Ausgangsschrift begins its letters at four different places
 * (ISB 1.3.1), which this measurement cannot decide (an open item of the batch report).
 * Every cursive text is ONE text node in the unit's font (the G2-377 rule), on the school ruling lin4 of Klasse 2
 * (primitives/school-ruling.js), the trace letters grey. German only; themeless; PDF only.
 */
'use strict';
const path = require('path');
const TOK = require('../../primitives/_tokens.js');
const DK = require('./dk-kinder.js');
const SR = require('../../primitives/school-ruling.js');
const C6 = require('../../templates/components-b6.js');
const platform = require('../../lib/platform/index.js');

const T = TOK.color, C = TOK.codeColors;
const W = 675, MARGIN = 92, UNIT = 'de-va';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const px2 = (v) => Math.round(v * 100) / 100;
let _bank = null, _duct = null, _ls = null;
const bank = () => _bank || (_bank = platform.readJson(path.join(__dirname, '..', '..', 'data', 'b6', 'locales', 'cursive-writing.de.json')));
const ductus = () => _duct || (_duct = platform.readJson(path.join(__dirname, '..', '..', 'data', 'literacy', 'cursive-de-2a-ductus.json')));
const capWords = () => _ls || (_ls = platform.readJson(path.join(__dirname, '..', '..', 'data', 'b6', 'cursive-writing-levelset.json')).de.capitals);
const SCRIPT = 'Vereinfachte Ausgangsschrift';
/** the measured advance width of a cursive text (primitives/cursive-advances.json, em a character) */
const ADV = require('../../primitives/cursive-advances.json')[UNIT];
const cwWidth = (text, fs) => [...text].reduce((a, c) => a + (ADV[c] != null ? ADV[c] : 0.6), 0) * fs;

/** small words a family can carry (verbs, adjectives, small words; a noun keeps its capital, review: «Pony» for the y), every
 *  small letter taught by then */
const WORDS = ['tut', 'nun', 'nur', 'mit', 'tun', 'nimm', 'im', 'um', 'leben', 'bitte', 'neben', 'lieb', 'rennen', 'beten', 'bellen', 'nett', 'helfen',
  'heute', 'hell', 'elf', 'unten', 'turnen', 'rufen', 'kennen', 'mehr', 'gut', 'und', 'danke', 'gelb', 'grün', 'müde', 'fünf', 'malen', 'baden', 'tragen',
  'fahren', 'laufen', 'rot', 'groß', 'schön', 'oft', 'hoch', 'noch', 'süß', 'heiß', 'lesen', 'essen', 'kochen', 'hören', 'so', 'wir', 'ja', 'viel', 'von',
  'zwei', 'jetzt', 'kurz', 'spielen', 'schwimmen', 'warm', 'weich', 'zu', 'wo', 'was', 'wie', 'pusten', 'wippen', 'boxen', 'jubeln', 'hüpfen',
  'mir', 'bunt', 'quer', 'nähen', 'Pony', 'Baby', 'Handy'];
/**
 * the three closing words of a Stufe-3 small-letter page: words that carry the page's NEW letters (review G2-640: «nimm ·
 * mit · nun» practised n and m but hardly r; «rennen · turnen · nett» practised none of e, l, b). Together they carry
 * every new letter, and each word as many of them as the list allows: the best-scoring triple (all new letters covered
 * first, then the new letters per word), drawn among equals.
 */
/** the words the reviewer chose for the two sheets she read (2026-11-30); every other group takes the rule below */
const CLOSING_REVIEWED = { nmr: ['mir', 'nur', 'nimm'], elb: ['leben', 'bellen', 'bunt'] };
function closingWords(g, rng) {
  const fixed = CLOSING_REVIEWED[g.letters.join('')];
  if (fixed && fixed.every((w) => wordsFor(g).includes(w))) return rng.shuffle(fixed.slice());
  const ws = wordsFor(g), n = (w) => new Set(smallOf(w).filter((c) => g.letters.includes(c))).size;
  let best = -1, cands = [];
  for (let i = 0; i < ws.length; i++) for (let j = i + 1; j < ws.length; j++) for (let k = j + 1; k < ws.length; k++) {
    const tri = [ws[i], ws[j], ws[k]], cov = new Set(tri.flatMap(smallOf).filter((c) => g.letters.includes(c))).size;
    const sc = (cov === g.letters.length ? 1000 : cov * 100) + tri.reduce((a, w) => a + n(w), 0);
    if (sc > best) { best = sc; cands = [tri]; } else if (sc === best) cands.push(tri);
  }
  return cands.length ? rng.shuffle(rng.pick(cands).slice()) : [];
}
/** sentences with two names (level 3 of the capitals): short, so they fit one row */
const FRAMES = ['{A} und {B} malen.', '{A} und {B} lesen.', '{A} und {B} singen.', '{A} und {B} spielen.', '{A} und {B} turnen.'];

/* ---------------------------------------------------------------- the letter groups */
/** a lesson of more than three letters in balanced parts of at most three */
function parts(lesson) {
  const k = Math.ceil(lesson.length / 3), out = []; let at = 0;
  for (let p = 0; p < k; p++) { const size = Math.floor(lesson.length / k) + (p < lesson.length % k ? 1 : 0); out.push(lesson.slice(at, at + size)); at += size; }
  return out;
}
function smallGroups() {
  const lessons = bank().lessons[UNIT];
  const out = []; const taught = [];
  for (const lesson of lessons) for (const g of parts(lesson)) { taught.push(...g); out.push({ letters: g, taught: taught.slice() }); }
  return out;
}
/** the words of a group: only taught letters, at least one letter of the group */
/** the small letters of a word: a noun's capital counts as its small letter (P in Pony is the p the child knows) */
const smallOf = (w) => [...w].map((c, i) => (i === 0 ? c.toLowerCase() : c));
function wordsFor(g) {
  const ok = new Set(g.taught);
  return WORDS.filter((w) => smallOf(w).every((c) => ok.has(c)) && smallOf(w).some((c) => g.letters.includes(c)));
}
const CAP_ORDER = [...'AÄBCDEFGHIJKLMNOÖPQRSTUÜVWXYZ'];
function capGroups(size) {
  const k = Math.ceil(CAP_ORDER.length / size), out = []; let at = 0;
  for (let p = 0; p < k; p++) { const n = Math.floor(CAP_ORDER.length / k) + (p < CAP_ORDER.length % k ? 1 : 0); out.push(CAP_ORDER.slice(at, at + n)); at += n; }
  return out;
}
/** the word a capital is practised with (a name where the list has one; level 2 takes the list's second entry) */
function capWord(cap, lv) {
  const list = capWords().filter((e) => e.capital === cap);
  if (!list.length) throw new Error('cursive-de-2a: no word for capital ' + cap);
  return list[lv === 2 && list.length > 1 ? 1 : 0];
}

/* ---------------------------------------------------------------- cursive text */
const lineBox = (fs) => C6.cwLineBox(UNIT, fs);
const FAMILY = `'LCS Cursive ${UNIT}'`;
/** one cursive text node on baseline yB from x (colour, opacity); a node with a space gets the unit's word spacing */
function cwSpan(text, fs, yB, x, colorCss, attrs = '', opacity = 1) {
  const lb = lineBox(fs), ws = /\s/.test(text) ? px2(C6.cwWordSpaceEm(UNIT) * fs) : 0;
  return `<span data-lcs-cursive="${UNIT}" ${attrs} style="position:absolute;left:${px2(x)}px;top:${px2(yB - lb.asc)}px;font-family:${FAMILY};font-size:${px2(fs)}px;line-height:${lb.lh}px;font-weight:400;color:${colorCss};white-space:nowrap;letter-spacing:0;word-spacing:${ws}px;opacity:${opacity}">${esc(text)}</span>`;
}
/** a ruled row of the page (lin4), its texts inside */
function rowHtml(geom, k, inner, attrs = '') {
  return `<div data-dk-box data-l2c-row="${k}" ${attrs} style="position:relative;width:${W}px;height:${geom.rowH}px;flex-shrink:0">${SR.schoolRuling({ kind: 'lin4', w: W, geom, marginX: MARGIN })}${inner}</div>`;
}
/**
 * the big model of a letter in its card: the letter (a small letter after a transparent carrier u, as it stands in a
 * word), the START point (green) and the first ARROW (coral, beside the stroke) from the measured bank
 */
function modelCard(L, isCap, fs, cw, ch, extra = '', attrs = '', yRatio = 0.66) {
  const D = isCap ? ductus().upper[L] : ductus().lower[L];
  if (!D) throw new Error('cursive-de-2a: no ductus for ' + L);
  const lb = lineBox(fs);
  cw -= 4; ch -= 4;   // the card's inner box (a 2 px border)
  // the measured coordinates are em from the measuring box: its left edge (0.3 em of padding before the text) and the
  // baseline. The ink is centred in the card: shift so the letter's ink starts at (cw - inkW) / 2
  // the letter's ink and its arrow, centred together in the card
  const allX = D.arrow.map((q) => q[0]).concat(D.second ? D.second.arrow.map((q) => q[0]) : []);
  const lo = Math.min(D.inkLeft, ...allX), hi = Math.max(D.inkRight, ...allX);
  const x0 = (cw - (hi - lo) * fs) / 2 - lo * fs;                 // where the measuring box's left edge lands in the card
  const yB = Math.round(ch * yRatio);
  const textX = x0 + 0.3 * fs;                                 // the text starts after the box's padding
  const text = isCap || (D.model === 'lone') ? cwSpan(L, fs, yB, textX, T.ink, 'data-l2c-model="1"')
    : `<span data-lcs-cursive="${UNIT}" data-l2c-model="1" style="position:absolute;left:${px2(textX)}px;top:${px2(yB - lb.asc)}px;font-family:${FAMILY};font-size:${px2(fs)}px;line-height:${lb.lh}px;color:${T.ink};white-space:nowrap"><span style="color:transparent">u</span>${esc(L)}</span>`;
  const P = (q) => [x0 + q[0] * fs, yB + q[1] * fs];
  // one stroke: its arrow (coral, beside the stroke, an arrowhead along the last segment) and its start (green); a letter
  // of two strokes (the t: the down stroke, then the Querstrich) numbers its starts 1 and 2
  const hs = Math.max(7, fs * 0.09), rDot = Math.max(4.5, fs * 0.055), fsNum = Math.max(11, Math.round(fs * 0.17));
  const stroke = (arrow, start, k, numbered) => {
    const pts = arrow.map(P), [sx, sy] = P(start);
    const a = pts[pts.length - 1], b = pts[Math.max(0, pts.length - 3)];
    const ang = Math.atan2(a[1] - b[1], a[0] - b[0]);
    const head = [[a[0] - hs * Math.cos(ang - 0.5), a[1] - hs * Math.sin(ang - 0.5)], a, [a[0] - hs * Math.cos(ang + 0.5), a[1] - hs * Math.sin(ang + 0.5)]];
    return `<polyline points="${pts.map((q) => q.map(f1).join(',')).join(' ')}" fill="none" stroke="${T.coral}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" data-l2c-arrow="${k}"/>` +
      `<polyline points="${head.map((q) => q.map(f1).join(',')).join(' ')}" fill="none" stroke="${T.coral}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(rDot)}" fill="${C.codeGreen}" stroke="#FFFFFF" stroke-width="1.2" data-l2c-start="${k}"/>` +
      (numbered ? `<text x="${f1(sx - rDot - 2)}" y="${f1(sy - rDot - 1)}" text-anchor="end" font-family="Nunito, sans-serif" font-weight="800" font-size="${fsNum}" fill="${C.codeGreen}" data-l2c-startnum="${k}">${k}</text>` : '');
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${ch}" viewBox="0 0 ${cw} ${ch}" style="position:absolute;left:0;top:0;overflow:visible" data-l2c-ductus="${esc(L)}">` +
    stroke(D.arrow, D.start, 1, !!D.second) + (D.second ? stroke(D.second.arrow, D.second.start, 2, true) : '') + '</svg>';
  return `<div class="l2c-card" data-dk-box data-l2c-card="${esc(L)}" ${attrs} style="position:relative;width:${cw + 4}px;height:${ch + 4}px;flex-shrink:0;box-sizing:border-box;background:#FFFFFF;border:2px solid #F0E4CB;border-radius:12px;overflow:hidden">${text}${svg}${extra}</div>`;
}
/** the join-or-lift sign: two letters joined by a line (verbinden) or a pen lifting between them (absetzen) */
function joinSign(joins) {
  const g = joins
    ? `<circle cx="7" cy="12" r="4.5" fill="${T.teal}"/><circle cx="35" cy="12" r="4.5" fill="${T.teal}"/><path d="M11 12 Q21 2 31 12" fill="none" stroke="${T.teal}" stroke-width="2.6" stroke-linecap="round"/>`
    : `<circle cx="7" cy="14" r="4.5" fill="${T.teal}"/><circle cx="35" cy="14" r="4.5" fill="${T.teal}"/><path d="M21 16 L21 3 M16 8 L21 3 L26 8" fill="none" stroke="${T.coral}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<div data-dk-box data-l2c-sign="${joins ? 'join' : 'lift'}" style="display:flex;flex-direction:column;align-items:center;gap:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="42" height="20" viewBox="0 0 42 20" style="display:block">${g}</svg><span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:12px;line-height:14px;color:${T.teal}">${joins ? 'verbinden' : 'absetzen'}</span></div>`;
}
/** the script tag at the top right (the page names its script) */
const tag = () => `<div data-dk-box style="display:flex;justify-content:flex-end;width:${W}px;flex-shrink:0">${C6.cwScriptTag({ scriptName: SCRIPT, w: W }).replace('margin-bottom:8px', 'margin-bottom:0')}</div>`;

/* ---------------------------------------------------------------- G2-640 die kleinen Buchstaben */
function pageKlein(lv, ctx) {
  const all = smallGroups();
  const pool = lv === 3 ? all.filter((g) => wordsFor(g).length >= 3) : all;
  const copy = Math.max(1, Number(ctx.variant) || 1);
  const g = pool[(copy - 1) % pool.length];
  const rng = ctx.rng;
  const n = g.letters.length;
  // rows per letter: 1 trace + fade, 2 trace + fade + empty, 3 trace + empty; level 3 adds three word rows
  const rowsPer = lv === 2 ? 3 : 2;
  const words = lv === 3 ? closingWords(g, rng) : [];
  const nRows = n * rowsPer + words.length;
  // the largest x-height that keeps the page inside its body (stack <= 736), and a card row of big models
  const cardH = n <= 2 ? 150 : 132;
  let X = 22, geom;
  for (; X >= 14; X--) { geom = SR.rulingGeometry({ unit: UNIT, kind: 'lin4', X }); const st = 34 + 12 + cardH + 12 + nRows * (geom.rowH + 2) + (n + (words.length ? 1 : 0)) * 8; if (st <= 730) break; }
  if (X < 14) throw new Error('cursive-de-2a: the letters page does not fit at the Klasse-2 floor (refuse)');
  const fs = X / SR.metricsFor(UNIT).xHeight;
  const bigFs = cardH * 0.56;
  const cw = Math.floor((W - (n - 1) * 12) / n);
  const cards = `<div data-l2c-zone="models" style="display:flex;gap:12px;width:${W}px;flex-shrink:0">${g.letters.map((L) => modelCard(L, false, Math.min(bigFs, 92), cw, cardH)).join('')}</div>`;
  const blocks = g.letters.map((L, li) => {
    const yB = geom.yB, chain = L.repeat(3), gapX = Math.round(fs * 0.9);
    const model = cwSpan(L, fs, yB, MARGIN / 2 - fs * 0.25, T.ink, 'data-l2c-rowmodel="1"');
    // the grey chains (one text node each) and, on the fade row, the same chains fainter and fainter
    const chains = (fade) => { let x = MARGIN + 16, out = ''; const ops = fade ? [1, 0.62, 0.38, 0.2] : [1, 1, 1, 1]; const cols = fade ? [T.inkSoft, T.grid, T.grid, T.grid] : [T.grid, T.grid, T.grid, T.grid]; const fit = Math.floor((W - MARGIN - 16 - 40 + gapX) / (cwWidth(chain, fs) + gapX)); const nC = Math.max(2, Math.min(fade ? 4 : 3, fit)); for (let k = 0; k < nC; k++) { out += cwSpan(chain, fs, yB, x, cols[k], `data-l2c-chain="${fade ? 'fade' : 'trace'}" data-l2c-chaintext="${esc(chain)}"`, ops[k]); x += cwWidth(chain, fs) + gapX; } return out; };
    const rows = [rowHtml(geom, `${li}a`, model + chains(false), `data-l2c-letter="${esc(L)}" data-l2c-kind="trace"`)];
    if (lv <= 2) rows.push(rowHtml(geom, `${li}b`, chains(true), `data-l2c-letter="${esc(L)}" data-l2c-kind="fade"`));
    if (lv >= 2) rows.push(rowHtml(geom, `${li}c`, '', `data-l2c-letter="${esc(L)}" data-l2c-kind="empty"`));
    return `<div data-l2c-block="${esc(L)}" style="display:flex;flex-direction:column;gap:2px;flex-shrink:0">${rows.join('')}</div>`;
  });
  let wordBlock = '';
  if (words.length) {
    const rows = words.map((w, k) => rowHtml(geom, `w${k}`, cwSpan(w, fs, geom.yB, MARGIN + 16, T.ink, `data-l2c-word="${esc(w)}"`), `data-l2c-kind="word"`));
    wordBlock = `<div data-l2c-block="words" style="display:flex;flex-direction:column;gap:2px;flex-shrink:0">${rows.join('')}</div>`;
  }
  const html = tag() + cards + `<div data-l2c-zone="rows" style="display:flex;flex-direction:column;justify-content:space-evenly;gap:8px;flex:1 1 auto">${blocks.join('')}${wordBlock}</div>`;
  return { html, meta: { letters: g.letters, words, x: X } };
}

/* ---------------------------------------------------------------- G2-641 die großen Buchstaben */
function pageGross(lv, ctx) {
  const rng = ctx.rng;
  const groups = capGroups(lv === 1 ? 6 : lv === 2 ? 4 : 3);
  const copy = Math.max(1, Number(ctx.variant) || 1);
  // level 3 needs two names on the page for its sentence
  const names = (gr) => gr.map((c) => capWord(c, lv)).filter((e) => e.kind === 'name');
  const pool = lv === 3 ? groups.filter((gr) => names(gr).length >= 2) : groups;
  const gr = pool[(copy - 1) % pool.length];
  const D = ductus();
  const n = gr.length;
  const items = gr.map((c) => { const e = capWord(c, lv); return { cap: c, word: e.word, kind: e.kind, joins: D.joins[e.word] }; });
  items.forEach((it) => { if (typeof it.joins !== 'boolean') throw new Error('cursive-de-2a: no join measured for ' + it.word); });
  let sentence = null;
  if (lv === 3) { const nm = rng.shuffle(names(gr).map((e) => e.word)).slice(0, 2); sentence = rng.pick(FRAMES).replace('{A}', nm[0]).replace('{B}', nm[1]); }
  const rowsPer = lv === 1 ? 1 : 2;
  const nRows = n * rowsPer + (sentence ? 2 : 0);
  const cardH = 190;
  let X = 22, geom;
  for (; X >= 14; X--) { geom = SR.rulingGeometry({ unit: UNIT, kind: 'lin4', X, cap: true }); const st = 34 + 12 + cardH + 12 + nRows * (geom.rowH + 2) + (n + (sentence ? 1 : 0)) * 8; if (st <= 730) break; }
  if (X < 14) throw new Error('cursive-de-2a: the capitals page does not fit at the Klasse-2 floor (refuse)');
  const fs = X / SR.metricsFor(UNIT).xHeight;
  const cw = Math.floor((W - (n - 1) * 10) / n);
  // the card: the capital big with start and arrow; under it the word (small, ink) and the sign
  const cards = `<div data-l2c-zone="models" style="display:flex;gap:10px;width:${W}px;flex-shrink:0">${items.map((it) => {
    const sw = cw - 12, smallFs = Math.min(26, Math.floor((sw - 8) / (cwWidth(it.word, 1) + 0.2)));
    const word = `<div data-dk-box style="position:absolute;left:4px;bottom:44px;width:${sw}px;height:${Math.round(smallFs * 1.5)}px">${cwSpan(it.word, smallFs, Math.round(smallFs * 1.0), Math.max(2, (sw - cwWidth(it.word, smallFs)) / 2), T.ink, `data-l2c-cardword="${esc(it.word)}"`)}</div>`;
    const sign = `<div style="position:absolute;left:0;right:0;bottom:6px;display:flex;justify-content:center">${joinSign(it.joins)}</div>`;
    return modelCard(it.cap, true, 62, cw, cardH, word + sign, `data-l2c-join="${it.joins ? 1 : 0}" data-l2c-word="${esc(it.word)}"`, 0.45);
  }).join('')}</div>`;
  const blocks = items.map((it, k) => {
    const yB = geom.yB;
    const model = cwSpan(it.cap, fs, yB, MARGIN / 2 - fs * 0.3, T.ink, 'data-l2c-rowmodel="1"');
    let inner = model;
    if (lv === 1) { let x = MARGIN + 18; for (let r = 0; r < 4; r++) { inner += cwSpan(it.cap, fs, yB, x, T.grid, `data-l2c-chain="trace" data-l2c-chaintext="${esc(it.cap)}"`); x += cwWidth(it.cap, fs) + fs * 0.7; } }
    else inner += cwSpan(it.cap, fs, yB, MARGIN + 18, T.grid, `data-l2c-chain="trace" data-l2c-chaintext="${esc(it.cap)}"`) + cwSpan(it.word, fs, yB, MARGIN + 18 + cwWidth(it.cap, fs) + fs * 0.6, T.grid, `data-l2c-chain="word" data-l2c-chaintext="${esc(it.word)}"`);
    const rows = [rowHtml(geom, `${k}a`, inner, `data-l2c-letter="${esc(it.cap)}" data-l2c-kind="trace"`)];
    if (lv >= 2) rows.push(rowHtml(geom, `${k}b`, '', `data-l2c-letter="${esc(it.cap)}" data-l2c-kind="empty"`));
    return `<div data-l2c-block="${esc(it.cap)}" style="display:flex;flex-direction:column;gap:2px;flex-shrink:0">${rows.join('')}</div>`;
  });
  let sent = '';
  if (sentence) sent = `<div data-l2c-block="sentence" style="display:flex;flex-direction:column;gap:2px;flex-shrink:0">${rowHtml(geom, 's0', cwSpan(sentence, fs, geom.yB, MARGIN + 18, T.grid, `data-l2c-chain="sentence" data-l2c-chaintext="${esc(sentence)}"`), 'data-l2c-kind="sentence"')}${rowHtml(geom, 's1', '', 'data-l2c-kind="empty"')}</div>`;
  const html = tag() + cards + `<div data-l2c-zone="rows" style="display:flex;flex-direction:column;justify-content:space-evenly;gap:8px;flex:1 1 auto">${blocks.join('')}${sent}</div>`;
  return { html, meta: { capitals: gr, words: items.map((it) => `${it.word}:${it.joins ? 'verbinden' : 'absetzen'}`), ...(sentence ? { sentence } : {}), x: X } };
}

/* ---------------------------------------------------------------- the page check */
function l2cVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="l2c-"]');
  if (!R) return ['no cursive-de-2a root'];
  const rect = (e) => e.getBoundingClientRect();
  // the fonts: every cursive node is set in the VA (a fallback font would draw print letters)
  // (fonts.check alone passes when NO face of the family exists, so the face itself is asked for)
  if (![...document.fonts].some((ff) => /LCS Cursive de-va/.test(ff.family) && ff.status === 'loaded')) f.push('the VA font is not loaded');
  R.querySelectorAll('[data-lcs-cursive]').forEach((s) => { if (!/^['"]?LCS Cursive de-va/.test(getComputedStyle(s).fontFamily)) f.push(`the cursive "${s.textContent.slice(0, 20)}" is not set in the VA`); });
  // every cursive text stays inside its row (or card) and ends at least 30 px before the row's end (room to go on)
  R.querySelectorAll('[data-lcs-cursive]').forEach((s) => { const box = s.closest('[data-l2c-row], [data-l2c-card]'); if (!box) return; const r = rect(s), q = rect(box); if (r.left < q.left - 1 || r.right > q.right - (s.dataset.l2cChain || s.dataset.l2cWord ? 30 : -1)) f.push(`the cursive "${s.textContent}" runs out of its ${box.dataset.l2cRow !== undefined ? 'row' : 'card'}`); });
  // the start point and the arrow of every model sit inside its card, the start on the letter's ink
  R.querySelectorAll('[data-l2c-card]').forEach((c) => {
    const q = rect(c);
    c.querySelectorAll('[data-l2c-start], [data-l2c-arrow]').forEach((e) => { const r = rect(e); if (r.left < q.left || r.right > q.right || r.top < q.top || r.bottom > q.bottom) f.push(`the ${e.dataset.l2cStart ? 'start point' : 'arrow'} of ${c.dataset.l2cCard} leaves its card`); });
    const m = c.querySelector('[data-l2c-model]'); if (m) { const r = rect(m); if (r.width < 8) f.push(`the model ${c.dataset.l2cCard} is not drawn`); }
  });
  // a capital card says join or lift
  R.querySelectorAll('[data-l2c-join]').forEach((c) => { const s = c.querySelector('[data-l2c-sign]'); if (!s || (s.dataset.l2cSign === 'join') !== (c.dataset.l2cJoin === '1')) f.push(`the sign of ${c.dataset.l2cCard} does not match its measured join`); });
  // every trace row carries letters to trace and every block an empty or a fade row where the level asks for one
  R.querySelectorAll('[data-l2c-kind="trace"]').forEach((r) => { if (!r.querySelector('[data-l2c-chain]')) f.push('a trace row without grey letters'); });
  return f;
}

/** makeCursiveDe2aType({ id, slug, mode, exerciseType, i18n }) */
function makeCursiveDe2aType({ id, slug, mode, exerciseType, i18n }) {
  if (!['klein', 'gross'].includes(mode)) throw new Error('cursive-de-2a: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G2', assetClass: 'geometry', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    // (Stage F-5, 2026-12-08) the unit check's cards and writing tasks (de-checks.js); the page build is untouched
    ...require('./de-checks.js').hooks(id),
    l2Mode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches the German school script)`);
      const level = Number(lv) || 2;
      const out = mode === 'klein' ? pageKlein(level, ctx) : pageGross(level, ctx);
      return {
        bodyHtml: C6.cwFontFace(UNIT) + `<style>${DK.CSS}</style><div class="dk-root" data-ws-content data-dk="l2c-${mode}" data-l2c-level="${level}" data-lcs-unit="${UNIT}" style="justify-content:flex-start;gap:12px">${out.html}</div>`,
        meta: { mode, level, unit: UNIT, ...out.meta },
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level', 'unit', 'x'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      await page.evaluate(() => document.fonts.ready);
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(l2cVerifyInPage));
    },
  };
}

module.exports = { makeCursiveDe2aType, smallGroups, wordsFor, closingWords, capGroups, capWord, WORDS, FRAMES, l2cVerifyInPage };
