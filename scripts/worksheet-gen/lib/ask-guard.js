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
// a picture address: `…/themes-512/<theme>/<noun>@3x.webp`. In a maker (the browser) the address is URL-encoded, the `@`
// written `%40` (lib/platform/browser.js assetUrl) — the guard must see that page's pictures too (2026-12-03: it matched the
// literal `@` only, so every maker page skipped the check — Node refused the fr lamb-like sheep on G1-306, the browser
// printed it: a parity-gate difference)
const PIC_SRC = /(?:themes-512|overlay-512\/[0-9a-f]{12})\/([^/"'()]+)\/([^/"'()@]+?)(?:@|%40)/.source;
const PIC_RE = new RegExp(PIC_SRC, 'g');
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const htmlOf = (r) => [r && r.bodyHtml, ...((r && r.extraPages) || []).map((x) => x && x.bodyHtml)].filter(Boolean).join('');
const textOf = (html) => String(html).replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ').toLowerCase();
let _M = null;
const keyOfPic = (t, n) => { if (!_M) _M = require('../image-cache/resolve.js').manifest(); const th = _M.themes[t]; const e = th && th.nouns[n]; return e ? e.vocabKey : null; };
/**
 * live fix round 8 (2026-12-01, REVIEW-11 / the coordinator's R11-2 and R11-4): the letter-page MUSTs the reviewer refuses on the
 * letter pages whatever the page prints — a child says the other word, which lacks the page's letter (da «krus»: a Danish child says «kop»; es «sofá»: «sillón»; the finger drawn as a whole hand: «mano»,
 * «hand» in every language; pt «seringa»: «injeção»; sv «romb», «kub»: «ruter», «kloss»)
 */
const TEACHER_WORD_NO_HELP = {
  da: ['kitchen tools/mug'], es: ['around the house/couch'], pt: ['hospital/syringe'], sv: ['shapes/diamond', 'shapes/cube'],
  all: ['body parts/finger'],
};
const noHelp = (loc, key) => [...(TEACHER_WORD_NO_HELP[loc] || []), ...TEACHER_WORD_NO_HELP.all].some((p) => p.toLowerCase() === String(key).toLowerCase());
/**
 * live fix round 8 (2026-12-01, the coordinator's R11-2: every must refused IN ITS ROLE). The German Fibel names its pictures with
 * its OWN reviewed words — data-fd-pic / data-fd-word stamped on the picture or on its card. A drawing is refused where asked
 * because it does not read as its VOCABULARY word («Schüler», «Felsen», «Verband», «Regentropfen», «Kobra», «Apfel»); a Fibel page
 * that names it with another word («Junge», «Stein», «Pflaster», «Tropfen», «Schlange», «Apfelbaum») does not ask for that word.
 * A picture that carries no word at all (a sentence picture the child writes about, the rain sound symbol) is not asked by name,
 * and an Anlautbild (data-fd-anlaut) is learned with its table word (round 6: «Tomate» is refused only as a hunt foil).
 * fibelAskView(built, loc) returns the page with those pictures taken out, for the asked check only (guard opts.view); a drawing
 * refused «whatever is printed» (noHelp) is never taken out. Plain string work (no DOM): the generator's HTML is well formed.
 */
const VOID_TAGS = new Set(['img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'col', 'wbr', 'area', 'base', 'embed', 'param', 'track']);
const attrOf = (attrs, name) => { const m = new RegExp('\\s' + name + '="([^"]*)"').exec(attrs || ''); return m ? m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'") : null; };
function fibelAskView(built, loc) {
  let A;
  try { A = R4.askPics(loc); } catch (e) { return built; }
  const V = B2.vocab();
  const hide = (key, own, stack) => {
    if (noHelp(loc, key)) return false;
    if (attrOf(own, 'data-fd-anlaut') !== null) return true;
    let word = attrOf(own, 'data-fd-pic');
    for (let i = stack.length - 1; word === null && i >= 0; i--) word = attrOf(stack[i].attrs, 'data-fd-pic') || attrOf(stack[i].attrs, 'data-fd-word');
    if (!word) return true;
    const [t, n] = key.split('/');
    const vk = keyOfPic(t, n);
    const e = vk && V[vk] && V[vk][loc];
    const forms = e ? [e[0], e[1]].filter(Boolean).map((w) => String(w).toLowerCase()) : [];
    return !forms.includes(word.replace(/~.*$/, '').toLowerCase());
  };
  const fix = (html) => {
    if (!html) return html;
    const stack = [];
    let out = '', last = 0;
    for (const m of String(html).matchAll(/<(\/?)([a-zA-Z][\w:-]*)([^>]*)>/g)) {
      const [tag, close, nameRaw, attrs] = m;
      const name = nameRaw.toLowerCase();
      if (close) { for (let i = stack.length - 1; i >= 0; i--) if (stack[i].name === name) { stack.length = i; break; } continue; }
      if (name === 'img' || name === 'image') {
        const p = new RegExp(PIC_SRC).exec(attrs);
        if (p) {
          const key = decodeURIComponent(p[1]) + '/' + decodeURIComponent(p[2]);
          if (A[key] && hide(key, attrs, stack)) { out += html.slice(last, m.index); last = m.index + tag.length; }
        }
      }
      if (!VOID_TAGS.has(name) && !/\/\s*$/.test(attrs)) stack.push({ name, attrs });
    }
    return out + html.slice(last);
  };
  if (!built || typeof built !== 'object') return built;
  return { ...built, bodyHtml: fix(built.bodyHtml), extraPages: (built.extraPages || []).map((x) => (x && typeof x === 'object' ? { ...x, bodyHtml: fix(x.bodyHtml) } : x)) };
}
/** the refused-name drawings (theme/noun) a built page shows without printing their word */
function unnamedAsk(built, loc, extra) {
  let A;
  try { A = extra ? Object.assign({}, R4.askPics(loc), extra) : R4.askPics(loc); } catch (e) { return []; }
  const html = htmlOf(built);
  const out = [];
  let text = null;
  for (const m of html.matchAll(PIC_RE)) {
    const key = decodeURIComponent(m[1]) + '/' + decodeURIComponent(m[2]);
    if (!A[key] || out.includes(key) || require('./colour-art.js').standIn(key)) continue;
    if (noHelp(loc, key)) { out.push(key); continue; }   // (refused on these pages whatever is printed — REVIEW-11 «refuse on letter pages»)
    // (a traced word — the trace-word primitive, data-lcs-text — is printed: the child traces it)
    // (live fix round 7: and a word the Fibel prints as letter paths — stamped data-fd-read / -write / -sentence — is printed; the
    // hunt picture's own data-fd-word is not)
    if (text === null) text = textOf(html) + ' ' + [...html.matchAll(/data-lcs-text="([^"]*)"/g)].map((x) => x[1].toLowerCase()).join(' ') + ' ' + [...html.matchAll(/data-fd-(?:read|write|sentence)="([^"]*)"/g)].map((x) => x[1].toLowerCase()).join(' ');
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
  // (round 8: opts.view(built, loc) — the view of the page the asked check reads; the Fibel's fibelAskView. Default: the page)
  const VW = typeof o.view === 'function' ? o.view : (x) => x;
  const guarded = function (params, ctx) {
    const loc = String((params && params.locale) || 'en').slice(0, 2);
    const extra = o.extra ? require('./colour-art.js').withStandIns(require('./colour-art.js').liftNamed(o.extra(loc), loc), loc) : null;   // (round 10: a passed redraw's line goes)
    const needs = (x) => (askOn && unnamedAsk(VW(x, loc), loc).length > 0) || unnamedAnswer(x, loc, extra).length > 0 || (clashOn && !!clashOf(x, loc)) || (namedOn && namedShown(x, loc).length > 0);
    const seed = ctx && ctx.rng && typeof ctx.rng.seed === 'string' ? ctx.rng.seed : null;
    const plain = !(ctx && (ctx.answerKey || ctx.interactive || ctx.screen || ctx.keyFill));
    const before = ctx && ctx.slotsOut ? new Set(Object.keys(ctx.slotsOut)) : null;
    const chain = (r, fn) => (r && typeof r.then === 'function' ? r.then(fn) : fn(r));
    // one redraw: every shared pool refuses askPics (and, withExtra, the family's own list; with clash, the look-alikes)
    const printCtx = { answerKey: false, interactive: false, screen: false, keyFill: false, slotsOut: null };
    // (cx: the build's own ctx, or for a teacher's swap the unedited page's — the same slotsOut object either way)
    const tryWith0 = (cx, withExtra, asPrint, clashNow) => {
      if (!asPrint && before) for (const k of Object.keys(ctx.slotsOut)) if (!before.has(k)) delete ctx.slotsOut[k];
      B2.askOff(loc, true, withExtra ? extra : null, clashNow);
      let r2;
      const c2 = { ...cx, ...(seed ? { rng: makeRng(seed + '|ask') } : {}), ...(asPrint ? printCtx : {}) };
      try { r2 = build0.call(this, params, c2); } catch (e) { B2.askOff(loc, false); throw e; }
      const off = (x) => { B2.askOff(loc, false); return x; };
      return r2 && typeof r2.then === 'function' ? r2.then(off, (e) => { B2.askOff(loc, false); throw e; }) : off(r2);
    };
    // (2026-12-22, the Swedish defect batch; Dutch too since 2026-12-23) the redraw drops EVERY picture that has a look-alike in its theme; a Swedish page that
    // then runs short of words is drawn once more with them, and done() still refuses it when two look-alikes meet on the page
    const tryWith = (cx, withExtra, asPrint) => {
      try { return tryWith0(cx, withExtra, asPrint, clashOn); } catch (e) { if ((loc !== 'sv' && loc !== 'nl') || !clashOn) throw e; return tryWith0(cx, withExtra, asPrint, false); }
    };
    const tryOnce = (withExtra, asPrint) => tryWith(ctx, withExtra, asPrint);
    const done = (x) => {
      const still = (askOn ? unnamedAsk(VW(x, loc), loc) : []).concat(unnamedAnswer(x, loc, extra));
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
    // a teacher's swap (the makers' tap-to-edit, ctx.overrides) changes its own item and nothing else (2026-12-04, the
    // makers' slots gate: on a page the guard had redrawn, a swap rebuilt the plain draw — every other picture moved — or
    // brought a refused picture and was redrawn away, the choice lost). The UNEDITED page decides the path — the plain draw,
    // or the redraw and its withExtra, by the same decisions as again() — and the edited page is built on that same path.
    // A swap that would leave a refused picture on the printed page is refused: the page as drawn, the role marked refused
    // (lib/slot.js refuse()).
    const edits = !!(ctx && ctx.overrides && Object.keys(ctx.overrides).length);
    if (edits && seed) {
      const bare = { ...ctx, overrides: null };
      const printOf = (cx, w) => (w == null ? build0.call(this, params, { ...cx, rng: makeRng(seed), ...printCtx }) : tryWith(cx, w, true));
      const onPath = (cx, w) => (w == null ? build0.call(this, params, { ...cx, rng: makeRng(seed) }) : tryWith(cx, w));
      const pathOf = chain(printOf(bare, null), (x0) => {
        if (!needs(x0)) return null;
        const first = !!(extra && unnamedAnswer(x0, loc, extra).length);
        if (!extra || first) return first;
        return chain(tryWith(bare, false, true), (x1) => unnamedAnswer(x1, loc, extra).length > 0);
      });
      const fine = (x, w) => { if (w == null) return !needs(x); try { done(x); return true; } catch (e) { return false; } };
      const refused = (w) => {
        if (before) for (const k of Object.keys(ctx.slotsOut)) if (!before.has(k)) delete ctx.slotsOut[k];
        return chain(onPath(bare, w), (x) => {
          for (const role of Object.keys(ctx.overrides)) if (ctx.slotsOut && ctx.slotsOut[role]) ctx.slotsOut[role].refused = true;
          return w == null ? x : done(x);
        });
      };
      return chain(pathOf, (w) => {
        if (plain) return chain(onPath(ctx, w), (x) => (fine(x, w) ? x : refused(w)));
        return chain(printOf(ctx, w), (p) => (fine(p, w) ? onPath(ctx, w) : refused(w)));
      });
    }
    if (!plain && seed) {
      const probe = build0.call(this, params, { ...ctx, rng: makeRng(seed), answerKey: false, interactive: false, screen: false, keyFill: false, slotsOut: null });
      const decide = (x) => (needs(x) ? again(x) : build0.call(this, params, ctx));
      return probe && typeof probe.then === 'function' ? probe.then(decide) : decide(probe);
    }
    const r = build0.call(this, params, ctx);
    if (r && typeof r.then === 'function') return r.then((x) => (needs(x) ? again(x) : x));
    return needs(r) ? again(r) : r;
  };
  // (2026-12-04, the makers' slots gate) the picker never offers a picture the guard refuses: a role's pool (lib/slot.js
  // pictures / anyPictures — keys a picture can be found for) loses what the redraw itself would never draw (B2.askOff:
  // picture-rules-r4 askPics), the page's own pictures kept. G1-394 offered the thumb, always refused as a swap.
  // (2026-12-04, own-input: a WORD slot — lib/slot.js words, keyed by the word — names no picture, so the filter below kept
  // G1-306 fi «murot» and «mehujää», the cereal and the popsicle askPics, which the page then refused as a swap). Its pool
  // loses every word (or vocab key) an askPic of the language is named by; the page's own words kept.
  const askWords = (loc) => {
    const out = new Set();
    let A; try { A = R4.askPics(loc); } catch (e) { return out; }
    for (const key of Object.keys(A)) {
      const i = key.indexOf('/'); if (i < 0) continue;
      const vk = keyOfPic(key.slice(0, i), key.slice(i + 1)); if (!vk) continue;
      out.add(String(vk).toLowerCase());
      const e = (B2.vocab()[vk] || {})[loc];
      if (e) for (const w of [e[0], e[1]]) if (w) out.add(String(w).toLowerCase());
    }
    return out;
  };
  const prunePools = (ctx, loc, before) => {
    if (o.ask === false || !ctx || !ctx.slotsOut) return;
    let words = null;
    B2.askOff(loc, true, null, false);
    try {
      for (const [role, sl] of Object.entries(ctx.slotsOut)) {
        if ((before && before.has(role)) || !sl || !Array.isArray(sl.pool) || !sl.pool.length || !Array.isArray(sl.values)) continue;
        const picOf = (k) => { const t = String(k); if (sl.multi) { const i = t.indexOf('/'); return i > 0 ? [t.slice(0, i), t.slice(i + 1)] : null; } return sl.theme ? [sl.theme, t] : null; };
        sl.pool = sl.pool.filter((k) => {
          if (sl.values.includes(k)) return true;
          const pc = picOf(k);
          if (pc) return !B2.picExcluded(pc[0], pc[1], loc);
          if (!words) words = askWords(loc);
          return !words.has(String(k).toLowerCase());
        });
        // … and from the choices the slot says fit an item (lib/slot.js fits / fitsLater), which must stay inside the pool
        const keep = new Set(sl.pool);
        if (sl.fits) for (const i of Object.keys(sl.fits)) sl.fits[i] = sl.fits[i].filter((k) => keep.has(k));
        if (typeof sl.fitsFor === 'function') { const f0 = sl.fitsFor; sl.fitsFor = (i) => f0(i).filter((k) => keep.has(k)); }
      }
    } finally { B2.askOff(loc, false); }
  };
  spec.build = function askGuardedBuild(params, ctx) {
    if (!only.has(this && this.id)) return build0.call(this, params, ctx);
    const loc = String((params && params.locale) || 'en').slice(0, 2);
    const before = ctx && ctx.slotsOut ? new Set(Object.keys(ctx.slotsOut)) : null;
    const r = guarded.call(this, params, ctx);
    const after = (x) => { prunePools(ctx, loc, before); return x; };
    return r && typeof r.then === 'function' ? r.then(after) : after(r);
  };
  // what a redraw refuses, for the makers' option probe (scripts/makers/build-bundles.js): the template ids this guard acts
  // on, whether its redraw drops the look-alikes too (B2.askOff's `clash`) and its own list (`extra`, by language)
  spec.build.askGuard = { ids: only, clash: clashOn, extra: o.extra || null };
  return spec;
}
module.exports = { guard, unnamedAsk, unnamedAnswer, answerKeys, clashOf, namedShown, noHelp, TEACHER_WORD_NO_HELP, fibelAskView };
