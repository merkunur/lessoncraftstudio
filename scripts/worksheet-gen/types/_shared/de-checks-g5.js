/**
 * de-checks-g5.js — the check cards of the German units of Stage G5 (2026-12-17): the Vorschule units (Mathe, Deutsch,
 * Sachthemen) and the Klasse 1-3 units of the G5 curriculum lines (Deutsch, Mathe, Sachunterricht-Themen) whose pages the
 * check cutter (scripts/assessments/lib/cut-cards.js) cannot cut into boxes. Each type a unit check takes gives the
 * check a page of check-size cards drawn from the type's OWN bank (its data file) or, for a type born in English, from
 * the facts its lesson teaches; every card is ONE question with its options and the right one marked in the markup
 * (data-lcs-correct), so the cutter cuts the page as any card page. The page build of a type is never touched.
 *
 * Vorschule: an adult reads every question aloud (lists/de.json gives the direction); the options are PICTURES (or a
 * digit, or a tick and a cross for "stimmt / stimmt nicht"), never words a child would have to read; Vorschule math is
 * symbol-free (no + − =).
 *
 * Item forms (de-check-items-g5*.js):
 *   ['Frage?', 'richtig', 'falsch', 'falsch']        a question and its word options (the right one first; shuffled)
 *   { q, s, f, right, wrong }                        with a sentence the question is about (s) and a picture (f)
 *   { q, pics: [right, wrong, wrong] }               the options are pictures; a picture is 'theme/noun=Wort' (a library
 *                                                    picture and the word the adult says for it) or { art | svg | pic, w }
 *   { q, yn: true | false, f? }                      a sentence to judge: a tick (stimmt) and a cross (stimmt nicht)
 *   { lv: 3 }                                        an item of the hard page only (else: of every other level)
 * A type may instead register a MAKER (rng, level) → cards, for cards whose options stand in a picture (where something
 * is: on top, in the middle, at the bottom, left, right, in, out).
 *
 * ADDITIVE: a type file ends with
 *     Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-960'));
 * In German the hook builds these cards; in any other language it calls the checkPage the type already had (the English
 * cards of en-checks.js) or builds the page exactly as the cutter does without a hook (check:false for the key), so every
 * other language's check and every published worksheet page stay byte-identical.
 */
'use strict';
const KIT = require('./de-check-kit.js');

const CSS = `[data-dec] .g5-s{font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:1.3;color:${KIT.INK};padding:2px 0 2px 12px;border-left:4px solid #C8BFAE}
[data-dec] .g5-pics{display:flex;gap:18px;align-items:center}
[data-dec] .g5-pics .dec-o{padding:4px 6px;border-radius:14px}
[data-dec] .g5-scene{display:flex;align-items:center;justify-content:center;gap:14px;padding:6px 10px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start}
[data-dec] .g5-scene .dec-o{padding:3px 5px;border-radius:12px}`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const PIC_PX = 64, FIG_PX = 62;
let S1 = null;
/** the kit of the German Sachunterricht pages (fig: library picture, page drawing, drawing in code) with every drawing registered */
function kit() {
  if (!S1) { S1 = require('./su-de-1-kit.js'); require('./su-de-3-kit.js'); require('./su-de-k-modes.js'); }
  return S1;
}
/** a picture: 'theme/noun=Wort' or 'theme/noun' (a library picture) or { pic | art | svg, w } */
const wordOf = (p) => (typeof p === 'string' ? (p.includes('=') ? p.slice(p.indexOf('=') + 1) : p.slice(p.indexOf('/') + 1).replace(/_\d+$/, '').replace(/_/g, ' ')) : (p.w || p.de || p.pic || p.art || p.svg));
const keyOf = (p) => (typeof p === 'string' ? (p.includes('=') ? p.slice(0, p.indexOf('=')) : p) : p.html ? 'html:' + (p.w || '') : p.pic ? p.pic : p.art ? 'art:' + p.art : 'svg:' + p.svg);
function picHtml(p, px) {
  if (typeof p === 'string') return KIT.picImg(keyOf(p), px, 'data-g5-pic="' + KIT.esc(keyOf(p)) + '"');
  if (p.html) return `<div style="line-height:0;flex-shrink:0;width:${px}px;height:${px}px;display:flex;align-items:center;justify-content:center">${typeof p.html === 'function' ? p.html(px) : p.html}</div>`;
  if (p.pic) return KIT.picImg(p.pic, px, 'data-g5-pic="' + KIT.esc(p.pic) + '"');
  return kit().fig(p, px);
}
/** the tick (stimmt) and the cross (stimmt nicht) */
const TICK = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-label="stimmt"><circle cx="20" cy="20" r="18" fill="#E8F5EC" stroke="#2E8B57" stroke-width="3"/><path d="M11 21 L18 28 L30 13" fill="none" stroke="#2E8B57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CROSS = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-label="stimmt nicht"><circle cx="20" cy="20" r="18" fill="#FBEAEA" stroke="#C0392B" stroke-width="3"/><path d="M13 13 L27 27 M27 13 L13 27" fill="none" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/></svg>`;

/** (2026-12-21, the Denken units) a grid of pictures, as en-checks.js draws it: rows; null is an empty box, '?' the box
 *  the question asks about, '-' a line between two rows, { p: 'theme/noun', z: 0.5 } a picture at a share of the box.
 *  Only a page whose type has a grid item carries GRID_CSS, so every other German check page stays as it was. */
const GRID_CSS = `
[data-dec] .g5-grid{display:flex;flex-direction:column;gap:4px;align-self:flex-start;padding:6px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8}
[data-dec] .g5-grid .g5-row{display:flex;gap:4px}
[data-dec] .g5-grid .g5-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid #E3DACB;border-radius:6px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;color:${KIT.INK}}
[data-dec] .g5-grid .g5-gap{border-style:dashed;border-color:#B5A88F;background:#FBF7EE}
[data-dec] .g5-grid .g5-sep{height:0;border-top:2px dashed #C8BFAE;margin:4px 0}`;
function gridHtml(rows, px) {
  return '<div class="g5-grid">' + rows.map((r) => (r === '-' ? '<div class="g5-sep"></div>' : '<div class="g5-row">' + r.map((c) => `<span class="g5-cell${c == null || c === '?' ? ' g5-gap' : ''}" style="width:${px + 6}px;height:${px + 6}px;font-size:${Math.round(px * 0.6)}px">${c == null ? '' : c === '?' ? '?' : typeof c === 'object' ? KIT.picImg(keyOf(c.p), Math.round(px * c.z)) : KIT.picImg(keyOf(c), px)}</span>`).join('') + '</div>')).join('') + '</div>';
}

const ITEMS = {};        // type id → its items
const MAKERS = {};       // type id → (rng, level) → cards
const COL = {};          // type id → true when its word options stand in a column

function norm(id, x) {
  const it = Array.isArray(x) ? { q: x[0], right: x[1], wrong: x.slice(2) } : Object.assign({}, x);
  if (!it.q) throw new Error('de-checks-g5 ' + id + ': an item without a question');
  if (it.pics) {
    if (it.pics.length < 2) throw new Error('de-checks-g5 ' + id + ': a picture card needs two or three pictures');
    if (new Set(it.pics.map(keyOf)).size !== it.pics.length) throw new Error('de-checks-g5 ' + id + ': a picture twice on one card: ' + it.q);
  } else if (it.yn !== undefined) {
    if (typeof it.yn !== 'boolean') throw new Error('de-checks-g5 ' + id + ': yn is true or false');
  } else {
    if (!it.right || !Array.isArray(it.wrong) || !it.wrong.length) throw new Error('de-checks-g5 ' + id + ': an item needs a right option and wrong ones: ' + JSON.stringify(x));
    if (it.wrong.includes(it.right)) throw new Error('de-checks-g5 ' + id + ': the right option is also a wrong one: ' + it.right);
    if (new Set(it.wrong).size !== it.wrong.length) throw new Error('de-checks-g5 ' + id + ': a wrong option twice: ' + JSON.stringify(x));
  }
  return it;
}

/** one card: the question (q), what it is about (s), a picture (f), its options */
function card(rng, it, col) {
  let opts, row = false;
  if (it.pics) {
    row = true;
    opts = rng.shuffle(it.pics.map((p, i) => ({ html: picHtml(p, it.px || PIC_PX), choice: wordOf(p), ok: i === 0 })));
  } else if (it.yn !== undefined) {
    row = true;   // (the tick always stands first, the cross second: the child knows where each is)
    opts = [{ html: TICK(44), choice: 'stimmt', ok: it.yn }, { html: CROSS(44), choice: 'stimmt nicht', ok: !it.yn }];
  } else {
    opts = KIT.mix(rng, { text: it.right }, it.wrong.map((text) => ({ text })));
  }
  if (opts.filter((o) => o.ok).length !== 1) throw new Error('de-checks-g5: a card needs exactly one right option');
  const right = it.pics ? wordOf(it.pics[0]) : it.yn !== undefined ? (it.yn ? 'stimmt' : 'stimmt nicht') : it.right;
  const body = `${KIT.p(KIT.esc(it.q), 'dec-q')}${it.grid ? gridHtml(it.grid, it.gpx || 34) : ''}${it.s ?`<div class="g5-s">${KIT.esc(it.s)}</div>` : ''}<div class="dec-opts${col && !row ? ' col' : ''}${row ? ' g5-pics' : ''}">${opts.map(KIT.opt).join('')}</div>`;
  // (the item is named on the card: two cards that ask «Stimmt das?» about two different sentences are two tasks)
  const attrs = `data-g5-item="${hash(it.q + '|' + (it.s || '') + '|' + (it.f ? keyOf(it.f) : '') + '|' + right + (it.grid ? '|' + JSON.stringify(it.grid) : ''))}"`;
  if (!it.f) return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${body}</div>`, attrs);
  return KIT.card(`<div style="display:flex;align-items:center;gap:14px">${picHtml(it.f, it.fpx || FIG_PX)}<div style="display:flex;flex-direction:column;gap:8px;min-width:0;flex:1">${body}</div></div>`, attrs);
}

function reg(id, list) {
  if (ITEMS[id] || MAKERS[id]) throw new Error('de-checks-g5: ' + id + ' registered twice');
  const items = list.map((x) => norm(id, x));
  const asked = new Set();
  for (const it of items) {
    const k = it.q + '|' + (it.s || '') + '|' + (it.f ? keyOf(it.f) : '') + '|' + (it.pics ? it.pics.map(keyOf).sort().join() : '') + '|' + (it.right !== undefined ? [it.right].concat(it.wrong || []).sort().join('/') : '') + (it.grid ? '|' + JSON.stringify(it.grid) : '');
    if (asked.has(k)) throw new Error('de-checks-g5 ' + id + ': the same question twice: ' + k);
    asked.add(k);
  }
  ITEMS[id] = items;
  COL[id] = items.some((it) => !it.pics && it.yn === undefined && [it.right].concat(it.wrong).some((o) => o.length > 16));
}
function maker(id, make) {
  if (ITEMS[id] || MAKERS[id]) throw new Error('de-checks-g5: ' + id + ' registered twice');
  MAKERS[id] = make;
}

let loaded = false;
function load() {
  if (loaded) return;
  loaded = true;
  // (literal requires: build-checks.js follows them, so a changed item file makes a fresh cut of its types)
  const api = { reg, maker, KIT, picHtml, wordOf, keyOf, TICK, CROSS };
  require('./de-check-items-g5k.js')(api);
  require('./de-check-items-g5s.js')(api);
  require('./de-check-items-g5g.js')(api);
  require('./de-check-items-g5t.js')(api);
  require('./de-check-items-g5c4.js')(api);
}

function page(id, args, ctx) {
  load();
  const rng = ctx.rng, lv = Number(args.difficulty) || 2;
  let cards;
  if (MAKERS[id]) cards = MAKERS[id](rng, lv);
  else {
    const all = ITEMS[id], hard = all.some((it) => it.lv === 3);
    const items = hard ? all.filter((it) => (lv === 3) === (it.lv === 3)) : all;
    cards = rng.shuffle(items.slice()).map((it) => card(rng, it, COL[id]));
  }
  return KIT.page(cards, { cols: 1, css: CSS + ((ITEMS[id] || []).some((it) => it.grid) ? GRID_CSS : '') });
}

/** the hook of a type: these cards in German; every other language as before (see the header) */
function chain(mod, id) {
  load();
  if (!ITEMS[id] && !MAKERS[id]) throw new Error('de-checks-g5: no cards for ' + id);
  // a type whose German check page de-checks.js gives already (its shared Sachunterricht pages) is not hooked twice
  if ([...(require('./de-checks.js').SU_SHARED || [])].includes(id)) throw new Error('de-checks-g5: ' + id + ' has German check cards in de-checks.js');
  const prev = mod && typeof mod.checkPage === 'function' ? mod.checkPage : null;
  return {
    checkPage(args, ctx) {
      const a = args || {}, x = ctx || {};
      if (String(a.locale || 'en').slice(0, 2) === 'de' && (!this || !this.id || this.id === id)) return page(id, a, x);
      if (prev) return prev.call(this, a, x);
      return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
    },
  };
}
const ids = () => { load(); return Object.keys(ITEMS).concat(Object.keys(MAKERS)); };

module.exports = { chain, ids, page, ITEMS, MAKERS, TICK, CROSS };
