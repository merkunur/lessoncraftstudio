/**
 * sv-checks.js — the check cards of the Swedish units (Daily Teaching System, Part 7; Stage F-6, 2026-12-09,
 * lcs-stage-d/stage-f/checks-sv/BRIEF-CHECKS-SV.md). The Swedish svenska pages are whole-page tasks (a letter box with
 * its tracing lanes, a story beside its questions, a cut-and-glue strip), and a few Swedish maths lessons hand out a
 * page the check cutter (scripts/assessments/lib/cut-cards.js) cannot cut. Each such type gives the unit check a page
 * of check-size cards instead, through its check hook: ONE task per card, the right option marked in the markup
 * (data-lcs-correct) or the answer of a box to write in (data-lcs-answer), so the cutter cuts the page as any card page.
 *
 * The items stand in sv-check-items.js (one list per type, drawn from the type's own bank: data/literacy/sv-a.js,
 * sv-b.js, sv-2a.js, sv-2b.js); this file is the engine. What a card asks is what the type's lesson teaches, never more.
 *
 * READING SCOPE (scripts/readers/scope.sv.js through sv-a-scope.js): every word a child READS on a card of a lesson of
 * förskoleklass or årskurs 1 (an option, the sentence the question is about) is checked against the stage the unit has
 * reached at its end; a word that stage does not teach stops the build. A card question marked `say` is read aloud by
 * the teacher (förskoleklass, and the listening lessons of årskurs 1); its options are then pictures or letters.
 *
 * ADDITIVE: a type file ends with
 *     Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-730'));
 * The hook gives the type a checkPage(args, ctx): in Swedish it builds the cards; in any other language it calls the
 * checkPage the type already had (en-checks.js, de-checks.js), or else builds the page exactly as the cutter does
 * without a hook (ctx unchanged for the page, check:false for the key), so every other language's check and every
 * published worksheet page stay byte-identical. The page build itself is never touched.
 *
 * Item forms (sv-check-items.js):
 *   { q, right, wrong: [...], f?, s?, say?, big? }       a question and its word options (the right one first here,
 *                                                         shuffled on the card); f: a picture beside the question;
 *                                                         s: the sentence the question is about; big: letter options
 *   { q, pics: [right, wrong, ...], f?, s?, say? }        the options are pictures (Swedish bank words or theme/noun)
 *   { q, html: [right, wrong, ...], f?, say? }            the options are drawings (a row of boxes, a picture at three
 *                                                         sizes, a small figure)
 *   { q, gap: { before, answer, after, w }, f?, s?, say? } a box to write in (a letter, a word, a number)
 *   { q, svg, gap|right… }                                a drawing beside the question (a grid, a chart)
 */
'use strict';
const KIT = require('./de-check-kit.js');

const CSS = `[data-dec] .sv-s{font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:1.35;color:${KIT.INK};padding:5px 12px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start}
[data-dec] .sv-pics{display:flex;gap:16px;align-items:flex-end}
[data-dec] .sv-pics .dec-o{padding:4px 6px;border-radius:14px}
[data-dec] .sv-big .dec-o{font-size:30px;min-width:58px;min-height:52px;font-family:'Nunito',sans-serif;font-weight:800}
[data-dec] .sv-say{font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;line-height:1.3;color:${KIT.TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .sv-say svg{flex:0 0 auto;margin-top:1px}
[data-dec] .sv-gapline{font-family:'Nunito',sans-serif;font-weight:800;font-size:22px;line-height:1.4;color:${KIT.INK}}
[data-dec] .sv-gapline .dec-gap{height:38px;vertical-align:middle}`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const PIC_PX = 66, FIG_PX = 70;
// the small ear before a question the teacher reads aloud (the child does not read it)
const EAR = `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${KIT.TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${KIT.TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;

/* ---------------------------------------------------------------- pictures */
let PICS = null;
/** the library path of a Swedish bank word (the pictures of the Swedish banks) or of a theme/noun */
function picPath(w) {
  if (String(w).includes('/')) return w;
  if (!PICS) {
    PICS = {};
    for (const f of ['sv-a', 'sv-b', 'sv-2a', 'sv-2b']) { const B = require('../../data/literacy/' + f + '.js'); for (const [k, v] of Object.entries(B.PICS || {})) if (typeof v === 'string' && !(k in PICS)) PICS[k] = v; }
  }
  if (!PICS[w]) throw new Error('sv-checks: no picture for "' + w + '"');
  return PICS[w];
}
const picHtml = (w, px, attrs) => KIT.picImg(picPath(w), px, attrs);

/* ---------------------------------------------------------------- reading scope */
let SC = null;
/** stop the build when a word a child reads is not taught at the stage the unit has reached */
function scopeCheck(id, text, stage) {
  if (stage == null || stage >= 15) return;
  SC = SC || require('./sv-a-scope.js');
  const bad = SC.unreadable(text, stage);
  if (bad.length) throw new Error('sv-checks ' + id + ': not readable at stage ' + stage + ': ' + bad.join(', ') + ' — in "' + text + '"');
}

/* ---------------------------------------------------------------- items */
const ITEMS = {};        // type id → its items (or a function of nothing that makes them, once)
const META = {};         // type id → { stage, col }
function norm(id, x) {
  const it = Object.assign({}, x);
  if (!it.q) throw new Error('sv-checks ' + id + ': an item without a question');
  const kinds = ['pics', 'html', 'gap', 'right'].filter((k) => it[k] != null);
  if (kinds.length !== 1) throw new Error('sv-checks ' + id + ': an item needs one of pics, html, gap, right: ' + JSON.stringify(x).slice(0, 160));
  if (it.pics && (it.pics.length < 2 || new Set(it.pics).size !== it.pics.length)) throw new Error('sv-checks ' + id + ': a picture card needs two or more different pictures');
  if (it.html && it.html.length < 2) throw new Error('sv-checks ' + id + ': a drawing card needs two or more drawings');
  if (it.right != null) {
    if (!Array.isArray(it.wrong) || !it.wrong.length) throw new Error('sv-checks ' + id + ': an item needs wrong options: ' + JSON.stringify(x));
    if (it.wrong.includes(it.right) || new Set(it.wrong).size !== it.wrong.length) throw new Error('sv-checks ' + id + ': an option twice: ' + JSON.stringify(x));
  }
  return it;
}
function reg(id, list, meta = {}) {
  if (ITEMS[id]) throw new Error('sv-checks: ' + id + ' registered twice');
  const items = list.map((x) => norm(id, x));
  const asked = new Set();
  for (const it of items) {
    const k = keyOf(it);
    if (asked.has(k)) throw new Error('sv-checks ' + id + ': the same task twice: ' + k);
    asked.add(k);
    // what a child reads: the sentence, the word options, the words around a box (the teacher reads a `say` question)
    const stage = it.stage != null ? it.stage : meta.stage;
    if (!it.say) scopeCheck(id, it.q, stage);
    if (it.s) scopeCheck(id, it.s, stage);
    // (rightOnly: the wrong options are the right sentence with its words run together: they hold no other word)
    if (it.right != null && !it.big) for (const o of it.rightOnly ? [it.right] : [it.right].concat(it.wrong)) scopeCheck(id, o, stage);
    // (a box inside a word: the whole word is read once it is filled; a box in a sentence: the sentence)
    if (it.gap) scopeCheck(id, (it.gap.before || '') + it.gap.answer + (it.gap.after || ''), stage);
  }
  ITEMS[id] = items;
  META[id] = { stage: meta.stage, col: items.some((it) => it.right != null && !it.big && [it.right].concat(it.wrong).some((o) => String(o).length > 18)) || !!meta.col };
}
const keyOf = (it) => [it.read || '', it.q, it.s || '', it.f || '', it.svg ? hash(it.svg) : '', it.pics ? it.pics.join(',') : '', it.right != null ? it.right : '', it.gap ? it.gap.before + '#' + it.gap.answer + '#' + (it.gap.after || '') : '', it.html ? hash(it.html.join('|')) : ''].join('|');

/** one card */
function svCard(rng, it, meta) {
  let opts = null, row = '';
  if (it.pics) {
    opts = rng.shuffle(it.pics.map((p, i) => ({ html: picHtml(p, it.px || PIC_PX, 'data-sv-pic="' + KIT.esc(picPath(p)) + '"'), choice: p, ok: i === 0 })));
    row = ' sv-pics';
  } else if (it.html) {
    opts = rng.shuffle(it.html.map((h, i) => ({ html: h, choice: (it.choices || [])[i] != null ? it.choices[i] : 'o' + i, ok: i === 0, style: 'padding:6px 8px' })));
    row = ' sv-pics';
  } else if (it.right != null) {
    opts = KIT.mix(rng, { text: it.right }, it.wrong.map((text) => ({ text })));
    if (it.big) row = ' sv-big';
    else if (meta.col) row = ' col';
  }
  if (opts && opts.filter((o) => o.ok).length !== 1) throw new Error('sv-checks: a card needs exactly one right option');
  const q = it.say ? `<div class="sv-say">${EAR}<span>${KIT.esc(it.q)}</span></div>` : KIT.p(KIT.esc(it.q), 'dec-q');
  const s = it.s ? `<div class="sv-s">${KIT.esc(it.s)}</div>` : '';
  const ask = opts ? `<div class="dec-opts${row}">${opts.map(KIT.opt).join('')}</div>`
    : `<div class="sv-gapline">${KIT.esc(it.gap.before || '')}${KIT.gap(it.gap.answer, it.gap.w || 120)}${KIT.esc(it.gap.after || '')}</div>`;
  const body = q + s + ask;
  const right = it.pics ? it.pics[0] : it.html ? 'o0' : it.right != null ? it.right : it.gap.answer;
  // (the item is named on the card: two cards that ask "Vilken bokstav fattas?" about two words are two tasks)
  // (read: what the teacher reads aloud or names before the card: printed on the key and the teacher pages, never on the
  // child's form; a picture the child must hear named carries its word here)
  const attrs = `data-sv-item="${hash(keyOf(it) + '|' + right)}"` + (it.read ? ` data-lcs-teacher-reads="${KIT.esc(it.read)}"` : '');
  const side = it.svg ? `<div style="line-height:0;flex:0 0 auto">${it.svg}</div>` : it.f ? picHtml(it.f, it.fpx || FIG_PX, 'data-sv-fig="1"') : '';
  if (!side) return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${body}</div>`, attrs);
  return KIT.card(`<div style="display:flex;align-items:center;gap:14px">${side}<div style="display:flex;flex-direction:column;gap:8px;min-width:0;flex:1">${body}</div></div>`, attrs);
}

let loaded = false;
function load() {
  if (loaded) return;
  loaded = true;
  // (required by name: the check builder's cache follows a type's requires, so a changed item is cut again)
  const items = require('./sv-check-items.js');
  for (const [id, def] of Object.entries(items.ITEMS)) reg(id, typeof def.items === 'function' ? def.items() : def.items, def);
}

function svPage(id, args, ctx) {
  load();
  const rng = ctx.rng;
  const cards = rng.shuffle(ITEMS[id].slice()).map((it) => svCard(rng, it, META[id]));
  return KIT.page(cards, { cols: 1, css: CSS });
}

/** the hook of a type: Swedish cards in Swedish; every other language as before (see the header) */
function hooks(mod, id) {
  const items = require('./sv-check-items.js');
  if (!items.ITEMS[id]) return {};
  const prev = mod && typeof mod.checkPage === 'function' ? mod.checkPage : null;
  const def = items.ITEMS[id];
  const o = {
    checkPage(args, ctx) {
      const a = args || {}, x = ctx || {};
      // (a variation that spreads this type's exports into its own carries this hook too: it is not this type)
      if (String(a.locale || 'en').slice(0, 2) === 'sv' && (!this || !this.id || this.id === id)) return svPage(id, a, x);
      if (prev) return prev.call(this, a, x);
      return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
    },
  };
  // the tasks of a writing or observation part (scripts/assessments/rubrics/sv.json names two of them)
  if (def.write) {
    const prevW = mod && typeof mod.checkWrite === 'function' ? mod.checkWrite : null;
    o.checkWrite = function (args, ctx) {
      const a = args || {};
      if (String(a.locale || 'en').slice(0, 2) === 'sv') return { tasks: def.write.slice() };
      if (prevW) return prevW.call(this, a, ctx);
      return { tasks: [] };
    };
  }
  return o;
}

module.exports = { hooks, svPage, picPath, ITEMS: new Proxy({}, { get: (_, k) => (load(), ITEMS[k]), ownKeys: () => (load(), Reflect.ownKeys(ITEMS)), getOwnPropertyDescriptor: (_, k) => (load(), Reflect.getOwnPropertyDescriptor(ITEMS, k)) }) };
