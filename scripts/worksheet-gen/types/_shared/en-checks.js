/**
 * en-checks.js — the check cards of the English science, social studies, health and thinking units (Daily Teaching
 * System, Part 7; 2026-12-09). The pages of these units are whole-page tasks (a sort with its bins, a chart to keep, a
 * drawing, a map with its key), so the unit check cutter (scripts/assessments/lib/cut-cards.js) cannot cut them into
 * boxes. Each type a unit hands out gives the check a page of check-size cards instead, through its check hook: ONE
 * question per card with its options, every option a word, a short sentence or a library picture, and the right one
 * marked in the markup (data-lcs-correct on the option), so the cutter cuts the page as any card page.
 *
 * The questions ask what the type's lesson teaches (the facts, a sort, an order, a label, a cause and its effect, reading
 * a map or a chart, the thinking move of a puzzle), never more. The items stand in en-check-items-*.js, one file per
 * grade band; this file is the engine.
 *
 * ADDITIVE: a type file ends with
 *     Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-694'));
 * The hook gives the type a checkPage(args, ctx): in English it builds the cards; in any other language it calls the
 * checkPage the type already had (the German Sachunterricht cards of de-checks.js sharedHooks), or else builds the page
 * exactly as the cutter does without a hook (ctx unchanged for the page, check:false for the key), so every other
 * language's check and every published worksheet page stay byte-identical. The page build itself is never touched.
 *
 * Item forms (en-check-items-*.js):
 *   ['Question?', 'right', 'wrong', 'wrong']               a question and its word options (the right one first here,
 *                                                         shuffled on the card)
 *   { q, s, right, wrong: [...] }                         with a sentence or a name the question is about (s)
 *   { q, f: 'theme/noun', right, wrong }                  with a library picture beside the question
 *   { q, pics: ['theme/noun' (right), 'theme/noun', ...] } the options are library pictures (Kindergarten); the
 *                                                         teacher names each picture as the child points
 * A type's options are laid out the same way on all its cards (a column when any option of the type is long), so form B
 * asks what form A asks, card by card, at the same size.
 */
'use strict';
const KIT = require('./de-check-kit.js');

const CSS = `[data-dec] .en-s{font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:1.3;color:${KIT.INK};padding:2px 0 2px 12px;border:none;border-left:4px solid #C8BFAE;border-radius:0;background:transparent;font-style:italic;align-self:flex-start}
[data-dec] .en-pics{display:flex;gap:16px;align-items:center}
[data-dec] .en-pics .dec-o{padding:4px 6px;border-radius:14px}
[data-dec] .en-grid{display:flex;flex-direction:column;gap:4px;align-self:flex-start;padding:6px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8}
[data-dec] .en-grid .en-row{display:flex;gap:4px}
[data-dec] .en-grid .en-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid #E3DACB;border-radius:6px;background:#FFFFFF}
[data-dec] .en-grid .en-gap{border:2px dashed #8A8276;font-family:'Nunito',sans-serif;font-weight:800;color:#146B5E}
[data-dec] .en-grid .en-sep{height:2px;background:#C8BFAE;margin:2px 0}`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
/** the word a library picture names (theme/noun: "sun_hat" is "sun hat", "cat_2" is "cat") */
const nounWord = (p) => (p.includes('=') ? p.slice(p.indexOf('=') + 1) : p.slice(p.indexOf('/') + 1).replace(/_\d+$/, '').replace(/_/g, ' '));
/** the library path of a picture ('theme/noun=label': the label is what the teacher calls it) */
const picPath = (p) => (p.includes('=') ? p.slice(0, p.indexOf('=')) : p);

const ITEMS = {};        // type id → its items
const COL = {};          // type id → true when its word options stand in a column
const PIC_PX = 66, FIG_PX = 60;
/** a grid of pictures (rows; null is an empty box, '?' the box the question asks about, '-' a line between two rows,
 *  { p: 'theme/noun', z: 0.5 } a picture drawn at a share of the box) */
function gridHtml(rows, px) {
  return '<div class="en-grid">' + rows.map((r) => (r === '-' ? '<div class="en-sep"></div>' : '<div class="en-row">' + r.map((c) => `<span class="en-cell${c == null || c === '?' ? ' en-gap' : ''}" style="width:${px + 6}px;height:${px + 6}px;font-size:${Math.round(px * 0.6)}px">${c == null ? '' : c === '?' ? '?' : typeof c === 'object' ? KIT.picImg(picPath(c.p), Math.round(px * c.z)) : KIT.picImg(picPath(c), px)}</span>`).join('') + '</div>')).join('') + '</div>';
}

function norm(id, x) {
  const it = Array.isArray(x) ? { q: x[0], right: x[1], wrong: x.slice(2) } : Object.assign({}, x);
  if (it.pics) {
    if (it.pics.length < 2) throw new Error('en-checks ' + id + ': a picture card needs two or three pictures');
    if (new Set(it.pics).size !== it.pics.length) throw new Error('en-checks ' + id + ': a picture twice on one card');
  } else {
    if (!it.right || !Array.isArray(it.wrong) || !it.wrong.length) throw new Error('en-checks ' + id + ': an item needs a right option and wrong ones: ' + JSON.stringify(x));
    if (it.wrong.includes(it.right)) throw new Error('en-checks ' + id + ': the right option is also a wrong one: ' + it.right);
    if (new Set(it.wrong).size !== it.wrong.length) throw new Error('en-checks ' + id + ': a wrong option twice: ' + JSON.stringify(x));
  }
  if (!it.q) throw new Error('en-checks ' + id + ': an item without a question');
  return it;
}

/** one card: the question (q), what it is about (s), a picture (f), its options */
function enCard(rng, it, col) {
  let opts, picsRow = false;
  if (it.pics) {
    picsRow = true;
    opts = rng.shuffle(it.pics.map((p, i) => ({ html: KIT.picImg(picPath(p), PIC_PX, 'data-en-pic="' + KIT.esc(picPath(p)) + '"'), choice: nounWord(p), ok: i === 0 })));
  } else {
    opts = KIT.mix(rng, { text: it.right }, it.wrong.map((text) => ({ text })));
  }
  if (opts.filter((o) => o.ok).length !== 1) throw new Error('en-checks: a card needs exactly one right option');
  const right = it.pics ? nounWord(it.pics[0]) : it.right;
  const body = `${KIT.p(KIT.esc(it.q), 'dec-q')}${it.grid ? gridHtml(it.grid, it.gpx || 34) : ''}${it.s ? `<div class="en-s">${KIT.esc(it.s)}</div>` : ''}<div class="dec-opts${col && !picsRow ? ' col' : ''}${picsRow ? ' en-pics' : ''}">${opts.map(KIT.opt).join('')}</div>`;
  // (the item is named on the card: two cards that ask "Which one is true?" about two different things are two tasks)
  const attrs = `data-en-item="${hash(it.q + '|' + (it.s || '') + '|' + (it.f || '') + '|' + (it.grid ? JSON.stringify(it.grid) : '') + '|' + right)}"`;
  if (!it.f) return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${body}</div>`, attrs);
  return KIT.card(`<div style="display:flex;align-items:center;gap:14px">${KIT.picImg(picPath(it.f), FIG_PX, 'data-en-fig="1"')}<div style="display:flex;flex-direction:column;gap:8px;min-width:0;flex:1">${body}</div></div>`, attrs);
}

function reg(id, list) {
  if (ITEMS[id]) throw new Error('en-checks: ' + id + ' registered twice');
  const items = list.map((x) => norm(id, x));
  const asked = new Set();
  for (const it of items) {
    const k = it.q + '|' + (it.s || '') + '|' + (it.f || '') + '|' + (it.grid ? JSON.stringify(it.grid) : '');
    if (asked.has(k)) throw new Error('en-checks ' + id + ': the same question twice: ' + k);
    asked.add(k);
  }
  ITEMS[id] = items;
  COL[id] = items.some((it) => !it.pics && [it.right].concat(it.wrong).some((o) => o.length > 16));
}

function enPage(id, args, ctx) {
  const rng = ctx.rng;
  // (a type two units hand out at two levels: items marked lv 3 are the hard page's, the others every other level's)
  const lv = Number(args.difficulty) || 2, all = ITEMS[id], hard = all.some((it) => it.lv === 3);
  const items = hard ? all.filter((it) => (lv === 3) === (it.lv === 3)) : all;
  const cards = rng.shuffle(items.slice()).map((it) => enCard(rng, it, COL[id]));
  return KIT.page(cards, { cols: 1, css: CSS });
}

/** the hook of a type: English cards in English; every other language as before (see the header) */
function hooks(mod, id) {
  loadItems();
  if (!ITEMS[id]) return {};
  const prev = mod && typeof mod.checkPage === 'function' ? mod.checkPage : null;
  return {
    checkPage(args, ctx) {
      const a = args || {}, x = ctx || {};
      // (a variation that spreads this type's exports into its own carries this hook too: it is not this type, so it
      // keeps what it did before, in English as well)
      if (String(a.locale || 'en').slice(0, 2) === 'en' && (!this || !this.id || this.id === id)) return enPage(id, a, x);
      if (prev) return prev.call(this, a, x);
      return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
    },
  };
}

let loaded = false;
function loadItems() {
  if (loaded) return;
  loaded = true;
  // (each file required by name: the check builder's cache follows a type's requires, so a changed item is cut again)
  const files = [require('./en-check-items-k.js'), require('./en-check-items-g1.js'), require('./en-check-items-g2.js'), require('./en-check-items-g3.js'), require('./en-check-items-t3.js'), require('./en-check-items-t4.js'), require('./en-check-items-tx1.js'), require('./en-check-items-tx2.js'), require('./en-check-items-tx3.js'), require('./en-check-items-tx4.js'), require('./en-check-items-t1h.js'), require('./en-check-items-tx5.js'), require('./en-check-items-tx6.js'), require('./en-check-items-tx7a.js'), require('./en-check-items-tx7b.js')];
  for (const items of files) for (const [id, list] of Object.entries(items)) reg(id, list);
}

module.exports = { picPath, hooks, ITEMS: new Proxy({}, { get: (_, k) => (loadItems(), ITEMS[k]), ownKeys: () => (loadItems(), Reflect.ownKeys(ITEMS)), getOwnPropertyDescriptor: (_, k) => (loadItems(), Reflect.getOwnPropertyDescriptor(ITEMS, k)) }), nounWord, enPage };
