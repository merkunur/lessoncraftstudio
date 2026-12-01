/**
 * sv-b-kit.js — the layout kit of Batch SV-B (Daily Teaching System Stage F-3, 2026-11-29), shared by the three factories
 * samtal-sv.js (talk, listening, show-and-tell and screen pages), bocker-sv.js (books, stories, poems and fact texts) and
 * skriva-sv.js (name, handwriting and writing frames).
 *
 *   pic          a library colour picture of a bank word (data/literacy/sv-b.js PICS), stamped data-svb-pic
 *   label        a short text the TEACHER reads (a heading, a rule under its picture, a question beside its sign), in
 *                Nunito / Baloo; stamped data-svb-label. Förskoleklass pages print nothing else: the child reads nothing.
 *   read         a word or a sentence the CHILD reads or copies, drawn in school print (sv-a-kit.js textSvg, the solid
 *                strokes of data/tracing/letter-strokes.js) and stamped data-sv-read / data-sv-sentence: the gate checks
 *                every one against the reading scope of the lesson's stage
 *   writeRows    school writing lines with room for a six-year-old's hand (one row at least 46 px from top line to base)
 *   teacher      the teacher's part at the foot of the page, 15 px (11 pt): what the class does, the text to read aloud
 *   svbVerifyInPage   the page check, run in the rendered page: pictures loaded and big enough; the teacher's text at
 *                11-12 pt and under the child's part; every closed group with one right answer; draw boxes, write rows,
 *                tick boxes and glue boxes big enough for a hand; printed words big enough to read; every text node of the
 *                child's part either a teacher's label or a stamped word to read
 * Nothing here reads a picture or the cache while the module loads (pictures resolve at build time).
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const SVA = require('./sv-a-kit.js');
const B = require('../../data/literacy/sv-b.js');

const T = TOK.color;
const W = 675;
const { esc, f1 } = SVA;
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };

const CSS = `
.svb-lab{display:block;font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};line-height:1.18;text-align:center}
.svb-head{display:block;font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal};line-height:1.15;white-space:nowrap}
.svb-card{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:#FFFFFF;border:2.5px solid ${T.teal};border-radius:14px;padding:6px;position:relative;flex-shrink:0}
.svb-soft{background:${T.cream};border:2px solid #F0E4CB}
.svb-box{box-sizing:border-box;display:block;border:2.5px solid ${T.ink};border-radius:8px;background:#FFFFFF;flex-shrink:0}
.svb-ring{box-sizing:border-box;display:block;border:2.5px solid ${T.ink};border-radius:50%;background:#FFFFFF;flex-shrink:0}
.svb-glue{box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:2.5px dashed ${T.teal};border-radius:10px;background:#FFFFFF;flex-shrink:0}
.svb-cut{box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:2px dashed ${T.ink};border-radius:4px;background:#FFFFFF;flex-shrink:0}
.svb-dot{box-sizing:border-box;display:block;border-radius:50%;background:${T.ink};flex-shrink:0}
`;

/* ================================================================ pictures */
function picPath(word) {
  const p = B.PICS[word];
  if (!p) throw new Error(`sv-b: no picture for "${word}"`);
  return p;
}
/** a library picture of a bank word in a px box (an optional height for a non-square box) */
function pic(word, px, attrs = '', hpx, style = '') {
  return `<img class="ws-icon" data-svb-pic="${esc(word)}" data-svb-src="${esc(picPath(word))}"${attrs ? ' ' + attrs : ''} src="${src(picPath(word))}" alt="" style="width:${px}px;height:${hpx || px}px;display:block;object-fit:contain;flex-shrink:0;${style}">`;
}

/* ================================================================ texts */
/** a text the teacher reads (a label): size in px; o.head = a teal heading; o.align */
function label(text, size = 18, o = {}) {
  const cls = o.head ? 'svb-head' : 'svb-lab';
  return `<span class="${cls}" data-dk-box data-svb-label="${esc(text)}"${o.attrs ? ' ' + o.attrs : ''} style="font-size:${size}px;${o.align ? 'text-align:' + o.align + ';' : ''}${o.wrap ? 'white-space:normal;' : ''}${o.color ? 'color:' + o.color + ';' : ''}${o.width ? 'width:' + o.width + 'px;' : ''}">${esc(text)}</span>`;
}
/** a word or sentence the child READS (kind read | sentence | write), in school print, fitted to maxW */
function read(text, capH, o = {}) {
  let c = capH;
  if (o.maxW) { const fit = SVA.fitText(text, o.maxW, capH, Math.min(capH, o.minCap || 16)); c = fit || Math.min(capH, o.minCap || 16); }
  return SVA.readWord(text, { capH: c, kind: o.kind || 'read', attrs: o.attrs, colorAt: o.colorAt, color: o.color, underlineAt: o.underlineAt });
}
/**
 * A line (or a short text) the child READS, laid out word by word so single words can be marked: o.underline (word
 * indexes: a coral line under the word, data-svb-under), o.bold (indexes drawn with heavier strokes: data-svb-bold),
 * o.gap (an index replaced by a write box: data-svb-gapword holds the word, never printed), o.wordAttrs(i, w). The line
 * is stamped data-sv-sentence (the gate reads every word); each word data-sv-read. o.maxW wraps; o.space: px between words.
 */
function readLine(text, capH, o = {}) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const space = o.space || Math.round(capH * 0.75);
  const items = words.map((w, i) => {
    if (o.gap && o.gap.includes(i)) {
      const bw = Math.max(capH * 4.2, 110), bh = Math.max(46, Math.round(capH * 2.1));
      const punct = (w.match(/[.,!?]+$/) || [''])[0];
      return `<span style="display:inline-flex;align-items:flex-end;gap:2px;flex-shrink:0"><span class="svb-box" data-dk-box data-svb-gapword="${esc(w.replace(/[.,!?]+$/, ''))}" data-svb-write="1" style="width:${bw}px;height:${bh}px;border-radius:6px"></span>${punct ? SVA.readWord(punct, { capH, kind: 'punct' }).html : ''}</span>`;
    }
    const strokeW = o.bold && o.bold.includes(i) ? 5.6 : undefined;
    const t = SVA.textSvg(w, { capH, strokeW, color: o.color });
    const under = o.underline && o.underline.includes(i);
    const plain = w.replace(/[.,!?:]+$/, '');
    return `<div data-dk-box data-sv-read="${esc(plain)}"${under ? ' data-svb-under="1"' : ''}${strokeW ? ' data-svb-bold="1"' : ''}${o.wordAttrs ? ' ' + o.wordAttrs(i, plain) : ''} style="line-height:0;flex-shrink:0;${under ? `border-bottom:4px solid ${T.coral};padding-bottom:2px;` : ''}">${t.svg}</div>`;
  });
  // o.contents: the words take part in the flow of the parent (a text that wraps word by word, not sentence by sentence)
  if (o.contents) return `<div data-sv-sentence="${esc(words.join(' '))}"${o.attrs ? ' ' + o.attrs : ''} style="display:contents">${items.join('')}</div>`;
  return `<div data-sv-sentence="${esc(words.join(' '))}"${o.attrs ? ' ' + o.attrs : ''} style="display:flex;flex-wrap:wrap;align-items:flex-end;column-gap:${space}px;row-gap:${o.rowGap || 6}px;${o.maxW ? 'max-width:' + o.maxW + 'px;' : ''}${o.justify ? 'justify-content:' + o.justify + ';' : ''}">${items.join('')}</div>`;
}
/** the cap height at which a text fits a width (from hi down to lo), or lo */
const fitCap = (text, width, hi, lo) => SVA.fitText(text, width, hi, lo) || lo;

/* ================================================================ boxes */
const row = (inner, gap = 8, extra = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${extra}">${inner}</div>`;
const col = (inner, gap = 6, extra = '') => `<div style="display:flex;flex-direction:column;align-items:center;gap:${gap}px;${extra}">${inner}</div>`;
/** a card with a teal frame (o.soft: a cream card); w, h in px or 'auto' */
const card = (inner, w, h, attrs = '', style = '', soft = false) => `<div class="svb-card${soft ? ' svb-soft' : ''}" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${typeof w === 'number' ? w + 'px' : w};height:${typeof h === 'number' ? h + 'px' : h};${style}">${inner}</div>`;
/** a square box to tick or colour */
const tickBox = (px = 30, attrs = '') => `<span class="svb-box" data-dk-box data-svb-tick="1"${attrs ? ' ' + attrs : ''} style="width:${px}px;height:${px}px"></span>`;
/** a box to colour in a given colour (its frame in that colour) */
const colorBox = (px, color, attrs = '') => `<span class="svb-box" data-dk-box data-svb-colorbox="${esc(color)}"${attrs ? ' ' + attrs : ''} style="width:${px}px;height:${px}px;border-color:${color};border-width:4px"></span>`;
/** a box to draw in */
/** a box to draw in; grow: 'c' grows down in a column (its card must grow), 'v' stretches to the height of its row */
const drawBox = (w, h, attrs = '', grow = '') => `<div class="sv-draw" data-dk-box data-svb-draw="1"${attrs ? ' ' + attrs : ''} style="width:${w}px;${grow === 'c' ? `min-height:${h}px;flex:1 1 auto` : grow === 'v' ? `min-height:${h}px;align-self:stretch;flex:0 0 auto` : `height:${h}px`}"></div>`;
/** the style of a card that takes the rest of the page, and of a row that takes the rest of its card */
const GROW = 'flex:1 1 auto;';
const growRow = (inner, gap = 12, extra = '') => `<div style="display:flex;align-items:center;gap:${gap}px;width:100%;flex:1 1 auto;${extra}">${inner}</div>`;
/** a box to glue in (dashed teal) */
const glueBox = (w, h, attrs = '', inner = '') => `<div class="svb-glue" data-dk-box data-svb-glue="1"${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px">${inner}</div>`;
/** a piece to cut out (dashed black) with its content */
const cutPiece = (inner, w, h, attrs = '') => `<div class="svb-cut" data-dk-box data-svb-cut="1"${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px">${inner}</div>`;
/** school writing lines: n rows of w x rowH (rowH at least 46: room for a six-year-old's hand) */
function writeRows(n, w, rowH, attrs = '') {
  return `<div data-svb-writeblock="${n}"${attrs ? ' ' + attrs : ''} style="display:flex;flex-direction:column;gap:2px;flex-shrink:0">${Array.from({ length: n }, () => `<div data-dk-box data-dk-writerow="1" data-svb-write="1" style="line-height:0;flex-shrink:0">${SVA.writeLine(w, rowH, Math.round(rowH * 0.6))}</div>`).join('')}</div>`;
}
/** a writing line after a starter the child reads: [starter in school print] [line] */
function starterRow(starter, w, rowH, capH, attrs = '') {
  const r = read(starter, capH, { kind: 'read' });
  const lw = Math.max(80, Math.floor(w - r.w - 12));
  return `<div data-svb-starter="${esc(starter)}"${attrs ? ' ' + attrs : ''} style="display:flex;align-items:flex-end;gap:12px;width:${w}px;flex-shrink:0">${r.html}${writeRows(1, lw, rowH)}</div>`;
}
/** an svg in a marked box (a drawing) */
const art = (svg, attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${svg}</div>`;

/* ================================================================ the teacher's part */
/** lines: [{ b: 'Bold lead', t: 'text' }] or strings. Printed at 15 px (11 pt) under the child's part. */
const teacher = (lines, attrs = '') => SVA.teacher(lines, attrs);

/* ================================================================ the page check */
function svbVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk]');
  if (!R) return ['no sv-b root'];
  const F = R.dataset.svbGrade === 'F';
  // pictures: loaded and big enough to name (a sign may be smaller: data-svb-sign)
  const minPic = Number(R.dataset.svbMinpic || (F ? 50 : 44));
  R.querySelectorAll('img[data-svb-pic]').forEach((im) => {
    const r = im.getBoundingClientRect();
    if (!im.complete || !im.naturalWidth) f.push('a picture did not load: ' + im.dataset.svbPic);
    const min = im.hasAttribute('data-svb-signpic') ? 30 : minPic;
    if (Math.min(r.width, r.height) < min - 0.5) f.push(`a picture ${Math.round(Math.min(r.width, r.height))} px (${im.dataset.svbPic}; at least ${min})`);
  });
  // the teacher's part: 11-12 pt, under everything the child does
  const tch = [...R.querySelectorAll('[data-sv-teacher]')];
  // (BRIEF-3 item 8: a page whose every line is the teacher's own — dictation, answers, a text to listen to — has no strip, only
  // the teacher's page after it)
  if (tch.length > 1 || (!tch.length && !document.querySelector('[data-sv-tpage]'))) f.push(`${tch.length} teacher's parts (one)`);
  tch.forEach((t) => {
    const fs = parseFloat(getComputedStyle(t).fontSize);
    if (fs < 14.6 || fs > 16.1) f.push(`the teacher's text is ${fs} px (11-12 pt)`);
    const tr = t.getBoundingClientRect();
    R.querySelectorAll('[data-svb-pic], [data-sv-read], [data-sv-sentence], [data-svb-draw], [data-svb-write], [data-svb-tick], [data-svb-glue], [data-svb-cut], [data-svb-label]').forEach((e) => { if (t.contains(e)) return; const r = e.getBoundingClientRect(); if (r.bottom > tr.top + 1) f.push('the teacher\'s part is not under the child\'s part'); });
  });
  // closed groups: exactly one right answer, at least two choices
  R.querySelectorAll('[data-svb-one]').forEach((g) => { const a = [...g.querySelectorAll('[data-svb-answer]')].map((e) => e.dataset.svbAnswer); const n = a.filter((x) => x === 'right').length; if (n !== 1) f.push(`${g.dataset.svbOne}: ${n} right answers (one)`); if (a.length < 2) f.push(`${g.dataset.svbOne}: fewer than two choices`); });
  // boxes for a hand
  R.querySelectorAll('[data-svb-draw]').forEach((d) => { const r = d.getBoundingClientRect(); if (r.width < 90 || r.height < 70) f.push(`a draw box ${Math.round(r.width)}x${Math.round(r.height)} px (at least 90 x 70)`); });
  R.querySelectorAll('[data-svb-write]').forEach((d) => { const r = d.getBoundingClientRect(); if (r.height < 45.5) f.push(`a writing row ${Math.round(r.height)} px high (at least 46)`); if (r.width < 70) f.push(`a writing row ${Math.round(r.width)} px wide`); });
  R.querySelectorAll('[data-svb-tick], [data-svb-colorbox]').forEach((d) => { const r = d.getBoundingClientRect(); if (Math.min(r.width, r.height) < 23.5) f.push(`a box to tick ${Math.round(r.width)} px (at least 24)`); });
  R.querySelectorAll('[data-svb-glue]').forEach((d) => { const r = d.getBoundingClientRect(); if (Math.min(r.width, r.height) < 50) f.push(`a glue box ${Math.round(r.width)}x${Math.round(r.height)} px`); });
  // printed words: never smaller than a first reader's print
  R.querySelectorAll('[data-sv-read], [data-sv-sentence]').forEach((e) => { if (getComputedStyle(e).display === 'contents') return; const r = e.getBoundingClientRect(); if (r.height < 20) f.push(`a printed word only ${Math.round(r.height)} px high: ${e.dataset.svRead || e.dataset.svSentence}`); });
  // labels: readable size (a teacher's label of the child's part at least 14 px)
  R.querySelectorAll('[data-svb-label]').forEach((e) => { const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 13.5) f.push(`a label at ${fs} px: ${e.dataset.svbLabel}`); });
  // rule scenes (K-735, G1-732): ONE cue each, its own rule's, the cues of a page all different, none much smaller
  // than the hourglass (a six-year-old names the cue: örat, handen, timglaset, ögat)
  const CUE = { listen: 'ora', hand: 'hand', wait: 'timglas', look: 'oga' };
  const scenes = [...R.querySelectorAll('svg[data-svb-scene]')].filter((sv) => CUE[sv.dataset.svbScene]);
  if (scenes.length) {
    const sizes = [];
    scenes.forEach((sv) => {
      const cs = [...sv.querySelectorAll('[data-svb-cue]')];
      if (cs.length !== 1) { f.push(`the scene ${sv.dataset.svbScene} has ${cs.length} cues (one)`); return; }
      if (cs[0].dataset.svbCue !== CUE[sv.dataset.svbScene]) f.push(`the scene ${sv.dataset.svbScene} shows the cue ${cs[0].dataset.svbCue}`);
      const r = cs[0].getBoundingClientRect(); sizes.push([cs[0].dataset.svbCue, Math.max(r.width, r.height)]);
    });
    if (new Set(sizes.map((x) => x[0])).size < new Set(scenes.map((sv) => sv.dataset.svbScene)).size) f.push('two rule scenes show the same cue');
    const hg = sizes.filter((x) => x[0] === 'timglas').map((x) => x[1]);
    if (hg.length) { const ref = Math.min(...hg); sizes.forEach(([k, v]) => { if (v < ref * 0.8) f.push(`the cue ${k} is ${Math.round(v)} px, the hourglass ${Math.round(ref)} px`); }); }
  }
  // arrows to a part of a book cover (K-741): the tip at the part's left edge, at the part's height
  R.querySelectorAll('[data-svb-arrowto]').forEach((a) => {
    const t = R.querySelector(`[data-svb-cover] [data-svb-part="${a.dataset.svbArrowto}"]`);
    if (!t) { f.push('an arrow to no part: ' + a.dataset.svbArrowto); return; }
    const ar = a.getBoundingClientRect(), tr = t.getBoundingClientRect(), y = (ar.top + ar.bottom) / 2;
    if (ar.right < tr.left - 10 || ar.right > tr.left + 6) f.push(`the arrow to ${a.dataset.svbArrowto} ends ${Math.round(tr.left - ar.right)} px from it`);
    if (y < tr.top - 2 || y > tr.bottom + 2) f.push(`the arrow to ${a.dataset.svbArrowto} points beside it`);
  });
  // the sentence without its full stop (G1-742) never ends a printed line: a word must follow it on the same line
  R.querySelectorAll('[data-svb-nostop]').forEach((ns) => {
    const words = [...ns.querySelectorAll('[data-sv-read]')]; if (!words.length) return;
    const lr = words[words.length - 1].getBoundingClientRect();
    const box = ns.closest('[data-svb-practice]') || R;
    const next = [...box.querySelectorAll('[data-sv-read], [data-svb-insert]')].some((e) => { if (ns.contains(e)) return false; const r = e.getBoundingClientRect(); return r.left >= lr.right - 1 && r.top < lr.bottom && r.bottom > lr.top; });
    if (!next) f.push('the missing full stop is at the end of a printed line');
  });
  R.querySelectorAll('[data-svb-landscape]').forEach((d) => { const r = d.getBoundingClientRect(); if (r.width < r.height) f.push(`a picture box ${Math.round(r.width)}x${Math.round(r.height)} px stands upright (a scene is drawn wide)`); });
  // a glue box (G1-744) holds the strips of its side, stacked
  R.querySelectorAll('[data-svb-sortglue]').forEach((g) => {
    const k = g.dataset.svbSortglue;
    const need = [...R.querySelectorAll(`[data-svb-stripkind="${k}"]`)].reduce((a, e) => a + e.getBoundingClientRect().height, 0);
    const have = g.getBoundingClientRect().height;
    if (have + 0.5 < need) f.push(`the glue box for ${k} is ${Math.round(have)} px, its strips need ${Math.round(need)} px`);
  });
  // every text node of the child's part is a label (the teacher reads it) or stands in an svg (a sign, a drawn key)
  const walker = document.createTreeWalker(R, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n.textContent.trim();
    if (!t) continue;
    const el = n.parentElement;
    if (el.closest('[data-sv-teacher]') || el.closest('[data-svb-label]') || el.closest('svg') || el.closest('style')) continue;
    f.push(`text outside a label: "${t.slice(0, 40)}"`);
  }
  return f;
}

/* ================================================================ the type */
/**
 * The type of a page family: PAGES[mode](level, rng, ctx) returns { html, teach, meta }. The root is a dk-root (the
 * Batch K page frame of dk-kinder.js, whose page check measures the stack, the empty bands and every collision).
 */
function makeSvbType(PAGES, { id, slug, mode, i18n, exerciseType }) {
  const DK = require('./dk-kinder.js');
  const F = id.startsWith('K-');
  const stage = B.STAGE[id];
  if (stage === undefined) throw new Error('sv-b: no stage for ' + id);
  if (!PAGES[mode]) throw new Error('sv-b: no page mode ' + mode);
  return {
    id, slug, gradeBand: F ? 'K' : 'G1', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    svbStage: stage, svbMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page; the type teaches a Swedish lesson)`);
      const level = Number(lv) || 2;
      const r = PAGES[mode](level, ctx.rng, { id, variant: ctx.variant });
      const tasks = [...r.html.matchAll(/data-svb-(?:pic|item)="([^"]*)"/g)].map((m) => m[1]);
      const sp = SVA.splitTeach(r.teach);   // dictation words and answers: the teacher's page, never the child's
      return {
        bodyHtml: `<style>${DK.CSS}${SVA.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="sv-b" data-svb-type="${id}" data-svb-mode="${mode}" data-svb-grade="${F ? 'F' : '1'}" data-svb-stage="${stage}" data-svb-level="${level}" style="justify-content:space-between;gap:8px"><div data-svb-child="1" style="flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:8px">${r.html}</div>${sp.strip.length ? teacher(sp.strip) : ''}</div>`,
        ...(sp.off.length ? { extraPages: [SVA.teacherPage(sp.off)] } : {}),
        meta: { mode, ...r.meta, tasks },
      };
    },
    levelSetWords(meta) { return [].concat(meta.read || [], meta.items || [], meta.tasks || []).map(String); },
    async verify(page) { const DK = require('./dk-kinder.js'); return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(svbVerifyInPage)); },
  };
}

module.exports = { GROW, growRow, readLine, makeSvbType, CSS, W, T, esc, f1, src, pic, picPath, label, read, fitCap, row, col, card, tickBox, colorBox, drawBox, glueBox, cutPiece, writeRows, starterRow, art, teacher, svbVerifyInPage, SVA, B };
