/**
 * K-318 — Sound Boxes (nt20-C; `sound-boxes`, K, L.K.2.d — Elkonin boxes).
 * "Say it slowly, write one sound in each box." Six cream cards (2×3): a theme
 * picture over a row of dashed coral boxes, ONE PER VERIFIED GRAPHEME of the
 * picture word. A multigraph (sh, oo, ck …) is a 1.5×-wide box with a teal tie
 * arc under it (one sound, more letters). The word is never printed; the
 * segmentation is the locale's literal bank (data/b3/sound-boxes.js), never
 * inferred. nl adds hak-stippen (one teal dot over each box) at d2; d1 dots
 * everywhere; d3 never.
 *   d1 — 4 cards, 2-4 sounds (Level Set 2026-10-01: was 2-3, empty in five locales), no multigraph, boxes 60, picture 160 (the
 *        design's 128/52 left a 2×2 card 57 % empty — measured, see the build report)
 *   d2 — 6 cards, 3-5 sounds, ≤ 2 wide boxes, boxes 48, picture 104 (ships)
 *   d3 — 8 cards, 4-5 sounds, 2 cards with a wide box WANTED (Level Set 2026-10-01: was required — fi has no multigraphs), boxes 44, picture 68
 *        (design 80; the body is 710 px under a 3-line title + 3-line instruction,
 *        so a rows-4 card holds 131 px: 68 + 8 + 54 = 130 — measured)
 * Distinct from K-224 (word printed minus one letter), K-231 (letter bank),
 * K-233 (syllable digit), G1-244 d2 (one box per LETTER plus a ruling).
 *
 * FACE KNOBS (design §3; nt20-C Phase 2, tools/b3var-rows/sound-boxes.js). Each
 * is an additive key on the resolved difficulty, read by `_buildWith` and by a
 * `verify()` branch, stamped `data-lcs-face` ONLY when declared; the base's
 * d1-d3 carry none of them and render byte-identically (tools/b3-baseline.js):
 *   countMode:true   Count the Sounds (K-329, K): no boxes — a dashed sound lane
 *                    (the child draws one dot per sound) + a numeral answer box.
 *   starter:true     First Sound Given (K-330, K): box 1 pre-printed with the
 *                    first grapheme in display case (de "Sch"); the rest as base.
 *   strip:6          Sound Strip (G1-312, G1): six rows, picture left, the SAME
 *                    six uniform boxes for every word (count hidden, no wide box
 *                    — a multigraph is written into one box).
 *   tiers:true       Syllables and Sounds (G1-313, G1): six rows, the shared
 *                    syllable arcs (primitives/syllable-arcs.js) over box
 *                    clusters grouped by syllable (inter-gap 22); the boundary is
 *                    PRINTED, so the pool is `cfg.texBoundary` only (README rule).
 *   mode:'blend'     Blend the Sounds (G1-314, G1): six rows, the graphemes
 *                    PRINTED in the boxes, three theme pictures to the right, the
 *                    child circles the one the sounds blend into.
 * Rows (G1 faces): cardGrid 1×6 → card 675 × ~106 under the worst legal chrome
 * (body 710 − 5 × 14 gaps), inner 647 × ~78 with stage padding 0 → picture 72
 * (design 80 does not fit the measured 78; G1 floor 44), a 20 px badge gap on
 * the left (G1-309 precedent), apparatus gap 16.
 * Design: docs/worksheet-gen/b3-designs/K-318-sound-boxes.md.
 */
'use strict';
const { cardGrid } = require('../../templates/layouts/card-grid.js');
const { soundBoxes, hakDots, soundLane } = require('../../templates/components-b3.js');
const { answerBox } = require('../../templates/components.js');
const { syllableArcs } = require('../../primitives/syllable-arcs.js');
const { entriesFor, displayWord, distinctByWord, sampleEntries, fileUri } = require('../../lib/b2-common.js');
const { bank } = require('../../lib/b3-common.js');
const { eligible } = require('../../lib/sound-boxes.js');
const { refusedPicture } = require('../../lib/picture-refusals.js');
const { UNAIDED_KEYS } = require('../../lib/picture-name-risk.js');
const { makeRng } = require('../../lib/rng.js');
const SBS = require('../../lib/sound-boxes-screen.js');
const RAC = require('../../lib/read-and-color.js');
// Blend: picture choices a child cannot tell apart on one row (on top of read-and-color's CONFUSABLES)
const BLEND_LOOKALIKE = [['cereal', 'oatmeal', 'porridge', 'granola', 'muesli'], ['cookie', 'biscuit', 'cracker'], ['donut', 'bagel'],
  ['bread', 'toast', 'loaf', 'bun', 'baguette'], ['cake', 'pie', 'tart'], ['leopard', 'cheetah', 'jaguar', 'tiger', 'lion'],
  ['monkey', 'chimpanzee', 'orangutan', 'gorilla'], ['frog', 'toad'], ['bee', 'wasp', 'hornet'], ['mouse', 'rat'], ['butterfly', 'moth']];
const lookAlike = (a, b) => RAC.confusable(a, b) || BLEND_LOOKALIKE.some((g) => g.includes(a) && g.includes(b));

/**
 * Level Set 2026-10-01: a page is NEW unless it is the published one (level 2, copy 1). New pages skip the refused
 * pictures (lib/picture-refusals.js) and the locale's refused words (SB_EXCLUDE), carry `meta.cards` for the screen
 * version, and can be built as the answer key (ctx.keyFill). The published pages never read any of it.
 */
const SB_EXCLUDE = {};
const isFresh = (difficulty, ctx) => !(Number(difficulty) === 2 && ((ctx && ctx.variant) || 1) === 1);
const levelSetPool = (pool, theme, loc) => pool.filter((e) => !refusedPicture(theme, e.noun, loc) && !(SB_EXCLUDE[loc] || []).includes(e.vocabKey));
/**
 * A word whose boxes have two right fillings, kept off EVERY page, the published ones too (2026-11-15, de check review):
 * a picture every child names otherwise (lib/picture-name-risk.js UNAIDED_KEYS: the wolf is «Hund», the hen «Huhn»), and
 * in German a word of two or more syllables that ends in an unstressed -er (Tiger: to a first grader the «er» is one sound,
 * T-i-g-er). A theme that would then fall under its floor keeps its words (the page is never refused for this).
 */
const twoWays = (e, loc) => UNAIDED_KEYS.has(e.vocabKey) || (loc === 'nl' && NL.notNamed.has(e.vocabKey)) ||
  (loc === 'de' && e.rows.length >= 2 && e.chunks.length >= 2 && e.chunks[e.chunks.length - 2] === 'e' && e.chunks[e.chunks.length - 1] === 'r');
/** (2026-12-22, the Swedish defect batch) the floor is a stock of words for a whole set; a Swedish page needs its own cards only */
/** Dutch (nl-defects round 2, 2026-12-23). KIN: a theme with too few words borrows only from themes that belong to it, so the page stays about what its
 *  title names. NOT_NAMED: pictures a Dutch child of groep 2-3 does not name. TWO_NAMES: pictures with a second everyday name of another length
 *  (meeuw / zeemeeuw, boot / schip): never where the page shows no number of boxes (count, strip). SAME: two pictures with one Dutch name. */
const NL = {
  kin: { accessories: ['clothing', 'winter'], clothing: ['accessories', 'winter'], occupations: ['tools'], 'farm animals': ['pets', 'easter'], 'forest creatures': ['insects and bugs', 'pets'], 'insects and bugs': ['forest creatures'], pets: ['farm animals'],
    'birds 2': ['birds', 'Things That Fly:swan,owl,toucan', 'farm animals:chicken,rooster,turkey,owl'], beach: ['summer', 'ocean life', 'camping:tent'], summer: ['beach', 'spring'], camping: ['forest creatures', 'tools'], 'body parts': [], furniture: ['around the house', 'classroom'], classroom: ['around the house'],
    vehicles: ['toys:train,bicycle,boat,airplane,rocket'], 'things that fly': ['birds', 'insects and bugs', 'vehicles:airplane,rocket', 'birds 2:turkey,canary,toucan,heron,swallow'], christmas: ['winter'], easter: ['spring', 'farm animals'], 'kitchen tools': ['around the house'], 'at the supermarket': ['fruits', 'vegetables'],
    flowers: ['spring:grass,worm,butterfly,bee,caterpillar,snail'], spring: ['easter'], 'ocean life': ['beach'], winter: ['clothing'], 'around the house': ['furniture', 'kitchen tools'], animals: ['farm animals', 'pets'] },
  notNamed: new Set(['carnation', 'lily', 'lotus', 'orchid', 'lilac', 'jasmine', 'clover', 'quail', 'kingfisher', 'falcon', 'hawk', 'vulture', 'weasel', 'manatee', 'oyster', 'beetle', 'seaweed', 'whisk', 'colander', 'cardigan']),
  twoNames: new Set(['seagull', 'ship', 'sailboat', 'van', 'jacket', 'spade', 'candy', 'cup', 'whistle', 'rock', 'log', 'folder', 'chick', 'bud', 'ribbon', 'sack', 'jug', 'jar', 'mug', 'ottoman', 'lights', 'map', 'bull', 'foal', 'snowsuit', 'rug', 'icicle', 'grill']),
  same: [['bench', 'sofa', 'couch'], ['ship', 'boat', 'ferry', 'sailboat'], ['cup', 'mug'], ['jacket', 'coat', 'cardigan'], ['chick', 'chicken'], ['cow', 'calf', 'bull'], ['sheep', 'lamb'], ['horse', 'foal'], ['mitten', 'glove', 'gloves'], ['cap', 'hat', 'beanie']],
};
const nlSame = (loc, a, b) => loc === 'nl' && NL.same.some((g) => g.includes(a) && g.includes(b));
const floorOf = (d, loc) => (loc === 'sv' || loc === 'fr' || loc === 'nl' || (loc === 'en' && d.tiers) ? Math.min(d.poolFloor || 0, d.cards) : d.poolFloor);
const oneWay = (pool, loc, d) => { const p = pool.filter((e) => !twoWays(e, loc)); return loc === 'nl' || p.length >= Math.max(d.cards, d.poolFloor || 0) ? p : pool; };
/** The sounds as the page shows them: de keeps the vocab capital in box 1. */
const shownChunks = (e, cfg, loc) => (cfg.capitalBox1 ? [displayWord(e.word, loc).slice(0, [...e.chunks[0]].length), ...e.chunks.slice(1)] : e.chunks.slice());
const cardMeta = (e, cfg, loc, extra) => ({ key: e.vocabKey, noun: e.noun, word: e.word, chunks: shownChunks(e, cfg, loc), rows: e.rows, ...(e.fromTheme ? { theme: e.fromTheme } : {}), ...(extra || {}) });

const CARD_INNER = 302;   // (675 − 14) / 2 − 12·2 padding − 2·2 border, page.css:119-137
const ROW_INNER = 647;    // 675 − 12·2 padding − 2·2 border (the G1 row faces)
const ROW_BADGE = 20;     // left padding of a numbered row stage (the 30 px badge sits in the card corner; G1-309 precedent)
const ROW_GAP = 16;       // picture → apparatus
const LANE_W = 230;       // Count face: lane svg 232 + 12 + answer box 56 = 300 ≤ 302
const LANE_H = 56;
const ARC_H = 22;         // Tiers face: arcs 22 + boxes 46 (+ 8 tie) = 76 ≤ 78 (the measured row inner)
const CHOICE_GAP = 12;    // Blend face: three pictures, gap 12; boxes → pictures 24

/** Which face a resolved difficulty declares (none = the base). */
function faceOf(d) {
  if (d.mode === 'blend') return 'blend';
  if (d.tiers) return 'tiers';
  if (d.strip) return 'strip';
  if (d.starter) return 'starter';
  if (d.countMode) return 'count';
  return 'base';
}

/**
 * The base's card sampling (verbatim from the shipped base path): d3 REQUIRES
 * minWideCards (a refusal when the pool cannot); d2 WANTS one (the instruction
 * names the tie arc once) but never refuses a theme whose locale has no
 * multigraph words. Shared by the base and the box-drawing faces.
 */
const slot = require('../../lib/slot.js');
/** a teacher's pictures (maker): one role per kind (s0, s1 …) — a word of the page's own pool with the SAME number of sounds
 *  and the same wide-box need, so the page's count mix and its wide-card quota stay. Returns { items, tapOf(e) }. */
function slotCards(ctx, picks, pool, theme, derives) {
  const kind = (e) => e.chunks.length + '|' + (e.wideCount > 0);
  const KS = slot.byKind(ctx, picks, kind, (k) => pool.filter((e) => kind(e) === k), { theme, prefix: 's', ...(derives ? { derives } : {}) });
  return { items: KS.items, tapOf: (e) => KS.tap(KS.items.indexOf(e)) };
}

// live fix round 10b (2026-12-06, REVIEW-10B): a word whose boxes would teach a letter-sound link the child does not hear —
// en x (two sounds, /k/+/s/, in one box: taxi, fox), de final b/d/g and nl final b/d (heard /p t k/: Wald, Mond, Berg,
// potlood), pt English loanwords spelled as English (waffle, brownie, cupcake, pretzel) — never stands on a page. Swapped
// AFTER the draw for the first pool word of the same kind (sounds, wide box) not on the page, so a page that drew none keeps
// its draw byte for byte; no such word → the next unflagged word of the pool; none → refused for pt (a must: the boxes teach
// false English letter-sound links), KEPT for en x and de/nl final b/d/g (a should: the letters in the boxes are right, the
// spelling rule is taught later — a theme with no other word keeps its page rather than hold it).
const PT_LOAN = new Set(['waffle', 'brownie', 'cupcake', 'pretzel', 'muffin', 'cookie', 'donut', 'doughnut', 'hot-dog', 'sandwich', 'milkshake', 'popcorn', 'cheeseburger', 'hamburger']);
// (re-check, REVIEW-10E): qu is two sounds in one box (en squirrel, de Qualle); nl b/d before a consonant is devoiced too
// (badkuip, aardbei); nl «pauw» is split p·au·w (auw is one sound); de initial st/sp is TWO sounds (sch+t) — on a page that
// COUNTS the sounds it gives a wrong count (Stiefel 5, not 6). 'hard' = refused when the theme has no other word.
const VOW = /^[aeiouyäöüåæøéèêàáíóú]/;
function mistaught(e, loc, face) {
  const g = e.chunks || [], last = g[g.length - 1];
  // devoiced = the b/d CLOSES a syllable: at the end, or before a consonant it does not begin a syllable with (b+l/r and d+r/w
  // start the next syllable and stay voiced: blik, kolibrie, tablet)
  const ONSET = { b: ['l', 'r'], d: ['r', 'w'] };
  const devoiced = (set) => g.some((c, i) => set.includes(c) && (i === g.length - 1 || (!VOW.test(g[i + 1] || '') && !(ONSET[c] || []).includes(g[i + 1]))));
  if (loc === 'en') return g.includes('qu') || g.includes('x') || e.vocabKey === 'squirrel' ? 'hard' : false;   // (REVIEW-10F: x is a must too)
  if (loc === 'de') return face === 'count' && /^(st|sp)$/.test(g[0] || '') ? 'hard' : g.includes('qu') ? 'soft' : ['b', 'd', 'g'].includes(last) ? 'soft' : false;
  if (loc === 'nl' && (face === 'count' || face === 'strip') && NL.twoNames.has(e.vocabKey)) return 'hard';
  if (loc === 'nl') return devoiced(['b', 'd']) || e.vocabKey === 'peacock' || e.vocabKey === 'swimsuit' ? 'hard' : false;   // swimsuit: drawn as a bikini (REVIEW-10F)
  if (loc === 'pt') return PT_LOAN.has(e.vocabKey) || /[wky]/.test(e.word) ? 'hard' : false;
  return false;
}
/** (nl-defects, 2026-12-23) a Dutch theme with no other word borrows one from its kindred themes (NL.kin): a live page kept « hond » or « krab » in
 *  its boxes, where the child hears a t or a p. The borrowed word carries its own theme for its picture (`fromTheme`). */
/** (2026-12-23, before the long maker build) English and Portuguese: since « fox » and the English loanwords left the boxes (REVIEW-10B/F) the easy
 *  levels had one or two themes left, too few for a maker. A theme that is short of words, and would be refused, borrows from these. */
const KIN = { animals: ['farm animals', 'pets'], 'animals bw': ['animals bw 2', 'animals bw 4', 'animals bw 5', 'farm bw'],   // black and white never beside colour
  'farm animals': ['pets', 'animals:pig,cat,dog,swan'], pets: ['farm animals', 'animals:cat,dog'],
  'around the house': ['weather:raincoat', 'clothing:sweatshirt,hoodie'],
  'kitchen tools': ['around the house:cup,pan,pot,sink,mop,lamp,fan'], furniture: ['around the house:bed,desk,fan,lamp,sofa,sink'], classroom: ['around the house:desk,pen,lamp,fan'], clothing: ['accessories'], accessories: ['clothing'] };
const KIN_LOC = new Set(['en', 'pt']);
const kinOf = (theme, loc) => (((loc === 'nl' ? NL.kin : KIN)[String(theme).toLowerCase()]) || []).map((x) => { const [t, ns] = x.split(':'); return { t, ok: (n) => !ns || ns.split(',').includes(n) }; });
const borrowed = (loc, fit) => ((loc !== 'nl' && !KIN_LOC.has(loc)) || !fit ? [] : kinOf(fit.theme, loc).flatMap(({ t, ok }) => levelSetPool(eligible({ ...fit, theme: t, loc }), t, loc).filter((e) => ok(e.vocabKey) && !twoWays(e, loc)).map((e) => ({ ...e, fromTheme: t }))));
/** a Dutch theme with fewer good words than the page has cards is filled up the same way (a live page of clothes, of camping …) */
const filled = (pool, loc, face, fit) => {
  if (KIN_LOC.has(loc) && fit) {
    const need = Math.max(fit.d.cards, fit.d.poolFloor || 0), P = pool.filter((e) => !mistaught(e, loc, face) && !twoWays(e, loc));
    if (pool.length >= need && P.length >= fit.d.cards) return pool;   // a page that is built today keeps its words
    const W = new Set(P.map((e) => e.word)), more = distinctByWord(borrowed(loc, fit).filter((e) => !W.has(e.word) && !mistaught(e, loc, face)), (e) => e.word);
    return P.length + more.length >= (loc === 'en' && fit.d.tiers ? fit.d.cards : need) && more.length ? P.concat(more) : pool;   // (en syllable rows: as many words as cards is enough, floorOf)
  }
  if (loc !== 'nl' || !fit) return pool; pool = pool.filter((e) => !mistaught(e, loc, face)); if (pool.length >= fit.d.cards) return pool; const W = new Set(pool.map((e) => e.word)); return pool.concat(distinctByWord(borrowed(loc, fit).filter((e) => !W.has(e.word) && !mistaught(e, loc, face)), (e) => e.word).slice(0, fit.d.cards - pool.length + 2)); };
/** a Dutch page looks for words of its OWN theme first: a word with one sound of two letters (oor, neus) on an easy page, a shorter word on a hard one */
function nlWords(d0, face, poolOf) {
  const w = face === 'blend' ? [{}] : [{}, { maxWide: Math.max(1, d0.maxWide) }], minG = [[d0.minG, d0.maxG], [Math.min(3, d0.minG), d0.maxG], [Math.min(3, d0.minG), Math.min(6, d0.maxG + 1)]].slice(0, face === 'blend' ? 2 : 3), syl = d0.tiers ? [{}, { minSyl: 2 }] : [{}];
  const steps = minG.flatMap(([g, G]) => syl.flatMap((s) => w.map((x) => ({ ...d0, ...x, ...s, minG: g, maxG: G }))));
  const n = steps.map((d) => poolOf(d).filter((e) => !mistaught(e, 'nl', face)).length), i = n.findIndex((c) => c >= d0.cards);
  return steps[i >= 0 ? i : n.indexOf(Math.max(...n))];
}
function swapMistaught(picks, pool, loc, face, fit) {
  if (!picks.some((e) => mistaught(e, loc, face))) return picks;
  const used = new Set(picks.map((e) => e.word)), kind = (e) => e.chunks.length + '|' + (e.wideCount > 0);
  return picks.map((e) => {
    const m = mistaught(e, loc, face);
    if (!m) return e;
    const ok = (y) => !mistaught(y, loc, face) && !used.has(y.word);
    let r = pool.find((y) => ok(y) && kind(y) === kind(e)) || pool.find(ok);
    if (!r) { const B = borrowed(loc, fit); r = B.find((y) => ok(y) && kind(y) === kind(e)) || B.find(ok); }
    if (!r) { if (m === 'soft') return e; throw new Error('K-318: no word left whose boxes teach what the child hears, to replace "' + e.word + '" (refused)'); }
    used.add(r.word);
    return r;
  });
}
function pickCards(rng, pool, d) {
  const wide = pool.filter((e) => e.wideCount > 0);
  const need = Math.min(d.cards, d.minWideCards || Math.min(d.wantWide || 0, wide.length));
  if (need) {
    const plain = pool.filter((e) => e.wideCount === 0);
    const w = sampleEntries(rng, wide, need, 'K-318 wide cards');
    const rest = sampleEntries(rng, [...plain, ...wide.filter((e) => !w.includes(e))], d.cards - w.length, 'K-318');
    return rng.shuffle([...w, ...rest]);
  }
  return sampleEntries(rng, pool, d.cards, 'K-318');
}

/** The display-case first grapheme (de keeps its capital: "Sch"). */
function starterText(e, loc) {
  return displayWord(e.word, loc).slice(0, [...e.chunks[0]].length);
}

function rootOpen(d, face, extra) {
  return `<div style="flex:1;display:flex;flex-direction:column;min-height:0" data-ws-content data-lcs-cards="${d.cards}" ` +
    `data-lcs-ming="${d.minG}" data-lcs-maxg="${d.maxG}" data-lcs-maxwide="${d.maxWide}" data-lcs-minwidecards="${d.minWideCards}" ` +
    `data-lcs-dots="0" data-lcs-band="${d.band}" data-lcs-face="${face}"${extra || ''}>`;
}

module.exports = {
  id: 'K-318',
  slug: 'sound-boxes',
  gradeBand: 'K',
  assetClass: 'icon-placement',
  exerciseType: 'sound-boxes',
  interactive: SBS.interactiveFor('base'),
  levelSetWords: (m) => m.words || [],
  mistaught, swapMistaught,   // (2026-12-06) the gate measures the pool without the words whose boxes would mis-teach
  twoWays, levelSetPool,   // (2026-12-07) the per-word rules of a fresh copy's pool, for the gate's own count
  themeAxis: { applicable: true, minNouns: 8, excludeBw: true },
  difficulty: {
    1: { cards: 4, cols: 2, rows: 2, pic: 160, box: 60, gap: 12, minG: 2, maxG: 4, maxWide: 0, minWideCards: 0, dots: 'every', band: 'K' },
    2: { cards: 6, cols: 2, rows: 3, pic: 104, picWithDots: 96, box: 48, gap: 8, minG: 3, maxG: 5, maxWide: 2, minWideCards: 0, wantWide: 1, dots: 'locale', band: 'K', poolFloor: 8 },
    3: { cards: 8, cols: 2, rows: 4, pic: 68, box: 44, gap: 8, minG: 4, maxG: 5, maxWide: 2, minWideCards: 0, wantWide: 2, dots: 'never', band: 'G1' },
  },
  i18n: {
    en: {
      title: 'Sound Boxes',
      instruction: 'Say the picture word slowly. Write one sound in each box. A wide box with a curve under it holds two letters that make one sound.',
    },
  },

  /**
   * @param {object} o { theme, difficulty, locale }
   * @param {object} ctx { rng }
   */
  build({ theme, difficulty, locale }, ctx) {
    const loc = (locale || 'en').slice(0, 2);
    const cfg = bank('sound-boxes', loc);
    if (isFresh(difficulty, ctx) && this.interactive && ctx && (ctx.interactive || ctx.answerKey)) {
      if (ctx.answerKey) return this._buildWith(cfg, { theme, difficulty, locale }, { ...ctx, interactive: false, answerKey: false, keyFill: true });
      const built = this._buildWith(cfg, { theme, difficulty, locale }, { ...ctx, interactive: false, answerKey: false });
      return SBS.screen(built, ctx, loc, theme, faceOf(this.difficulty[difficulty]), cfg);
    }
    return this._buildWith(cfg, { theme, difficulty, locale }, ctx);   // REFUSES when the locale block is absent
  },

  /**
   * THE ITEM BANK (Part 7.6): the page as it is; the Sound Strip (G1-312) marks each row as a word with a sound of two
   * letters or a word of one letter per sound (data-lcs-sounds="digraph" | "plain"), so that a check can ask one of each
   * in both forms (2026-11-15, en check review: form A asked fish and duck, form B dog and pig — lists: kindAttr + mixKinds).
   */
  checkPage(args, ctx) {
    const d = this.difficulty[args.difficulty] || this.difficulty[2];
    const built = this.build(args, ctx);
    if (faceOf(d) !== 'strip') return built;
    return { ...built, bodyHtml: built.bodyHtml.replace(/data-lcs-chunks="([^"]*)"/g, (m, ch) => `${m} data-lcs-sounds="${ch.split('|').some((x) => [...x].length > 1) ? 'digraph' : 'plain'}"`) };
  },

  /** The gate's seam: build against an explicit locale block (a poisoned bank never touches data/). */
  _buildWith(cfg, { theme, difficulty, locale }, ctx) {
    let d = this.difficulty[difficulty];
    const face = faceOf(d);
    if (face !== 'base') return this._buildFace(face, cfg, d, { theme, locale }, { ...ctx, fresh: isFresh(difficulty, ctx) });
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const fresh = isFresh(difficulty, ctx);
    let pool0 = eligible({ theme, loc, cfg, d, inner: CARD_INNER });
    // (fr-defects, 2026-12-22) « taxi » left the bank (its x is two sounds in one box): the easy vehicles page then has three words
    // of one letter a sound, so one word with a sound of two letters (avion, train) joins them
    if (loc === 'nl') { d = nlWords(d, 'base', (x) => oneWay(levelSetPool(eligible({ theme, loc, cfg, d: x, inner: CARD_INNER }), theme, loc), loc, x)); pool0 = eligible({ theme, loc, cfg, d, inner: CARD_INNER }); }
    if (loc === 'fr' && !d.maxWide && pool0.length < d.cards) { d = { ...d, maxWide: 1 }; pool0 = eligible({ theme, loc, cfg, d, inner: CARD_INNER }); }
    const pool = filled(oneWay(fresh ? levelSetPool(pool0, theme, loc) : pool0, loc, d), loc, 'base', { theme, cfg, d, inner: CARD_INNER });
    // the theme floor is the FACE pool after segmentation (design §1), enforced
    // at the shipping difficulty; d1/d3 keep the sample-or-throw guard only
    if (d.poolFloor && pool.length < floorOf(d, loc)) {
      throw new Error(`K-318: theme ${theme}/${loc} has ${pool.length} segmentable nouns < ${d.poolFloor} (refused)`);
    }
    const SC = slotCards(ctx, swapMistaught(pickCards(rng, pool, d), pool, loc, 'base', { theme, cfg, d, inner: CARD_INNER }), pool, theme), picks = SC.items;
    const dots = d.dots === 'every' || (d.dots === 'locale' && !!cfg.dots);
    const pic = dots && d.picWithDots ? d.picWithDots : d.pic;   // the dot row costs 12 + 8 px of the 191 px a d2 stage holds
    const cards = picks.map((e) => {
      const row = soundBoxes({ chunks: e.chunks, box: e.box, gap: d.gap, ...(ctx && ctx.keyFill ? { keyText: shownChunks(e, cfg, loc) } : {}) });
      const dotRow = dots ? hakDots({ centers: row.centers, width: row.width }) : '';
      return `<div class="ws-card-stage" style="flex-direction:column;justify-content:center;gap:8px;padding:4px 0" ` +
        `data-lcs-word="${e.word}" data-lcs-vocab="${e.vocabKey}" data-lcs-chunks="${e.chunks.join('|')}" data-lcs-face="base"${SC.tapOf(e)}>` +
        `<img class="ws-icon" src="${fileUri(e.fromTheme || theme, e.noun)}" alt="" data-lcs-pic="${e.vocabKey}" style="width:${pic}px;height:${pic}px">` +
        dotRow + row.svg + `</div>`;
    });
    return {
      bodyHtml: `<div style="flex:1;display:flex;flex-direction:column;min-height:0" data-ws-content data-lcs-cards="${d.cards}" ` +
        `data-lcs-ming="${d.minG}" data-lcs-maxg="${d.maxG}" data-lcs-maxwide="${d.maxWide}" data-lcs-minwidecards="${d.minWideCards}" ` +
        `data-lcs-dots="${dots ? 1 : 0}" data-lcs-inner="${CARD_INNER}" data-lcs-band="${d.band}">${cardGrid({ cards, cols: d.cols, rows: d.rows })}</div>`,
      meta: { words: picks.map((e) => e.word), chunks: picks.map((e) => e.chunks), ...(fresh ? { cards: picks.map((e) => cardMeta(e, cfg, loc)) } : {}) },
    };
  },

  /** The five faces (design §3). Never reached by the base's own difficulties. */
  _buildFace(face, cfg, d, { theme, locale }, ctx) {
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const rowsLayout = face === 'strip' || face === 'tiers' || face === 'blend';
    // the width the apparatus may take: a K card's 302, or what a row leaves right of the picture / pictures
    // Blend: the boxes sit in a slot as wide as the widest legal row (maxG boxes, maxWide of them wide),
    // so the three pictures form aligned columns down the page instead of a ragged edge (measured on the
    // first render: every row's pictures started at a different x)
    const boxSlot = face === 'blend' ? (d.maxG - d.maxWide) * d.box + d.maxWide * Math.round(d.box * 1.5) + d.gap * (d.maxG - 1) + 2 : 0;
    const inner = !rowsLayout ? CARD_INNER
      : face === 'blend' ? boxSlot
        : ROW_INNER - ROW_BADGE - d.pic - ROW_GAP;
    if (face === 'blend' && ROW_BADGE + boxSlot + 2 * CHOICE_GAP + d.choices * d.pic + (d.choices - 1) * CHOICE_GAP > ROW_INNER) {
      throw new Error(`K-318/blend: box slot ${boxSlot} + ${d.choices} pictures do not fit the row`);
    }
    const fresh = !!ctx.fresh, keyFill = !!ctx.keyFill;
    let pool0 = eligible({ theme, loc, cfg, d, inner });
    if (loc === 'nl') { d = nlWords(d, face, (x) => oneWay(levelSetPool(eligible({ theme, loc, cfg, d: x, inner }), theme, loc), loc, x)); pool0 = eligible({ theme, loc, cfg, d, inner }); }
    const fit = { theme, cfg, d, inner };
    const pool = filled(oneWay(fresh ? levelSetPool(pool0, theme, loc) : pool0, loc, d), loc, face, fit);
    if (d.poolFloor && pool.length < floorOf(d, loc)) {
      throw new Error(`K-318/${face}: theme ${theme}/${loc} has ${pool.length} segmentable nouns < ${d.poolFloor} (refused)`);
    }
    // Count the Sounds on a NEW page: the counts dealt evenly (2026-10-06: a page of mostly 3- or 4-sound words let
    // "always 3" score twice chance); every other face draws as before
    // (re-check: the swap is applied to the DRAW itself — the slot code below compares the page with the draw, and a swap made
    //  after it read as a teacher's override and rebuilt the page from the unswapped draw: a blend card printed b-l-a-d under «wolk»)
    const drawn = swapMistaught(fresh && face === 'count' ? require('../../lib/answer-slots.js').balancedPick(rng, pool, d.cards, (e) => e.chunks.length) : pickCards(rng, pool, d), pool, loc, face, fit);
    const derives = fresh && face === 'blend' ? ['distractors'] : null;
    let SC = slotCards(ctx, drawn, pool, theme, derives), picks = SC.items;
    const img = (noun, key, px) => `<img class="ws-icon" src="${fileUri(((picks || []).find((e) => e.noun === noun && e.fromTheme) || {}).fromTheme || theme, noun)}" alt="" data-lcs-pic="${key}" style="width:${px}px;height:${px}px">`;
    const stampsOf = (e) => `data-lcs-word="${e.word}" data-lcs-vocab="${e.vocabKey}" data-lcs-chunks="${e.chunks.join('|')}" data-lcs-face="${face}"${SC.tapOf(e)}`;
    const kStage = (e, extra, body) => `<div class="ws-card-stage" style="flex-direction:column;justify-content:center;gap:8px;padding:4px 0" ${stampsOf(e)}${extra || ''}>` +
      img(e.noun, e.vocabKey, d.pic) + body + `</div>`;
    const rowStage = (e, extra, body) => `<div class="ws-card-stage" style="justify-content:flex-start;gap:${ROW_GAP}px;padding:0 0 0 ${ROW_BADGE}px" ${stampsOf(e)}${extra || ''}>` +
      body + `</div>`;
    let cards, extraRoot = '', meta = { words: picks.map((e) => e.word), chunks: picks.map((e) => e.chunks) };
    const blendCards = [];

    if (face === 'count') {
      // no boxes, no dots: a dashed lane (one dot per sound, drawn by the child) + the numeral box
      cards = picks.map((e) => kStage(e, '',
        `<div style="display:flex;align-items:center;justify-content:center;gap:12px" data-lcs-countrow="${e.chunks.length}">` +
        soundLane({ w: LANE_W, h: LANE_H }) + answerBox({ w: LANE_H, h: LANE_H, answer: e.chunks.length, ...(keyFill ? { label: `<span style="color:#F2784B;font-family:'Baloo 2',cursive;font-weight:700;font-size:32px" data-lcs-keynum>${e.chunks.length}</span>` } : {}) }) + `</div>`));
      extraRoot = ` data-lcs-inner="${CARD_INNER}"`;
    } else if (face === 'starter') {
      cards = picks.map((e) => {
        const text = starterText(e, loc);
        const row = soundBoxes({ chunks: e.chunks, box: e.box, gap: d.gap, starter: { i: 0, text }, ...(keyFill ? { keyText: shownChunks(e, cfg, loc) } : {}) });
        return kStage(e, ` data-lcs-starter="${text}"`, row.svg);
      });
      extraRoot = ` data-lcs-inner="${CARD_INNER}"`;
    } else if (face === 'strip') {
      cards = picks.map((e) => {
        const row = soundBoxes({ chunks: e.chunks, box: d.box, gap: d.gap, uniform: d.strip, ...(keyFill ? { keyText: shownChunks(e, cfg, loc) } : {}) });
        return rowStage(e, ` data-lcs-strip="${d.strip}"`, img(e.noun, e.vocabKey, d.pic) + row.svg);
      });
      extraRoot = ` data-lcs-inner="${inner}" data-lcs-strip="${d.strip}"`;
    } else if (face === 'tiers') {
      cards = picks.map((e) => {
        const row = soundBoxes({ chunks: e.chunks, box: e.box, gap: d.gap, sylRows: e.rows, interGap: d.interGap || 22, ...(keyFill ? { keyText: shownChunks(e, cfg, loc) } : {}) });
        const arcs = syllableArcs({ spans: row.spans, w: row.width, h: ARC_H, mode: 'printed' });
        return rowStage(e, ` data-lcs-syl="${e.rows.map((r) => r.length).join('|')}"`,
          img(e.noun, e.vocabKey, d.pic) +
          `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:0" data-lcs-tiers>${arcs}${row.svg}</div>`);
      });
      meta.syllables = picks.map((e) => e.rows.map((r) => r.join('')));
      extraRoot = ` data-lcs-inner="${inner}" data-lcs-minsyl="${d.minSyl}" data-lcs-maxsyl="${d.maxSyl}"`;
    } else if (face === 'blend') {
      // distractors: any theme noun with a picture (design: "need only a picture"), distinct from every
      // target and from each other — every picture on the page is a different noun (18 = 6 + 12)
      const targetKeys = new Set(picks.map((e) => e.vocabKey)), targetWords = new Set(picks.map((e) => e.word.toLocaleLowerCase(loc)));
      const foils = distinctByWord(entriesFor(theme, loc).map((x) => ({ ...x, word: displayWord(x.singular, loc) }))
        .filter((x) => !targetKeys.has(x.vocabKey) && !targetWords.has(x.word.toLocaleLowerCase(loc)))
        .filter((x) => !fresh || !refusedPicture(theme, x.noun, loc)), (x) => x.word.toLocaleLowerCase(loc));
      const need = d.cards * (d.choices - 1);
      // new pages: each row's pictures are pairwise NOT look-alikes (two right answers otherwise — the Müsli row: muesli
      // beside porridge); the published pages keep their own draw
      // (2026-11-04, own-input) a teacher's picture swap leaves the other rows' distractors alone: the candidates are a set
      // no swap changes, dealt into a fixed share per row (row i draws from its own share, in a fixed order, and borrows
      // from the shares' leftovers only when its own runs out), so only the swapped row redraws, and only a distractor that
      // now looks like its new word. The shares are dealt from the theme's pictures outside the page's word pool when there
      // are enough, else from those outside the pool words of the page's KINDS (a swap keeps the kind, so it never brings one
      // in or out); the rest of the theme (on a small theme, words a swap can bring or take) is only a reserve, borrowed
      // when the dealt pictures run out, the page's targets skipped
      // A swap that would still move another row (a theme so small its distractors need the swappable words: pt fruits) is
      // refused and the page drawn as it was.
      const deal = (picks) => {
        const targetKeys = new Set(picks.map((e) => e.vocabKey)), targetWords = new Set(picks.map((e) => e.word.toLocaleLowerCase(loc)));
        const lc = (w) => w.toLocaleLowerCase(loc);
        const all = distinctByWord(entriesFor(theme, loc).map((x) => ({ ...x, word: displayWord(x.singular, loc) })).filter((x) => !refusedPicture(theme, x.noun, loc)), (x) => lc(x.word));
        const outside = (es) => { const ks = new Set(es.flatMap((e) => [e.vocabKey, lc(e.word)])); return all.filter((x) => !ks.has(x.vocabKey) && !ks.has(lc(x.word))); };
        const kindOf = (e) => e.chunks.length + '|' + (e.wideCount > 0), pageKinds = new Set(picks.map(kindOf));
        const off = outside(pool), offKind = outside(pool.filter((e) => pageKinds.has(kindOf(e))));
        const from = off.length >= need + 2 ? off : offKind;
        const ok = (x, row, used) => !targetKeys.has(x.vocabKey) && !targetWords.has(lc(x.word)) && !used.has(x.vocabKey) && row.every((r) => !lookAlike(r.vocabKey, x.vocabKey) && !nlSame(loc, r.vocabKey, x.vocabKey));
        const order = makeRng(String(rng.seed) + '|deal').shuffle(from.slice().sort((a, b) => (a.vocabKey < b.vocabKey ? -1 : a.vocabKey > b.vocabKey ? 1 : 0)));
        const share = picks.map(() => []); order.forEach((x, j) => share[j % picks.length].push(x));
        const inFrom = new Set(from.map((x) => x.vocabKey));
        const reserve = makeRng(String(rng.seed) + '|reserve').shuffle(all.filter((x) => !inFrom.has(x.vocabKey)).sort((a, b) => (a.vocabKey < b.vocabKey ? -1 : a.vocabKey > b.vocabKey ? 1 : 0)));
        const used = new Set(), rows = picks.map((e) => [e]);
        for (const [i, row] of rows.entries()) for (const x of share[i]) { if (row.length >= d.choices) break; if (ok(x, row, used)) { used.add(x.vocabKey); row.push(x); } }
        // (nl) a small theme takes its last wrong pictures from its kindred themes
        const kinPics = loc !== 'nl' && !KIN_LOC.has(loc) ? [] : distinctByWord(kinOf(theme, loc).flatMap(({ t, ok: k }) => entriesFor(t, loc).filter((x) => (k(x.vocabKey) || loc !== 'nl') && !refusedPicture(t, x.noun, loc)).map((x) => ({ ...x, word: displayWord(x.singular, loc), fromTheme: t }))), (x) => lc(x.word)).filter((x) => !all.some((y) => lc(y.word) === lc(x.word) || y.vocabKey === x.vocabKey));
        const every = [...order, ...reserve, ...kinPics];
        for (const row of rows) for (const x of every) { if (row.length >= d.choices) break; if (ok(x, row, used)) { used.add(x.vocabKey); row.push(x); } }
        // a short row (a theme of look-alikes: pt fruits) takes a picture another row holds, that row taking an unused one
        for (const row of rows) {
          while (row.length < d.choices) {
            let moved = false;
            for (const other of rows) {
              if (other === row || moved) continue;
              for (let j = 1; j < other.length && !moved; j++) {
                const x = other[j];
                if (!row.every((r) => !lookAlike(r.vocabKey, x.vocabKey) && !nlSame(loc, r.vocabKey, x.vocabKey))) continue;
                const rest = other.filter((_, k) => k !== j), y = every.find((c) => ok(c, rest, used));
                if (y) { other[j] = y; used.add(y.vocabKey); row.push(x); moved = true; }
              }
            }
            if (!moved) break;
          }
        }
        const short = rows.find((row) => row.length < d.choices);
        if (short) throw new Error(`K-318/blend: no distinct distractor for ${short[0].vocabKey} (${theme}/${loc})`);
        return rows.map((row) => row.slice(1));
      };
      let chosen;
      if (!fresh) chosen = sampleEntries(rng, foils, need, `K-318/blend distractors (${theme}/${loc})`);
      else {
        let rowsOf = null;
        if (picks.some((e, i) => e !== drawn[i])) {
          const was = (() => { try { return deal(drawn); } catch (e) { return null; } })();
          try { rowsOf = deal(picks); } catch (e) { rowsOf = null; }
          const keys = (r) => r.map((x) => x.vocabKey).join('|');
          if (!rowsOf || (was && picks.some((e, i) => e === drawn[i] && keys(rowsOf[i]) !== keys(was[i])))) {
            const roles = Object.keys((ctx && ctx.overrides) || {}).filter((r) => /^s\d+$/.test(r));
            SC = slotCards({ ...ctx, overrides: null }, drawn, pool, theme, derives); picks = SC.items;
            for (const r of roles) slot.refuse(ctx, r);
            rowsOf = null;
          }
        }
        chosen = (rowsOf || deal(picks)).flat();
      }
      // the target's slot: every position twice over six rows, shuffled (never a constant column)
      const slots = (fresh ? makeRng(String(rng.seed) + '|slots') : rng).shuffle(picks.map((_, i) => i % d.choices));
      cards = picks.map((e, i) => {
        const cap = cfg.capitalBox1 ? [displayWord(e.word, loc).slice(0, [...e.chunks[0]].length), ...e.chunks.slice(1)] : e.chunks;
        const row = soundBoxes({ chunks: cap, box: e.box, gap: d.gap, printed: true });
        const mine = chosen.slice(i * (d.choices - 1), (i + 1) * (d.choices - 1));
        const choices = [];
        for (let k = 0, f = 0; k < d.choices; k++) choices.push(k === slots[i] ? e : mine[f++]);
        const out = rowStage(e, ` data-lcs-target="${e.vocabKey}"`,
          `<div style="width:${boxSlot}px;flex:none;display:flex;align-items:center" data-lcs-boxslot="${boxSlot}">${row.svg}</div>` +
          `<div style="display:flex;align-items:center;gap:${CHOICE_GAP}px;margin-left:${2 * CHOICE_GAP - ROW_GAP}px" data-lcs-choices="${d.choices}">` +
          choices.map((c) => `<img class="ws-icon" src="${fileUri(c.fromTheme || theme, c.noun)}" alt="" data-lcs-choice="${c.vocabKey}" style="width:${d.pic}px;height:${d.pic}px${keyFill && c === e ? ';outline:4px solid #F2784B;outline-offset:3px;border-radius:50%' : ''}"${keyFill && c === e ? ' data-lcs-keychoice' : ''}>`).join('') + `</div>`);
        if (fresh) blendCards.push(cardMeta(e, cfg, loc, { choices: choices.map((c) => ({ key: c.vocabKey, noun: c.noun, ...(c.fromTheme ? { theme: c.fromTheme } : {}) })), target: slots[i] }));
        return out;
      });
      meta.distractors = chosen.map((x) => x.word);
      extraRoot = ` data-lcs-inner="${inner}" data-lcs-choices="${d.choices}"`;
    }
    if (fresh) meta.cards = face === 'blend' ? blendCards : picks.map((e) => cardMeta(e, cfg, loc));
    return { bodyHtml: rootOpen(d, face, extraRoot) + cardGrid({ cards, cols: d.cols, rows: d.rows }) + `</div>`, meta };
  },

  /** Browser-side re-derivation from the stamps (no modules in page.evaluate). */
  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      const lang = (document.documentElement.lang || 'en').slice(0, 2);
      const root = document.querySelector('[data-lcs-cards]');
      if (!root) return ['no root stamp'];
      const face = root.dataset.lcsFace || 'base';
      const want = +root.dataset.lcsCards, minG = +root.dataset.lcsMing, maxG = +root.dataset.lcsMaxg;
      const maxWide = +root.dataset.lcsMaxwide, minWideCards = +root.dataset.lcsMinwidecards;
      const dotsOn = root.dataset.lcsDots === '1', inner = +root.dataset.lcsInner;
      const picFloor = root.dataset.lcsBand === 'K' ? 56 : 44;
      const stages = [...root.querySelectorAll('.ws-card-stage[data-lcs-word]')];
      if (stages.length !== want) fails.push(`${stages.length} cards, want ${want}`);
      const seenW = new Set(), seenK = new Set(), seenPic = new Set();
      let wideCards = 0;
      const slots = [];
      let choiceX = null;
      // shared geometry checks: the box row inside its card, unsquashed, ≥ 44 tall, ≤ inner
      const rowChecks = (tag, st, svg, chunksLen) => {
        const rects = [...svg.querySelectorAll('rect[data-lcs-box]')];
        rects.forEach((r, j) => { const h = r.getBoundingClientRect().height; if (h < 44) fails.push(`${tag}: box ${j + 1} is ${h.toFixed(1)}px tall (< 44)`); });
        const sw = svg.getBoundingClientRect().width;
        if (sw > inner + 0.6) fails.push(`${tag}: box row ${sw.toFixed(1)}px > ${inner}`);
        const stw = st.getBoundingClientRect().width;
        if (sw > stw + 0.6) fails.push(`${tag}: box row ${sw.toFixed(1)}px wider than its stage ${stw.toFixed(1)}`);
        const cardBox = st.closest('.ws-card').getBoundingClientRect();
        const svgBox = svg.getBoundingClientRect();
        if (svgBox.bottom > cardBox.bottom - 1) fails.push(`${tag}: boxes reach ${svgBox.bottom.toFixed(1)} past the card bottom ${cardBox.bottom.toFixed(1)}`);
        if (svgBox.top < cardBox.top + 1) fails.push(`${tag}: boxes above the card top`);
        if (svgBox.right > cardBox.right - 1) fails.push(`${tag}: boxes reach ${svgBox.right.toFixed(1)} past the card right ${cardBox.right.toFixed(1)}`);
        if (Math.abs(svgBox.height - +svg.getAttribute('height')) > 0.6) fails.push(`${tag}: box row squashed to ${svgBox.height.toFixed(1)}px`);
        return rects;
      };
      const picChecks = (tag, st, imgs) => {
        imgs.forEach((im, k) => {
          if (!im.complete || im.naturalWidth === 0) { fails.push(`${tag}: picture ${k + 1} broken`); return; }
          const ib = im.getBoundingClientRect();
          if (ib.height < picFloor - 0.6) fails.push(`${tag}: picture ${k + 1} ${ib.height.toFixed(1)}px < ${picFloor}`);
          if (Math.abs(ib.height - parseFloat(im.style.height)) > 0.6) fails.push(`${tag}: picture ${k + 1} squashed`);
          const cardBox = st.closest('.ws-card').getBoundingClientRect();
          if (ib.top < cardBox.top || ib.bottom > cardBox.bottom || ib.right > cardBox.right) fails.push(`${tag}: picture ${k + 1} outside its card`);
        });
      };
      stages.forEach((st, i) => {
        const tag = `card ${i + 1}`;
        const word = st.dataset.lcsWord, key = st.dataset.lcsVocab;
        const chunks = (st.dataset.lcsChunks || '').split('|').filter(Boolean);
        if (seenW.has(word)) fails.push(`${tag}: duplicate word "${word}"`); seenW.add(word);
        if (seenK.has(key)) fails.push(`${tag}: duplicate noun ${key}`); seenK.add(key);
        if (!/^\p{L}+$/u.test(word)) fails.push(`${tag}: suspicious word "${word}"`);
        if (st.dataset.lcsFace !== face) fails.push(`${tag}: face stamp "${st.dataset.lcsFace}" (root ${face})`);
        if (chunks.join('') !== word.toLocaleLowerCase(lang)) fails.push(`${tag}: chunks "${chunks.join('')}" != word "${word}"`);
        if (chunks.length < minG || chunks.length > maxG) fails.push(`${tag}: ${chunks.length} sounds outside ${minG}..${maxG}`);
        const wideChunks = chunks.filter((c) => [...c].length >= 2).length;
        if (wideChunks > maxWide) fails.push(`${tag}: ${wideChunks} wide boxes > ${maxWide}`);
        if (wideChunks) wideCards++;
        const imgs = [...st.querySelectorAll('img')];
        const txt = (st.innerText || '').replace(/\s+/g, '');
        const svg = st.querySelector('svg[data-lcs-soundboxes]');

        if (face === 'base' || face === 'starter') {
          if (imgs.length !== 1) fails.push(`${tag}: ${imgs.length} pictures`);
          picChecks(tag, st, imgs.slice(0, 1));
          if (!svg) { fails.push(`${tag}: no sound boxes`); return; }
          if (+svg.dataset.lcsSoundboxes !== chunks.length) fails.push(`${tag}: svg says ${svg.dataset.lcsSoundboxes} boxes, chunks ${chunks.length}`);
          const rects = rowChecks(tag, st, svg, chunks.length);
          if (rects.length !== chunks.length) fails.push(`${tag}: ${rects.length} boxes for ${chunks.length} sounds`);
          rects.forEach((r, j) => {
            const isWide = [...(chunks[j] || '')].length >= 2 ? '1' : '0';
            if (r.dataset.lcsWide !== isWide) fails.push(`${tag}: box ${j + 1} wide=${r.dataset.lcsWide}, chunk "${chunks[j]}"`);
          });
          const ties = svg.querySelectorAll('path[data-lcs-tie]').length;
          if (ties !== wideChunks) fails.push(`${tag}: ${ties} tie arcs for ${wideChunks} wide boxes`);
          if (face === 'base') {
            if (svg.querySelector('text')) fails.push(`${tag}: text printed inside the boxes`);
            if (txt) fails.push(`${tag}: visible text "${txt.slice(0, 24)}"`);
          } else {
            // First Sound Given: exactly box 1 carries the first grapheme in display case, nothing else is visible
            const printed = [...svg.querySelectorAll('text[data-lcs-printed]')];
            const starter = st.dataset.lcsStarter || '';
            if (printed.length !== 1 || printed[0].dataset.lcsPrinted !== '0') fails.push(`${tag}: ${printed.length} printed boxes (want box 1 only)`);
            const t0 = printed[0] ? printed[0].textContent : '';
            if (t0 !== starter) fails.push(`${tag}: box 1 prints "${t0}", stamp says "${starter}"`);
            if (t0.toLocaleLowerCase(lang) !== chunks[0]) fails.push(`${tag}: box 1 prints "${t0}", first sound is "${chunks[0]}"`);
            if (word.slice(0, [...t0].length) !== t0) fails.push(`${tag}: starter "${t0}" is not the word's own first letters`);
            if (txt !== t0.replace(/\s+/g, '')) fails.push(`${tag}: visible text "${txt.slice(0, 24)}" beyond the starter`);
          }
          const dots = st.querySelector('svg[data-lcs-hakdots]');
          if (dotsOn) {
            if (!dots) fails.push(`${tag}: dots expected`);
            else if (+dots.dataset.lcsHakdots !== chunks.length || dots.querySelectorAll('circle').length !== chunks.length) fails.push(`${tag}: dots != boxes`);
          } else if (dots) fails.push(`${tag}: dots present`);
          return;
        }

        if (face === 'count') {
          if (imgs.length !== 1) fails.push(`${tag}: ${imgs.length} pictures`);
          picChecks(tag, st, imgs.slice(0, 1));
          if (svg) fails.push(`${tag}: sound boxes drawn on a Count card`);
          if (st.querySelector('svg[data-lcs-hakdots]')) fails.push(`${tag}: dots on a Count card`);
          const lane = st.querySelector('svg[data-lcs-soundlane]');
          if (!lane) fails.push(`${tag}: no sound lane`);
          else {
            if (lane.querySelector('line, circle, text')) fails.push(`${tag}: the lane carries a tick or a mark`);
            const lb = lane.getBoundingClientRect(), cb = st.closest('.ws-card').getBoundingClientRect();
            if (lb.height < 44) fails.push(`${tag}: lane ${lb.height.toFixed(1)}px tall (< 44)`);
            if (lb.bottom > cb.bottom - 1 || lb.top < cb.top + 1) fails.push(`${tag}: lane outside its card`);
          }
          const box = st.querySelector('.ws-answerbox[data-lcs-answer]');
          if (!box) fails.push(`${tag}: no answer box`);
          else {
            if (+box.dataset.lcsAnswer !== chunks.length) fails.push(`${tag}: answer ${box.dataset.lcsAnswer}, sounds ${chunks.length}`);
            if (box.textContent.trim()) fails.push(`${tag}: the answer box prints "${box.textContent.trim()}"`);
            const bb = box.getBoundingClientRect();
            if (bb.width < 44 || bb.height < 44) fails.push(`${tag}: answer box ${bb.width.toFixed(0)}×${bb.height.toFixed(0)} (< 44)`);
          }
          const rowEl = st.querySelector('[data-lcs-countrow]');
          if (rowEl) { const rw = rowEl.getBoundingClientRect().width; if (rw > inner + 0.6) fails.push(`${tag}: lane row ${rw.toFixed(1)}px > ${inner}`); }
          if (txt) fails.push(`${tag}: visible text "${txt.slice(0, 24)}"`);
          if (/\d/.test(st.innerHTML.replace(/<[^>]+>/g, ''))) fails.push(`${tag}: a digit is visible`);
          return;
        }

        if (face === 'strip') {
          const n = +root.dataset.lcsStrip;
          if (imgs.length !== 1) fails.push(`${tag}: ${imgs.length} pictures`);
          picChecks(tag, st, imgs.slice(0, 1));
          if (!svg) { fails.push(`${tag}: no strip`); return; }
          if (+svg.dataset.lcsStrip !== n || +svg.dataset.lcsSoundboxes !== n || +st.dataset.lcsStrip !== n) fails.push(`${tag}: strip is not ${n} boxes`);
          const rects = rowChecks(tag, st, svg, n);
          if (rects.length !== n) fails.push(`${tag}: ${rects.length} boxes on a ${n}-strip`);
          if (chunks.length > n) fails.push(`${tag}: ${chunks.length} sounds do not fit ${n} boxes`);
          if (rects.some((r) => r.dataset.lcsWide !== '0')) fails.push(`${tag}: a wide box on the strip (the count would leak)`);
          const w0 = rects.length ? +rects[0].getAttribute('width') : 0;
          if (rects.some((r) => +r.getAttribute('width') !== w0)) fails.push(`${tag}: strip boxes are not uniform`);
          if (svg.querySelector('path[data-lcs-tie], text')) fails.push(`${tag}: a tie or text on the strip`);
          if (txt) fails.push(`${tag}: visible text "${txt.slice(0, 24)}"`);
          return;
        }

        if (face === 'tiers') {
          const minSyl = +root.dataset.lcsMinsyl, maxSyl = +root.dataset.lcsMaxsyl;
          if (imgs.length !== 1) fails.push(`${tag}: ${imgs.length} pictures`);
          picChecks(tag, st, imgs.slice(0, 1));
          const syl = (st.dataset.lcsSyl || '').split('|').filter(Boolean).map(Number);
          if (syl.length < minSyl || syl.length > maxSyl) fails.push(`${tag}: ${syl.length} syllables outside ${minSyl}..${maxSyl}`);
          if (syl.reduce((a, b) => a + b, 0) !== chunks.length) fails.push(`${tag}: syllable sizes ${syl.join('+')} != ${chunks.length} sounds`);
          if (syl.some((s) => !(s >= 1))) fails.push(`${tag}: an empty syllable`);
          if (!svg) { fails.push(`${tag}: no sound boxes`); return; }
          if (svg.dataset.lcsSylboxes !== syl.join('|')) fails.push(`${tag}: boxes grouped ${svg.dataset.lcsSylboxes}, stamp ${syl.join('|')}`);
          const rects = rowChecks(tag, st, svg, chunks.length);
          if (rects.length !== chunks.length) fails.push(`${tag}: ${rects.length} boxes for ${chunks.length} sounds`);
          rects.forEach((r, j) => { const isWide = [...(chunks[j] || '')].length >= 2 ? '1' : '0'; if (r.dataset.lcsWide !== isWide) fails.push(`${tag}: box ${j + 1} wide=${r.dataset.lcsWide}, chunk "${chunks[j]}"`); });
          if (svg.querySelectorAll('path[data-lcs-tie]').length !== wideChunks) fails.push(`${tag}: tie arcs != wide boxes`);
          if (svg.querySelector('text')) fails.push(`${tag}: text printed inside the boxes`);
          const arcs = st.querySelector('svg[data-lcs-arcs]');
          if (!arcs) { fails.push(`${tag}: no syllable arcs`); return; }
          if (+arcs.dataset.lcsArcs !== syl.length || arcs.dataset.lcsArcmode !== 'printed') fails.push(`${tag}: ${arcs.dataset.lcsArcs} ${arcs.dataset.lcsArcmode} arcs for ${syl.length} syllables`);
          // every box centre sits under its own syllable's arc, and no arc covers a foreign box (measured in px)
          const paths = [...arcs.querySelectorAll('path[data-lcs-arc]')].map((p) => p.getBoundingClientRect());
          let j = 0;
          syl.forEach((count, s) => {
            const a = paths[s];
            for (let k = 0; k < count; k++, j++) {
              const r = rects[j]; if (!r || !a) continue;
              const rb = r.getBoundingClientRect(); const cx = rb.left + rb.width / 2;
              if (cx < a.left - 1 || cx > a.right + 1) fails.push(`${tag}: box ${j + 1} is not under arc ${s + 1}`);
            }
          });
          rects.forEach((r, k) => { const rb = r.getBoundingClientRect(); const cx = rb.left + rb.width / 2; const under = paths.filter((a) => cx >= a.left - 1 && cx <= a.right + 1).length; if (under !== 1) fails.push(`${tag}: box ${k + 1} lies under ${under} arcs`); });
          const ab = arcs.getBoundingClientRect(), sb = svg.getBoundingClientRect(), cb = st.closest('.ws-card').getBoundingClientRect();
          if (ab.bottom > sb.top + 0.6) fails.push(`${tag}: arcs overlap the boxes`);
          if (ab.top < cb.top + 1) fails.push(`${tag}: arcs above the card top`);
          if (txt) fails.push(`${tag}: visible text "${txt.slice(0, 24)}"`);
          return;
        }

        if (face === 'blend') {
          const nChoices = +root.dataset.lcsChoices;
          const target = st.dataset.lcsTarget;
          if (target !== key) fails.push(`${tag}: target ${target} != noun ${key}`);
          if (!svg) { fails.push(`${tag}: no sound boxes`); return; }
          const rects = rowChecks(tag, st, svg, chunks.length);
          if (rects.length !== chunks.length) fails.push(`${tag}: ${rects.length} boxes for ${chunks.length} sounds`);
          const printed = [...svg.querySelectorAll('text[data-lcs-printed]')];
          if (printed.length !== chunks.length) fails.push(`${tag}: ${printed.length} printed boxes for ${chunks.length} sounds`);
          const joined = printed.map((t) => t.textContent).join('');
          if (joined.toLocaleLowerCase(lang) !== word.toLocaleLowerCase(lang)) fails.push(`${tag}: boxes print "${joined}", word "${word}"`);
          if (joined !== word) fails.push(`${tag}: boxes print "${joined}" (display case "${word}")`);
          printed.forEach((t, j) => { if (t.textContent.toLocaleLowerCase(lang) !== chunks[j]) fails.push(`${tag}: box ${j + 1} prints "${t.textContent}", chunk "${chunks[j]}"`); });
          rects.forEach((r, j) => { const isWide = [...(chunks[j] || '')].length >= 2 ? '1' : '0'; if (r.dataset.lcsWide !== isWide) fails.push(`${tag}: box ${j + 1} wide=${r.dataset.lcsWide}, chunk "${chunks[j]}"`); });
          if (svg.querySelectorAll('path[data-lcs-tie]').length !== wideChunks) fails.push(`${tag}: tie arcs != wide boxes`);
          // each printed grapheme fits its own box
          printed.forEach((t, j) => { const tb = t.getBoundingClientRect(), rb = rects[j] && rects[j].getBoundingClientRect(); if (rb && (tb.left < rb.left || tb.right > rb.right)) fails.push(`${tag}: "${t.textContent}" overflows box ${j + 1}`); });
          if (txt !== word.replace(/\s+/g, '')) fails.push(`${tag}: visible text "${txt.slice(0, 24)}" != the printed word`);
          const choices = [...st.querySelectorAll('img[data-lcs-choice]')];
          if (choices.length !== nChoices) fails.push(`${tag}: ${choices.length} pictures, want ${nChoices}`);
          if (imgs.length !== nChoices) fails.push(`${tag}: ${imgs.length} images`);
          picChecks(tag, st, imgs);
          const hits = choices.filter((c) => c.dataset.lcsChoice === target);
          if (hits.length !== 1) fails.push(`${tag}: ${hits.length} pictures match the target`);
          const keys = choices.map((c) => c.dataset.lcsChoice);
          if (new Set(keys).size !== keys.length) fails.push(`${tag}: a picture repeats in the row`);
          keys.forEach((k) => { if (seenPic.has(k)) fails.push(`${tag}: picture ${k} already on the page`); seenPic.add(k); });
          slots.push(choices.findIndex((c) => c.dataset.lcsChoice === target));
          const cb = st.closest('.ws-card').getBoundingClientRect();
          choices.forEach((c, k) => { const b = c.getBoundingClientRect(); if (b.right > cb.right - 1) fails.push(`${tag}: picture ${k + 1} past the card right`); });
          // the boxes never touch the pictures
          const sb = svg.getBoundingClientRect(); const first = choices[0] && choices[0].getBoundingClientRect();
          if (first && first.left < sb.right + 8) fails.push(`${tag}: pictures ${(first.left - sb.right).toFixed(1)}px from the boxes (< 8)`);
          if (first) { if (choiceX == null) choiceX = first.left; else if (Math.abs(first.left - choiceX) > 0.6) fails.push(`${tag}: pictures start at ${first.left.toFixed(1)}, row 1 at ${choiceX.toFixed(1)} (ragged columns)`); }
          return;
        }
        fails.push(`${tag}: unknown face "${face}"`);
      });
      if (face === 'base' || face === 'starter') { if (wideCards < minWideCards) fails.push(`${wideCards} cards with a wide box < ${minWideCards}`); }
      if (face === 'blend' && slots.length > 1 && new Set(slots).size < 2) fails.push(`the answer is always picture ${slots[0] + 1} (a positional cue)`);
      return fails;
    });
  },
};
// live fix round 4 (2026-11-30, BRIEF-4 item 16): sound boxes: the child says the word to write or count its sounds (K-330 gives the first sound and the boxes: not guarded, like the starter faces of G1-244); a drawing the child names otherwise is never shown without its
// word (lib/ask-guard.js — a page that showed none keeps its draw)
// (live fix round 7, REVIEW-8: one of each look-alike group per sheet on a naming page too)
require('../../lib/ask-guard.js').guard(module.exports, ["K-318","K-329","G1-312","G1-313","G1-314"], { clash: true });
