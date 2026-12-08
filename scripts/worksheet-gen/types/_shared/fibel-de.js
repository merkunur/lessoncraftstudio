/**
 * fibel-de.js — the German Fibel sheet (Batch DE-1, Daily Teaching System Stage F-3, 2026-11-29): one page type per
 * letter lesson of the Klasse-1 Deutsch year (types G1-681 … G1-707, the lessons of scripts/units/year/design.de.literacy.json
 * "Die Buchstaben M m und A a" … "Seltene Buchstaben: X x, Y y, Qu qu und C c"). Lesson N is stage N of the German reading
 * scope (scripts/readers/scope.de.js); the bank is data/literacy/fibel-de.js.
 *
 * The page, top to bottom (a Klasse-1 child follows it without reading the instruction; the teacher reads it):
 *   1  the LETTER ROWS: for each letter or Buchstabengruppe of the lesson its card (capital and small letter, a group in a
 *      wide card), its Anlautbild (a picture whose word starts with, or carries, the sound; no word printed), an empty box
 *      with a small hand where the class's Lautgebärde goes (every Fibel has its own signs, so none is drawn; the lessons
 *      whose design asks for it, stages 1-12), and the tracing lanes in Druckschrift (a solid model, then dashed letters
 *      with the coral start point and the arrow, then an empty place).
 *   2  the HUNT: eight pictures (no word printed). circle — the child circles every picture whose word begins with (or,
 *      for a Buchstabengruppe heard anywhere, carries) a sound of the lesson; chips — under every picture the lesson's
 *      groups (ä ö ü, St Sp Sch, pf ck, ng nk, X Y Qu C) and the child circles the one it hears or the word holds.
 *   3  READING (levels 2 and 3): syllables or words with Silbenbögen, and words joined to their pictures by a line.
 *   4  the lesson's third-level task (copy words, read and colour, read and tick, a short text and a question, read and
 *      draw, find sch, the two sounds of ch, word pairs with and without dots, the au word, f or w, gap words, an own word).
 * Level 1 has the letter rows, the hunt and a write row per letter; level 2 adds reading; level 3 adds the lesson's task.
 *
 * READABLE BY CONSTRUCTION: every word printed for the child to read or write is stamped data-fd-read / data-fd-write /
 * data-fd-sentence and may use only the letters and groups of stages 1..N and the Merkwörter of stages 1..N
 * (fibel-de-scope.js readable()); the bank is checked when this file loads and the gate (qa/verify-f-de-1.js) re-checks
 * every printed word on every page. Pictures carry no word; words are drawn as Druckschrift strokes (the tracing glyphs),
 * never in a font whose a and g differ from the ones the child writes. Text the teacher reads (a sound hint "x wie ks")
 * is stamped data-fd-teacher and printed small.
 *
 * ONE RIGHT ANSWER: a hunt picture is a hit or not by its SOUND, re-derived from the scope parser (the bank's list is never
 * trusted); a foil never begins with a target's letter (Auto is no A word, Eimer no E word, Stern no S word) nor carries
 * a target group; a chips picture carries exactly one option. A line joins each word to the ONE picture of its word.
 *
 * German only (onlyLocales: ['de']; any other locale refuses). Themeless; PDF only. Built on the Batch K CSS and page
 * check (dk-kinder.js), the tracing primitives and the letter card of K-317; none of those files is edited.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const DK = require('./dk-kinder.js');
const { strokeLetterLane, strokeWordLane, writingRow } = require('../../primitives/trace-path.js');
const { letterCard } = require('../../templates/components-b3/letter-of-the-week.js');
const letterStrokes = require('../../data/tracing/letter-strokes.js');
const S = require('./fibel-de-scope.js');
const ART = require('./fibel-de-art.js');
const B = require('../../data/literacy/fibel-de.js');

const T = TOK.color;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const src = (p) => require('../../image-cache/resolve.js').fileUri(...splitPic(p));   // looked up at build time only (the server has no cache)
function splitPic(p) { const i = p.indexOf('/'); return [p.slice(0, i), p.slice(i + 1)]; }
const plain = S.plain;

/* ================================================================ the CSS */
const CSS = `
.fd-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:${T.cream};border:2px solid #F0E4CB;border-radius:12px;position:relative;flex-shrink:0}
.fd-white{background:#FFFFFF}
.fd-lg{box-sizing:border-box;display:flex;align-items:flex-end;justify-content:flex-end;background:#FFFFFF;border:2px dashed ${T.grid};border-radius:10px;flex-shrink:0;padding:3px}
.fd-chip{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;background:#FFFFFF;border:2px solid ${T.grid};border-radius:9px;font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal};line-height:1;flex-shrink:0}
.fd-tick{box-sizing:border-box;display:block;width:26px;height:26px;border:2.5px solid ${T.ink};border-radius:5px;background:#FFFFFF;flex-shrink:0}
.fd-teach{display:block;font-family:'Nunito',sans-serif;font-weight:700;font-size:11px;line-height:13px;color:#8A8276;white-space:nowrap}
.fd-row{display:flex;align-items:center;gap:8px}
.fd-col{display:flex;flex-direction:column;align-items:center;gap:6px}
[data-fd-zone]{flex-shrink:0}
.fd-fluid{flex:1 1 auto;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}
.fd-fluid > *{max-height:100%;max-width:100%}
.fd-fluid svg{max-height:100%;width:auto;height:auto}
.fd-draw{box-sizing:border-box;display:block;background:#FFFFFF;border:2.5px dashed ${T.coral};border-radius:12px;flex-shrink:0}
.fd-tline{display:block;font-family:'Nunito',sans-serif;font-weight:700;font-size:12px;line-height:15px;color:#6E675D}
.fd-rule{display:block;box-sizing:border-box;font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;line-height:19px;color:${T.ink};background:#FFFFFF;border:2px solid ${T.teal};border-radius:10px;padding:5px 10px}
`;

/* ================================================================ words in Druckschrift, with Silbenbögen */
const UNIT = { asc: 14, cap: 16, x: 44, base: 84, desc: 96 };
const _inkCache = new Map();
/** the ink x-range of one glyph item (unit space, relative to the item) */
function inkX(it) {
  const k = it.ch;
  if (_inkCache.has(k)) return _inkCache.get(k);
  let x0 = Infinity, x1 = -Infinity;
  for (const s of it.strokes) { const nums = s.d.match(/-?[\d.]+/g).map(Number); for (let i = 0; i + 1 < nums.length; i += 2) { x0 = Math.min(x0, nums[i]); x1 = Math.max(x1, nums[i]); } }
  if (!isFinite(x0)) { x0 = 0; x1 = 0; }
  const r = [x0, x1];
  _inkCache.set(k, r);
  return r;
}
/**
 * A word or a sentence drawn as solid Druckschrift strokes. `text` carries its Silben with hyphens ("Ro-se ist ro-sa.");
 * arcs: a Silbenbogen under every Silbe of every word; light: Silben whose arc is drawn light (the quiet e); color(i,ch):
 * the colour of the i-th letter (a marked final d); dots: umlaut dots in coral. Returns { svg, w, h }.
 */
function textSvg(text, o = {}) {
  const capH = o.capH || 24, color = o.color || T.ink;
  const s = capH / (UNIT.base - UNIT.cap);
  const words = String(text).split(' ');
  // the plain line and, per letter, its Silbe id (word index + Silbe index) — punctuation has none
  let line = '', sylOf = [];
  words.forEach((wd, wi) => {
    if (wi) { line += ' '; sylOf.push(null); }
    wd.split('-').forEach((sy, si) => { for (const ch of sy) { line += ch; sylOf.push(/[A-Za-zÄÖÜäöüß]/.test(ch) ? `${wi}.${si}` : null); } });
  });
  const g = letterStrokes.textGlyphs(line);
  const top = UNIT.asc - 4, bottom = o.arcs ? 116 : UNIT.desc + 4;
  const H = (bottom - top) * s;
  let x0all = Infinity, x1all = -Infinity;
  g.items.forEach((it) => { if (it.ch === ' ') return; const [a, b] = inkX(it); x0all = Math.min(x0all, it.x + a); x1all = Math.max(x1all, it.x + b); });
  const pad = 4 / s;
  const Wd = (x1all - x0all + 2 * pad) * s;
  const ox = -x0all + pad;
  const sw = (o.strokeW || 3.2) / s;
  let body = '';
  g.items.forEach((it, i) => {
    if (it.ch === ' ') return;
    const c = (o.color && typeof o.color === 'function') ? o.color(i, it.ch) : (o.colorAt ? (o.colorAt(i, it.ch) || color) : color);
    body += `<g transform="translate(${f1(it.x + ox)} 0)">` + it.strokes.map((st) => `<path d="${st.d}" fill="none" stroke="${o.dots && st.mark ? T.coral : c}" stroke-width="${f1(sw)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('') + '</g>';
  });
  // the arcs: one under every Silbe
  let arcs = '';
  if (o.arcs) {
    const groups = new Map();
    g.items.forEach((it, i) => { const id = sylOf[i]; if (!id) return; const [a, b] = inkX(it); const r = groups.get(id) || [Infinity, -Infinity]; groups.set(id, [Math.min(r[0], it.x + a), Math.max(r[1], it.x + b)]); });
    let k = 0;
    for (const [id, [a, b]] of groups) {
      const xa = a + ox + 3, xb = b + ox - 3, mid = (xa + xb) / 2;
      const light = (o.light || []).includes(id);
      arcs += `<path data-fd-arc="${id}"${light ? ' data-fd-light="1"' : ''} d="M ${f1(xa)} 102 Q ${f1(mid)} 120 ${f1(xb)} 102" fill="none" stroke="${light ? T.grid : T.coral}" stroke-width="${f1(2.4 / s)}" stroke-linecap="round"${light ? ` stroke-dasharray="${f1(5 / s)} ${f1(4 / s)}"` : ''}/>`;
      k++;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(Wd)}" height="${f1(H)}" viewBox="0 ${f1(top)} ${f1(Wd / s)} ${f1(H / s)}" style="display:block;overflow:visible"${o.attrs ? ' ' + o.attrs : ''}>${body}${arcs}</svg>`;
  return { svg, w: Wd, h: H };
}
/** which Silben of a word carry the quiet e (the arc drawn light, stage 4): an unstressed Silbe after the first whose vowel is e */
function quietSyllables(word, wi = 0) {
  const sy = String(word).split('-');
  const out = [];
  sy.forEach((x, i) => { if (i > 0 && /^[^aeiouäöüy]*e[^aeiouäöüy]*$/i.test(x)) out.push(`${wi}.${i}`); });
  return out;
}
/** a printed word (or sentence) to READ: the svg wrapped in a marked box */
function readWord(word, o = {}) {
  const t = textSvg(word, { arcs: true, ...o, attrs: '' });
  const kind = o.sentence ? 'data-fd-sentence' : (o.write ? 'data-fd-write' : 'data-fd-read');
  return { html: `<div data-dk-box ${kind}="${esc(word)}"${o.arcs === false ? '' : ' data-fd-witharcs="1"'}${o.attrs ? ' ' + o.attrs : ''} style="line-height:0;flex-shrink:0">${t.svg}</div>`, w: t.w, h: t.h };
}

/* ================================================================ pictures */
function picEntry(word) {
  const e = B.PICS[word];
  if (!e) throw new Error(`fibel-de: no picture for "${word}"`);
  return e;
}
/** a picture of a word in a px box (a drawn person, n copies of a picture, or one picture) */
function pic(word, px, attrs = '') {
  const e = picEntry(word);
  const a = `data-fd-pic="${esc(word)}"${attrs ? ' ' + attrs : ''}`;
  if (e.draw) return `<div ${a} style="line-height:0;width:${px}px;height:${px}px;display:flex;align-items:flex-end;justify-content:center">${ART.people(e.draw, px, px)}</div>`;
  if (e.n && e.n > 1) {
    // n copies in a row, drawn as ONE svg so the group scales as a whole wherever it sits (a fluid card shrinks it)
    const step = e.apart ? 112 : 78, vbW = 100 + (e.n - 1) * step, hpx = Math.round(px * 100 / vbW);
    const imgs = Array.from({ length: e.n }, (_, k) => `<image href="${src(e.pic)}" x="${k * step}" y="0" width="100" height="100" preserveAspectRatio="xMidYMid meet"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" ${a} data-fd-many="${e.n}" viewBox="0 0 ${vbW} 100" width="${px}" height="${hpx}" style="display:block">${imgs}</svg>`;
  }
  return `<img class="ws-icon" ${a} src="${src(e.pic)}" alt="" style="width:${px}px;height:${px}px;display:block;object-fit:contain">`;
}
const cell = (inner, w, h, attrs = '', style = '', cls = 'fd-cell') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${typeof w === 'number' ? w + 'px' : w};height:${typeof h === 'number' ? h + 'px' : h};${style}">${inner}</div>`;
const row = (inner, gap = 8, extra = '') => `<div class="fd-row" style="gap:${gap}px;${extra}">${inner}</div>`;
const col = (inner, gap = 6, extra = '') => `<div class="fd-col" style="gap:${gap}px;${extra}">${inner}</div>`;
const tick = (attrs = '') => `<span class="fd-tick" data-dk-box${attrs ? ' ' + attrs : ''}></span>`;
const dot = (attrs = '') => `<div data-dk-box ${attrs} style="line-height:0;flex-shrink:0">${ART.dotSvg(13)}</div>`;
const teach = (s, attrs = '') => `<span class="fd-teach" data-dk-box data-fd-teacher="${esc(s)}"${attrs ? ' ' + attrs : ''}>${esc(s)}</span>`;
/** a chip with one option the child circles */
const chip = (t, px, attrs = '') => `<span class="fd-chip" data-dk-box data-fd-chip="${esc(t)}"${attrs ? ' ' + attrs : ''} style="width:${Math.max(px, Math.round(px * 0.42 * [...t].length + 14))}px;height:${px}px;font-size:${Math.round(px * 0.62)}px">${esc(t)}</span>`;

/**
 * The side of the right answer in each two-picture row of a page: as many rows with the answer left as right (one
 * more on either side when the number is odd), the order random. A page never puts every answer on one side.
 */
function balancedSides(n, rng) { const half = Math.floor(n / 2) + (n % 2 && rng.next() < 0.5 ? 1 : 0); return rng.shuffle(Array.from({ length: n }, (_, k) => k < half)); }
/** two options in the order the side says (true: the right one first) */
const bySide = (rightFirst, right, wrong) => (rightFirst ? [right, wrong] : [wrong, right]);

/* ================================================================ zone 1: the letter rows */
/** one letter block: card | Anlautbild | Lautgebärde | lanes, in a box of width bw and height h */
function cardWidth(us, h) { const glyphH = Math.round(h * 0.4); return Math.max(...us.map((u) => letterCard({ text: u.card, w: Math.round(h * 1.02), h, glyphH }).width)); }
function letterBlock(u, bw, h, level, cardW, side = false) {
  const glyphH = Math.round(h * 0.4);
  const card = letterCard({ text: u.card, w: cardW || Math.round(h * 1.02), h, glyphH });
  const picPx = h - 10;
  // a plural Anlautbild (Mäuse: two mice) gets a wider box, each mouse at the full height (review 2026-11-29: "three tiny
  // mice in 1.5 cm"); every other Anlautbild keeps its square box
  const ae = picEntry(u.anlaut), anlW = ae.n > 1 ? Math.round((picPx - 8) * (100 + (ae.n - 1) * (ae.apart ? 112 : 78)) / 100) + 8 : picPx;
  const anl = cell(pic(u.anlaut, anlW - 8, `data-fd-anlaut="${esc(u.anlaut)}"`), anlW, h, `data-fd-anlautcard="${esc(u.id)}"`, '', 'fd-cell fd-white');
  // the Lautgebärde box goes first when the lanes would be too narrow (two columns beside a wide card)
  const withLg = u.lg && bw - card.width - anlW - Math.round(h * 0.62) - 18 >= 150;
  const lgW = withLg ? Math.round(h * 0.62) : 0;
  const lg = withLg ? `<div class="fd-lg" data-dk-box data-fd-lg="${esc(u.id)}" style="width:${lgW}px;height:${h}px">${ART.hand(Math.round(lgW * 0.62))}</div>` : '';
  const gaps = withLg ? 3 : 2;
  const room = bw - card.width - anlW - lgW - gaps * 6;
  // side: the lanes sit next to each other (capital | small), each the full height of the row
  const laneW = side && u.lanes.length === 2 ? Math.floor((room - 10) / 2) : room;
  const laneH = side || u.lanes.length === 1 ? h : Math.floor((h - 4) / 2);
  const lanes = u.lanes.map((t) => {
    const lower = t === t.toLowerCase() && t !== 'ß' ? true : (t === 'ß');
    // the glyph never outgrows its lane: a model and one letter to trace always fit
    const gW68 = letterStrokes.textGlyphs(t).width;
    const gH = Math.min(Math.round(laneH * (side || u.lanes.length === 1 ? 0.48 : 0.56)), Math.floor(((laneW - 24) / 2 - 22) * 68 / gW68));
    const unitW = gW68 * (gH / 68);
    const reps = Math.max(2, Math.min(5, Math.floor(laneW / (unitW + 22))));
    // a model, at least one dashed letter to trace, and an empty place when the lane has room for it
    return `<div data-dk-box data-fd-lane="${esc(t)}" style="line-height:0">${strokeLetterLane({ text: t, w: laneW, h: laneH, glyphH: gH, reps, emptyLast: reps >= 4, lowercase: lower }).svg}</div>`;
  }).join('');
  const note = u.note ? `<div style="position:absolute;left:6px;bottom:2px">${teach(u.note, `data-fd-note="${esc(u.id)}"`)}</div>` : '';
  return `<div data-fd-unit="${esc(u.id)}" style="display:flex;align-items:center;gap:6px;width:${bw}px;height:${h}px;flex-shrink:0;position:relative">` +
    `<div data-dk-box data-fd-card="${esc(u.card)}" style="line-height:0;flex-shrink:0;position:relative">${card.html}${note}</div>${anl}${lg}<div style="display:flex;flex-direction:${side ? 'row' : 'column'};gap:${side ? 10 : 4}px">${lanes}</div></div>`;
}
function letterRows(st, level) {
  const r = letterRowsInner(st, level);
  // under the rows: what the empty box is for (a line for the TEACHER), and a lesson's rule (stage 18: ß)
  const lgLine = st.units.some((u) => u.lg) ? `<span class="fd-tline" data-fd-teacher="lg" style="padding-left:4px">Kästchen mit der Hand: Platz für die Lautgebärde Ihrer Fibel (vormachen, malen oder aufkleben).</span>` : '';
  const rules = st.units.filter((u) => u.rule).map((u) => `<span class="fd-rule" data-fd-rule="${esc(u.id)}">${esc(u.rule)}</span>`).join('');
  if (!lgLine && !rules) return r;
  return { html: `<div data-fd-zone="lettersblock" style="display:flex;flex-direction:column;gap:4px;width:${W}px">${r.html}${rules}${lgLine}</div>`, h: r.h + 22 };
}
function letterRowsInner(st, level) {
  const us = st.units;
  const h = level === 3 ? 76 : 88;
  if (us.length <= 2) return { html: `<div data-fd-zone="letters" style="display:flex;flex-direction:column;gap:8px;width:${W}px">${us.map((u) => letterBlock(u, W, h, level, cardWidth(us, h))).join('')}</div>`, h: us.length * h + 8 };
  // three or four letters: one full-width row each, the two lanes side by side
  const hh = us.length === 3 ? (level === 3 ? 58 : 64) : (level === 3 ? 52 : 56);
  const cw = cardWidth(us, hh);
  return { html: `<div data-fd-zone="letters" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${us.map((u) => letterBlock(u, W, hh, level, cw, true)).join('')}</div>`, h: us.length * (hh + 6) };
}

/* ================================================================ zone 2: the hunt */
const lower1 = (w) => [...String(w).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')][0];
/** is a word a hit of a target (by its sound pieces) */
function hitsTarget(word, t) {
  const p = S.parse(word).pieces.map((x) => x.g);
  if (t.pos === 'initial') return t.pieces.includes(p[0]);
  return p.some((x) => t.pieces.includes(x));
}
/** may a word stand as a FOIL beside these targets: no target sound, and it does not begin with a target's first letter
 *  (Auto beside A, Eimer beside E, Stern beside S); for a group heard anywhere, it carries none of the group's letters together */
/** letters a foil may not begin with beside a target, because they can sound like it (Vogel is f, Vase is w, Äpfel is e) */
const SOUNDS_LIKE = { f: ['v', 'pf'],   // pf: many children say "Ferd" (review round 2026-11-29)
  w: ['v'], e: ['ä'], ei: ['ai'], eu: ['äu'], k: ['c', 'q'], z: ['c'] };
/** live fix 2026-11-30 (a German teacher: «Zebra» in the S hunt — z is said ts, so a child listening for s hears one): a
 *  word whose FIRST SOUND holds the target sound inside it is never a foil of a hunt for that sound (z/tz/x/c hold s; z/tz
 *  hold t; x/ch hold k; au ai ei hold a; ei ai hold i; au holds u). Applied AFTER the draw (heardFirst below), so a hunt
 *  that never drew such a foil keeps its page. */
const HEARD_IN = { s: ['z', 'tz', 'x', 'c'], t: ['z', 'tz'], k: ['x', 'ch'], a: ['au', 'ai', 'ei', 'ay'], i: ['ei', 'ai'], u: ['au'] };
function heardFirst(word, targets) {
  if ((B.ALSO[word] || []).some((alt) => heardFirst(alt, targets))) return true;
  const lw = plain(word).toLowerCase();
  return targets.some((t) => t.pos === 'initial' && t.pieces.some((x) => (HEARD_IN[x] || []).some((y) => lw.startsWith(y))));
}
/** (live fix round 9, 2026-12-01) a foil whose picture a child names otherwise where the name is asked (lib/picture-rules-r4.js askPics, a MUST: not a
 *  SHOULD line), and only where the Fibel shows it under the drawing's own vocabulary word (lib/ask-guard.js fibelAskView) */
function mustAskedFoil(word) {
  const p = B.PICS[word] && B.PICS[word].pic;
  if (!p) return false;
  const R4 = require('../../lib/picture-rules-r4.js');
  const a = R4.askPics('de')[p];
  if (!a || /^SHOULD/.test(String(a.why || ''))) return false;
  const i = p.indexOf('/');
  let vk = null;
  try { vk = require('../../image-cache/resolve.js').manifest().themes[p.slice(0, i)]?.nouns[p.slice(i + 1)]?.vocabKey; } catch (e) { return false; }   // (no picture manifest: nothing is checked, as lib/ask-guard.js)
  const e = vk && require('../../lib/b2-common.js').vocab()[vk];
  const forms = e && e.de ? [e.de[0], e.de[1]].filter(Boolean).map((x) => String(x).toLowerCase()) : [];
  return forms.includes(String(word).toLowerCase());
}
function foilOk(word, targets) {
  // every name of the picture (the bank's word and the other names a child may say) must pass
  if ((B.ALSO[word] || []).some((alt) => !foilOk(alt, targets))) return false;
  const lw = plain(word).toLowerCase();
  for (const t of targets) {
    if (t.pos === 'initial' && t.pieces.some((x) => (SOUNDS_LIKE[x] || []).some((y) => lw.startsWith(y)))) return false;
    if (hitsTarget(word, { ...t, pos: 'any' }) && t.pos === 'any') return false;
    if (t.pos === 'initial' && t.pieces.some((x) => lower1(word) === lower1(x))) return false;
    if (t.pos === 'any' && t.pieces.some((x) => lw.includes(x))) return false;
    if (t.pos === 'initial' && t.pieces.includes(S.firstPiece(word))) return false;
    if (t.pieces.includes('sch') && /s[bcdfghjklmnpqrtvwxz]/.test(lw.replace(/sch/g, ''))) return false;
  }
  return true;
}
/** the pictures of the hunt: hits (by target) and foils; never a word the page prints elsewhere */
function drawHunt(st, rng, used, level) {
  const H = st.hunt;
  if (H.kind === 'chips') {
    const opts = level >= 2 && H.third ? H.options.concat([H.third]) : H.options;
    const n = Math.min((st.huntN && st.huntN[level]) || 8, opts.reduce((k, o) => k + o.pool.filter((w) => !used.has(w)).length, 0));
    // spread the pictures over the options as evenly as the pools allow (never fewer than one each)
    // a picture stays only if every name a child may give it carries the chip's sound (Schaf: "Lamm" has no Sch)
    const pools = opts.map((o) => rng.shuffle(o.pool.filter((w) => !used.has(w) && (B.ALSO[w] || []).every((alt) => hitsTarget(alt, o)))));
    const take = opts.map(() => 0);
    let left = n;
    for (let guard = 0; left > 0 && guard < 100; guard++) for (let k = 0; k < opts.length && left > 0; k++) if (take[k] < pools[k].length) { take[k]++; left--; }
    // two options: the same number of each (the answer never mostly the first or the second chip)
    // (one more on the larger side when the smaller pool is short: St/Sp has only two Sp pictures, so 3 + 2, never 4 + 2)
    if (opts.length === 2) { const m = Math.min(pools[0].length, pools[1].length, Math.floor(n / 2)); take[0] = m; take[1] = m; if (m < Math.floor(n / 2) && pools[0].length !== pools[1].length) { const big = pools[0].length > pools[1].length ? 0 : 1; if (pools[big].length > m) take[big] = m + 1; } }
    const cards = [];
    opts.forEach((o, k) => pools[k].slice(0, take[k]).forEach((w) => cards.push({ w, answer: o.chip })));
    return { kind: 'chips', options: opts.map((o) => o.chip), cards: rng.shuffle(cards) };
  }
  const targets = H.targets.filter((t) => t.pool.length);
  const n = 8;
  const nHits = rng.pick([4, 4, 5]);
  // a hit stays only if every name a child may give its picture carries the target (Pilz: "Fliegenpilz" has no P)
  const pools = targets.map((t) => rng.shuffle(t.pool.filter((w) => !used.has(w) && (B.ALSO[w] || []).every((alt) => hitsTarget(alt, t)))));
  const take = targets.map(() => 0);
  let left = nHits;
  for (let guard = 0; left > 0 && guard < 100; guard++) for (let k = 0; k < targets.length && left > 0; k++) if (take[k] < pools[k].length && (take[k] < 3 || targets.length === 1)) { take[k]++; left--; }
  const hits = [];
  targets.forEach((t, k) => pools[k].slice(0, take[k]).forEach((w) => hits.push({ w, hit: t.id })));
  // (live fix round 6, REVIEW-6: the tomato is a «Paradeiser» to an Austrian child — a P word — so it is never a foil; taken out
  // AFTER the shuffle, so a hunt that never drew it keeps its page)
  const foilPool = rng.shuffle((H.foils || B.FOILS).filter((w) => !used.has(w) && !hits.some((h) => h.w === w) && foilOk(w, H.targets))).filter((w) => w !== 'Tomate');
  let foilW = foilPool.slice(0, n - hits.length);
  // a drawn foil whose first sound holds a target sound (Zebra in the S hunt) gives way to the next foil of the same shuffle
  // that does not — no new random draw, so a hunt that never drew one is the page it was
  // (live fix round 9, 2026-12-01) and so does a foil whose drawing is a MUST where the name is asked, under the Fibel's own word (the ship a
  // child calls «Boot», the fly agaric, the soccer ball): the list keeps its words, the shuffle its order
  const gives = (w) => heardFirst(w, H.targets) || mustAskedFoil(w);
  if (foilW.some(gives)) {
    const spare = foilPool.slice(n - hits.length).filter((w) => !gives(w));
    foilW = foilW.map((w) => (gives(w) ? spare.shift() : w));
    if (foilW.some((w) => !w)) throw new Error(`fibel stage ${st.n}: too few foils without a target sound at the start`);
  }
  const foils = foilW.map((w) => ({ w, hit: '' }));
  return { kind: 'circle', cards: rng.shuffle(hits.concat(foils)) };
}
function huntZone(hunt, level, o = {}) {
  // eight cards in two rows of four; the rows share the height the page leaves (never below minH), the picture fills its card
  const cols = o.cols || ([3, 5, 6].includes(hunt.cards.length) ? 3 : 4), gap = 10;
  const chips = hunt.kind !== 'circle';
  const cw = Math.floor((W - (cols - 1) * gap) / cols);
  const minH = chips ? (level === 1 || (hunt.kind === 'chsort' && level === 2) ? 112 : hunt.kind === 'chsort' ? 90 : 92) : (level === 1 ? 104 : level === 3 ? 72 : 78);
  const chipPx = hunt.options && hunt.options.length >= 4 ? 26 : level === 3 ? 30 : 34;
  const icon = 130;
  // the chips beside the picture: asked for (the ch sort of Stufe 3), or any two-chip hunt of six cards on Stufe 2 and 3
  const row = o.row !== undefined ? o.row : chips && !o.chipsHtml && hunt.options.length === 2 && cols === 3 && level >= 2;
  const html = hunt.cards.map((c, i) => {
    const chipRow = o.chipsHtml ? o.chipsHtml(c) : chips ? `<div class="fd-row" data-fd-chips="${esc(hunt.options.join('|'))}" style="gap:6px${row ? ';flex-direction:column;flex:0 0 auto' : ''}">${hunt.options.map((op) => chip(op, chipPx, `data-fd-answer="${op === c.answer ? 'right' : 'no'}"`)).join('')}</div>` : '';
    // o.row (the ch sort of Stufe 3, review 2026-11-29: "pictures shrunk to 1.5 cm"): the chips stand beside the picture,
    // so the picture keeps the card's whole height on a full page
    const inner = row ? `<div class="fd-fluid" style="width:auto;flex:1 1 0;min-width:0;align-self:stretch">${pic(c.w, icon)}</div>${chipRow}` : `<div class="fd-fluid">${pic(c.w, icon)}</div>${chipRow}`;
    return cell(inner, cw, 'auto', `data-fd-hunt="${i}" data-fd-word="${esc(c.w)}" ${chips ? `data-fd-chipanswer="${esc(c.answer)}"` : `data-fd-hit="${c.hit ? 1 : 0}" data-fd-hitof="${esc(c.hit)}"`}`, row ? 'flex-direction:row;align-items:center;gap:10px;padding:6px 10px' : 'flex-direction:column;gap:5px;padding:7px 6px', 'fd-cell');
  }).join('');
  const rows = Math.ceil(hunt.cards.length / cols);
  return { html: `<div data-fd-zone="hunt" data-fd-huntkind="${hunt.kind}" style="display:grid;grid-template-columns:repeat(${cols},${cw}px);grid-template-rows:repeat(${rows},minmax(${minH}px,1fr));gap:${gap}px;width:${W}px;flex:1 1 auto;min-height:${rows * minH + (rows - 1) * gap}px;max-height:${rows * 220 + (rows - 1) * gap}px">${html}</div>`, h: rows * minH };
}

/* ================================================================ level 1: write rows */
function writeZone(st) {
  // a write row for every lane; with three or four letters, one row each (the group, or the capital)
  const lanes = [];
  for (const u of st.units) for (const t of (st.units.length > 2 ? u.lanes.slice(-1) : u.lanes)) lanes.push(t);
  const h = lanes.length > 4 ? 44 : 52;
  return { html: `<div data-fd-zone="write" style="display:flex;flex-direction:column;gap:4px;width:${W}px">${lanes.map((t) => `<div data-dk-box data-fd-writerow="${esc(t)}" style="line-height:0">${strokeWordLane({ text: t, w: W, h, glyphH: Math.round(h * 0.72), reps: 1, stack: true, padLeft: 10 }).svg}</div>`).join('')}</div>`, h: lanes.length * (h + 4) };
}

/* ================================================================ reading: syllables, words in a row, words joined to pictures */
function syllZone(sylls, o = {}) {
  // a free syllable keeps its full arc (alone, se or le is no quiet e); the quiet e is drawn light in the words
  const items = sylls.map((x) => readWord(x, { capH: 26 }));
  return { html: `<div data-fd-zone="syll" style="display:flex;justify-content:space-between;align-items:flex-end;width:${W}px;padding:0 6px;box-sizing:border-box">${items.map((x) => x.html).join('')}</div>`, h: Math.max(...items.map((x) => x.h)) };
}
function rowZone(words, o = {}) {
  const items = words.map((x) => readWord(x, { capH: o.capH || 24, light: o.light ? quietSyllables(x) : [], colorAt: o.colorAt ? o.colorAt(x) : null }));
  return { html: `<div data-fd-zone="row" style="display:flex;justify-content:space-around;align-items:flex-end;width:${W}px;flex-wrap:nowrap">${items.map((x) => x.html).join('')}</div>`, h: Math.max(...items.map((x) => x.h)) };
}
/** words on top (each with a dot under it), their pictures below in another order (each with a dot over it) */
function matchZone(words, pics, level, o = {}) {
  const n = Math.max(words.length, pics.length);
  const cw = Math.floor(W / n);
  const px = o.big ? 104 : level === 3 ? 64 : 74;
  const capH = o.capH || (n > 4 ? 20 : 24);
  const top = words.map((w, i) => { const r = readWord(w, { capH, light: o.light ? quietSyllables(w) : [], colorAt: o.colorAt ? o.colorAt(w) : null, attrs: `data-fd-match="${esc(plain(w))}"` }); return `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;gap:4px">${r.html}${dot(`data-fd-dot="w${i}"`)}</div>`; }).join('');
  const bot = pics.map((p, i) => `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;gap:4px">${dot(`data-fd-dot="p${i}"`)}${cell(pic(p, px - 6), px, px, `data-fd-target="${esc(p)}"`, '', 'fd-cell fd-white')}</div>`).join('');
  return { html: `<div data-fd-zone="match" style="display:flex;flex-direction:column;gap:${level === 3 ? 30 : 40}px;width:${W}px"><div style="display:flex;justify-content:center;align-items:flex-end">${top}</div><div style="display:flex;justify-content:center">${bot}</div></div>`, h: 0 };
}
/** the reading words of the page: n of them, never a word whose picture is on the page already, new letters first */
function pickReadWords(list, n, rng, used, stageN) {
  const cand = list.filter((w) => !used.has(plain(w)) && B.PICS[plain(w)]);
  const newer = cand.filter((w) => S.wordStage(w) === stageN), older = cand.filter((w) => S.wordStage(w) < stageN);
  const out = rng.shuffle(newer).slice(0, Math.min(n, Math.max(2, Math.ceil(n / 2))));
  for (const w of rng.shuffle(older.concat(newer.filter((x) => !out.includes(x))))) { if (out.length >= n) break; if (!out.includes(w)) out.push(w); }
  return out.slice(0, n);
}

/* ================================================================ level 3: the lesson's tasks */
function copyZone(words, level) {
  const h = 54;
  const rows = words.map((w) => {
    const p = plain(w);
    const lane = strokeWordLane({ text: p, w: 360, h, glyphH: Math.round(h * 0.6), reps: 2 }).svg;
    const wr = writingRow({ w: W - 372, h, glyphH: Math.round(h * 0.6), xHeight: true }).svg;
    return `<div class="fd-row" style="gap:12px;width:${W}px"><div data-dk-box data-fd-write="${esc(w)}" style="line-height:0">${lane}</div><div data-dk-box data-dk-writerow="1" style="line-height:0">${wr}</div></div>`;
  });
  return { html: `<div data-fd-zone="copy" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${rows.join('')}</div>`, h: words.length * (h + 6) };
}
/** read a sentence and colour the girl the colour it says (stage 3: "Mi-la ist li-la.") */
function colourZone(sentence) {
  const r = readWord(sentence, { capH: 26, sentence: true });
  return { html: `<div data-fd-zone="colour" style="display:flex;align-items:center;justify-content:center;gap:30px;width:${W}px">${r.html}${cell(ART.people('girl', 110, 120), 120, 128, 'data-fd-colourme="lila"', '', 'fd-cell fd-white')}</div>`, h: 128 };
}
/** read a sentence, tick the picture it says (a person in one of two colours, or a thing in two colours, or two things) */
function pickZone(items, level) {
  // side by side: each item a white tile, the sentence on top, its pictures below with a box to tick under each
  const gap = 12, n = items.length, tw = Math.floor((W - (n - 1) * gap) / n);
  const cardPx = Math.min(84, Math.floor((tw - 24) / 2));
  const fit = (s) => { for (let c = 21; c >= 15; c--) { const r = readWord(s, { capH: c, sentence: true }); if (r.w <= tw - 12) return r; } return null; };
  const rs = items.map((it) => fit(it.s));
  const one = (it, k) => {
    const opts = it.options.map((o, j) => `<div class="fd-col" style="gap:4px">${cell(o.html, cardPx, cardPx, `data-fd-option="${j}"`, '', 'fd-cell fd-white')}${tick(`data-dk-answer="${o.right ? 'right' : 'no'}" data-fd-pickanswer="${o.right ? 'right' : 'no'}"`)}</div>`).join('');
    if (rs.every(Boolean)) return `<div data-fd-pick="${k}" data-g1-one="1" data-dk-item="pick${k}" class="fd-col" style="gap:8px;width:${tw}px">${rs[k].html}<div class="fd-row" style="gap:12px">${opts}</div></div>`;
    const r = readWord(it.s, { capH: 20, sentence: true });
    return `<div data-fd-pick="${k}" data-g1-one="1" data-dk-item="pick${k}" style="display:flex;align-items:center;justify-content:space-between;width:${W}px;gap:10px"><div style="flex:1 1 auto;display:flex;justify-content:flex-start">${r.html}</div><div class="fd-row" style="gap:10px">${opts}</div></div>`;
  };
  const side = rs.every(Boolean);
  return { html: `<div data-fd-zone="pick" style="display:flex;${side ? 'flex-direction:row;justify-content:space-between;align-items:flex-start' : 'flex-direction:column'};gap:${side ? gap : 6}px;width:${W}px">${items.map(one).join('')}</div>`, h: 0 };
}
/** a picture and a sentence: tick the box with the check (it fits) or the cross (it does not) */
function fitZone(items) {
  const one = (it, k) => {
    const r = readWord(it.s, { capH: 22, sentence: true });
    const sign = (good) => `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" style="display:block">${good ? `<path d="M4 11 L9 16 L18 5" fill="none" stroke="${T.teal}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M5 5 L17 17 M17 5 L5 17" fill="none" stroke="${T.coral}" stroke-width="3.4" stroke-linecap="round"/>`}</svg>`;
    const box = (good) => `<div class="fd-row" style="gap:4px"><div data-dk-box style="line-height:0">${sign(good)}</div>${tick(`data-dk-answer="${(good ? 1 : 0) === it.t ? 'right' : 'no'}" data-fd-fit="${good ? 'yes' : 'no'}"`)}</div>`;
    return `<div data-fd-fititem="${k}" data-fd-truth="${it.t}" data-g1-one="1" data-dk-item="fit${k}" style="display:flex;align-items:center;gap:16px;width:${W}px">${cell(pic(it.pic, 70), 80, 80, `data-fd-fitpic="${esc(it.pic)}"`, '', 'fd-cell fd-white')}<div style="flex:1 1 auto">${r.html}</div>${box(true)}${box(false)}</div>`;
  };
  return { html: `<div data-fd-zone="fit" style="display:flex;flex-direction:column;gap:10px;width:${W}px">${items.map(one).join('')}</div>`, h: items.length * 90 };
}
/** a short text of three sentences, a question, three pictures: tick the answer */
function textZone(t, rng) {
  const lines = t.text.map((s, i) => readWord(s, { capH: 20, sentence: true, attrs: `data-fd-textline="${i}"` }).html).join('');
  const q = readWord(t.q, { capH: 20, sentence: true, attrs: 'data-fd-question="1"' });
  const opts = rng.shuffle(t.options.map((w, j) => ({ w, right: j === 0 })));
  const cards = opts.map((o, j) => `<div class="fd-col" style="gap:4px">${cell(pic(o.w, 64), 72, 72, `data-fd-option="${j}" data-fd-optword="${esc(o.w)}"`, '', 'fd-cell fd-white')}${tick(`data-dk-answer="${o.right ? 'right' : 'no'}"`)}</div>`).join('');
  return { html: `<div data-fd-zone="text" style="display:flex;justify-content:space-between;align-items:center;width:${W}px;gap:12px"><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start">${lines}</div><div style="display:flex;flex-direction:column;gap:6px;align-items:center" data-g1-one="1" data-dk-item="question">${q.html}<div class="fd-row" style="gap:8px">${cards}</div></div></div>`, h: 150 };
}
/** sentences, each with a box to draw what it says */
function drawZone(sentences) {
  // every sentence in the same type size above its own box; the two boxes stand side by side so each keeps a drawable
  // height on the full Stufe-3 page (review 2026-11-29: the boxes were 3 x 3 cm; one under the other at full width they
  // would be 1.3 cm high)
  const gap = 16, cw = Math.floor((W - (sentences.length - 1) * gap) / sentences.length);
  const items = sentences.map((s, k) => `<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;width:${cw}px;align-self:stretch">${readWord(s, { capH: 21, sentence: true }).html}<div class="fd-draw" data-dk-box data-fd-drawbox="${k}" style="width:${cw}px;flex:1 1 auto;min-height:130px"></div></div>`).join('');
  return { html: `<div data-fd-zone="draw" style="display:flex;flex-direction:row;gap:${gap}px;width:${W}px;flex:1 1 auto">${items}</div>`, h: 150 };
}
/** sentences to read; the child underlines every sch (the count is the key) */
function underlineZone(sentences, target) {
  const items = sentences.map((s, k) => { const n = (plain(s).toLowerCase().match(new RegExp(target, 'g')) || []).length; return readWord(s, { capH: 24, sentence: true, attrs: `data-fd-underline="${n}"`, colorAt: null }).html; });
  return { html: `<div data-fd-zone="underline" style="display:flex;flex-direction:column;gap:10px;width:${W}px;align-items:flex-start;padding-left:20px;box-sizing:border-box">${items.join('')}</div>`, h: sentences.length * 62 };
}
/** a word without and with the dots, each with two pictures (one / many): tick the one the word says */
// (each option box 98 wide: a picture of many, three wolves or three hats, is drawn 90 wide so each one stays readable)
function pairsZone(items) {
  const cw = Math.floor((W - (items.length - 1) * 12) / items.length);
  const one = (it, k) => {
    const r = readWord(it.w, { capH: 22, dots: true });
    const opts = bySide(it.rightFirst, { w: it.right, right: true }, { w: it.wrong, right: false });
    return `<div data-fd-pairitem="${k}" data-g1-one="1" data-dk-item="pair${k}" class="fd-col" style="gap:6px;width:${cw}px">${r.html}<div class="fd-row" style="gap:8px">${opts.map((o, j) => `<div class="fd-col" style="gap:4px">${cell(pic(o.w, (B.PICS[o.w] || {}).n > 1 ? 90 : 62), 98, 70, `data-fd-optword="${esc(o.w)}"`, '', 'fd-cell fd-white')}${tick(`data-dk-answer="${o.right ? 'right' : 'no'}"`)}</div>`).join('')}</div></div>`;
  };
  return { html: `<div data-fd-zone="pairs" style="display:flex;gap:12px;width:${W}px;justify-content:center">${items.map(one).join('')}</div>`, h: 150 };
}
/** an äu word and its picture: write the word with au on the line */
function auZone(items) {
  const one = (it, k) => {
    const r = readWord(it[0], { capH: 22 });
    const picHtml = it.withPic ? cell(pic(plain(it[0]), 60), 66, 66, '', '', 'fd-cell fd-white') : '<div style="width:66px;height:66px;flex-shrink:0"></div>';
    return `<div data-fd-auitem="${k}" data-fd-key="${esc(it[1])}" class="fd-row" style="gap:10px;width:${W}px">${picHtml}<div style="width:150px">${r.html}</div><div data-dk-box style="line-height:0">${arrowSvg()}</div><div data-dk-box data-dk-writerow="1" data-fd-write="${esc(it[1])}" data-fd-blank="1" style="line-height:0">${writingRow({ w: 300, h: 54, glyphH: 32, xHeight: true }).svg}</div></div>`;
  };
  return { html: `<div data-fd-zone="auword" style="display:flex;flex-direction:column;gap:8px;width:${W}px">${items.map(one).join('')}</div>`, h: items.length * 74 };
}
function arrowSvg() { return `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20" viewBox="0 0 40 20" style="display:block"><path d="M2 10 L32 10 M24 3 L33 10 L24 17" fill="none" stroke="${T.teal}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`; }
/** a word with its picture and the chips (f | w, the two sounds of ch …): the child circles the one it hears */
function chipWordsZone(items, options, level, o = {}) {
  const n = items.length, cols = n > 4 ? 4 : n, gap = 10;
  const cw = Math.floor((W - (cols - 1) * gap) / cols);
  const html = items.map((it, k) => {
    const r = it.word ? readWord(it.word, { capH: 19 }).html : '';
    return cell(col((it.pic ? pic(it.pic, 56) : '') + r + `<div class="fd-row" data-fd-chips="${esc(options.join('|'))}" style="gap:6px">${options.map((op) => (o.chipHtml ? o.chipHtml(op, it.answer === op) : chip(op, 30, `data-fd-answer="${op === it.answer ? 'right' : 'no'}"`))).join('')}</div>`, 4), cw, 'auto', `data-fd-chipitem="${k}" data-fd-chipanswer="${esc(it.answer)}"${it.word ? ` data-fd-chipword="${esc(it.word)}"` : ''}`, 'padding:5px 4px', 'fd-cell fd-white');
  }).join('');
  return { html: `<div data-fd-zone="${o.zone || 'chipwords'}" style="display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:${gap}px;width:${W}px">${html}</div>`, h: Math.ceil(n / cols) * 120 };
}
/** a picture and its word with a gap; the chips under it (St | Sp, pf | ck, ng | nk): the child writes the group into the gap */
function gapZone(items, options, level) {
  const n = items.length, gap = 10, cw = Math.floor((W - (n - 1) * gap) / n);
  const html = items.map(([w, g], k) => {
    const p = plain(w);
    const i = p.toLowerCase().indexOf(g.toLowerCase());
    const before = p.slice(0, i), after = p.slice(i + g.length);
    const part = (t) => (t ? `<div data-dk-box data-fd-part="${esc(t)}" style="line-height:0;flex-shrink:0">${textSvg(t, { capH: 18 }).svg}</div>` : '');
    const box = `<span class="ws-blankbox" data-dk-box data-fd-gapbox="${esc(g)}" style="display:block;width:${Math.round(18 * g.length + 12)}px;height:32px;box-sizing:border-box;flex-shrink:0"></span>`;
    return cell(col(pic(p, 60) + `<div class="fd-row" style="gap:2px;align-items:flex-end">${part(before)}${box}${part(after)}</div>` + `<div class="fd-row" style="gap:6px">${options.map((op) => chip(op, 26, `data-fd-answer="${op === g ? 'right' : 'no'}"`)).join('')}</div>`, 5), cw, 'auto', `data-fd-gapitem="${k}" data-fd-gapword="${esc(p)}" data-fd-key="${esc(g)}"`, 'padding:5px 3px', 'fd-cell fd-white');
  }).join('');
  return { html: `<div data-fd-zone="gap" style="display:flex;gap:${gap}px;width:${W}px">${html}</div>`, h: 150 };
}
/** the four rare letters: write one word for each (open: the key lists examples) */
function ownWordZone(st) {
  const rows = st.units.map((u) => `<div class="fd-row" data-fd-ownword="${esc(u.id)}" style="gap:10px;width:${Math.floor(W / 2) - 8}px">${cell(textSvg(u.lanes[0], { capH: 22 }).svg, 44, 44, '', '', 'fd-cell fd-white')}<div data-dk-box data-dk-writerow="1" style="line-height:0">${writingRow({ w: Math.floor(W / 2) - 62, h: 58, glyphH: 34, xHeight: true }).svg}</div></div>`);
  return { html: `<div data-fd-zone="ownword" style="display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;width:${W}px">${rows.join('')}</div>`, h: 120 };
}

/* ================================================================ the page */
/**
 * What each level of each stage prints beyond the letter rows and the hunt (in this order). Level 1: the letter rows, the
 * hunt and write rows. syll = a row of syllables, row = words without a picture (the designer's words that have none),
 * match = words joined to their pictures, l3 = the lesson's third-level task, chsort = the two sounds of ch (it takes the
 * hunt's place on levels 2 and 3 of stage 12), vfw = f or w (stage 15).
 */
const PLAN = {
  1: { 2: ['syll', 'match'], 3: ['syll', 'match', 'l3'] },
  2: { 2: ['syll', 'match'], 3: ['match', 'l3'] },
  3: { 2: ['syll', 'sumzisch', 'match'], 3: ['sumzisch', 'l3'] },
  4: { 2: ['syll', 'row', 'match'], 3: ['row', 'match', 'l3'] },
  5: { 2: ['row', 'match'], 3: ['row', 'match', 'l3'] },
  6: { 2: ['row', 'match'], 3: ['match', 'l3'] },
  7: { 2: ['row', 'match'], 3: ['match', 'l3'] },
  8: { 2: ['row', 'match'], 3: ['match', 'l3'] },
  9: { 2: ['row', 'match'], 3: ['match', 'l3'] },
  10: { 2: ['row', 'match'], 3: ['match', 'l3'] },
  11: { 2: ['row', 'match'], 3: ['match', 'l3'] },
  12: { 2: ['match'], 3: ['match', 'l3'] },
  13: { 2: ['row', 'match'], 3: ['match', 'l3'] },
  14: { 2: ['row'], 3: ['row', 'l3'] },
  15: { 2: ['match', 'vfw'], 3: ['vfw', 'l3'] },
  16: { 2: ['row'], 3: ['l3'] },
  17: { 2: ['match'], 3: ['match', 'l3'] },
  18: { 2: ['row', 'match'], 3: ['match', 'l3'] },
  19: { 2: ['row', 'write'], 3: ['row', 'l3'] },
};
/** the page: first every zone's content is DRAWN (the most constrained first, each picture once on the page), then built */
function buildFibel(stageN, level, rng) {
  const st = B.STAGES[stageN];
  const used = new Set(st.units.map((u) => u.anlaut));
  const meta = { stage: stageN, level, hunt: [], read: [], tasks: [] };
  const plan = level === 1 ? [] : PLAN[stageN][level];
  const D = {};
  const light = !!st.schwaLight;
  const colorAt = st.finalD ? (w) => { const p = plain(w); return (i, ch) => (i === p.length - 1 && ch === 'd' ? T.coral : null); } : null;
  // 0. a stage that draws its hunt first on this level (stage 18 Stufe 3: the sound sort keeps four pictures)
  const huntFirst = !!(st.huntFirst && st.huntFirst[level]);
  if (huntFirst) D.hunt = drawHunt(st, rng, used, level);
  if (huntFirst) D.hunt.cards.forEach((c) => used.add(c.w));
  // 1. the third-level task
  if (plan.includes('l3')) D.l3 = drawL3(st, level, rng, used, meta);
  // 2. the words joined to pictures (a stage may draw them after the hunt on a level: matchLast)
  const matchLast = !!(st.matchLast && st.matchLast[level]);
  const drawMatch = () => {
  if (plan.includes('match')) {
    if (stageN === 1) { D.match = { words: ['Ma-ma'] }; used.add('Mama'); }
    else { const words = pickReadWords(level === 3 && st.read3 ? st.read3 : st.read, st.readN || (stageN === 5 && level === 3 ? 2 : (stageN === 3 || stageN === 10 || stageN === 12) && level === 3 ? 3 : 4), rng, used, stageN); words.forEach((w) => used.add(plain(w))); D.match = { words }; }
  }
  };
  if (!matchLast) drawMatch();
  if (plan.includes('sumzisch')) {
    used.add('Biene');   // the bee is the chip: never a picture of the hunt beside it
    // the s that hums (at the start) and the s that hisses (at the end): two pictures of each, the side random
    const zs = rng.shuffle(st.sumZisch.summt.filter((w) => !used.has(w))).slice(0, 2).map((w) => ({ word: null, pic: w, answer: 'summt' }))
      .concat(rng.shuffle(st.sumZisch.zischt.filter((w) => !used.has(w))).slice(0, 2).map((w) => ({ word: null, pic: w, answer: 'zischt' })));
    D.sumzisch = rng.shuffle(zs);
    D.sumzisch.forEach((x) => used.add(x.pic));
    meta.tasks.push(...D.sumzisch.map((x) => 'sz:' + x.pic + ':' + x.answer));
  }
  if (plan.includes('vfw')) {
    // a RETIRED word (third element { retired }, 2026-11-30: Pullover, said with f by many southern German and Austrian
    // children) is shuffled as before and dropped after the shuffle: a page that never showed it keeps its words
    { const live = (x) => !(x[2] && x[2].retired);
      const fs_ = rng.shuffle(st.vfw.filter(([w, a]) => a === 'f' && !used.has(plain(w)))).filter(live), ws_ = rng.shuffle(st.vfw.filter(([w, a]) => a === 'w' && !used.has(plain(w)))).filter(live); const m = Math.min(2, fs_.length, ws_.length); D.vfw = rng.shuffle(fs_.slice(0, m).concat(ws_.slice(0, m))).map(([w, a]) => ({ word: w, pic: plain(w), answer: a })); }
    D.vfw.forEach((x) => used.add(x.pic));
    meta.tasks.push(...D.vfw.map((x) => 'v:' + x.word));
  }
  // 3. the hunt (stage 12, levels 2-3: the two sounds of ch on eight pictures instead)
  if (stageN === 12 && level >= 2) {
    // six pictures in three columns on both levels, three of each sound (the page also carries the Z words and, on level 3, the ich sentences)
    const ach = rng.shuffle(st.chSort.ach.filter((w) => !used.has(w))), ich = rng.shuffle(st.chSort.ich.filter((w) => !used.has(w)));
    // (two ach pictures read as their word: Koch, Drache; so two of ach and three of ich, never more than one apart)
    const nA = Math.min(ach.length, 3), nI = Math.min(ich.length, nA + 1), cards = ach.slice(0, nA).map((w) => ({ w, answer: 'ach' })).concat(ich.slice(0, nI).map((w) => ({ w, answer: 'ich' })));
    D.hunt = { kind: 'chsort', options: ['ach', 'ich'], cards: rng.shuffle(cards) };
  } else if (!huntFirst) D.hunt = drawHunt(st, rng, used, level);
  if (!huntFirst) D.hunt.cards.forEach((c) => used.add(c.w));
  if (matchLast) drawMatch();
  meta.hunt = D.hunt.cards.map((c) => `${c.w}:${c.hit || c.answer || '-'}`);
  // 4. the reading words without a picture, the syllables
  if (plan.includes('row')) { D.row = rng.shuffle((level === 3 && st.row3 ? st.row3 : st.row).slice()).slice(0, stageN === 16 ? 6 : 5); meta.read.push(...D.row.map((x) => 'r:' + x)); }
  if (plan.includes('syll')) { D.syll = rng.shuffle(st.syll.slice()).slice(0, 8); meta.read.push(...D.syll.map((x) => 's:' + x)); }
  if (D.match) {
    if (stageN === 1) { const pics = rng.shuffle(['Mama'].concat(rng.shuffle(st.readFoils.filter((w) => !used.has(w))).slice(0, 2))); pics.forEach((p) => used.add(p)); D.match.pics = pics; }
    else if (level === 3 && st.read3Foils) { const foil = rng.shuffle(st.read3Foils.filter((w) => !used.has(w)))[0]; used.add(foil); D.match.pics = rng.shuffle(D.match.words.map(plain).concat([foil])); }
    else D.match.pics = rng.shuffle(D.match.words.map(plain));
    meta.read.push(...D.match.words.map((x) => 'm:' + x), ...D.match.pics.map((p) => 'p:' + p));
  }
  // build, in the order of the page
  const zones = [letterRows(st, level)];
  zones.push(D.hunt.kind === 'chsort' ? chSortZone(D.hunt, level) : huntZone(D.hunt, level));
  if (level === 1) zones.push(writeZone(st));
  for (const z of plan) {
    if (z === 'syll') zones.push(syllZone(D.syll, { light }));
    if (z === 'sumzisch') zones.push(sumZischZone(D.sumzisch));
    if (z === 'write') zones.push(writeZone(st));
    if (z === 'row') zones.push(rowZone(D.row, { light, colorAt, capH: level === 3 ? 21 : 24 }));
    if (z === 'match') zones.push(matchZone(D.match.words, D.match.pics, level, { light, colorAt, big: stageN === 1 }));
    // stage 8: the final d, named with the page's own words (a line for the teacher)
    if (z === 'match' && st.finalD) { const ds = [...new Set([].concat(D.row || [], D.match.words).map(plain).filter((w) => /d$/.test(w)))]; if (ds.length) zones.push({ html: `<span class="fd-tline" data-fd-teacher="finald" data-fd-dwords="${esc(ds.join('|'))}">Am Ende von ${esc(ds.length > 1 ? ds.slice(0, -1).join(', ') + ' und ' + ds[ds.length - 1] : ds[0])} hört man t, man schreibt d.</span>`, h: 16 }); }
    if (z === 'vfw') zones.push(chipWordsZone(D.vfw, ['f', 'w'], level, { zone: 'vfw' }));
    if (z === 'l3') zones.push(...D.l3);
  }
  return { zones, meta };
}
/** stage 3: a picture with a bee (the s hums) and a snake (the s hisses): the child circles what it hears */
function sumZischZone(items) {
  const chipFor = (op, right) => `<span class="fd-chip" data-dk-box data-fd-chip="${op}" data-fd-answer="${right ? 'right' : 'no'}" style="width:48px;height:34px">${op === 'summt' ? pic('Biene', 28, 'data-fd-chipicon="1"') : `<div style="line-height:0" data-fd-chipicon="snake">${ART.snake(40)}</div>`}</span>`;
  const n = items.length, gap = 10, cw = Math.floor((W - (n - 1) * gap) / n);
  const html = items.map((it, k) => cell(col(pic(it.pic, 46) + `<div class="fd-row" data-fd-chips="summt|zischt" style="gap:10px">${chipFor('summt', it.answer === 'summt')}${chipFor('zischt', it.answer === 'zischt')}</div>`, 5), cw, 'auto', `data-fd-chipitem="${k}" data-fd-chipanswer="${it.answer}" data-fd-szword="${esc(it.pic)}"`, 'padding:5px 4px', 'fd-cell fd-white')).join('');
  return { html: `<div data-fd-zone="sumzisch" style="display:flex;gap:${gap}px;width:${W}px">${html}</div>`, h: 120 };
}
/** the eight pictures of stage 12 with the two chips: the Buch picture (ch as in Buch) and the word ich (ch as in ich) */
function chSortZone(hunt, level) {
  const chipFor = (op, right) => (op === 'ach'
    ? `<span class="fd-chip" data-dk-box data-fd-chip="ach" data-fd-answer="${right ? 'right' : 'no'}" style="width:44px;height:32px">${pic('Buch', 26, 'data-fd-chipicon="1"')}</span>`
    : `<span class="fd-chip" data-dk-box data-fd-chip="ich" data-fd-answer="${right ? 'right' : 'no'}" style="width:48px;height:32px;line-height:0">${textSvg('ich', { capH: 13, attrs: 'data-fd-read="ich"' }).svg}</span>`);
  // Stufe 3 (review round 2): the five cards in ONE row, the chips under each picture, so the picture keeps about its
  // Stufe-2 size on the full page (two rows with the chips beside it shrank it to 1.5 cm)
  const row = false;
  return huntZone(hunt, level, { row, cols: level === 3 ? hunt.cards.length : undefined, chipsHtml: (c) => `<div class="fd-row" data-fd-chips="ach|ich" style="gap:8px${row ? ';flex-direction:column;flex:0 0 auto' : ''}">${chipFor('ach', c.answer === 'ach')}${chipFor('ich', c.answer === 'ich')}</div>` });
}
/** the lesson's third-level task: its content drawn (the pictures it shows marked as used), its zones returned */
function drawL3(st, level, rng, used, meta) {
  const l3 = st.l3, stageN = st.n;
  const free = (w) => !used.has(w);
  if (l3.kind === 'copy') { const ws = rng.shuffle(st.copy.slice()).slice(0, l3.n); meta.tasks.push(...ws.map((w) => 'copy:' + w)); return [copyZone(ws, level)]; }
  if (l3.kind === 'read3') { const ws = rng.shuffle(st.copy.filter((w) => !st.read3.includes(w))).slice(0, 2); meta.tasks.push(...ws.map((w) => 'copy:' + w)); return [copyZone(ws, level)]; }
  if (l3.kind === 'colour') {
    const s = rng.pick(l3.sentences); meta.tasks.push('colour:' + s);
    if (!l3.copy) return [colourZone(s)];
    // the girl to colour at the left, the two words to trace and copy at the right
    meta.tasks.push(...l3.copy.map((w) => 'copy:' + w));
    const r = readWord(s, { capH: 22, sentence: true });
    const copies = l3.copy.map((w) => `<div class="fd-row" style="gap:8px"><div data-dk-box data-fd-write="${esc(w)}" style="line-height:0">${strokeWordLane({ text: plain(w), w: 190, h: 50, glyphH: 30, reps: 1 }).svg}</div><div data-dk-box data-dk-writerow="1" style="line-height:0">${writingRow({ w: 170, h: 50, glyphH: 30, xHeight: true }).svg}</div></div>`).join('');
    return [{ html: `<div data-fd-zone="colour" style="display:flex;align-items:center;justify-content:space-between;gap:12px;width:${W}px"><div class="fd-col" style="gap:6px">${r.html}${cell(ART.people('girl', 96, 104), 104, 112, 'data-fd-colourme="lila"', '', 'fd-cell fd-white')}</div><div data-fd-zone="copy" style="display:flex;flex-direction:column;gap:6px">${copies}</div></div>`, h: 150 }];
  }
  if (l3.kind === 'roses') {
    const cs = rng.shuffle(l3.colours.slice()), sides = balancedSides(cs.length, rng);
    const rose = (c, k) => `<div data-fd-pic="Rose~${c === 'ro-sa' ? 'rosa' : 'lila'}~${k}" data-fd-rosecolour="${c}" style="line-height:0">${ART.rose(c === 'ro-sa' ? 'pink' : 'lilac', 62)}</div>`;
    const items = cs.map((c, k) => { const other = c === 'ro-sa' ? 'li-la' : 'ro-sa'; return { s: `Die Ro-se ist ${c}.`, options: bySide(sides[k], { html: rose(c, k), right: true }, { html: rose(other, k), right: false }) }; });
    meta.tasks.push(...items.map((x) => 'pick:' + x.s));
    return [pickZone(items, level), { html: `<span class="fd-tline" data-fd-teacher="colour" style="align-self:flex-end">Bitte farbig drucken: Die Farbe entscheidet.</span>`, h: 16 }];
  }
  if (l3.kind === 'pickColour') {
    const items = [];
    for (const kind of rng.shuffle(l3.who.slice()).slice(0, l3.n)) {
      const c = rng.pick(['ro-sa', 'li-la']), other = c === 'ro-sa' ? 'li-la' : 'ro-sa';
      const name = kind === 'girl' ? rng.pick(l3.names.girl) : kind === 'mama' ? 'Ma-ma' : 'O-ma';
      const top = (x) => (x === 'ro-sa' ? 'pink' : 'purple');
      const draw = (x) => (kind === 'girl' ? ART.people('kind', 76, 78, { top: top(x) }) : ART.people(kind, 76, 78, { top: top(x) }));
      items.push({ s: `${name} ist ${c}.`, options: bySide(rng.next() < 0.5, { html: draw(c), right: true }, { html: draw(other), right: false }) });
      meta.tasks.push(`pick:${name}:${c}`);
    }
    return [pickZone(items, level)];
  }
  if (l3.kind === 'fit') { const items = pickFit(rng, l3.n, used); items.forEach((x) => used.add(x.pic)); meta.tasks.push(...items.map((x) => 'fit:' + x.s)); return [fitZone(items)]; }
  if (l3.kind === 'pick') { const items = pickPick(stageN, rng, l3.n, used); meta.tasks.push(...items.map((x) => 'pick:' + x.s)); return [pickZone(items, level)]; }
  if (l3.kind === 'text') { const t = rng.pick(B.SENT.text9.filter((x) => x.options.every(free))); t.options.forEach((w) => used.add(w)); meta.tasks.push('text:' + t.q); return [textZone(t, rng)]; }
  if (l3.kind === 'draw') { const ss = rng.shuffle(B.SENT.draw10.slice()).slice(0, 2); meta.tasks.push(...ss.map((s) => 'draw:' + s)); return [drawZone(ss)]; }
  if (l3.kind === 'underline') { const ss = rng.shuffle(B.SENT.sch11.slice()).slice(0, 3); meta.tasks.push(...ss.map((s) => 'u:' + s)); return [underlineZone(ss, 'sch')]; }
  if (l3.kind === 'ich') {
    const cand = rng.shuffle(B.SENT.ich12.filter((x) => free(x.right) && x.wrong.every(free))).slice(0, 2);
    cand.forEach((x) => [x.right, ...x.wrong].forEach((w) => used.add(w)));
    const sides = balancedSides(cand.length, rng);
    const items = cand.map((x, k) => ({ s: x.s, options: bySide(sides[k], { html: pic(x.right, 54), right: true }, { html: pic(x.wrong[0], 54), right: false }) }));
    meta.tasks.push(...items.map((x) => 'ich:' + x.s));
    return [pickZone(items, level)];
  }
  if (l3.kind === 'pairs' && l3.mixed) {
    // live fix 2026-11-30: the dots never tell the number. Four kinds of word — with dots and many (Hüte), without dots
    // and one (Hut), with dots and one (Möwe), without dots and many (Hunde) — and a group of three holds three DIFFERENT
    // kinds, so it always holds one of the last two, and over the pages each kind is as frequent as the others
    const picOf = (w) => (B.PICS[w] || {}).pic;
    const takenPic = new Set([...used].map(picOf).filter(Boolean));
    const ok = ([a, b]) => free(plain(a)) && free(plain(b)) && !takenPic.has(picOf(plain(a)));
    const umlPl = rng.shuffle(st.pairs.filter(ok));
    const KINDS = { umlMany: () => [umlPl, true], plainOne: () => [umlPl, false], umlOne: () => [rng.shuffle(st.pairsUml.filter(ok)), false], plainMany: () => [rng.shuffle(st.pairsPlain.filter(ok)).filter(([a]) => !((B.DOTS_ALSO || {})[plain(a)] || []).length), true] };   // (live fix round 9, 2026-12-01) (R12-1) the duckling «Küken»
    const kinds = rng.shuffle(Object.keys(KINDS)).slice(0, l3.n);
    const sides = balancedSides(l3.n, rng);
    const items = kinds.map((kind, k) => {
      const [pool, many] = KINDS[kind]();
      const pr = pool.find((x) => ok(x));
      if (!pr) throw new Error(`fibel stage ${st.n}: no free pair of the kind ${kind}`);
      const [a, b] = pr, sg = plain(a), pl = plain(b);
      used.add(sg); used.add(pl); takenPic.add(picOf(sg));
      return { w: many ? b : a, right: many ? pl : sg, wrong: many ? sg : pl, rightFirst: sides[k], kind };
    });
    meta.tasks.push(...items.map((x) => 'pair:' + x.w));
    return [pairsZone(items)];
  }
  if (l3.kind === 'pairs') {
    const sides = balancedSides(l3.n, rng);
    const items = rng.shuffle(st.pairs.slice()).slice(0, l3.n).map(([a, b], k) => { const many = rng.next() < 0.5; const sg = plain(a), pl = plain(b); return { w: many ? b : a, right: many ? pl : sg, wrong: many ? sg : pl, rightFirst: sides[k] }; });
    items.forEach((x) => { used.add(x.right); used.add(x.wrong); });
    meta.tasks.push(...items.map((x) => 'pair:' + x.w));
    return [pairsZone(items)];
  }
  if (l3.kind === 'auword') { const items = rng.shuffle(st.auWords.slice()).slice(0, l3.n).map((x) => Object.assign(x.slice(), { withPic: !!B.PICS[plain(x[0])] && free(plain(x[0])) })); items.forEach((x) => { if (x.withPic) used.add(plain(x[0])); }); meta.tasks.push(...items.map((x) => 'au:' + x[0])); return [auZone(items)]; }
  if (l3.kind === 'sentencesDraw') { const ss = rng.shuffle(B.SENT.ie15.slice()).slice(0, 3); meta.tasks.push(...ss.map((s) => 's:' + s)); return [sentencesZone(ss), { html: `<div class="fd-draw" data-dk-box data-fd-drawbox="own" style="width:${W}px;height:auto;min-height:122px;flex:1 1 auto"></div>`, h: 150 }]; }
  if (l3.kind === 'gap') {
    // half the gaps of each kind (the answer never mostly the first chip)
    const keys = [...new Set(st.gaps.map((g) => g[1]))];
    const items = rng.shuffle(keys.flatMap((k, j) => rng.shuffle(st.gaps.filter(([w, g]) => g === k && free(plain(w)))).slice(0, Math.floor(l3.n / keys.length) + (j < l3.n % keys.length ? 1 : 0))));
    items.forEach((x) => used.add(plain(x[0])));
    const options = stageN === 16 ? ['St', 'Sp'] : stageN === 17 ? ['pf', 'ck'] : ['ng', 'nk'];
    meta.tasks.push(...items.map((x) => 'gap:' + x[0]));
    const out = [gapZone(items, options, level)];
    if (l3.copy) { const ws = rng.shuffle(l3.copy.slice()).slice(0, 1); meta.tasks.push(...ws.map((w) => 'copy:' + w)); out.push(copySentenceZone(ws)); }
    return out;
  }
  if (l3.kind === 'ownword') { meta.tasks.push('own'); return [ownWordZone(st)]; }
  throw new Error('fibel-de: no level-3 task ' + l3.kind);
}
/** sentences to read, one under the other (stage 15: the child draws one of them) */
function sentencesZone(sentences) {
  const items = sentences.map((s) => readWord(s, { capH: 22, sentence: true }).html);
  return { html: `<div data-fd-zone="sentences" style="display:flex;flex-direction:column;gap:8px;width:${W}px;align-items:flex-start;padding-left:20px;box-sizing:border-box">${items.join('')}</div>`, h: 0 };
}
/** a sentence printed to read, with a writing line under it to copy it (stage 16) */
function copySentenceZone(sentences) {
  const rows = sentences.map((s) => readWord(s, { capH: 22, sentence: true, write: true }).html + `<div data-dk-box data-dk-writerow="1" style="line-height:0">${writingRow({ w: W, h: 54, glyphH: 32, xHeight: true }).svg}</div>`);
  return { html: `<div data-fd-zone="copysentence" style="display:flex;flex-direction:column;gap:4px;width:${W}px;align-items:flex-start">${rows.join('')}</div>`, h: 90 };
}
/** stage 6: picture + sentence, true and false balanced (one true, one false a page when two) */
function pickFit(rng, n, used) {
  const all = B.SENT.fit6;
  const pics = rng.shuffle([...new Set(all.map((x) => x.pic))].filter((p) => !used.has(p))).slice(0, n);
  const truths = Array.from({ length: n }, () => (rng.next() < 0.5 ? 1 : 0));
  return pics.map((p, k) => { const c = all.filter((x) => x.pic === p && x.t === truths[k]); return rng.pick(c.length ? c : all.filter((x) => x.pic === p)); });
}
/** stage 7/8: a sentence and two pictures (one group a page; neither picture's thing elsewhere on the page) */
function pickPick(stageN, rng, n, used) {
  const all = B.SENT['pick' + stageN].filter((x) => !x.skip && !used.has(x.noun) && !(x.wrongNoun && used.has(x.wrongNoun)));
  const out = [], groups = new Set();
  const st = B.STAGES[stageN], readLeft = (u) => (st.read || []).map(plain).filter((w) => B.PICS[w] && !u.has(w)).length;
  for (const x of rng.shuffle(all.slice())) {
    if (out.length >= n || groups.has(x.group)) continue;
    // never a pick that leaves fewer than three words with pictures for the match (with two, the second pair is forced)
    if (readLeft(new Set([...used, x.noun].concat(x.wrongNoun ? [x.wrongNoun] : []))) < 3) continue;
    groups.add(x.group); out.push(x); used.add(x.noun); if (x.wrongNoun) used.add(x.wrongNoun);
  }
  const img = (p, word) => `<img class="ws-icon" src="${src(p)}" alt="" style="width:72px;height:72px;display:block;object-fit:contain" data-fd-pic="${esc(word)}" data-fd-picref="${esc(p)}">`;
  const sides = balancedSides(out.length, rng);
  return out.map((x, k) => ({ s: x.s, options: bySide(sides[k], { html: img(x.right, x.noun), right: true }, { html: img(x.wrong, (x.wrongNoun || x.noun) + (x.wrongNoun ? '' : '~')), right: false }) }));
}

/* ================================================================ the bank check (when this file loads) */
function fibelBankFaults() {
  const f = [];
  for (const st of B.STAGES) {
    if (!st) continue;
    const N = st.n, need = (w, what) => { if (!S.readable(w, N)) f.push(`stage ${N} ${what}: "${w}" is not readable at stage ${N} (${S.parse(w).why || 'stage ' + S.wordStage(w)})`); };
    for (const w of [].concat(st.syll || [], st.read || [], st.read3 || [], st.row || [], st.copy || [])) need(w, 'word');
    for (const w of [].concat(st.read || [], st.read3 || [])) if (!B.PICS[plain(w)]) f.push(`stage ${N}: the reading word "${w}" has no picture`);
    for (const u of st.units) if (!B.PICS[u.anlaut]) f.push(`stage ${N}: no picture for the Anlautbild ${u.anlaut}`);
    const H = st.hunt;
    if (H.kind === 'circle') for (const t of H.targets) for (const w of t.pool) { if (!B.PICS[w]) f.push(`stage ${N}: no picture for the hunt word ${w}`); else if (!hitsTarget(w, t)) f.push(`stage ${N}: the hunt word ${w} does not ${t.pos === 'initial' ? 'begin with' : 'carry'} ${t.pieces.join('/')}`); }
    if (H.kind === 'chips') for (const o of H.options.concat(H.third ? [H.third] : [])) for (const w of o.pool) { if (!B.PICS[w]) f.push(`stage ${N}: no picture for ${w}`); const others = H.options.concat(H.third ? [H.third] : []).filter((x) => x !== o && hitsTarget(w, x)); if (!hitsTarget(w, o) || others.length) f.push(`stage ${N}: the chips word ${w} is not exactly "${o.chip}"`); }
  }
  for (const [k, list] of Object.entries(B.SENT)) {
    const N = Number((k.match(/\d+/) || [19])[0]);
    for (const x of list) { if (x.skip) continue; const s = typeof x === 'string' ? x : (x.s || ''); for (const w of S.unreadable(s, N)) f.push(`${k}: "${w}" in "${s}" is not readable at stage ${N}`); if (x.text) for (const t of x.text.concat([x.q])) for (const w of S.unreadable(t, N)) f.push(`${k}: "${w}" in "${t}" is not readable at stage ${N}`); }
  }
  return f;
}
{ const f = fibelBankFaults(); if (f.length) throw new Error('fibel-de: the bank is not sound:\n  ' + f.join('\n  ')); }

/* ================================================================ the page check */
function fibelVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk="fibel"]');
  if (!R) return ['no fibel root'];
  const rect = (e) => e.getBoundingClientRect();
  // every picture loaded and inside its cell; no picture smaller than 40 px in the hunt
  R.querySelectorAll('[data-fd-hunt]').forEach((c) => { const im = c.querySelector('img, svg[data-fd-people], svg[data-fd-many]'); if (!im) f.push('a hunt card without its picture'); else if (rect(im).width < 39) f.push(`a hunt picture ${Math.round(rect(im).width)} px`); });
  // chips: exactly one right chip in every chips group
  R.querySelectorAll('[data-fd-chips]').forEach((g) => { const a = [...g.querySelectorAll('[data-fd-answer]')].map((e) => e.dataset.fdAnswer); if (a.filter((x) => x === 'right').length !== 1) f.push('a chips group without exactly one right chip'); });
  // every word to read: its arcs one per Silbe, under the letters, inside the page
  R.querySelectorAll('[data-fd-read], [data-fd-sentence]').forEach((e) => {
    const word = e.dataset.fdRead || e.dataset.fdSentence;
    const nSyl = word.split(' ').map((w) => w.replace(/[^A-Za-zÄÖÜäöüß-]/g, '')).filter(Boolean).reduce((n, w) => n + w.split('-').length, 0);
    const arcs = e.querySelectorAll('[data-fd-arc]').length;
    if ((arcs || e.dataset.fdWitharcs) && arcs !== nSyl) f.push(`"${word}": ${arcs} arcs for ${nSyl} Silben`);
    if (rect(e).height < 14) f.push(`"${word}" is drawn ${Math.round(rect(e).height)} px high`);
  });
  // every tracing lane draws inside its own box (an svg with overflow visible would spill over its neighbour)
  R.querySelectorAll('[data-fd-lane] svg, [data-fd-writerow] svg').forEach((sv) => { try { const bb = sv.getBBox(), vb = sv.viewBox.baseVal; if (vb && vb.width && (bb.x < vb.x - 2 || bb.x + bb.width > vb.x + vb.width + 2)) f.push(`the lane "${sv.parentNode.dataset.fdLane || sv.parentNode.dataset.fdWriterow}" draws past its box`); } catch (e) { /* not rendered */ } });
  // the match zone: every word has its picture, once
  const m = [...R.querySelectorAll('[data-fd-match]')].map((e) => e.dataset.fdMatch), t = [...R.querySelectorAll('[data-fd-target]')].map((e) => e.dataset.fdTarget);
  m.forEach((w) => { if (t.filter((x) => x === w).length !== 1) f.push(`the word "${w}" has ${t.filter((x) => x === w).length} pictures to join`); });
  if (new Set(t).size !== t.length) f.push('two pictures of one word in the match zone');
  // the lanes: every lane of every letter card is there
  R.querySelectorAll('[data-fd-unit]').forEach((u) => { if (!u.querySelector('[data-lcs-prim]')) f.push(`the letter ${u.dataset.fdUnit} has no tracing lane`); });
  // no picture appears twice on a page (the hunt, the reading, the Anlautbild)
  const pics = [...R.querySelectorAll('[data-fd-pic]:not([data-fd-chipicon])')].map((e) => e.dataset.fdPic).filter(Boolean);
  const dup = pics.filter((p, i) => pics.indexOf(p) !== i && !['Buch'].includes(p));
  if (dup.length) f.push('a picture twice on the page: ' + [...new Set(dup)].join(', '));
  return f;
}

/** makeFibelType({ id, slug, stage, i18n }) */

// (live fix round 8: every German Fibel type is ask-guarded like G1-684 — lib/ask-guard.js; G1-684 guards itself)
function fibelGuard(spec) {
  // (the asked check reads the Fibel's own words: lib/ask-guard.js fibelAskView — a must is refused in its role)
  if (/^G1-(679|6[89]\d|70\d)$/.test(spec.id) && spec.id !== 'G1-684') { const AG = require('../../lib/ask-guard.js'); AG.guard(spec, [spec.id], { view: AG.fibelAskView }); }
  return spec;
}
function makeFibelType({ id, slug, stage, i18n, exerciseType = 'letter-of-the-week' }) {
  if (!B.STAGES[stage]) throw new Error('fibel-de: no stage ' + stage);
  return fibelGuard({
    id, slug, gradeBand: 'G1', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    // (Stage F-5, 2026-12-08) the unit check's cards and writing tasks (de-checks.js); the page build is untouched
    ...require('./de-checks.js').hooks('fibel:' + stage),
    fibelStage: stage,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German letter lesson)`);
      const level = Number(lv) || 2;
      const { zones, meta } = buildFibel(stage, level, ctx.rng);
      const html = zones.map((z) => z.html).join('');
      return {
        bodyHtml: `<style>${DK.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="fibel" data-fd-stage="${stage}" data-fd-level="${level}" style="justify-content:flex-start;gap:10px">${html}</div>`,
        meta: { mode: 'fibel', ...meta },
      };
    },
    levelSetWords(meta) { return [].concat(meta.hunt || [], meta.read || [], meta.tasks || []).map(String); },
    async verify(page) {
      const G = require('./dk-g1.js');
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(G.g1VerifyInPage), await page.evaluate(fibelVerifyInPage));
    },
  });
}

module.exports = { matchZoneFor: (words, pics, level) => matchZone(words, pics, level), makeFibelType, buildFibel, textSvg, readWord, hitsTarget, foilOk, fibelBankFaults, fibelVerifyInPage, quietSyllables, CSS, W };
