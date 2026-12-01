'use strict';
/**
 * ask-guard.js — live fix round 4 (2026-11-30, BRIEF-4 item 16). A page that asks the child to NAME a picture (hear its
 * first sound, count its sounds, write it, rhyme it, sort it by its letters) never shows, without printing its word, a
 * drawing the child names otherwise in its language (lib/picture-rules-r4.js askPics: the round orange fruits drawn
 * alone, a picture with two regional names, a drawing that shows something else).
 *
 * guard(spec, ids) wraps spec.build for the listed type ids (the variants that spread the spec carry the wrapper):
 *   - a page that shows none unnamed is returned untouched — its draw, byte for byte;
 *   - a page that shows one is built again, the same rng continued, with lib/b2-common.js askOff on (every shared pool —
 *     entriesFor, the picture index — refuses those drawings) and REFUSED if it still shows one.
 * "Unnamed": none of the word's forms (singular, plural in the locale) is printed on the page, letters possibly spaced
 * out, or traced (the trace-word primitive). A page whose word is given only gapped by a letter or two is not an asking
 * page and is not guarded (the ids are chosen per face). Without the picture manifest (the server) nothing is checked.
 */
const R4 = require('./picture-rules-r4.js');
const B2 = require('./b2-common.js');
const { makeRng } = require('./rng.js');
const PIC_RE = /themes-512\/([^/"'()]+)\/([^/"'()@]+)@/g;
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const htmlOf = (r) => [r && r.bodyHtml, ...((r && r.extraPages) || []).map((x) => x && x.bodyHtml)].filter(Boolean).join('');
const textOf = (html) => String(html).replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ').toLowerCase();
let _M = null;
const keyOfPic = (t, n) => { if (!_M) _M = require('../image-cache/resolve.js').manifest(); const th = _M.themes[t]; const e = th && th.nouns[n]; return e ? e.vocabKey : null; };
/** the refused-name drawings (theme/noun) a built page shows without printing their word */
function unnamedAsk(built, loc, extra) {
  let A;
  try { A = extra ? Object.assign({}, R4.askPics(loc), extra) : R4.askPics(loc); } catch (e) { return []; }
  const html = htmlOf(built);
  const out = [];
  let text = null;
  for (const m of html.matchAll(PIC_RE)) {
    const key = decodeURIComponent(m[1]) + '/' + decodeURIComponent(m[2]);
    if (!A[key] || out.includes(key)) continue;
    // (a traced word — the trace-word primitive, data-lcs-text — is printed: the child traces it)
    if (text === null) text = textOf(html) + ' ' + [...html.matchAll(/data-lcs-text="([^"]*)"/g)].map((x) => x[1].toLowerCase()).join(' ');
    const e = (B2.vocab()[keyOfPic(...key.split('/'))] || {})[loc];
    const words = e ? [e[0], e[1]].filter(Boolean).map((w) => String(w).toLowerCase()) : [];
    const printed = words.some((w) => w.length > 1 && new RegExp('(?<!\\p{L})' + [...w].map(reEsc).join('[\\s·‧•|\\-_]*') + '(?!\\p{L})', 'u').test(text));
    if (!printed) out.push(key);
  }
  return out;
}
/**
 * The redraw takes a fresh rng of its own (the instance seed + '|ask'), so the printed page, its screen and its key take the
 * SAME redraw; and the decision is always the printed page's — a key or screen build asks a print probe on the same seed
 * (a key may print the word, which must not spare the page its redraw).
 */
/**
 * live fix round 6 (2026-11-30, REVIEW-6): the look-alike group (lib/picture-rules-r4.js SHEET_GROUPS — the goldfish drawn
 * twice, the yellow parrot drawn twice, the gerbil beside the mouse, three motor boats) a built page holds two of, or null
 */
function clashOf(built, loc) {
  let ks;
  try { ks = new Set([...htmlOf(built).matchAll(PIC_RE)].map((m) => keyOfPic(decodeURIComponent(m[1]), decodeURIComponent(m[2]))).filter(Boolean).map((k) => String(k).toLowerCase())); } catch (e) { return null; }
  return R4.sheetClash(ks, loc);
}
/**
 * round 6: the pictures an answer stands on (the rhyme pages' meta: a row's anchor and partner, a bin's head and members, a
 * string's anchor and answers, a card's anchor) — a drawing named otherwise breaks the rhyme only there; as a distractor it
 * rhymes with nothing either way
 */
function answerKeys(meta) {
  const ks = new Set();
  const add = (k) => { if (typeof k === 'string') ks.add(k.toLowerCase()); };
  const m = meta || {};
  for (const r of m.rows || []) { add(r.anchor); add(r.partner); }
  for (const b of m.bins || []) { add(b.head); (b.members || []).forEach(add); }
  for (const a of m.anchors || []) { add(a.anchor); (a.answers || []).forEach(add); }
  for (const c of m.cards || []) add(c.anchor);
  return ks;
}
/**
 * round 6 (C24): the drawings named otherwise (lib/picture-rules-r4.js NAMED_PIC) a built page shows AT ALL — its word printed
 * beside it or not: the picture does not show what the word says (a «lime» that reads as a lemon, a «net» that is not one).
 * Families whose words are pinned to one drawing (the letter-of-the-week bank) never pass through the shared pools that
 * refuse these drawings, so the guard does it.
 */
function namedShown(built, loc) {
  const out = [];
  try {
    for (const m of htmlOf(built).matchAll(PIC_RE)) {
      const t = decodeURIComponent(m[1]), n = decodeURIComponent(m[2]), key = t + '/' + n;
      if (out.includes(key)) continue;
      const k = keyOfPic(t, n);
      if (R4.namedPic(t, n, loc, k ? String(k).toLowerCase() : null)) out.push(key);
    }
  } catch (e) { return []; }
  return out;
}
/** the family's own list (opts.extra) drawings a built page shows unnamed IN AN ANSWER (answerKeys) */
function unnamedAnswer(built, loc, extra) {
  if (!extra) return [];
  const ks = answerKeys(built && built.meta);
  return unnamedAsk(built, loc, extra).filter((p) => extra[p] && ks.has(String(keyOfPic(...p.split('/')) || '').toLowerCase()));
}
/**
 * opts (round 6): extra(loc) — a list of its own the family refuses where a drawing on it carries an ANSWER unnamed (the rhyme
 * pages: data/literacy/named-otherwise.json); clash — the page is also drawn again when it holds two look-alikes of one
 * group; ask: false — the askPics check is off (families that always print the word under its picture: syllable cards,
 * sentences, a scene with its word bank). A redraw refuses askPics, the extra list and (clash) the look-alikes in every
 * shared pool (lib/b2-common.js askOff); named: true — the page is also drawn again when it shows a drawing named
 * otherwise (NAMED_PIC) at all, word printed or not (C24: the letter-of-the-week bank pins its words to one drawing each).
 */
function guard(spec, ids, opts) {
  const build0 = spec.build;
  const only = new Set(ids);
  const o = opts || {};
  const askOn = o.ask !== false, clashOn = !!o.clash, namedOn = !!o.named;
  spec.build = function askGuardedBuild(params, ctx) {
    if (!only.has(this && this.id)) return build0.call(this, params, ctx);
    const loc = String((params && params.locale) || 'en').slice(0, 2);
    const extra = o.extra ? o.extra(loc) : null;
    const needs = (x) => (askOn && unnamedAsk(x, loc).length > 0) || unnamedAnswer(x, loc, extra).length > 0 || (clashOn && !!clashOf(x, loc)) || (namedOn && namedShown(x, loc).length > 0);
    const seed = ctx && ctx.rng && typeof ctx.rng.seed === 'string' ? ctx.rng.seed : null;
    const plain = !(ctx && (ctx.answerKey || ctx.interactive || ctx.screen || ctx.keyFill));
    const before = ctx && ctx.slotsOut ? new Set(Object.keys(ctx.slotsOut)) : null;
    const chain = (r, fn) => (r && typeof r.then === 'function' ? r.then(fn) : fn(r));
    // one redraw: every shared pool refuses askPics (and, withExtra, the family's own list; with clash, the look-alikes)
    const printCtx = { answerKey: false, interactive: false, screen: false, keyFill: false, slotsOut: null };
    const tryOnce = (withExtra, asPrint) => {
      if (!asPrint && before) for (const k of Object.keys(ctx.slotsOut)) if (!before.has(k)) delete ctx.slotsOut[k];
      B2.askOff(loc, true, withExtra ? extra : null, clashOn);
      let r2;
      const c2 = { ...ctx, ...(seed ? { rng: makeRng(seed + '|ask') } : {}), ...(asPrint ? printCtx : {}) };
      try { r2 = build0.call(this, params, c2); } catch (e) { B2.askOff(loc, false); throw e; }
      const off = (x) => { B2.askOff(loc, false); return x; };
      return r2 && typeof r2.then === 'function' ? r2.then(off, (e) => { B2.askOff(loc, false); throw e; }) : off(r2);
    };
    const done = (x) => {
      const still = (askOn ? unnamedAsk(x, loc) : []).concat(unnamedAnswer(x, loc, extra));
      if (still.length) throw new Error(this.id + ': ' + loc + ' still shows ' + still.join(', ') + ' without its word after the redraw (BRIEF-4 item 16) — refuse');
      const nm = namedOn ? namedShown(x, loc) : [];
      if (nm.length) throw new Error(this.id + ': ' + loc + ' still shows ' + nm.join(', ') + ' (named otherwise, round 6) after the redraw — refuse');
      const cl = clashOn ? clashOf(x, loc) : null;
      if (cl) throw new Error(this.id + ': ' + loc + ' still holds two look-alikes (' + cl + ') after the redraw (REVIEW-6) — refuse');
      return x;
    };
    // (round 6) the family's own list is refused in the redraw only when an answer needs it — the page that triggered the
    // redraw carried one, or the redraw without it does — so a rhyme class never loses pictures for nothing
    // (x0 is always the PRINTED page: the plain build or the print probe; the second-attempt decision is the print redraw's
    // too, so the answer key and the screen take exactly the page the child gets)
    const again = (x0) => {
      const first = !!(extra && unnamedAnswer(x0, loc, extra).length);
      if (!extra || first) return chain(tryOnce(first), done);
      return chain(plain ? tryOnce(false) : tryOnce(false, true), (x1) => {
        const second = unnamedAnswer(x1, loc, extra).length > 0;
        if (plain) return second ? chain(tryOnce(true), done) : done(x1);
        return chain(tryOnce(second), done);
      });
    };
    if (!plain && seed) {
      const probe = build0.call(this, params, { ...ctx, rng: makeRng(seed), answerKey: false, interactive: false, screen: false, keyFill: false, slotsOut: null });
      const decide = (x) => (needs(x) ? again(x) : build0.call(this, params, ctx));
      return probe && typeof probe.then === 'function' ? probe.then(decide) : decide(probe);
    }
    const r = build0.call(this, params, ctx);
    if (r && typeof r.then === 'function') return r.then((x) => (needs(x) ? again(x) : x));
    return needs(r) ? again(r) : r;
  };
  return spec;
}
module.exports = { guard, unnamedAsk, unnamedAnswer, answerKeys, clashOf, namedShown };
