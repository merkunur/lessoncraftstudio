/**
 * _sv-noso-check-kit.js — the check cards of the Swedish NO and SO units (Daily Teaching System, HANDOFF e2, 2026-12-21).
 * A unit check (scripts/assessments/build-checks.js) takes two or three cards of each lesson; the NO/SO pages are whole-page
 * tasks, so each type gives the check a page of small cards drawn from what its lesson and its page teach. The page build of
 * a type is never touched: the batch files native/sv.noso-checks-*.js hook the cards in by `chain` (lib/native-pages.js).
 *
 * One batch per subject and school year (a changed item recuts only that year's types):
 *   module.exports = K.batch('no-f', true, { 'K-745': { items: [...] }, 'K-750': { lv: 3, items: [...] } })   (name; read aloud?)
 *   lv    the cards belong to this level only (a type that stands in two school years: lists/sv.json `units` gives the
 *         unit's level); without lv the cards answer at every level another batch does not claim
 *   alias a second set of the same type for another level ('G1-774b': { alias: 'G1-774', lv: 3, … })
 *   write the tasks of an observation or writing part (rubrics/sv.json names two): [{ id, prompt }]
 *
 * Item forms:
 *   Y('Påstående.', true|false, fig?)            a sentence to judge: a tick (stämmer) and a cross (stämmer inte)
 *   P('Fråga?', [right, wrong, …], fig?)         the options are pictures
 *   Q('Fråga?', right, [wrong, …], fig?, text?)  the options are words; text: a sentence or short text the question is about
 * A picture: 'theme/noun=ord' (library), 'art:name=ord' (NO/SO drawing), 'sym:name=ord' (drawn in code), or
 * { html: (px) => svg, w: 'ord' }, { who: ['elder', 'f'], w: '(farmor)' } (a portrait of the family pages). The word after = is printed under the picture; '=(ord)' names it in the key only (when
 * the printed word would give the answer).
 *
 * No answer may show by its length or its place (review 2026-12-22; checked when a batch is loaded, so later lessons cannot
 * bring it back): the right words stand alone as the longest in at most a third of the word questions of a batch and never
 * far longer than every wrong one, and the right answer's place goes round (first, second, third) through a type's cards.
 *
 * Förskoleklass and årskurs 1: the teacher reads every question and every option aloud (`say` puts a small ear before the
 * question); förskoleklass options are pictures or tick and cross only. `say` 'f' (förskoleklass, review 2026-12-22): the ear
 * stands in a place of 30 px, where the check prints the card's picture mark (scripts/assessments/lib/listen-marks.js): the adult
 * says "Sätt fingret på stjärnan. Lyssna: …", so a child who does not read knows which card is meant.
 */
'use strict';
const KIT = require('../de-check-kit.js');

const CSS = `[data-dec] .ns-s{font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:1.35;color:${KIT.INK};padding:5px 12px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start}
[data-dec] .ns-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${KIT.TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .ns-q svg{flex:0 0 auto;margin-top:2px}
[data-dec] .ns-q .ns-mark{flex:0 0 30px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;line-height:0}
[data-dec] .ns-q .ns-mark svg{margin-top:0}
[data-dec] .ns-pics{display:flex;gap:9px;align-items:stretch}
[data-dec] .ns-pics .dec-o{padding:3px 7px;border-radius:14px;flex-direction:column;gap:2px;justify-content:flex-start;font-size:14px;line-height:1.15;min-width:82px}
[data-dec] .ns-yn .dec-o{padding:3px 6px;min-width:56px}
[data-dec] .dec-card{padding:2px 2px}
[data-dec] .dec-card:has(.ns-q){padding:2px 2px}`;   // (:has: another kit's rule on the same page, 8px, must not move these cards)
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const PIC = 58, FIG = 60;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${KIT.TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${KIT.TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const TICK = `<svg width="42" height="42" viewBox="0 0 40 40" aria-label="stämmer"><circle cx="20" cy="20" r="18" fill="#E8F5EC" stroke="#2E8B57" stroke-width="3"/><path d="M11 21 L18 28 L30 13" fill="none" stroke="#2E8B57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CROSS = `<svg width="42" height="42" viewBox="0 0 40 40" aria-label="stämmer inte"><circle cx="20" cy="20" r="18" fill="#FBEAEA" stroke="#C0392B" stroke-width="3"/><path d="M13 13 L27 27 M27 13 L13 27" fill="none" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/></svg>`;

/* ---------------------------------------------------------------- pictures */
let N = null;                                                     // (loaded when a page is built: no picture cache at load)
const kit = () => { if (!N) { N = require('../noso-sv-2-kit.js'); require('../noso-sv-3-no.js'); require('../noso-sv-3-so.js'); } return N; };   // (the last two register the åk 3 drawings «n3-…»)
const split = (p) => { const i = p.indexOf('='); return i < 0 ? [p, ''] : [p.slice(0, i), p.slice(i + 1)]; };
const pathOf = (p) => (typeof p === 'string' ? split(p)[0] : 'html:' + p.w);
/** the word printed under a picture ('' = none) and the word the key names */
const label = (p) => { const w = typeof p === 'string' ? split(p)[1] : p.w; return /^\(.*\)$/.test(w) ? '' : w; };
const nameOf = (p) => { const w = typeof p === 'string' ? split(p)[1] : p.w; return w ? w.replace(/^\(|\)$/g, '') : pathOf(p); };
let ff = 0;
function pic(p, px) {
  if (p && p.who) {                                                // a person of the family pages: who [age, 'f'|'m', portrait]
    const F = require('../../../primitives/family-figure.js'), [age, sex, portrait = 0] = p.who;
    return F.familyFigure({ age, sex, look: F.lookIds(age, sex)[0], portrait, px: F.MIN_PX, id: 'nsff' + (++ff) }).svg;
  }
  if (p && p.wide) return `<div style="line-height:0;flex:0 0 auto;width:${p.wide}px;display:flex;justify-content:center">${p.html(p.wide)}</div>`;   // (a figure as wide as it is drawn: a map, a table)
  if (typeof p !== 'string') return `<div style="line-height:0;width:${px}px;height:${px}px;display:flex;align-items:center;justify-content:center">${p.html(px)}</div>`;
  const at = pathOf(p);
  if (at.startsWith('art:')) return kit().fig({ art: at.slice(4) }, px);
  if (at.startsWith('sym:')) return kit().fig({ sym: at.slice(4) }, px);
  return KIT.picImg(at, px);
}

/* ---------------------------------------------------------------- items */
const Y = (q, yn, f) => ({ q, yn, f });
const P = (q, pics, f) => ({ q, pics, f });
const Q = (q, right, wrong, f, s) => ({ q, right, wrong, f, s });

function check(id, it) {
  const at = 'sv-noso-checks ' + id + ' «' + it.q + '»: ';
  if (!it.q || !/[.?!”:]$/.test(it.q)) throw new Error(at + 'a question or a sentence with its end mark');
  if (it.pics) {
    if (it.pics.length < 2 || new Set(it.pics.map(pathOf)).size !== it.pics.length) throw new Error(at + 'two or more different pictures');
    if (it.pics.some((p) => !nameOf(p))) throw new Error(at + 'a picture without its word');
  } else if (it.yn === undefined) {
    if (!it.right || !Array.isArray(it.wrong) || !it.wrong.length) throw new Error(at + 'a right and wrong options');
    if (new Set([it.right, ...it.wrong]).size !== it.wrong.length + 1) throw new Error(at + 'an option twice');
    // (an answer of digits only is taken for a sum by the cutter)
    if (/^\d+$/.test(it.right)) throw new Error(at + 'an answer of digits only');
  } else if (typeof it.yn !== 'boolean') throw new Error(at + 'true or false');
  return it;
}
/** the right words longer than every wrong option (how many characters; 0 = no) */
const longerBy = (it) => Math.max(0, it.right.length - Math.max(...it.wrong.map((w) => w.length)));
/** the rules of length: throws when a child could answer by picking the longest words */
function lengthRules(name, defs) {
  const words = Object.entries(defs).flatMap(([key, d]) => d.items.concat(d.more || []).filter((it) => it.right).map((it) => ({ key, it, by: longerBy(it) })));
  const far = words.filter((x) => x.by >= 8 && x.it.right.length > 1.5 * (x.it.right.length - x.by));
  if (far.length) throw new Error('sv-noso-checks ' + name + ': the right answer is far longer than every wrong one (write a wrong one of the same length): ' + far.map((x) => x.key + ' «' + x.it.q + '»').join('; '));
  const long = words.filter((x) => x.by > 0);
  if (words.length >= 12 && long.length * 3 > words.length) throw new Error('sv-noso-checks ' + name + ': the right answer is alone the longest in ' + long.length + ' of ' + words.length + ' word questions (at most a third): ' + long.sort((a, b) => b.by - a.by).slice(0, 12).map((x) => x.key + ' «' + x.it.q + '»').join('; '));
  return { words: words.length, longest: long.length };
}
/** the places of the right answers: round and round through the cards of a type, one round for each number of options */
function setPlaces(key, items) {
  const at = {}, count = {};
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  for (const it of items) {
    if (it.yn !== undefined) continue;
    const n = it.pics ? it.pics.length : it.wrong.length + 1;
    if (at[n] === undefined) at[n] = h % n;
    it.place = at[n]; at[n] = (at[n] + 1) % n;
    (count[n] = count[n] || Array(n).fill(0))[it.place]++;
  }
  return count;
}
const keyOf = (it) => [it.q, it.s || '', it.f ? pathOf(it.f) : '', it.pics ? it.pics.map(pathOf).join(',') : it.yn !== undefined ? it.yn : it.right].join('|');

/** the wrong options in a random order, the right one at its place */
const placed = (rng, it, right, wrongs) => { const w = rng.shuffle(wrongs); w.splice(it.place || 0, 0, right); return w; };

function card(rng, it, say) {
  let opts, row;
  if (it.pics) {
    row = ' ns-pics';
    const all = it.pics.map((p, i) => ({ html: pic(p, it.px || PIC) + (label(p) ? `<span>${KIT.esc(label(p))}</span>` : ''), choice: nameOf(p), ok: i === 0 }));
    opts = placed(rng, it, all[0], all.slice(1));
  } else if (it.yn !== undefined) {
    row = ' ns-yn';
    opts = [{ html: TICK, choice: 'stämmer', ok: it.yn }, { html: CROSS, choice: 'stämmer inte', ok: !it.yn }];
  } else {
    row = [it.right, ...it.wrong].some((o) => o.length > 16) ? ' col' : '';
    opts = placed(rng, it, { text: it.right, ok: true }, it.wrong.map((text) => ({ text, ok: false })));
  }
  const top = it.f && it.f.top ? pic(it.f) : '';                  // (a table or a diagram stands under the question, at its own width)
  const body = (it.s ? `<div class="ns-s">${KIT.esc(it.s)}</div>` : '') + `<div class="ns-q"${say === 'f' ? ' style="align-items:center;gap:8px"' : ''}>${say === 'f' ? `<span class="ns-mark">${EAR}</span>` : say ? EAR : ''}<span>${KIT.esc(it.q)}</span></div>` + top + `<div class="dec-opts${row}">${opts.map(KIT.opt).join('')}</div>`;
  const attrs = `data-ns-item="${hash(keyOf(it))}"`;
  if (!it.f || top) return KIT.card(`<div style="display:flex;flex-direction:column;gap:6px">${body}</div>`, attrs);
  return KIT.card(`<div style="display:flex;align-items:center;gap:14px">${pic(it.f, it.fpx || FIG)}<div style="display:flex;flex-direction:column;gap:6px;min-width:0;flex:1">${body}</div></div>`, attrs);
}

/** a question first, then a sentence to judge, and so on: the check takes the cards from the top, so a part asks in both ways */
function mixed(rng, items) {
  const all = rng.shuffle(items.slice()), q = all.filter((i) => i.yn === undefined), y = all.filter((i) => i.yn !== undefined), out = [];
  while (q.length || y.length) { if (q.length) out.push(q.shift()); if (y.length) out.push(y.shift()); }
  return out;
}

const REG = {};                                                   // batch → { type → def }, for the listings and the tests
/* `more` of a type: cards added later. They stand after the first list, so a check built from the first list stays as it is
 * (the checks of the year take them; units that get more lessons can add theirs here too). */
/** the batch file's exports: one chain per type */
function batch(name, say, defs) {
  REG[name] = defs;
  for (const [key, def] of Object.entries(defs)) for (const it of def.items.concat(def.more || [])) check(def.alias || key, it);
  lengthRules(name, defs);
  const out = {};
  for (const [key, def] of Object.entries(defs)) {
    const id = def.alias || key, before = out[id];                 // (alias: a second set of cards of one type, for another level)
    const seen = new Set();
    setPlaces(key, def.items.concat(def.more || []));
    for (const it of def.items.concat(def.more || [])) { const k = keyOf(it); if (seen.has(k)) throw new Error('sv-noso-checks ' + id + ': the same card twice: ' + k); seen.add(k); }
    out[id] = { chain(spec0) {
      const first = before ? before.chain(spec0) : null, spec = first ? Object.assign({}, spec0, first) : spec0;
      const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null;
      const mine = (a) => String((a && a.locale) || 'en').slice(0, 2) === 'sv' && (!def.lv || [].concat(def.lv).includes(Number(a.difficulty)));   // (lv: a level or several)
      const o = Object.assign({}, first);
      if (def.items.length) o.checkPage = function (args, ctx) {
        const a = args || {}, x = ctx || {};
        if (mine(a) && (!this || !this.id || this.id === id)) return KIT.page([def.items, def.more || []].flatMap((l) => mixed(x.rng, l).map((it) => card(x.rng, it, say))), { cols: 2, css: CSS });
        if (own) return own.call(this, a, x);
        return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
      };
      if (def.write) o.checkWrite = function (args, ctx) {
        if (mine(args || {})) return { tasks: def.write.slice() };
        return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
      };
      return o;
    } };
  }
  return out;
}

module.exports = { batch, Y, P, Q, REG, pic, nameOf, pathOf, label, card, longerBy, lengthRules, setPlaces, CSS, KIT };
