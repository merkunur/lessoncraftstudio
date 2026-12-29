/**
 * G1-309 — Rhyming Words: Rhyme and Write (nt20-C; family key `rhyming-words`,
 * G1 in en de es pt fr it nl fi, the K level key in sv da no; en RF.K.2.a +
 * L.1.2.d, the national framework NAME elsewhere). Design:
 * docs/worksheet-gen/b3-designs/G1-309-rhyming-words.md §2/§5.
 *
 * "Say the picture. Circle the picture that rhymes. Write its word." Six
 * numbered cream rows; each reads left to right: a framed ANCHOR picture, a
 * small teal sound mark, three round CHOICE pictures on dashed rings (one
 * rhymes — it is a member of the anchor's rhyme CLASS — two come from OTHER
 * classes), then a school-line lane where the child writes the name of the
 * picture she circled. No word is printed; the written word is a picture's
 * name, so the answer never appears. Owned skill: rhyme recognition by SOUND
 * plus production of the rhyme word in writing. Boundary: K-232 draws a line
 * between pairs (nothing is joined here); K-226 asks the final letter; G1-244
 * writes the picture's OWN name; G1-306 R prints the rime.
 *
 * THEMELESS (`themeAxis:{applicable:false}`): a rhyme class is cross-theme
 * (cat/hat = animals/accessories); every bank member pins ONE opened picture
 * `pic:{theme,noun}` resolved through fileUri. The fan lever is the class SET
 * via `unitAxis` (README ruling): `unit` = a class id that must anchor one row;
 * with no unit the page ships the bank's `exemplar` set (d2 = the six exemplar
 * classes; d1 the first five; d3 the six + one sampled). Rows are shuffled.
 *
 * Difficulty is a CONFIG; guards key on the resolved config, never the level:
 *   rows / choices / numbered      rows on the page; rings per row; the card badge
 *   anchorTile / anchorPx          the framed anchor box and its picture
 *   choiceTile / choicePx          the dashed ring and its picture
 *   laneW / laneH / glyphH         the writing lane (writingRow, x-height lines)
 *   starter                        d1: the first glyph of the answer printed on the lane
 *   nearMiss                       d3: one distractor per row is a `nearMiss` foil of the
 *                                  anchor's class (shares onset + vowel, does not rhyme)
 *   maxLetters                     anchor + partner words fit the lane by hand
 *   sameSpellingOnly               the rhyming PAIR is drawn from `sameSpelling:true`
 *                                  members (the base is a WRITE face; design §4 en)
 * `BAND_SHAPE.K` (sv da no — the K level key) is merged last: no badge, fewer
 * rows, K floors (pictures >= 56, glyphH 40). A locale / difficulty / unit the
 * pool cannot fill THROWS (refusal — never a filler, never a substitution).
 * build() reads ONLY data/b3/rhyming-words.js (lib/b3-common.js bank) +
 * fileUri; never image-vocabulary.js, rhyming-pairs.json or approved-words.
 *
 * Answer hiding: the row stage stamps data-lcs-anchor / -class; every ring
 * data-lcs-choice / -class / -word / -rhyme (+ -foil at d3); the lane carries
 * nothing. verify() re-derives: per row exactly one ring of the anchor's class
 * and it is rhyme="1"; the other rings' classes differ from the anchor's and
 * from each other; no vocabKey twice on the page; every picture loads, none
 * from a B&W directory; one empty lane per row (d1: only the starter glyph);
 * pictures >= the band floor; the row inside its card (`.ws-card` is
 * overflow:hidden — a clipped row would otherwise pass every lint); the rhyme
 * position not constant; no text node equals a stamped word. The node-side
 * cross-check (qa/verify-b3-rhyming-words.js) asserts every stamped (key,
 * class, word, picture) is a bank member VERBATIM, foils in the anchor's
 * nearMiss, and the pair sameSpelling:true — verify() cannot see the bank.
 *
 * FACES (Phase 2, design §3; tools/b3var-rows/rhyming-words.js; record
 * _work/G1-309-faces.md). One ADDITIVE knob on the resolved difficulty:
 *   mode: 'judge' | 'sort' | 'couplet' | 'string' | 'open'
 * read by _buildWith BEFORE the base path (a config without `mode` runs the
 * shipped base code verbatim — tools/b3-baseline.js is the proof); the root
 * stamps data-lcs-mode ONLY when declared, and verify() dispatches on it.
 * Each face = _planFace (the sampling, refuses like the base) + _renderFace
 * (the markup over an explicit plan — the gate's poison seam):
 *   judge   K-352  K in all 11 — 8 pair cards, 4 rhyme / 4 do not, tick or
 *                  cross (recognition only; no writing). Non-pairs draw from
 *                  classes off the rhyming set, differ in class AND sound, and
 *                  are never each other's near-miss at d2.
 *   sort    G1-343 base band (K in sv/da/no) — a numbered picture bank of 6
 *                  over 3 bins headed by a picture; the child writes each
 *                  bank word under its rhyme head (3 classes x 3 writable).
 *   couplet G1-344 G1 in all 11 — 6 two-line verses, line 1 ending in the
 *                  printed rhyme partner, line 2 with ONE blank and the
 *                  answer's picture as the cue; unitAxis OFF (the pool is the
 *                  bank's couplet list, >= 8 else the face refuses).
 *   string  G1-345 base band (K in sv/da/no) — a 12-word bank (8 answers + 4
 *                  foils from OFF-page classes) over 4 pictured anchors, two
 *                  empty lanes each; the one face where the child READS the
 *                  bank and rejects words.
 *   open    G1-346 G1 in all 11 — 6 cards: a picture + its PRINTED word over
 *                  two rulings; the child invents two rhymes (open-ended:
 *                  layout lints only; the answer key prints the class
 *                  members + extra as examples).
 * Face band: judge K / couplet + open G1 everywhere; sort + string follow the
 * locale (bandFor) and merge FACE_K_SHAPE last (rows fewer, K floors). The
 * gate's `band` override renders any K shape on the en bank.
 */
'use strict';
const { bank: loadBank } = require('../../lib/b3-common.js');
const { fileUri } = require('../../lib/b2-common.js');
const { cardGrid } = require('../../templates/layouts/card-grid.js');
const { rhymeRow, pairCardRhyme, rhymeBank, rhymeBins, coupletCard, stringBank, stringLane, ownRhymeCard } = require('../../templates/components-b3.js');
const tokens = require('../../primitives/_tokens.js');

const BANK = 'rhyming-words';
// live fix round 8 (2026-12-01, REVIEW-11 / R11-1): a non-rhyming choice never rhymes or near-rhymes BY SOUND with the rhyming words
// it stands beside — not only another class id or another sound string (lib/rhyme-sound.js). Skipped while picking, after the same
// shuffle: a page that held no such choice draws exactly as before
const RS = require('../../lib/rhyme-sound.js');
const soundsClash = (set, snd, loc) => [...set].some((x) => !!RS.clash(x, snd, loc));
// (live fix round 9, 2026-12-01) REVIEW-12 / R12-2: a choice is compared with the WHOLE page — every row's class and every target word read by its own
// spelling — and by its own word as well as its class, and by the other name a child gives its picture (fr «voilier» is a
// «bateau» to a child, a target of the -eau pages). Skipped while picking, after the same shuffle: a page without such a choice
// draws exactly as before
// (a word is read by its spelling only where the banks spell their class sounds — es / it / pt / fi; elsewhere the class sounds
// are IPA and a spelled rime would misread a mute e or a silent letter. The other name is given in the class notation: fr «bateau» = /o/)
const SPELLED = new Set(['es', 'it', 'pt', 'fi']);
const ALT_NAMES = { fr: { 'vehicles/sailboat': ['o'] } };
const soundsOfMember = (m, clsSound, loc) => { const L = String(loc || 'en').slice(0, 2); const k = m && m.pic ? m.pic.theme + '/' + m.pic.noun : ''; return [clsSound, m && m.word && SPELLED.has(L) ? RS.rimeOfWord(m.word, loc) : null, ...(((ALT_NAMES[L] || {})[k]) || [])].filter(Boolean); };
// (the RHYME tier across the page; `near` = the near tier as well, for two words judged against each other on one card)
const meetsPage = (sounds, pageSnd, loc, near) => sounds.some((s) => pageSnd.some((p) => { const k = RS.clash(p, s, loc); return k === 'rhyme' || (near && k === 'near'); }));
// (the faces that place a page class's members anywhere: those members' own words, where the class sounds are spelled)
const classWords = (cs, loc) => (SPELLED.has(String(loc || 'en').slice(0, 2)) ? cs.flatMap((c) => ((c && c.members) || []).map((m) => RS.rimeOfWord(m.word, loc))).filter(Boolean) : []);
// (R11-1 rule 5: the reviewer's foils refused on the pages it names — data/literacy/rhyme-page-foils-r8.json, by build key)
let _pageFoilData = null, _pageFoils = null, _pageFoilByLoc = {};
function pageFoilsFor(id, params, ctx) {
  if (_pageFoilData === null) { try { const J = require('../../data/literacy/rhyme-page-foils-r8.json'); _pageFoilData = J.pages || {}; _pageFoilByLoc = J.byLoc || {}; } catch (e) { _pageFoilData = {}; } }
  const list = [...(_pageFoilData[require('../../lib/in-place-grid.js').keyOf(id, params, ctx)] || []), ...(_pageFoilByLoc[String((params && params.locale) || 'en').slice(0, 2)] || [])];
  return list.length ? new Set(list.map((p) => String(p).toLowerCase())) : null;
}
const pageFoilOff = (m) => !!_pageFoils && !!m && !!m.pic && _pageFoils.has((m.pic.theme + '/' + m.pic.noun).toLowerCase());
const WHO = 'G1-309';

/*
 * Level Set 2026-09-30: new copies read the published bank + the native panels' additions
 * (data/b3/rhyming-words-levelset.json, per locale { classes:[new classes, the bank's shape], addMembers:{ <class id>:
 * [members] }, nearMissFor:{ <class id>: [foils] }, couplets:[…] }). The published pages (level 2, copy 1) never read it.
 */
let _ls;
const slot = require('../../lib/slot.js');

function levelSetData() {
  if (_ls === undefined) {
    const f = require('path').join(__dirname, '..', '..', 'data', 'b3', 'rhyming-words-levelset.json');
    _ls = require('../../lib/platform/index.js').exists(f) ? require('../../lib/platform/index.js').readJson(f) : null;
  }
  return _ls;
}
function mergedBank(loc) {
  const b = loadBank(BANK, loc);
  const x = (levelSetData() || {})[loc];
  if (!x) return b;
  const add = x.addMembers || {}, nm = x.nearMissFor || {};
  const classes = b.classes.map((c) => (add[c.id] || nm[c.id]
    ? { ...c, members: [...c.members, ...(add[c.id] || [])], nearMiss: [...(c.nearMiss || []), ...(nm[c.id] || [])] } : c));
  // levelSetStrictSpelling: on NEW pages a word marked sameSpelling:false (Elefant in -and, Mais in -eis) is never an
  // answer the child WRITES, even where the locale's spelling is otherwise trusted (German panel audit 2026-09-30)
  return { ...b, levelSetStrictSpelling: true, classes: [...classes, ...(x.classes || [])], couplets: [...(b.couplets || []), ...(x.couplets || [])] };
}
/**
 * (live fix round 10a, 2026-12-01) a LISTED page's own extra rhyme classes (data/literacy/in-place-grid.json `rhymeAdd`: classes of
 * words and drawings the library already holds, each pair rhyming by sound and meeting no class of the bank): added to that page's
 * bank only — every other page reads the bank as it is (lib/in-place-grid.js current() is null outside a listed build).
 */
function withRhymeAdd(bank) {
  const ip = require('../../lib/in-place-grid.js').current();
  const a = ip && ip.rhymeAdd;
  if (!a || !a.length) return bank;
  // an entry with the id of a bank class adds members / near-miss foils to it; any other entry is a class of its own
  const ids = new Set((bank.classes || []).map((c) => c.id));
  const classes = (bank.classes || []).map((c) => {
    const x = a.filter((e) => e.id === c.id);
    return x.length ? { ...c, members: [...c.members, ...x.flatMap((e) => e.members || [])], nearMiss: [...(c.nearMiss || []), ...x.flatMap((e) => e.nearMiss || [])] } : c;
  });
  return { ...bank, classes: [...classes, ...a.filter((e) => !ids.has(e.id))] };
}
const RHY_SCREEN = require('../../lib/rhyming-words-screen.js');
// live fix round 4 (2026-11-30, lib/ask-guard.js): while a page is drawn again without the drawings a child names
// otherwise, the pinned rhyme classes leave them out too (members and near-miss foils)
function askBank(bank, loc) {
  const B2 = require('../../lib/b2-common.js');
  if (!B2.askOffOn(loc)) return bank;
  const A = require('../../lib/picture-rules-r4.js').askPics(loc);
  // (round 6, REVIEW-6: and, when the redraw is for an answer named otherwise, the drawings of the rhyme lists — the manta
  // ray «rocka», read as a fish; lib/ask-guard.js refuses that list only when an answer needs it)
  // (live fix round 8: and a drawing named otherwise in the language — printed or asked, lib/picture-rules-r4.js namedPic)
  const R4n = require('../../lib/picture-rules-r4.js');
  const off = (m) => !!(m && m.pic && (A[m.pic.theme + '/' + m.pic.noun] || B2.askExtraHas(m.pic.theme, m.pic.noun) || R4n.namedPic(m.pic.theme, m.pic.noun, loc, m.vocabKey)));
  return { ...bank, classes: (bank.classes || []).map((c) => ({ ...c, members: (c.members || []).filter((m) => !off(m)), ...(c.nearMiss ? { nearMiss: c.nearMiss.filter((m) => !off(m)) } : {}) })) };
}
/** The screen-version contract per mode (tap-choice); the oracle re-derives every answer from the merged bank. */
function interactiveFor(mode) {
  return {
    kind: 'tap-choice', item: '[data-lcs-item]', option: '[data-lcs-opt]', answerAttr: 'data-lcs-key', labelAttr: 'data-lcs-given',
    metaAttrs: ['data-lcs-given', 'data-lcs-given-b', 'data-lcs-couplet-id'], screenHeight: 6000,
    // the screen names the cross only where the page has one: sort level 3 (pictures that fit no bin); strings
    // level 1 has a bank with nothing to reject, so no cross
    instructionKey: mode === 'sort' ? (lv) => (lv === 3 ? 'sortNone' : 'sort') : mode === 'string' ? (lv) => (lv === 1 ? 'stringPlain' : 'string') : RHY_SCREEN.INSTRUCTION[mode],
    oracle: (items, l) => { const loc = (l || 'en').slice(0, 2); return RHY_SCREEN.oracle(mode, items, loc, mergedBank(loc)); },
  };
}
const WORD_RE = /^[\p{L}\-']+$/u;
const CARD_INNER = 647;            // 675 card − 2 × (12 padding + 2 border)
const MARK_W = 20;
const K_LOCALES = new Set(['sv', 'da', 'no']);   // design §1: the K level key
const BW_MARKER = /\b(BW|SW|BN|NB|ZW|SH|PB|MV|SV)$/i;

/** The K shape (design §2 "K shape"; d1/d3 derived from the same 647 budget — see the build record). */
const BAND_SHAPE = {
  K: {
    1: { rows: 4, choices: 2, numbered: false, anchorTile: 120, anchorPx: 100, choiceTile: 96, choicePx: 80, laneW: 271, laneH: 88, glyphH: 44, starter: true, nearMiss: false, maxLetters: 6 },
    2: { rows: 5, choices: 3, numbered: false, anchorTile: 100, anchorPx: 84, choiceTile: 80, choicePx: 64, laneW: 233, laneH: 80, glyphH: 40, starter: false, nearMiss: false, maxLetters: 7 },
    3: { rows: 6, choices: 4, numbered: false, anchorTile: 76, anchorPx: 62, choiceTile: 64, choicePx: 56, laneW: 227, laneH: 72, glyphH: 40, starter: false, nearMiss: true, maxLetters: 6 },
  },
};

function bandFor(loc) { return K_LOCALES.has(loc) ? 'K' : 'G1'; }

/* ------------------------------------------------------------------ faces */
const FACE_MODES = ['judge', 'sort', 'couplet', 'string', 'open'];
/** The band a face ships in (design §1): judge K x11; couplet + open G1 x11; sort + string = the base band. */
const FACE_BAND = { judge: () => 'K', sort: bandFor, string: bandFor, couplet: () => 'G1', open: () => 'G1' };
/** Merged last when a face renders in the K band (sv da no): K handwriting floor 40, fewer anchors on the string face. */
const FACE_K_SHAPE = {
  judge: {},
  sort: { laneH: 80, glyphH: 40, maxLetters: 6 },
  string: { anchors: 3, per: 2, foils: 2, laneW: 250, laneH: 80, glyphH: 40, maxLetters: 7 },
  couplet: {},
  open: {},
};
const LANE_INNER = 639;            // .ws-lane inline padding 8 16 inside the 675 column
const BANK_INNER = 651;            // .ws-bank padding 8 12 inside the 675 column (G1-307 measured)
const BIN_COL_W = 215;             // 3 x 215 + 2 x 15 = 675
const OPEN_CARD_INNER = 302;       // (675 - 14) / 2 - 2 x (12 + 2)
/** Nunito 800 pill estimate (G1-307's measured guard: 32 + 0.57·px per glyph + the 10 px flex gap). */
function pillEstimate(word, px) { return 32 + 0.57 * px * glyphs(word) + 10; }
/** Baloo 2 700 advance estimate (G1-307: 0.45…0.56·px per glyph; 0.6 over-estimates, never under). */
function wordEstimate(word, px) { return 0.6 * px * glyphs(word); }
function faceOf(d) { return d && FACE_MODES.includes(d.mode) ? d.mode : null; }
function glyphs(w) { return [...String(w)].length; }
/** Members a WRITE face may pair (design §4: where orthography is not trusted, sameSpelling:true only). */
function writable(cls, bank, d, loc) {
  return cls.members.filter((m) => (!d.sameSpellingOnly || bank.orthographyTrusted || m.sameSpelling === true))
    .filter((m) => WORD_RE.test(m.word) && glyphs(m.word) <= d.maxLetters)
    // a page that prints the answer's first letter as a starter never pairs a one-letter word (sv ö, å): the starter IS the answer
    .filter((m) => !d.starter || glyphs(m.word) >= 2)
    .filter((m) => !(bank.levelSetStrictSpelling && m.sameSpelling === false));
}
/** The resolved config for (difficulty, band): the band shape is merged LAST (design §2 ladder). */
function resolveConfig(spec, difficulty, band) {
  const base = spec.difficulty[difficulty];
  if (!base) throw new Error(`${WHO}: no difficulty ${difficulty}`);
  const shape = BAND_SHAPE[band] && BAND_SHAPE[band][difficulty];
  return Object.assign({}, base, shape || {}, { band });
}
function rowWidth(d) {
  const badge = d.numbered === false ? 0 : 20;
  return badge + d.anchorTile + 10 + MARK_W + 10 + d.choices * d.choiceTile + (d.choices - 1) * 10 + 14 + d.laneW;
}

module.exports = {
  id: 'G1-309',
  slug: 'rhyming-words-rhyme-and-write',
  gradeBand: 'G1',
  assetClass: 'icon-placement',
  exerciseType: 'rhyming-words',
  themeAxis: { applicable: false },
  unitAxis: {
    applicable: true,
    // every class that can anchor a d2 row (>= 2 writable members) in bank order; the wave's first N ship
    units: (loc) => {
      const l = (loc || 'en').slice(0, 2);
      // Level Set 2026-09-30: the merged bank (units only steer NEW copies; the published pages carry no unit)
      const bank = mergedBank(l);
      const d = resolveConfig(module.exports, 2, bandFor(l));
      return bank.classes.filter((c) => writable(c, bank, d, l).length >= 2).map((c) => c.id);
    },
    exemplar: (loc) => loadBank(BANK, (loc || 'en').slice(0, 2)).exemplar[0],
    tokens: (unit, loc) => {
      const l = (loc || 'en').slice(0, 2);
      const cls = mergedBank(l).classes.find((c) => c.id === unit);
      const label = cls ? cls.rime : String(unit);
      return { U: label, L: label.toLocaleLowerCase(l), UNIT: label };
    },
  },
  difficulty: {
    // rows / choices · anchor tile/pic · ring tile/pic · lane w/h/glyphH · starter · nearMiss · maxLetters (design §2 ladder)
    1: { rows: 5, choices: 2, numbered: true, anchorTile: 100, anchorPx: 84, choiceTile: 88, choicePx: 72, laneW: 287, laneH: 72, glyphH: 32, starter: true, nearMiss: false, maxLetters: 9, sameSpellingOnly: true },
    2: { rows: 6, choices: 3, numbered: true, anchorTile: 76, anchorPx: 64, choiceTile: 76, choicePx: 60, laneW: 240, laneH: 64, glyphH: 28, starter: false, nearMiss: false, maxLetters: 10, sameSpellingOnly: true },
    3: { rows: 7, choices: 4, numbered: true, anchorTile: 60, anchorPx: 50, choiceTile: 56, choicePx: 46, laneW: 245, laneH: 56, glyphH: 26, starter: false, nearMiss: true, maxLetters: 11, sameSpellingOnly: true },
  },
  i18n: {
    en: {
      title: 'Rhyming Words: Rhyme and Write',
      instruction: 'Say the first picture. Circle the picture that rhymes with it, then write its word on the line.',
    },
  },

  build(params, ctx) {
    const pf = pageFoilsFor((this && this.id) || WHO, params, ctx);
    if (!pf) return this._buildEntry(params, ctx);
    const was = _pageFoils; _pageFoils = pf;
    try { return this._buildEntry(params, ctx); } finally { _pageFoils = was; }
  },
  _buildEntry({ theme, difficulty, locale, unit }, ctx) {
    const loc = (locale || 'en').slice(0, 2);
    // Level Set 2026-09-30: the published page (core level, copy 1) reads the published bank ONLY, byte-identical;
    // every other copy reads the bank merged with the native panels' additions (data/b3/rhyming-words-levelset.json)
    const published = difficulty === 2 && ((ctx && ctx.variant) || 1) === 1;
    if (published) return this._buildWith(askBank(withRhymeAdd(loadBank(BANK, loc)), loc), { theme, difficulty, locale: loc, unit }, ctx);
    const bank = askBank(withRhymeAdd(mergedBank(loc)), loc);
    // the screen version / answer key wrap the SAME printed instance (the print build, then its meta drives both)
    if (this.interactive && ctx && (ctx.interactive || ctx.answerKey)) {
      const built = this._buildWith(bank, { theme, difficulty, locale: loc, unit }, { ...ctx, interactive: false, answerKey: false });
      return RHY_SCREEN.screenOrKey(faceOf(this.difficulty[difficulty]) || 'base', built, ctx, loc, bank);
    }
    return this._buildWith(bank, { theme, difficulty, locale: loc, unit }, ctx);
  },
  mergedBank: (loc) => mergedBank(loc),
  levelSetData: () => levelSetData(),
  interactive: interactiveFor('base'), interactiveFor,
  /** What makes a copy different (build-waves): the rhyme classes on the page; the couplet face its verses. */
  levelSetWords(meta) {
    if (meta.mode === 'couplet') return meta.couplets;
    if (meta.mode === 'judge') return meta.cards.flatMap((c) => (c.rhyme ? [c.clsA] : [c.a, c.b]));
    if (meta.mode === 'sort') return meta.bins.map((b) => b.cls);
    if (meta.mode === 'string') return meta.anchors.map((a) => a.cls);
    if (meta.mode === 'open') return meta.cards.map((c) => c.cls);
    return meta.classes;
  },

  /** The whole build over an INJECTED bank (the gate's poison seam); build() passes the real one. `band` overrides the locale's band (the gate renders the K shape on the en bank). */
  _buildWith(bank, { difficulty, locale, unit, band }, ctx) {
    // Phase 2 faces: a resolved config that declares `mode` leaves here; the base path below is untouched
    const face = faceOf(this.difficulty[difficulty]);
    if (face) return this._buildFace(face, bank, this.difficulty[difficulty], { locale, unit, band }, ctx);
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const who = WHO;
    const B = band || bandFor(loc);
    const d = resolveConfig(this, difficulty, B);
    const floor = tokens.density[B].minElement;
    // guards on the RESOLVED config
    if (!(d.rows >= 4 && d.rows <= 12)) throw new Error(`${who}: rows ${d.rows} outside 4..12`);
    if (!(d.choices >= 2 && d.choices <= 4)) throw new Error(`${who}: choices ${d.choices} outside 2..4`);
    if (d.rows < d.choices) throw new Error(`${who}: rows ${d.rows} < choices ${d.choices} — the rhyme position cannot cover every slot`);
    if (d.choicePx < floor || d.anchorPx < floor) throw new Error(`${who}: picture ${Math.min(d.choicePx, d.anchorPx)} px below the ${B} floor ${floor}`);
    if (d.glyphH < (B === 'K' ? 40 : 26)) throw new Error(`${who}: glyphH ${d.glyphH} below the ${B} handwriting floor`);
    const rw = rowWidth(d);
    if (rw > CARD_INNER) throw new Error(`${who}: row budget ${rw} px > the ${CARD_INNER} px card`);
    const posMax = Math.ceil(d.rows / d.choices) + 1;

    // the bank shape
    const classes = Array.isArray(bank.classes) ? bank.classes : [];
    if (!classes.length) throw new Error(`${who}: ${loc} bank has no classes`);
    const byId = new Map(classes.map((c) => [c.id, c]));
    const owner = new Map();          // vocabKey → class id (a word in exactly one class)
    for (const c of classes) for (const m of c.members) {
      if (owner.has(m.vocabKey) && owner.get(m.vocabKey) !== c.id) throw new Error(`${who}: "${m.vocabKey}" is a member of two classes (${owner.get(m.vocabKey)}, ${c.id})`);
      owner.set(m.vocabKey, c.id);
    }
    const pic = (m) => {
      if (!m.pic || !m.pic.theme || !m.pic.noun) throw new Error(`${who}: "${m.vocabKey}" has no picture — refuse`);
      if (BW_MARKER.test(m.pic.theme)) throw new Error(`${who}: "${m.vocabKey}" pins a B&W directory ${m.pic.theme} — refuse`);
      if (m.picOpened !== true) throw new Error(`${who}: "${m.vocabKey}" pins a picture that was never opened (picOpened) — refuse`);
      return fileUri(m.pic.theme, m.pic.noun);   // throws when the file is not cached
    };

    // every bank picture must exist BEFORE any draw: a member without a cached colour picture refuses the whole
    // locale page (never a silent gap on a row it happened not to reach — the P2 `lynx` poison was SILENT while
    // the picture was resolved lazily on the rows that drew it)
    for (const c of classes) for (const m of [...(c.members || []), ...(c.nearMiss || [])]) pic(m);
    // eligible anchor classes: >= 2 writable members (+ >= 1 near-miss foil at d3)
    const eligible = classes.filter((c) => writable(c, bank, d, loc).length >= 2 && (!d.nearMiss || (c.nearMiss || []).length >= 1));
    const elig = new Set(eligible.map((c) => c.id));
    if (eligible.length < d.rows) throw new Error(`${who}: ${loc} has ${eligible.length} classes that can anchor a row at this difficulty, need ${d.rows} (refuse)`);
    let set;
    if (unit) {
      if (!byId.has(unit)) throw new Error(`${who}: unit "${unit}" is not a ${loc} class`);
      if (!elig.has(unit)) throw new Error(`${who}: unit "${unit}" cannot anchor a row at this difficulty (refuse)`);
      set = [unit, ...rng.sample(eligible.filter((c) => c.id !== unit).map((c) => c.id), d.rows - 1)];
    } else {
      const ex = Array.isArray(bank.exemplar) ? bank.exemplar : [];
      for (const id of ex) if (!byId.has(id)) throw new Error(`${who}: exemplar class "${id}" is not a ${loc} class`);
      if (d.rows <= ex.length) {
        set = ex.slice(0, d.rows);
        for (const id of set) if (!elig.has(id)) throw new Error(`${who}: exemplar class "${id}" cannot anchor a row at this difficulty (refuse)`);
      } else {
        for (const id of ex) if (!elig.has(id)) throw new Error(`${who}: exemplar class "${id}" cannot anchor a row at this difficulty (refuse)`);
        set = [...ex, ...rng.sample(eligible.filter((c) => !ex.includes(c.id)).map((c) => c.id), d.rows - ex.length)];
      }
    }
    if (new Set(set).size !== set.length) throw new Error(`${who}: a class twice on the page (${set.join(',')})`);
    // (live fix round 8, R11-1: at level 3 a class whose every near-miss foil rhymes or near-rhymes BY SOUND cannot anchor a row — the
    // es exemplar «-ol» and its one foil «flor»; it leaves the page and an eligible class with a clean foil takes its place)
    const nmSoundOf = (x) => { const o = owner.get(x.vocabKey); return o ? byId.get(o).sound : RS.rimeOfWord(x.word, loc); };
    const noCleanFoil = (id) => !!d.nearMiss && !(byId.get(id).nearMiss || []).some((x) => !RS.clash(byId.get(id).sound, nmSoundOf(x), loc));
    if (set.some(noCleanFoil)) {
      if (unit && noCleanFoil(unit)) throw new Error(`${who}: unit "${unit}" has no near-miss foil that does not rhyme by sound (refuse)`);
      const kept = set.filter((id) => !noCleanFoil(id));
      const more = rng.sample(eligible.filter((c) => !kept.includes(c.id) && !noCleanFoil(c.id)).map((c) => c.id), set.length - kept.length);
      if (kept.length + more.length < set.length) throw new Error(`${who}: ${loc} has too few classes with a near-miss foil that does not rhyme by sound (refuse)`);
      set = [...kept, ...more];
    }
    const allMembers = [];
    for (const c of classes) for (const m of c.members) allMembers.push({ m, cls: c.id });
    const fixed = unit ? [unit] : set.slice(0, Math.min(d.rows, (bank.exemplar || []).length)).filter((id) => (bank.exemplar || []).includes(id));
    const extraPool = eligible.filter((c) => !fixed.includes(c.id)).map((c) => c.id);

    /**
     * One assignment attempt over the class set: the rhyming pair per row from the writable members, then (d3)
     * the near-miss foil per row (a foil that is also a member of another class may already be spent as a pair
     * member — measured: `cart`, the only -ar foil, was taken by a sampled -art pair), then the distractors
     * (every word once per page, distinct classes). Returns null when the draw cannot be completed; the caller
     * re-samples the non-fixed classes and the picks (deterministic under the seed) and REFUSES after the try
     * budget — never a filler.
     */
    const attempt = (classIds) => {
      const order = rng.shuffle(classIds);
      const used = new Set();
      const rows = order.map((id) => ({ cls: byId.get(id) }));
      for (const r of rows) {
        const w = writable(r.cls, bank, d, loc).filter((m) => !used.has(m.vocabKey));
        if (w.length < 2) return null;
        [r.anchor, r.partner] = rng.sample(w, 2);
        used.add(r.anchor.vocabKey); used.add(r.partner.vocabKey);
      }
      // (R12-2) the page's rhyme sounds: every row's class and every target word's own rime
      const pageSnd = rows.flatMap((r) => [r.cls.sound, ...(SPELLED.has(String(loc).slice(0, 2)) ? [RS.rimeOfWord(r.anchor.word, loc), RS.rimeOfWord(r.partner.word, loc)] : [])]).filter(Boolean);
      if (d.nearMiss) {
        // the foil: a near-miss of the class, preferring one that shares the ANCHOR's onset (cat → cap, not cat →
        // can-of-another-member); when only the partner's onset matches, the pair swaps roles so the anchor is the
        // word the foil is nearest to
        const first = (w) => [...String(w)][0].toLocaleLowerCase(loc);
        for (const r of rows) {
          const nmSound = (x) => { const o = owner.get(x.vocabKey); return o ? byId.get(o).sound : RS.rimeOfWord(x.word, loc); };
          const foils = rng.shuffle((r.cls.nearMiss || []).filter((x) => !used.has(x.vocabKey))).filter((x) => !RS.clash(r.cls.sound, nmSound(x), loc) && !pageFoilOff(x) && !meetsPage(soundsOfMember(x, owner.get(x.vocabKey) || SPELLED.has(String(loc).slice(0, 2)) ? nmSound(x) : null, loc), pageSnd, loc));
          if (!foils.length) return null;
          let f = foils.find((x) => first(x.word) === first(r.anchor.word));
          if (!f) {
            const g = foils.find((x) => first(x.word) === first(r.partner.word));
            if (g) { f = g; [r.anchor, r.partner] = [r.partner, r.anchor]; } else f = foils[0];
          }
          r.foil = { m: f, cls: owner.get(f.vocabKey) || '', foil: true };
          used.add(f.vocabKey);
        }
      }
      for (const r of rows) {
        const nm = new Set((r.cls.nearMiss || []).map((x) => x.vocabKey));
        const needRegular = d.choices - 1 - (d.nearMiss ? 1 : 0);
        const cands = rng.shuffle(allMembers.filter((x) => x.cls !== r.cls.id && !used.has(x.m.vocabKey) && !nm.has(x.m.vocabKey)));
        const taken = r.foil ? [r.foil] : [];
        const takenCls = new Set(r.foil && r.foil.cls ? [r.foil.cls] : []);
        let regular = 0;
        for (const x of cands) {
          if (regular === needRegular) break;
          if (takenCls.has(x.cls)) continue;
          if (RS.clash(byId.get(x.cls).sound, r.cls.sound, loc) || pageFoilOff(x.m) || meetsPage(soundsOfMember(x.m, byId.get(x.cls).sound, loc), pageSnd, loc)) continue;
          taken.push({ m: x.m, cls: x.cls, foil: false }); takenCls.add(x.cls); used.add(x.m.vocabKey); regular++;
        }
        if (regular < needRegular) return null;
        r.distractors = rng.shuffle(taken);
      }
      return rows;
    };
    let rows = null;
    let classIds = set;
    for (let tries = 0; tries < 400 && !rows; tries++) {   // (2026-12-07: 400, was 40 — es L3 «-esa» refused at copies 29, 50, 301; the first 40 draws are unchanged)
      if (tries > 0) classIds = [...fixed, ...rng.sample(extraPool, d.rows - fixed.length)];
      rows = attempt(classIds);
    }
    if (!rows) throw new Error(`${who}: ${loc} cannot fill ${d.rows} rows × ${d.choices} choices from the ${fixed.length} fixed class(es) [${fixed.join(',')}] + ${extraPool.length} others at this difficulty (refuse)`);
    const order = rows.map((r) => r.cls.id);
    // the rhyme position: each slot >= 1 and <= posMax over the page (re-roll)
    let positions;
    for (let tries = 0; ; tries++) {
      positions = rows.map(() => rng.int(0, d.choices - 1));
      const counts = new Array(d.choices).fill(0);
      positions.forEach((p) => counts[p]++);
      if (counts.every((n) => n >= 1 && n <= posMax)) break;
      if (tries > 500) throw new Error(`${who}: could not balance the rhyme position`);
    }
    rows.forEach((r, i) => { r.pos = positions[i]; });
    // a teacher's pictures (maker): each row's rhyming pair (anchor, partner) — a word swapped only for another writable
    // member of ITS OWN rhyme class that is not already on the page, so every row still rhymes
    if (ctx && (ctx.slotsOut || ctx.overrides)) {
      // one role per row (row<i>): its pool is the row's own class, so the picker offers only words that rhyme with the row
      const onPage = rows.flatMap((r) => [r.anchor, r.partner, ...(r.foil ? [r.foil.m] : []), ...r.distractors.map((x) => x.m)]);
      const it = (m) => ({ theme: m.pic.theme, noun: m.pic.noun, m });
      const low = (w) => String(w).toLocaleLowerCase(loc), keys = new Set(onPage.map((m) => m.vocabKey)), words = new Set(onPage.map((m) => low(m.word)));
      rows.forEach((r, ri) => {
        const role = 'row' + ri, cur = [it(r.anchor), it(r.partner)], pool = writable(r.cls, bank, d, loc).map(it);
        const chosen = slot.anyPictures(ctx, cur, pool, role);
        const changed = chosen.map((x, i) => x !== cur[i]), nk = chosen.filter((x, i) => changed[i]).map((x) => x.m.vocabKey);
        const free = (x) => !keys.has(x.m.vocabKey) && !words.has(low(x.m.word));
        let shown = cur;
        if (new Set(nk).size === nk.length && chosen.every((x, i) => !changed[i] || free(x))) { r.anchor = chosen[0].m; r.partner = chosen[1].m; shown = chosen; }
        else { slot.anyPictures({ ...ctx, overrides: null }, cur, pool, role); slot.refuse(ctx, role); }
        // the picker offers only the class's words that are not on the page yet (the rule above, one item at a time)
        slot.fits(ctx, role, shown, pool, (list, i) => free(list[i]));
      });
    }

    // the rows
    const cards = rows.map((r) => {
      const choices = [];
      const ds = r.distractors.slice();
      for (let k = 0; k < d.choices; k++) {
        if (k === r.pos) choices.push({ src: pic(r.partner), vocabKey: r.partner.vocabKey, cls: r.cls.id, word: r.partner.word, rhyme: true, foil: false });
        else { const x = ds.shift(); choices.push({ src: pic(x.m), vocabKey: x.m.vocabKey, cls: x.cls, word: x.m.word, rhyme: false, foil: x.foil }); }
      }
      return rhymeRow({
        anchor: { src: pic(r.anchor), vocabKey: r.anchor.vocabKey, cls: r.cls.id, word: r.anchor.word },
        choices,
        lane: { w: d.laneW, h: d.laneH, glyphH: d.glyphH, starter: d.starter ? [...r.partner.word][0] : null },
        anchorTile: d.anchorTile, anchorPx: d.anchorPx, choiceTile: d.choiceTile, choicePx: d.choicePx,
        badgeGap: d.numbered === false ? 0 : 20,
      });
    });
    const bodyHtml = `<div style="flex:1 1 auto;display:flex;flex-direction:column;min-height:0" data-lcs-rhyming ` +
      `data-lcs-rows="${d.rows}" data-lcs-choices="${d.choices}" data-lcs-min-icon="${floor}" data-lcs-lane-w="${d.laneW}" data-lcs-lane-h="${d.laneH}" ` +
      `data-lcs-glyph-h="${d.glyphH}" data-lcs-starter="${d.starter ? 1 : 0}" data-lcs-near-miss="${d.nearMiss ? 1 : 0}" data-lcs-pos-max="${posMax}" data-lcs-band="${B}"` +
      (unit ? ` data-lcs-unit="${unit}"` : '') + `>` +
      cardGrid({ cards, cols: 1, rows: d.rows, numbered: d.numbered !== false }) + `</div>`;
    return {
      bodyHtml: rows.reduce((h, r, ri) => slot.stampSrc(ctx, 'row' + ri, h, [pic(r.anchor), pic(r.partner)]), bodyHtml),
      meta: {
        band: B, unit: unit || null, classes: order, positions,
        rows: rows.map((r) => ({ cls: r.cls.id, anchor: r.anchor.vocabKey, partner: r.partner.vocabKey, pos: r.pos, distractors: r.distractors.map((x) => ({ key: x.m.vocabKey, cls: x.cls, foil: x.foil })) })),
        answers: rows.map((r) => r.partner.word),
      },
    };
  },

  /** A face: resolve its config for the band, plan (sample) it, render it. */
  _buildFace(face, bank, raw, { locale, unit, band }, ctx) {
    const loc = (locale || 'en').slice(0, 2);
    const B = band || FACE_BAND[face](loc);
    // Level Set 2026-09-30: a level may carry its own K shape (`kShape`, merged after the face's), and `noFoils`
    // (Rhyme Strings level 1: a bank with nothing to reject) wins over any shape's foil count
    const d = Object.assign({}, raw, B === 'K' ? FACE_K_SHAPE[face] : {}, B === 'K' && raw.kShape ? raw.kShape : {}, raw.noFoils ? { foils: 0 } : {}, { band: B });
    const plan = this._planFace(face, bank, d, { locale: loc, unit }, ctx.rng, ctx);
    const out = this._renderFace(face, plan, d, B);
    if (plan._slotTaps) {
      out.bodyHtml = plan._slotTaps.reduce((h, t) => slot.stampSrc(ctx, t.role, h, t.srcs), out.bodyHtml);
      // a class whose words the face prints without a picture (the string face's foil words) has nothing to tap: no slot
      // (a class whose pictures ARE on the page but which no other word fits keeps its slot, untapped — lib/slot.js fits)
      const shown = (src) => [String(src), String(src).replace(/&/g, '&amp;').replace(/"/g, '&quot;')].some((x) => out.bodyHtml.includes(`src="${x}"`));
      if (ctx && ctx.slotsOut) for (const t of plan._slotTaps) if (!out.bodyHtml.includes(`data-lcs-slot="${t.role}.`) && !t.srcs.some(shown)) delete ctx.slotsOut[t.role];
    }
    return out;
  },

  /**
   * The sampling of a face over the bank (refuses like the base: never a filler). Returns a PLAN — plain data
   * the renderer consumes and the gate can hand-build for its poisons. `unit` = a class id that must be on the
   * page in the face's own sense (judge: a rhyming pair; sort: a bin; string: an anchor; open: an anchor's
   * class); the couplet face carries no unit axis.
   */
  _planFace(face, bank, d, { locale, unit }, rng, ctx) {
    const loc = (locale || 'en').slice(0, 2);
    const who = `${WHO}/${face}`;
    const B = d.band || 'G1';
    const floor = tokens.density[B].minElement;
    const classes = Array.isArray(bank.classes) ? bank.classes : [];
    if (!classes.length) throw new Error(`${who}: ${loc} bank has no classes`);
    const byId = new Map(classes.map((c) => [c.id, c]));
    const owner = new Map();
    for (const c of classes) for (const m of c.members) {
      if (owner.has(m.vocabKey) && owner.get(m.vocabKey) !== c.id) throw new Error(`${who}: "${m.vocabKey}" is a member of two classes (${owner.get(m.vocabKey)}, ${c.id})`);
      owner.set(m.vocabKey, c.id);
    }
    const pic = (m) => {
      if (!m.pic || !m.pic.theme || !m.pic.noun) throw new Error(`${who}: "${m.vocabKey}" has no picture — refuse`);
      if (BW_MARKER.test(m.pic.theme)) throw new Error(`${who}: "${m.vocabKey}" pins a B&W directory ${m.pic.theme} — refuse`);
      if (m.picOpened !== true) throw new Error(`${who}: "${m.vocabKey}" pins a picture that was never opened (picOpened) — refuse`);
      return fileUri(m.pic.theme, m.pic.noun);
    };
    for (const c of classes) for (const m of [...(c.members || []), ...(c.nearMiss || [])]) pic(m);
    const nmOf = (cls) => new Set((cls.nearMiss || []).map((x) => x.vocabKey));
    const ex = Array.isArray(bank.exemplar) ? bank.exemplar : [];
    for (const id of ex) if (!byId.has(id)) throw new Error(`${who}: exemplar class "${id}" is not a ${loc} class`);
    /** The page's class set: the unit first (must qualify), else the exemplar classes that qualify in order, then sampled. */
    // (live fix round 8, R11-1: `distinctSounds` — the classes of one page never rhyme or near-rhyme BY SOUND with each other; the
    // first draw is kept when it is clean, otherwise the non-fixed classes are drawn again; no clean draw refuses)
    const soundsMeet = (ids) => ids.some((x, i) => ids.some((y, j) => j > i && !!RS.clash(byId.get(x).sound, byId.get(y).sound, loc)));
    // (fi 2026-12-24: a unit that steers the copy but cannot carry the face with pictures a child names without a doubt — -ikka: mansikka,
    // lusikka — steers it no longer; the copy draws its classes freely. No Finnish page names its unit to the child.)
    const freeUnit = (eligible) => loc === 'fi' && !!unit && !eligible.some((c) => c.id === unit);
    const chooseClasses = (eligible, n, distinctSounds = false) => {
      if (distinctSounds) {
        let ids = chooseClasses(eligible, n);
        const keep = freeUnit(eligible) ? 0 : unit ? 1 : ex.filter((id) => eligible.some((c) => c.id === id)).slice(0, n).length;
        // the fixed classes that meet an earlier fixed one leave the fixed set (never a unit)
        const fixedClean = [];
        for (const id of ids.slice(0, keep)) if (unit === id || !fixedClean.some((x) => soundsMeet([x, id]))) fixedClean.push(id);
        for (let t = 0; t < 80 && soundsMeet(ids); t++) ids = [...fixedClean, ...rng.sample(eligible.filter((c) => !fixedClean.includes(c.id)).map((c) => c.id), n - fixedClean.length)];
        if (soundsMeet(ids)) throw new Error(`${who}: ${loc} cannot draw ${n} classes that do not rhyme with each other by sound (refuse)`);
        return ids;
      }
      const elig = new Set(eligible.map((c) => c.id));
      if (eligible.length < n) throw new Error(`${who}: ${loc} has ${eligible.length} classes that qualify for this face, need ${n} (refuse)`);
      if (freeUnit(eligible)) return rng.sample(eligible.map((c) => c.id), n);
      if (unit) {
        if (!byId.has(unit)) throw new Error(`${who}: unit "${unit}" is not a ${loc} class`);
        if (!elig.has(unit)) throw new Error(`${who}: unit "${unit}" cannot carry this face (refuse)`);
        return [unit, ...rng.sample(eligible.filter((c) => c.id !== unit).map((c) => c.id), n - 1)];
      }
      const fixed = ex.filter((id) => elig.has(id)).slice(0, n);
      return [...fixed, ...rng.sample(eligible.filter((c) => !fixed.includes(c.id)).map((c) => c.id), n - fixed.length)];
    };
    const entry = (m, cls) => ({ vocabKey: m.vocabKey, word: m.word, cls, src: pic(m), pic: m.pic });
    // a teacher's pictures (maker): a word of the plan swapped for another member of ITS OWN rhyme class that this face
    // could draw (writable; the open face: productive) and that is not on the page — every rhyme / non-rhyme stays true;
    // every copy of the word in the plan follows (the bank's copies too). The near-miss foils are not members: they stay.
    // The couplet face keeps its words (its answer finishes a sentence).
    const done = (plan) => {
      if (!ctx || !(ctx.slotsOut || ctx.overrides) || face === 'couplet') return plan;
      const objs = [];
      const walk = (v) => { if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') { if (v.vocabKey) objs.push(v); for (const k of Object.keys(v)) if (k !== 'pic') walk(v[k]); } };
      walk(plan);
      const items = [], seen = new Set();
      for (const o of objs) if (o.pic && o.cls && owner.get(o.vocabKey) === o.cls && !seen.has(o.vocabKey)) { seen.add(o.vocabKey); items.push(o); }
      if (!items.length) return plan;
      // one role per rhyme class (rh<i>, in order of first appearance): the picker offers only that class's own words
      // (judge, K-352: a picture a child names otherwise is never offered either — `judgeRetired`, below)
      const JR0 = (face === 'judge' && this.judgeRetired && this.judgeRetired[loc]) || null;
      const can = (c) => (face === 'open' ? (c.members || []).filter((m) => m.productive === true && WORD_RE.test(m.word)) : writable(c, bank, d, loc).filter((m) => { const e = JR0 && m.pic && JR0[m.pic.theme + '/' + m.pic.noun]; return !e || !!e.noFoilOf; }));
      const low = (w) => String(w).toLocaleLowerCase(loc), keys = new Set(objs.map((o) => o.vocabKey)), words = new Set(objs.map((o) => low(o.word || '')));
      const it = (m) => ({ theme: m.pic.theme, noun: m.pic.noun, m });
      plan._slotTaps = [];
      [...new Set(items.map((o) => o.cls))].forEach((cls, ci) => {
        const role = 'rh' + ci, mine = items.filter((o) => o.cls === cls);
        const cur = mine.map((o) => ({ theme: o.pic.theme, noun: o.pic.noun, m: o })), pool = can(byId.get(cls)).map(it);
        const chosen = slot.anyPictures(ctx, cur, pool, role);
        const changed = chosen.map((x, j) => x !== cur[j]), nk = chosen.filter((x, j) => changed[j]).map((x) => x.m.vocabKey);
        const srcs = mine.map((o) => o.src);
        const free = (x) => !keys.has(x.m.vocabKey) && !words.has(low(x.m.word));
        const takes = new Set(nk).size === nk.length && chosen.every((x, j) => !changed[j] || free(x));
        if (takes) {
          chosen.forEach((x, j) => {
            if (!changed[j]) return;
            const old = mine[j].vocabKey, e = entry(x.m, cls);
            for (const o of objs) if (o.vocabKey === old) Object.assign(o, e);
            srcs[j] = e.src;
          });
        } else { slot.anyPictures({ ...ctx, overrides: null }, cur, pool, role); slot.refuse(ctx, role); }
        // the picker offers only the class's words that are not on the page yet (the rule here, one item at a time)
        slot.fits(ctx, role, takes ? chosen : cur, pool, (list, j) => free(list[j]));
        plan._slotTaps.push({ role, srcs });
      });
      if (face === 'open') for (const c of plan.cards) { const cl = byId.get(c.cls); c.examples = [...cl.members.filter((m) => m.vocabKey !== c.anchor.vocabKey).map((m) => m.word), ...(cl.extra || [])]; }
      return plan;
    };

    if (face === 'judge') {
      if (!(d.cards >= 4 && d.cards <= 8 && d.cards % 2 === 0)) throw new Error(`${who}: cards ${d.cards} outside 4..8 (even)`);
      if (!(d.yes >= 2 && d.yes <= d.cards - 2)) throw new Error(`${who}: yes ${d.yes} must leave >= 2 non-rhyming cards`);
      if (d.picPx < floor) throw new Error(`${who}: picture ${d.picPx} px below the ${B} floor ${floor}`);
      if (!(d.chipPx >= 56)) throw new Error(`${who}: chip ${d.chipPx} px below the 56 px K tap floor`);
      // fi (2026-12-24): only words that sound alike from the stressed (first) syllable on rhyme without a doubt (kukka / sukka,
      // lammas / hammas); mansikka / lusikka is never judged: both answers could be defended
      const fiPair = loc === 'fi' && !!this.judgeRetired ? (c) => {
        const JF = this.judgeRetired.fi || {}, M = (c.members || []).filter((m) => { const e = m.pic && JF[m.pic.theme + '/' + m.pic.noun]; return !e || !!e.noFoilOf; });
        const tail = (w) => String(w).toLowerCase().replace(/^[^aeiouyäö]+/, ''), P = [];
        M.forEach((x, i) => M.slice(i + 1).forEach((y) => { if (x.word !== y.word && tail(x.word) === tail(y.word)) P.push([x, y]); }));
        return P;
      } : null;
      const eligible = classes.filter((c) => (c.members || []).length >= 2 && (!fiPair || fiPair(c).length > 0));
      const pairIds = chooseClasses(eligible, d.yes);
      const used = new Set();
      // a RHYMING card never shows a picture a child names with another word that breaks the rhyme (K-352 `judgeRetired`,
      // keyed theme/noun per locale; 2026-11-30: the lamb is «Schaf», the farm goose a duck, the sponge cheese …): a pair
      // that holds one is drawn again from the class's other pictures — or, when fewer than two are left, from another
      // class — so a page that never held one keeps its draw. G1-309's other faces carry no `judgeRetired`.
      const JR = (this.judgeRetired && this.judgeRetired[loc]) || {};
      // (an entry with `noFoilOf` only keeps a foil off some classes; `rhymingOnly` keeps a picture off rhyming cards only)
      const jr = (m) => { const e = m.pic && JR[m.pic.theme + '/' + m.pic.noun]; return !!e && !e.noFoilOf; };
      const liveOf = (c) => c.members.filter((m) => !jr(m));
      const pairs = [];
      for (let k = 0; k < pairIds.length; k++) {
        let id = pairIds[k], c = byId.get(id);
        let [a, b] = fiPair ? rng.shuffle(rng.pick(fiPair(c))) : rng.sample(c.members, 2);
        if (jr(a) || jr(b)) {
          if (liveOf(c).length < 2) {
            if (unit && id === unit) throw new Error(`${who}: unit "${unit}" has fewer than two pictures a child names as the bank does (refuse)`);
            const alt = eligible.filter((x) => !pairIds.includes(x.id) && liveOf(x).length >= 2);
            if (!alt.length) throw new Error(`${who}: ${loc} has no class left with two pictures a child names as the bank does (refuse)`);
            id = rng.pick(alt).id; pairIds[k] = id; c = byId.get(id);
          }
          [a, b] = rng.sample(liveOf(c), 2);
        }
        used.add(a.vocabKey); used.add(b.vocabKey);
        pairs.push({ a: entry(a, id), b: entry(b, id), rhyme: true, cls: id });
      }
      const pairSounds = new Set(pairIds.map((id) => byId.get(id).sound));
      const pool = [];
      for (const c of classes) if (!pairIds.includes(c.id)) for (const m of c.members) pool.push({ m, c });
      const need = d.cards - d.yes;
      // live fix 2026-11-30 (REVIEW-3/4): (1) a picture a child names otherwise never stands on a NON-rhyming card either —
      // the guard sits in the candidate loops, never in a filter before a shuffle, so a page that drew none keeps its draw;
      // (2) es / it / pt count ASSONANCE as rhyme (the same stressed and final vowel SOUND: lata–mapa, campana–cama,
      // panca–panda, torcia–torta, foca–foglia), and a pair whose rimes differ only in the last vowel (anillo–ardilla,
      // coniglio–conchiglia) is a near rhyme too: neither is ever a non-rhyming card there. A class member's rime is its
      // class's `sound` (IPA, from the stressed vowel on); a near-miss foil outside every class takes the hand-written IPA
      // rime of ASSONANCE_RIME, else its vowels are READ from the spelling by SOUND (readVowels); a word whose vowels
      // cannot be read is never drawn beside another on a non-rhyming card.
      const ASSONANCE_RIME = {
        es: { vela: 'ela', pez: 'es', boca: 'oka', loro: 'oɾo' },
        it: { bambola: 'ambola', carota: 'ɔta', lettera: 'ɛttera', forbici: 'ɔrbitʃi', sacco: 'akko', gamba: 'amba', pizza: 'ittsa', capra: 'apra',
          torcia: 'ɔrtʃa', luna: 'una', zaino: 'ajno', foglia: 'ɔʎʎa', orso: 'orso', cavolo: 'avolo', panca: 'aŋka', fiume: 'ume', occhio: 'ɔkkjo',
          tazza: 'attsa', scala: 'ala', ananas: 'ananas', latte: 'atte' },
        pt: { banana: 'ɐ̃nɐ', colar: 'aɾ', luva: 'uvɐ', cebola: 'olɐ', pena: 'enɐ' } };
      const assonanceOn = Object.prototype.hasOwnProperty.call(ASSONANCE_RIME, loc) && face === 'judge' && !!this.judgeRetired;
      const NORM = { 'ɛ': 'e', 'ɔ': 'o', 'ɐ': 'a', 'ə': 'e' };
      const ipaVowels = (s) => (s == null ? '' : [...String(s).normalize('NFD')].filter((ch) => ch !== '̃').map((ch) => NORM[ch] || ch).filter((ch) => 'aeiou'.includes(ch)).join(''));
      const skelOf = (v) => (v ? v[0] + v[v.length - 1] : null);
      // the vowels a child SAYS, from the stressed one on, read from the spelling (it: the i of ci / gi / sci / gli before
      // a vowel is no vowel; es / pt: the u of gue / gui / que / qui is silent; a weak i / u beside a strong vowel is a glide)
      const readVowels = (word) => {
        let w = String(word).toLocaleLowerCase(loc);
        if (loc === 'it') w = w.replace(/(sc|gl|c|g)i(?=[aeiouàèéìòóù])/g, '$1');
        else w = w.replace(/([gq])u(?=[eiéíêî])/g, '$1');
        const base = (ch) => ch.normalize('NFD')[0];
        const accented = (ch) => ch.normalize('NFD').length > 1 && !(loc === 'pt' && ch.normalize('NFD')[1] === '̃');
        const nasal = (ch) => loc === 'pt' && ch.normalize('NFD')[1] === '̃';
        const nuclei = [];
        const chars = [...w];
        for (let i = 0; i < chars.length; ) {
          if (!'aeiou'.includes(base(chars[i]))) { i++; continue; }
          let j = i; while (j < chars.length && 'aeiou'.includes(base(chars[j]))) j++;
          const grp = chars.slice(i, j);
          // a group: every strong vowel (a e o) or accented vowel is a nucleus; a weak one is a nucleus only when the group has none
          const strong = grp.filter((ch) => 'aeo'.includes(base(ch)) || accented(ch) || nasal(ch));
          (strong.length ? strong : [grp[grp.length - 1]]).forEach((ch) => nuclei.push({ v: base(ch), acc: accented(ch), nas: nasal(ch) }));
          i = j;
        }
        if (!nuclei.length) return '';
        let s = nuclei.findIndex((n) => n.acc);
        if (s < 0) s = nuclei.findIndex((n) => n.nas);
        if (s < 0) {
          const end = w.slice(-2), last = w.slice(-1);
          const penult = loc === 'it' ? true : loc === 'es' ? /[aeiouns]$/.test(w) : (/[aeo]$/.test(w) || /(as|es|os|am|em)$/.test(end) || /ens$/.test(w));
          s = nuclei.length > 1 && penult ? nuclei.length - 2 : nuclei.length - 1;
          void last;
        }
        const tail = nuclei.slice(s).map((n) => n.v);
        // pt: an unstressed final o / e is said u / i (the class rimes write it so)
        if (loc === 'pt' && tail.length > 1) { const k = tail.length - 1; tail[k] = { o: 'u', e: 'i' }[tail[k]] || tail[k]; }
        return tail.join('');
      };
      const infoOf = (m) => {
        const c = owner.get(m.vocabKey) && byId.get(owner.get(m.vocabKey));
        if (c) return { rime: c.sound, vowels: ipaVowels(c.sound) };
        const r = (ASSONANCE_RIME[loc] || {})[String(m.word).toLocaleLowerCase(loc)];
        if (r) return { rime: r, vowels: ipaVowels(r) };
        return { rime: null, vowels: readVowels(m.word) };
      };
      // the rime with its LAST vowel blanked (NFD, tildes dropped, open / closed vowels merged): equal for anillo / ardilla
      const lastBlank = (r) => { if (r == null) return null; const s = [...String(r).normalize('NFD')].filter((ch) => ch !== '̃').map((ch) => NORM[ch] || ch); let k = -1; s.forEach((ch, i) => { if ('aeiou'.includes(ch)) k = i; }); if (k < 0 || s.filter((ch) => 'aeiou'.includes(ch)).length < 2) return null; s[k] = '*'; return s.join(''); };
      const tooNear = (A, B) => {
        if (!assonanceOn) return false;
        const a = skelOf(A.vowels), b = skelOf(B.vowels);
        if (!a || !b || a === b) return true;
        const la = lastBlank(A.rime), lb = lastBlank(B.rime);
        return !!(la && lb && la === lb);
      };
      const jrEntry = (m) => (this.judgeRetired && this.judgeRetired[loc] && m.pic && this.judgeRetired[loc][m.pic.theme + '/' + m.pic.noun]) || null;
      const jrAny = (m) => { const e = jrEntry(m); return !!e && !e.rhymingOnly && !e.noFoilOf; };
      const draw = (strict) => {
        const out = [];
        const usedW = new Set(used);
        const usedC = new Set();
        const seenPair = new Set();
        const cands = rng.shuffle(pool);
        for (let i = 0; i < cands.length && out.length < need; i++) {
          const A = cands[i];
          if (usedW.has(A.m.vocabKey) || (strict && usedC.has(A.c.id)) || jrAny(A.m) || pageFoilOff(A.m)) continue;
          const Bc = cands.find((x, j) => j !== i && !usedW.has(x.m.vocabKey) && x.c.id !== A.c.id && x.c.sound !== A.c.sound && !RS.clash(x.c.sound, A.c.sound, loc) && !meetsPage(soundsOfMember(x.m, x.c.sound, loc), soundsOfMember(A.m, A.c.sound, loc), loc, true) && !pageFoilOff(x.m) &&
            !jrAny(x.m) && !tooNear(infoOf(A.m), infoOf(x.m)) &&
            !(strict && usedC.has(x.c.id)) && !nmOf(A.c).has(x.m.vocabKey) && !nmOf(x.c).has(A.m.vocabKey) &&
            !seenPair.has([A.c.id, x.c.id].sort().join('|')) && !pairSounds.has(x.c.sound) && !pairSounds.has(A.c.sound));
          if (!Bc) continue;
          usedW.add(A.m.vocabKey); usedW.add(Bc.m.vocabKey); usedC.add(A.c.id); usedC.add(Bc.c.id);
          seenPair.add([A.c.id, Bc.c.id].sort().join('|'));
          out.push({ a: entry(A.m, A.c.id), b: entry(Bc.m, Bc.c.id), rhyme: false, cls: null });
        }
        return out.length === need ? out : null;
      };
      // Level Set L3 (`nearMiss`): every non-rhyming card is a NEAR MISS — a class member beside one of its class's
      // near-miss foils (cat / cap), preferring a foil with the member's first sound; a foil that is a member of a
      // class on the rhyming set never enters (it would rhyme with a pair on the page)
      const drawNear = () => {
        const first = (w) => [...String(w)][0].toLocaleLowerCase(loc);
        const out = [];
        const usedW = new Set(used);
        for (const c of rng.shuffle(classes.filter((x) => !pairIds.includes(x.id) && (x.nearMiss || []).length && (x.members || []).length))) {
          if (out.length === need) break;
          const foils = rng.shuffle(c.nearMiss.filter((f) => !usedW.has(f.vocabKey) && !pairIds.includes(owner.get(f.vocabKey)) && owner.get(f.vocabKey) !== c.id));
          const mems = rng.shuffle(c.members.filter((m) => !usedW.has(m.vocabKey)));
          if (!foils.length || !mems.length) continue;
          let pick = null;
          // (REVIEW-3: never a retired picture, never an assonant foil in es / it / pt — skipped here, not filtered above)
          const okM = (x) => !jrAny(x), okF = (f) => !jrAny(f) && !((jrEntry(f) || {}).noFoilOf || []).includes(c.id) && !tooNear({ rime: c.sound, vowels: ipaVowels(c.sound) }, infoOf(f)) && !RS.clash(c.sound, infoOf(f).rime || RS.rimeOfWord(f.word, loc), loc);
          for (const f of foils) { if (!okF(f)) continue; const m = mems.find((x) => okM(x) && first(x.word) === first(f.word)); if (m) { pick = [m, f]; break; } }
          if (!pick) { const m0 = mems.find(okM), f0 = foils.find(okF); if (!m0 || !f0) continue; pick = [m0, f0]; }
          usedW.add(pick[0].vocabKey); usedW.add(pick[1].vocabKey);
          // a foil that belongs to no class carries its own class tag (never equal to the member's class)
          out.push({ a: entry(pick[0], c.id), b: entry(pick[1], owner.get(pick[1].vocabKey) || `nm-${pick[1].vocabKey}`), rhyme: false, cls: null, near: true });
        }
        return out.length === need ? out : null;
      };
      let nons = null;
      if (d.nearMiss) {
        for (let t = 0; t < 20 && !nons; t++) nons = drawNear();
        if (!nons) throw new Error(`${who}: ${loc} cannot draw ${need} near-miss pairs from classes off the rhyming set (refuse)`);
      }
      for (let t = 0; t < 20 && !nons; t++) nons = draw(true);
      for (let t = 0; t < 20 && !nons; t++) nons = draw(false);
      if (!nons) throw new Error(`${who}: ${loc} cannot draw ${need} non-rhyming pairs from the classes off the rhyming set (refuse)`);
      // reading order: yes in both columns, never 4 equal verdicts in a row
      let cards;
      for (let t = 0; ; t++) {
        cards = rng.shuffle([...pairs, ...nons]);
        const cols = [new Set(), new Set()];
        cards.forEach((c, i) => cols[i % 2].add(c.rhyme));
        let run = 1, bad = false;
        for (let i = 1; i < cards.length; i++) { run = cards[i].rhyme === cards[i - 1].rhyme ? run + 1 : 1; if (run >= 4) bad = true; }
        if (!bad && cols[0].has(true) && cols[1].has(true) && cols[0].has(false) && cols[1].has(false)) break;
        if (t > 500) throw new Error(`${who}: could not balance the yes/no layout`);
      }
      return done({ face, band: B, unit: unit || null, cards, pairIds });
    }

    if (face === 'sort') {
      if (!(d.bins >= 2 && d.bins <= 3)) throw new Error(`${who}: bins ${d.bins} outside 2..3`);
      if (!(d.perBin >= 2 && d.perBin <= 3)) throw new Error(`${who}: perBin ${d.perBin} outside 2..3`);
      if (d.bankPx < floor || d.headPx < floor) throw new Error(`${who}: picture ${Math.min(d.bankPx, d.headPx)} px below the ${B} floor ${floor}`);
      if (d.glyphH < (B === 'K' ? 40 : 26)) throw new Error(`${who}: glyphH ${d.glyphH} below the ${B} handwriting floor`);
      // the head is a PICTURE the child never writes (any member with a picture); the perBin bank members are
      // written under it, so they alone must be writable — a class like -ee (bee tree + key) heads with key
      const headable = (c) => (c.members || []).filter((m) => WORD_RE.test(m.word));
      const eligible = classes.filter((c) => writable(c, bank, d, loc).length >= d.perBin && headable(c).length >= d.perBin + 1);
      const ids = chooseClasses(eligible, d.bins, true);
      const bins = rng.shuffle(ids).map((id) => {
        const c = byId.get(id);
        const members = rng.sample(writable(c, bank, d, loc), d.perBin);
        const taken = new Set(members.map((m) => m.vocabKey));
        const head = rng.pick(headable(c).filter((m) => !taken.has(m.vocabKey)));
        return { cls: id, head: entry(head, id), members: members.map((m) => entry(m, id)) };
      });
      // Level Set L3 (`extra`): pictures that rhyme with NO bin — from classes off the page whose rhyme differs from
      // every bin's and which are no bin's near-miss (the child crosses them out)
      const extras = [];
      if (d.extra) {
        const binSounds = new Set(ids.map((id) => byId.get(id).sound));
        const binNm = new Set(ids.flatMap((id) => [...nmOf(byId.get(id))]));
        const taken = new Set(bins.flatMap((b) => [b.head.vocabKey, ...b.members.map((m) => m.vocabKey)]));
        const pool = [];
        for (const c of classes) if (!ids.includes(c.id) && !binSounds.has(c.sound)) for (const m of c.members) if (!binNm.has(m.vocabKey) && !taken.has(m.vocabKey)) pool.push({ m, c });
        const usedC = new Set();
        for (const x of rng.shuffle(pool)) { if (extras.length === d.extra) break; if (usedC.has(x.c.id) || soundsClash(binSounds, x.c.sound, loc) || meetsPage(soundsOfMember(x.m, x.c.sound, loc), [...binSounds, ...classWords(ids.map((id) => byId.get(id)), loc)], loc) || pageFoilOff(x.m)) continue; usedC.add(x.c.id); extras.push(Object.assign(entry(x.m, x.c.id), { extra: true })); }
        if (extras.length < d.extra) throw new Error(`${who}: ${loc} has ${extras.length} pictures that rhyme with no bin, need ${d.extra} (refuse)`);
      }
      let bankItems;
      for (let t = 0; ; t++) {
        bankItems = rng.shuffle([...bins.flatMap((b) => b.members), ...extras]);
        if (!bankItems.some((x, i) => i > 0 && x.cls === bankItems[i - 1].cls)) break;
        if (t > 300) throw new Error(`${who}: could not order the bank without an adjacent pair`);
      }
      return done({ face, band: B, unit: unit || null, bins, bankItems, extras });
    }

    if (face === 'couplet') {
      if (!(d.rows >= 4 && d.rows <= 7)) throw new Error(`${who}: rows ${d.rows} outside 4..7`);
      if (d.picPx < floor) throw new Error(`${who}: picture ${d.picPx} px below the ${B} floor ${floor}`);
      if (d.glyphH < 26) throw new Error(`${who}: glyphH ${d.glyphH} below the G1 handwriting floor`);
      if (!(d.fontPx >= 16)) throw new Error(`${who}: verse font ${d.fontPx} px below 16`);
      const all = Array.isArray(bank.couplets) ? bank.couplets : [];
      if (all.length < 8) throw new Error(`${who}: ${loc} has ${all.length} couplets < 8 — F3 refused`);
      const lower = (x) => String(x).toLocaleLowerCase(loc);
      const wordRe = (w) => new RegExp('(?<!\\p{L})' + String(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\p{L})', 'u');
      const usable = all.map((cp) => {
        const key = cp.answer && cp.answer.vocabKey;
        const cid = owner.get(key);
        const c = cid && byId.get(cid);
        const m = c && c.members.find((x) => x.vocabKey === key);
        if (!m || !Array.isArray(cp.lines) || cp.lines.length !== 2) return null;
        const [l1, l2] = cp.lines;
        if ((l2.match(/___/g) || []).length !== 1 || l1.includes('___')) return null;
        if (wordRe(m.word).test(lower(l1)) || wordRe(m.word).test(lower(l2))) return null;
        const poolW = new Set([...c.members.map((x) => lower(x.word)), ...(c.extra || []).map(lower)]);
        if (!poolW.has(lower(cp.rhymeWith || '')) || !wordRe(cp.rhymeWith).test(lower(l1))) return null;
        const [pre, post] = l2.split('___');
        if (glyphs(l1) > 45 || glyphs(pre) + glyphs(post) > 40) return null;
        if (glyphs(m.word) > d.maxLetters) return null;
        if (!bank.orthographyTrusted && d.sameSpellingOnly && m.sameSpelling !== true) return null;
        if (bank.levelSetStrictSpelling && m.sameSpelling === false) return null;
        return { id: cp.id, line1: l1, pre, post: post || '', rhymeWith: cp.rhymeWith, answer: entry(m, cid), cls: cid };
      }).filter(Boolean);
      const pickRows = (strict) => {
        const out = [];
        const seenA = new Set(), seenR = new Set(), seenC = new Set();
        for (const cp of rng.shuffle(usable)) {
          if (out.length === d.rows) break;
          if (seenA.has(cp.answer.vocabKey) || seenR.has(lower(cp.rhymeWith)) || (strict && seenC.has(cp.cls))) continue;
          // (live fix round 8, R11-1: on a page of choices no two verses rhyme BY SOUND — an answer would complete both)
          if (strict && out.some((o) => RS.clash(byId.get(o.cls).sound, byId.get(cp.cls).sound, loc))) continue;
          // no verse may print another verse's answer on the same page (a give-away): checked both ways
          const printed = (x) => `${lower(x.line1)} ${lower(x.pre)} ${lower(x.post)}`;
          if (out.some((o) => wordRe(lower(o.answer.word)).test(printed(cp)) || wordRe(lower(cp.answer.word)).test(printed(o)))) continue;
          seenA.add(cp.answer.vocabKey); seenR.add(lower(cp.rhymeWith)); seenC.add(cp.cls);
          out.push(cp);
        }
        return out.length === d.rows ? out : null;
      };
      // Level Set L1 (`wordChoices`) / L3 (`pageBank`): the words a child chooses from must rhyme with ONE verse only, so
      // every verse on those pages comes from a different rhyme class (never the relaxed second pick)
      const strict = !!(d.wordChoices || d.pageBank);
      const rows = strict ? pickRows(true) : (pickRows(true) || pickRows(false));
      if (!rows) throw new Error(`${who}: ${loc} has ${usable.length} usable couplets (distinct answers + partners${strict ? ', one class each' : ''}), need ${d.rows} (refuse)`);
      if (!strict) return done({ face, band: B, unit: null, rows });
      // other words: members of classes whose rhyme is none of the page's, never a near-miss of a page class, each
      // word once on the page, never a verse's answer
      const pageSounds = new Set(rows.map((r) => byId.get(r.cls).sound));
      const pageNm = new Set(rows.flatMap((r) => [...nmOf(byId.get(r.cls))]));
      const onPage = new Set(rows.map((r) => r.answer.vocabKey));
      const otherPool = [];
      for (const c of classes) if (!rows.some((r) => r.cls === c.id) && !pageSounds.has(c.sound)) for (const m of c.members) {
        if (!pageNm.has(m.vocabKey) && !onPage.has(m.vocabKey) && WORD_RE.test(m.word) && glyphs(m.word) <= d.maxLetters) otherPool.push({ m, c });
      }
      const takeOthers = (n, usedC) => {
        const out = [];
        for (const x of rng.shuffle(otherPool)) {
          if (out.length === n) break;
          if (usedC.has(x.c.id) || onPage.has(x.m.vocabKey) || soundsClash(pageSounds, x.c.sound, loc) || meetsPage(soundsOfMember(x.m, x.c.sound, loc), [...pageSounds, ...classWords(rows.map((r) => byId.get(r.cls)), loc)], loc) || pageFoilOff(x.m)) continue;
          usedC.add(x.c.id); onPage.add(x.m.vocabKey); out.push(entry(x.m, x.c.id));
        }
        if (out.length < n) throw new Error(`${who}: ${loc} has too few words that rhyme with no verse on the page (refuse)`);
        return out;
      };
      rows.forEach((r) => { if (d.cueFree) r.cueFree = true; });
      if (d.wordChoices) {
        // the right word's place: every position used, none more than twice
        let pos;
        for (let t = 0; ; t++) {
          pos = rows.map(() => rng.int(0, d.wordChoices - 1));
          const n = new Array(d.wordChoices).fill(0); pos.forEach((p) => n[p]++);
          if (n.every((k) => k >= 1 && k <= Math.ceil(rows.length / d.wordChoices))) break;
          if (t > 500) throw new Error(`${who}: could not balance the choice positions`);
        }
        rows.forEach((r, i) => {
          const others = takeOthers(d.wordChoices - 1, new Set());
          const list = others.map((o) => ({ word: o.word, vocabKey: o.vocabKey, cls: o.cls, correct: false }));
          list.splice(pos[i], 0, { word: r.answer.word, vocabKey: r.answer.vocabKey, cls: r.cls, correct: true });
          r.choices = list;
        });
      }
      let bankWords = null;
      if (d.pageBank) {
        const others = takeOthers(d.pageBank, new Set());
        for (let t = 0; ; t++) {
          bankWords = rng.shuffle([...rows.map((r) => Object.assign({}, r.answer, { foil: false })), ...others.map((o) => Object.assign({}, o, { foil: true }))]);
          if (!bankWords.some((x, i) => i > 0 && x.foil && bankWords[i - 1].foil)) break;
          if (t > 300) throw new Error(`${who}: could not order the word box`);
        }
      }
      return done({ face, band: B, unit: null, rows, bankWords });
    }

    if (face === 'string') {
      if (!(d.anchors >= 3 && d.anchors <= 4)) throw new Error(`${who}: anchors ${d.anchors} outside 3..4`);
      if (!(d.per >= 2 && d.per <= 3)) throw new Error(`${who}: per ${d.per} outside 2..3`);
      // Level Set L1 (`noFoils`): the easier page's bank holds only the answers — declared, never a silent 0
      if (!(d.foils >= 2) && !(d.noFoils && d.foils === 0)) throw new Error(`${who}: foils ${d.foils} < 2 — a bank with nothing to reject is the base`);
      if (d.picPx < floor) throw new Error(`${who}: picture ${d.picPx} px below the ${B} floor ${floor}`);
      if (d.glyphH < (B === 'K' ? 40 : 26)) throw new Error(`${who}: glyphH ${d.glyphH} below the ${B} handwriting floor`);
      const anchorable = (c) => (c.members || []).filter((m) => WORD_RE.test(m.word));
      const eligible = classes.filter((c) => writable(c, bank, d, loc).length >= d.per && anchorable(c).length >= d.per + 1);
      // Level Set L3 (`useExtras`): the child COPIES words from the printed bank, so an answer needs no picture — the
      // class's native `extra` rhyme words join its members as bank words (three rhymes per picture needs a deep class)
      // (fi 2026-12-24: a unit whose words with a picture are fewer than the row needs — haarukka, simpukka — borrows the class's extra words)
      if (d.useExtras || (loc === 'fi' && unit && !eligible.some((c) => c.id === unit))) {
        const lc = (w) => String(w).toLocaleLowerCase(loc);
        const poolOf = (c) => [...writable(c, bank, d, loc).map((m) => ({ m, x: false })),
          ...(c.extra || []).filter((w) => WORD_RE.test(w) && glyphs(w) <= d.maxLetters && !c.members.some((m) => lc(m.word) === lc(w))).map((w) => ({ m: { vocabKey: `x:${c.id}:${w}`, word: w }, x: true }))];
        const eligX = classes.filter((c) => anchorable(c).length >= 1 && poolOf(c).length >= d.per + 1);
        const idsX = chooseClasses(eligX, d.anchors, true);
        const pageSoundsX = new Set(idsX.map((id) => byId.get(id).sound));
        const pageNmX = new Set(idsX.flatMap((id) => [...nmOf(byId.get(id))]));
        // (a bank wider than two rows draws its words again before it refuses — as level 2 below; 2026-11-05)
        let anchorsX, foilsX, wordsX, estX;
        for (let draw = 0; ; draw++) {
          anchorsX = rng.shuffle(idsX).map((id) => {
            const c = byId.get(id);
            const anchor = rng.pick(anchorable(c));
            const answers = rng.sample(poolOf(c).filter((p) => p.m.vocabKey !== anchor.vocabKey && lc(p.m.word) !== lc(anchor.word)), d.per);
            if (answers.length < d.per) throw new Error(`${who}: class ${id} has too few bank words besides its anchor (refuse)`);
            return { cls: id, anchor: entry(anchor, id), answers: answers.map((p) => (p.x ? { vocabKey: p.m.vocabKey, word: p.m.word, cls: id } : entry(p.m, id))) };
          });
          const onPage = new Set(anchorsX.flatMap((a) => [a.anchor.vocabKey, ...a.answers.map((w) => w.vocabKey)]));
          const bankWordsX = new Set(anchorsX.flatMap((a) => a.answers.map((w) => lc(w.word))));
          const foilPoolX = [];
          for (const c of classes) if (!idsX.includes(c.id) && !pageSoundsX.has(c.sound)) for (const m of c.members) if (!pageNmX.has(m.vocabKey) && !onPage.has(m.vocabKey) && !bankWordsX.has(lc(m.word)) && WORD_RE.test(m.word) && glyphs(m.word) <= d.maxLetters) foilPoolX.push({ m, c });
          foilsX = [];
          const usedCX = new Set();
          for (const x of rng.shuffle(foilPoolX)) { if (foilsX.length === d.foils) break; if (usedCX.has(x.c.id) || soundsClash(pageSoundsX, x.c.sound, loc) || meetsPage(soundsOfMember(x.m, x.c.sound, loc), [...pageSoundsX, ...classWords(idsX.map((id) => byId.get(id)), loc)], loc) || pageFoilOff(x.m)) continue; usedCX.add(x.c.id); foilsX.push(Object.assign(entry(x.m, x.c.id), { foil: true })); }
          if (foilsX.length < d.foils) throw new Error(`${who}: ${loc} has ${foilsX.length} foil words from distinct classes off the page, need ${d.foils} (refuse)`);
          wordsX = [...anchorsX.flatMap((a) => a.answers.map((w) => Object.assign({}, w, { foil: false }))), ...foilsX];
          estX = wordsX.reduce((sum, w) => sum + pillEstimate(w.word, d.wordPx), 0);
          if (estX <= 2 * BANK_INNER) break;
          if (draw >= 40) throw new Error(`${who}: bank of ${wordsX.length} words estimates ${Math.round(estX)} px > two rows (${2 * BANK_INNER}) — refuse, never a 3rd row`);
        }
        let bankX;
        for (let t = 0; ; t++) {
          bankX = rng.shuffle(wordsX);
          if (!bankX.some((x, i) => i > 0 && !x.foil && !bankX[i - 1].foil && x.cls === bankX[i - 1].cls)) break;
          if (t > 300) throw new Error(`${who}: could not order the bank without an adjacent answer pair`);
        }
        return done({ face, band: B, unit: unit || null, anchors: anchorsX, foils: foilsX, bankItems: bankX });
      }
      const ids = chooseClasses(eligible, d.anchors, true);
      const pageSounds = new Set(ids.map((id) => byId.get(id).sound));
      const pageNm = new Set(ids.flatMap((id) => [...nmOf(byId.get(id))]));
      const foilPool = [];
      for (const c of classes) if (!ids.includes(c.id) && !pageSounds.has(c.sound)) for (const m of c.members) if (!pageNm.has(m.vocabKey) && WORD_RE.test(m.word) && glyphs(m.word) <= d.maxLetters) foilPool.push({ m, c });
      // a bank wider than two rows draws its words again (the answers and the foils; the classes stay) before it refuses:
      // long words (fi) made a third of the maker's level-2 copies unbuildable on two units (settings-space 2026-11-05) — a
      // first draw that fits is the page as before (the published page unchanged)
      let anchors, foils, words, est;
      for (let draw = 0; ; draw++) {
        anchors = rng.shuffle(ids).map((id) => {
          const c = byId.get(id);
          const answers = rng.sample(writable(c, bank, d, loc), d.per);
          const taken = new Set(answers.map((m) => m.vocabKey));
          const anchor = rng.pick(anchorable(c).filter((m) => !taken.has(m.vocabKey)));
          return { cls: id, anchor: entry(anchor, id), answers: answers.map((m) => entry(m, id)) };
        });
        foils = [];
        const usedC = new Set();
        for (const x of rng.shuffle(foilPool)) { if (foils.length === d.foils) break; if (usedC.has(x.c.id) || soundsClash(pageSounds, x.c.sound, loc) || meetsPage(soundsOfMember(x.m, x.c.sound, loc), [...pageSounds, ...classWords(ids.map((id) => byId.get(id)), loc)], loc) || pageFoilOff(x.m)) continue; usedC.add(x.c.id); foils.push(Object.assign(entry(x.m, x.c.id), { foil: true })); }
        if (foils.length < d.foils) throw new Error(`${who}: ${loc} has ${foils.length} foil words from distinct classes off the page, need ${d.foils} (refuse)`);
        words = [...anchors.flatMap((a) => a.answers.map((w) => Object.assign({}, w, { foil: false }))), ...foils];
        est = words.reduce((sum, w) => sum + pillEstimate(w.word, d.wordPx), 0);
        if (est <= 2 * BANK_INNER) break;
        if (draw >= 40) throw new Error(`${who}: bank of ${words.length} words estimates ${Math.round(est)} px > two rows (${2 * BANK_INNER}) — refuse, never a 3rd row`);
      }
      let bankItems;
      for (let t = 0; ; t++) {
        bankItems = rng.shuffle(words);
        if (!bankItems.some((x, i) => i > 0 && !x.foil && !bankItems[i - 1].foil && x.cls === bankItems[i - 1].cls)) break;
        if (t > 300) throw new Error(`${who}: could not order the bank without an adjacent answer pair`);
      }
      return done({ face, band: B, unit: unit || null, anchors, foils, bankItems });
    }

    if (face === 'open') {
      if (!(d.cards >= 4 && d.cards <= 6)) throw new Error(`${who}: cards ${d.cards} outside 4..6`);
      if (!(d.lines >= 1 && d.lines <= 3)) throw new Error(`${who}: lines ${d.lines} outside 1..3`);
      if (d.picPx < floor) throw new Error(`${who}: picture ${d.picPx} px below the ${B} floor ${floor}`);
      if (d.glyphH < 26) throw new Error(`${who}: glyphH ${d.glyphH} below the G1 handwriting floor`);
      const wordMax = OPEN_CARD_INNER - 20 - d.picPx - 10;
      const productive = (c) => (c.members || []).filter((m) => m.productive === true && (!d.sameSpellingOnly || bank.orthographyTrusted || m.sameSpelling === true) && WORD_RE.test(m.word) && wordEstimate(m.word, d.wordPx) <= wordMax);
      // (fi 2026-12-24: the class must hold as many other words as the card has lines, else the child is asked for rhymes the language lacks)
      const eligible = classes.filter((c) => (loc === 'fi' ? (c.members || []).length + (c.extra || []).length > Math.max(1, d.lines) : (c.members || []).length >= 2) && productive(c).length >= 1);
      const ids = chooseClasses(eligible, d.cards);
      const cards = rng.shuffle(ids).map((id) => {
        const c = byId.get(id);
        const m = rng.pick(productive(c));
        const examples = [...c.members.filter((x) => x.vocabKey !== m.vocabKey).map((x) => x.word), ...(c.extra || [])];
        return { cls: id, anchor: entry(m, id), examples };
      });
      return done({ face, band: B, unit: unit || null, cards });
    }
    throw new Error(`${WHO}: unknown face "${face}"`);
  },

  /** The markup of a face over a PLAN (no sampling here — the gate hands this explicit plans as poisons). */
  _renderFace(face, plan, d, band) {
    const B = band || plan.band || 'G1';
    const floor = tokens.density[B].minElement;
    const stamp = (extra) => `<div style="flex:1 1 auto;display:flex;flex-direction:column;min-height:0" data-lcs-rhyming data-lcs-mode="${face}" data-lcs-min-icon="${floor}" data-lcs-band="${B}"` +
      (plan.unit ? ` data-lcs-unit="${plan.unit}"` : '') + extra + '>';
    if (face === 'judge') {
      const cards = plan.cards.map((c) => pairCardRhyme({ a: c.a, b: c.b, px: d.picPx, rhyme: c.rhyme, chipPx: d.chipPx, markPx: 24 }));
      const rows = Math.ceil(cards.length / 2);
      return {
        bodyHtml: stamp(` data-lcs-cards="${cards.length}" data-lcs-yes="${plan.cards.filter((c) => c.rhyme).length}" data-lcs-chip-px="${d.chipPx}"`) +
          cardGrid({ cards, cols: 2, rows, numbered: true }) + '</div>',
        meta: { mode: face, band: B, unit: plan.unit, cards: plan.cards.map((c) => ({ a: c.a.vocabKey, b: c.b.vocabKey, clsA: c.a.cls, clsB: c.b.cls, rhyme: c.rhyme })), answers: plan.cards.map((c) => (c.rhyme ? 'yes' : 'no')) },
      };
    }
    if (face === 'sort') {
      const bankHtml = rhymeBank({ items: plan.bankItems, iconPx: d.bankPx });
      const nExtra = (plan.extras || []).length;
      const bins = rhymeBins({
        bins: plan.bins.map((b) => ({ cls: b.cls, anchor: b.head, n: d.perBin })),
        colW: BIN_COL_W, laneW: d.laneW, laneH: d.laneH, glyphH: d.glyphH, headTile: d.headTile, headPx: d.headPx,
      });
      return {
        bodyHtml: stamp(` data-lcs-bins="${plan.bins.length}" data-lcs-per-bin="${d.perBin}" data-lcs-lane-w="${d.laneW}" data-lcs-lane-h="${d.laneH}" data-lcs-glyph-h="${d.glyphH}"` + (nExtra ? ` data-lcs-extras="${nExtra}"` : '')) +
          bankHtml + `<div style="height:14px;flex:0 0 auto"></div>` + bins + '</div>',
        meta: Object.assign({ mode: face, band: B, unit: plan.unit, bins: plan.bins.map((b) => ({ cls: b.cls, head: b.head.vocabKey, members: b.members.map((m) => m.vocabKey) })), bank: plan.bankItems.map((x) => x.vocabKey), answers: plan.bins.map((b) => b.members.map((m) => m.word)) },
          nExtra ? { extras: plan.extras.map((x) => x.vocabKey) } : {}),
      };
    }
    if (face === 'couplet') {
      const rows = plan.rows.map((r) => coupletCard({
        pic: r.cueFree ? null : r.answer, line1: r.line1, pre: r.pre, post: r.post, rhymeWith: r.rhymeWith,
        answer: { vocabKey: r.answer.vocabKey, word: r.answer.word, cls: r.cls },
        laneW: d.laneW, laneH: d.laneH, glyphH: d.glyphH, fontPx: d.fontPx, tile: d.picTile, px: d.picPx, textW: LANE_INNER - d.picTile - 12,
        ...(r.choices ? { choices: r.choices } : {}),
      }));
      const grid = `<div style="flex:1 1 auto;display:grid;grid-template-rows:repeat(${rows.length},minmax(0,1fr));gap:8px;min-height:0" data-lcs-couplet-grid="${rows.length}">${rows.join('')}</div>`;
      // Level Set level 3: one word box for the page (the verses' answers + words that fit no verse)
      const box = plan.bankWords ? stringBank({ words: plan.bankWords, wordPx: d.fontPx }) + `<div style="height:12px;flex:0 0 auto"></div>` : '';
      const extra = (plan.rows.some((r) => r.choices) ? ` data-lcs-word-choices="${d.wordChoices}"` : '') + (plan.bankWords ? ` data-lcs-page-bank="${plan.bankWords.length}"` : '');
      const meta = { mode: face, band: B, unit: null, couplets: plan.rows.map((r) => r.id), answers: plan.rows.map((r) => r.answer.word) };
      if (plan.rows.some((r) => r.choices)) meta.choices = plan.rows.map((r) => r.choices.map((c) => c.word));
      if (plan.bankWords) meta.box = plan.bankWords.map((w) => w.word);
      return {
        bodyHtml: stamp(` data-lcs-rows="${rows.length}" data-lcs-lane-w="${d.laneW}" data-lcs-lane-h="${d.laneH}" data-lcs-glyph-h="${d.glyphH}" data-lcs-font-px="${d.fontPx}" data-lcs-cue-free="${plan.rows.filter((r) => r.cueFree).length}" data-lcs-text-w="${LANE_INNER - d.picTile - 12}"` + extra) + box + grid + '</div>',
        meta,
      };
    }
    if (face === 'string') {
      const bankHtml = stringBank({ words: plan.bankItems, wordPx: d.wordPx });
      const rows = plan.anchors.map((a) => stringLane({ anchor: a.anchor, n: d.per, laneW: d.laneW, laneH: d.laneH, glyphH: d.glyphH, tile: d.picTile, px: d.picPx, answers: a.answers.map((w) => w.word) }));
      const grid = `<div style="flex:1 1 auto;display:grid;grid-template-rows:repeat(${rows.length},minmax(0,1fr));gap:10px;min-height:0" data-lcs-string-grid="${rows.length}">${rows.join('')}</div>`;
      return {
        bodyHtml: stamp(` data-lcs-anchors="${rows.length}" data-lcs-per="${d.per}" data-lcs-foils="${plan.foils.length}" data-lcs-lane-w="${d.laneW}" data-lcs-lane-h="${d.laneH}" data-lcs-glyph-h="${d.glyphH}" data-lcs-bank-size="${plan.bankItems.length}"` + (d.noFoils ? ' data-lcs-no-foils="1"' : '')) +
          bankHtml + `<div style="height:14px;flex:0 0 auto"></div>` + grid + '</div>',
        meta: { mode: face, band: B, unit: plan.unit, anchors: plan.anchors.map((a) => ({ cls: a.cls, anchor: a.anchor.vocabKey, answers: a.answers.map((w) => w.vocabKey) })), foils: plan.foils.map((f) => f.vocabKey), bank: plan.bankItems.map((x) => x.word), answers: plan.anchors.map((a) => a.answers.map((w) => w.word)) },
      };
    }
    if (face === 'open') {
      // Level Set level 3 (`noPic`): the printed word alone — the child reads it, no picture to name
      const cards = plan.cards.map((c) => ownRhymeCard({ pic: d.noPic ? null : c.anchor, word: c.anchor.word, vocabKey: c.anchor.vocabKey, cls: c.cls, wordPx: d.wordPx, px: d.picPx, lines: d.lines, laneW: OPEN_CARD_INNER, laneH: d.laneH, glyphH: d.glyphH }));
      return {
        bodyHtml: stamp(` data-lcs-cards="${cards.length}" data-lcs-lines="${d.lines}" data-lcs-lane-w="${OPEN_CARD_INNER}" data-lcs-lane-h="${d.laneH}" data-lcs-glyph-h="${d.glyphH}" data-lcs-word-px="${d.wordPx}"` + (d.noPic ? ' data-lcs-no-pic="1"' : '')) +
          cardGrid({ cards, cols: 2, rows: Math.ceil(cards.length / 2), numbered: true }) + '</div>',
        meta: { mode: face, band: B, unit: plan.unit, cards: plan.cards.map((c) => ({ cls: c.cls, anchor: c.anchor.vocabKey, word: c.anchor.word })), answers: plan.cards.map((c) => c.examples) },
      };
    }
    throw new Error(`${WHO}: unknown face "${face}"`);
  },

  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      const lang = (document.documentElement.lang || 'en').slice(0, 2);
      const BW = /\b(BW|SW|BN|NB|ZW|SH|PB|MV|SV)$/i;
      const root = document.querySelector('[data-lcs-rhyming]');
      if (!root) return ['no rhyming root'];
      if (root.dataset.lcsMode) return verifyFace(root, root.dataset.lcsMode, lang, BW);
      const cfg = {
        rows: +root.dataset.lcsRows, choices: +root.dataset.lcsChoices, minIcon: +root.dataset.lcsMinIcon, laneW: +root.dataset.lcsLaneW,
        laneH: +root.dataset.lcsLaneH, starter: root.dataset.lcsStarter === '1', nearMiss: root.dataset.lcsNearMiss === '1', posMax: +root.dataset.lcsPosMax,
      };
      const cards = [...root.querySelectorAll('.ws-card')];
      if (cards.length !== cfg.rows) fails.push(`${cards.length} rows ≠ stamp ${cfg.rows}`);
      if (cfg.rows < 4 || cfg.rows > 12) fails.push(`${cfg.rows} rows outside 4..12`);
      const lower = (s) => String(s).toLocaleLowerCase(lang);
      const keysSeen = new Map();
      const words = new Set();
      const posCounts = new Array(cfg.choices).fill(0);
      cards.forEach((card, i) => {
        const tag = (m) => fails.push(`row ${i + 1}: ${m}`);
        const st = card.querySelector('.ws-card-stage[data-ws-content][data-lcs-anchor]');
        if (!st) { tag('no stamped stage'); return; }
        const anchor = st.dataset.lcsAnchor, cls = st.dataset.lcsClass;
        if (!anchor || !cls) tag('anchor / class stamp missing');
        if (keysSeen.has(anchor)) tag(`"${anchor}" already on the page (row ${keysSeen.get(anchor)})`); keysSeen.set(anchor, i + 1);
        if (st.dataset.lcsAnchorWord) words.add(lower(st.dataset.lcsAnchorWord));
        const rings = [...st.querySelectorAll('[data-lcs-choice]')];
        if (rings.length !== cfg.choices) tag(`${rings.length} rings ≠ ${cfg.choices}`);
        const sameClass = rings.filter((r) => r.dataset.lcsClass === cls);
        if (sameClass.length !== 1) tag(`${sameClass.length} rings of the anchor's class "${cls}" (two right answers / no right answer)`);
        rings.forEach((r, k) => {
          const key = r.dataset.lcsChoice, rc = r.dataset.lcsClass, rh = r.dataset.lcsRhyme, w = r.dataset.lcsWord;
          if (!key || !w) tag(`ring ${k + 1}: choice / word stamp missing`);
          if (rh !== '1' && rh !== '0') tag(`ring ${k + 1}: rhyme stamp "${rh}"`);
          if ((rc === cls) !== (rh === '1')) tag(`ring ${k + 1} "${key}": class ${rc === cls ? '===' : '!=='} the anchor's but rhyme="${rh}"`);
          if (key === anchor) tag(`ring ${k + 1} repeats the anchor "${anchor}"`);
          if (keysSeen.has(key)) tag(`"${key}" already on the page (row ${keysSeen.get(key)})`); keysSeen.set(key, i + 1);
          if (rh === '1') posCounts[k]++;
          if (rh === '1' && r.dataset.lcsFoil) tag(`ring ${k + 1}: the rhyme is stamped as a foil`);
          words.add(lower(w));
          const img = r.querySelector('img.ws-icon');
          if (!img) tag(`ring ${k + 1}: no picture`);
          else {
            if (!img.complete || img.naturalWidth === 0) tag(`ring ${k + 1}: picture broken`);
            if (img.getAttribute('alt')) tag(`ring ${k + 1}: picture carries alt text`);
            const dir = decodeURIComponent(img.src).split('/').slice(-2, -1)[0] || '';
            if (BW.test(dir)) tag(`ring ${k + 1}: picture from a B&W directory "${dir}"`);
            const b = img.getBoundingClientRect();
            if (Math.min(b.width, b.height) < cfg.minIcon - 0.6) tag(`ring ${k + 1}: picture ${Math.round(Math.min(b.width, b.height))} px < floor ${cfg.minIcon}`);
          }
        });
        // the non-rhyming rings come from distinct classes ('' = a class-less foil, unique by construction)
        const others = rings.filter((r) => r.dataset.lcsRhyme === '0').map((r) => r.dataset.lcsClass);
        const named = others.filter((c) => c !== '');
        if (new Set(named).size !== named.length) tag(`two distractors share a class (${others.join(',')}) — they read as a pair`);
        const foils = rings.filter((r) => r.dataset.lcsFoil === '1');
        if (cfg.nearMiss ? foils.length !== 1 : foils.length !== 0) tag(`${foils.length} near-miss foils (nearMiss ${cfg.nearMiss ? 'on' : 'off'})`);
        // the anchor picture
        const aimg = st.querySelector('[data-lcs-anchor-tile] img.ws-icon');
        if (!aimg) tag('no anchor picture');
        else {
          if (!aimg.complete || aimg.naturalWidth === 0) tag('anchor picture broken');
          const dir = decodeURIComponent(aimg.src).split('/').slice(-2, -1)[0] || '';
          if (BW.test(dir)) tag(`anchor picture from a B&W directory "${dir}"`);
          const b = aimg.getBoundingClientRect();
          if (Math.min(b.width, b.height) < cfg.minIcon - 0.6) tag(`anchor picture ${Math.round(Math.min(b.width, b.height))} px < floor ${cfg.minIcon}`);
        }
        if (!st.querySelector('[data-lcs-rhyme-mark]')) tag('no sound mark');
        // one lane, empty (d1: exactly the starter glyph = the first glyph of the rhyming word)
        const lanes = st.querySelectorAll('[data-lcs-prim="writing-row"]');
        if (lanes.length !== 1) tag(`${lanes.length} writing rows`);
        else {
          const lane = lanes[0];
          const texts = [...lane.querySelectorAll('text, path')];
          const starters = texts.filter((t) => t.hasAttribute('data-lcs-starter'));
          if (texts.length !== starters.length) tag('the writing row is not empty');
          if (cfg.starter) {
            const partner = rings.find((r) => r.dataset.lcsRhyme === '1');
            const want = partner ? [...partner.dataset.lcsWord][0] : '';
            if (starters.length !== 1) tag(`${starters.length} starter glyphs (want 1)`);
            else if (starters[0].textContent !== want) tag(`starter "${starters[0].textContent}" ≠ the first glyph of "${partner && partner.dataset.lcsWord}"`);
            else if ([...starters[0].textContent].length !== 1) tag('starter is more than one glyph');
          } else if (starters.length) tag('a starter glyph on a no-starter page');
          const lr = lane.getBoundingClientRect();
          if (lr.width > cfg.laneW + 0.6) tag(`lane ${Math.round(lr.width)} px > ${cfg.laneW}`);
          if (+lane.getAttribute('height') !== cfg.laneH) tag(`lane ${lane.getAttribute('height')} px high ≠ ${cfg.laneH}`);
        }
        // everything inside the card's content box (.ws-card is overflow:hidden — a clipped row passes every lint)
        const cr = card.getBoundingClientRect();
        const inner = { left: cr.left + 14, right: cr.right - 14, top: cr.top + 14, bottom: cr.bottom - 14 };
        st.querySelectorAll('[data-lcs-slot], [data-lcs-choice], [data-lcs-anchor-tile], svg').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (r.left < inner.left - 0.6 || r.right > inner.right + 0.6 || r.top < inner.top - 0.6 || r.bottom > inner.bottom + 0.6) {
            tag(`<${el.tagName.toLowerCase()} ${el.dataset.lcsSlot || el.dataset.lcsChoice || ''}> outside the card box (${Math.round(r.left)}..${Math.round(r.right)} × ${Math.round(r.top)}..${Math.round(r.bottom)} vs ${Math.round(inner.left)}..${Math.round(inner.right)} × ${Math.round(inner.top)}..${Math.round(inner.bottom)})`);
          }
        });
        // the badge never under the anchor's ink
        const badge = card.querySelector('.ws-card-badge');
        const at = st.querySelector('[data-lcs-anchor-tile]');
        if (badge && at) {
          const b = badge.getBoundingClientRect(), a = at.getBoundingClientRect();
          if (a.left < b.right - 0.6 && a.top < b.bottom - 0.6) tag('anchor tile under the card badge');
        }
      });
      if (cards.length >= cfg.choices) {
        posCounts.forEach((n, k) => { if (n < 1 || n > cfg.posMax) fails.push(`rhyme position ${k + 1} used ${n} times (want 1..${cfg.posMax})`); });
      }
      // no text node on the page equals a stamped word (case-folded, whole word)
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const t = lower(node.textContent.trim());
        if (t && words.has(t)) fails.push(`the word "${t}" is printed on the page`);
      }
      return fails;

      /* ------------------------------------------------------------ the faces (design §3) */
      function verifyFace(root, mode, lang, BW) {
        const fails = [];
        const lower = (s) => String(s).toLocaleLowerCase(lang);
        const minIcon = +root.dataset.lcsMinIcon;
        const band = root.dataset.lcsBand;
        const glyphFloor = band === 'K' ? 40 : 26;
        const foot = document.querySelector('.ws-foot').getBoundingClientRect().top;
        const body = document.querySelector('[data-lcs-body]').getBoundingClientRect();
        const rect = (el) => el.getBoundingClientRect();
        const inside = (r, box, pad, tag, what) => {
          if (r.width === 0 || r.height === 0) return;
          if (r.left < box.left + pad - 0.6 || r.right > box.right - pad + 0.6 || r.top < box.top + pad - 0.6 || r.bottom > box.bottom - pad + 0.6) tag(`${what} outside its box (${Math.round(r.left)}..${Math.round(r.right)} × ${Math.round(r.top)}..${Math.round(r.bottom)} vs ${Math.round(box.left + pad)}..${Math.round(box.right - pad)} × ${Math.round(box.top + pad)}..${Math.round(box.bottom - pad)})`);
        };
        const picOk = (img, tag, what) => {
          if (!img) { tag(`${what}: no picture`); return; }
          if (!img.complete || img.naturalWidth === 0) tag(`${what}: picture broken`);
          if (img.getAttribute('alt')) tag(`${what}: picture carries alt text`);
          const dir = decodeURIComponent(img.src).split('/').slice(-2, -1)[0] || '';
          if (BW.test(dir)) tag(`${what}: picture from a B&W directory "${dir}"`);
          const b = rect(img);
          if (Math.min(b.width, b.height) < minIcon - 0.6) tag(`${what}: picture ${Math.round(Math.min(b.width, b.height))} px < floor ${minIcon}`);
        };
        const laneEmpty = (lane, tag, what, laneW, laneH) => {
          if (!lane) { tag(`${what}: no writing row`); return; }
          if (lane.querySelector('text, path')) tag(`${what}: the writing row is not empty`);
          const r = rect(lane);
          if (laneW && r.width > laneW + 0.6) tag(`${what}: lane ${Math.round(r.width)} px > ${laneW}`);
          if (laneH && +lane.getAttribute('height') !== laneH) tag(`${what}: lane ${lane.getAttribute('height')} px high ≠ ${laneH}`);
          if (r.bottom > foot + 0.6) tag(`${what}: lane reaches into the footer band`);
        };
        const textNodes = (el) => { const out = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t) out.push(t); } return out; };
        const wordIn = (word, text) => new RegExp('(?<!\\p{L})' + String(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\p{L})', 'u').test(text);
        const seen = new Map();
        const once = (key, where, tag) => { if (seen.has(key)) tag(`"${key}" already on the page (${seen.get(key)})`); seen.set(key, where); };
        if (root.dataset.lcsRows !== undefined && mode !== 'couplet') fails.push('a face root carries the base rows stamp');

        if (mode === 'judge') {
          const want = +root.dataset.lcsCards, wantYes = +root.dataset.lcsYes, chipPx = +root.dataset.lcsChipPx;
          const cards = [...root.querySelectorAll('.ws-card')];
          if (cards.length !== want) fails.push(`${cards.length} cards ≠ stamp ${want}`);
          if (want < 4 || want > 8) fails.push(`${want} cards outside K 4..8`);
          if (band !== 'K') fails.push(`judge band "${band}" is not K`);
          const verdicts = [];
          const words = new Set();
          cards.forEach((card, i) => {
            const tag = (m) => fails.push(`card ${i + 1}: ${m}`);
            const st = card.querySelector('.ws-card-stage[data-ws-content][data-lcs-pair]');
            if (!st) { tag('no stamped pair stage'); return; }
            const a = st.dataset.lcsA, b = st.dataset.lcsB, ca = st.dataset.lcsClassA, cb = st.dataset.lcsClassB, rh = st.dataset.lcsRhyme;
            if (!a || !b || !ca || !cb) tag('vocab / class stamps missing');
            if (a === b) tag('the two pictures are one word');
            if (rh !== '1' && rh !== '0') tag(`rhyme stamp "${rh}"`);
            if ((ca === cb) !== (rh === '1')) tag(`classes ${ca === cb ? '===' : '!=='} but rhyme="${rh}" (${a}/${b})`);
            once(a, 'card ' + (i + 1), tag); once(b, 'card ' + (i + 1), tag);
            words.add(lower(st.dataset.lcsWordA)); words.add(lower(st.dataset.lcsWordB));
            verdicts.push(rh === '1');
            const imgs = [...st.querySelectorAll('[data-lcs-slot="pair"] img.ws-icon')];
            if (imgs.length !== 2) tag(`${imgs.length} pictures ≠ 2`);
            imgs.forEach((img, k) => picOk(img, tag, 'picture ' + (k + 1)));
            if (!st.querySelector('[data-lcs-rhyme-mark]')) tag('no sound mark');
            const chips = [...st.querySelectorAll('[data-lcs-chip]')];
            const kinds = chips.map((c) => c.dataset.lcsChip).sort().join(',');
            if (kinds !== 'no,yes') tag(`chips [${kinds}] ≠ yes + no`);
            chips.forEach((c) => {
              const say = c.querySelector('[data-lcs-markword]');   // a Danish page writes ja / nej in the chip (2026-12-29)
              if (say) {
                if (say.dataset.lcsMarkword !== c.dataset.lcsChip || c.textContent.trim() !== (c.dataset.lcsChip === 'yes' ? 'ja' : 'nej')) tag(`chip "${c.dataset.lcsChip}" says "${c.textContent.trim()}"`);
                const rs = rect(c); if (Math.min(rs.width, rs.height) < chipPx - 0.6) tag(`chip ${Math.round(Math.min(rs.width, rs.height))} px < ${chipPx}`);
                return;
              }
              if (c.textContent.trim()) tag(`chip "${c.dataset.lcsChip}" carries text "${c.textContent.trim()}"`);
              if (!c.querySelector('svg path')) tag(`chip "${c.dataset.lcsChip}" has no mark`);
              const r = rect(c);
              if (Math.min(r.width, r.height) < chipPx - 0.6) tag(`chip ${Math.round(Math.min(r.width, r.height))} px < ${chipPx}`);
              const stroke = (c.querySelector('svg path').getAttribute('stroke') || '').toUpperCase();
              if (stroke !== '#146B5E') tag(`chip "${c.dataset.lcsChip}" mark is ${stroke}, not teal (a coloured verdict)`);
            });
            const cr = rect(card);
            st.querySelectorAll('[data-lcs-slot], [data-lcs-chip]').forEach((el) => inside(rect(el), cr, 14, tag, '<' + (el.dataset.lcsSlot || el.dataset.lcsChip) + '>'));
            if (cr.bottom > foot + 0.6) tag('card reaches into the footer band');
            const badge = card.querySelector('.ws-card-badge');
            const pair = st.querySelector('[data-lcs-slot="pair"]');
            if (badge && pair) { const bb = rect(badge), pr = rect(pair); if (pr.left < bb.right - 0.6 && pr.top < bb.bottom - 0.6) tag('pictures under the card badge'); }
          });
          const yes = verdicts.filter(Boolean).length;
          if (yes !== wantYes) fails.push(`${yes} rhyming cards ≠ stamp ${wantYes}`);
          if (cards.length && (yes < 2 || cards.length - yes < 2)) fails.push(`${yes} yes / ${cards.length - yes} no — one verdict is (nearly) constant`);
          const cols = [new Set(), new Set()];
          verdicts.forEach((v, i) => cols[i % 2].add(v));
          if (!(cols[0].has(true) && cols[1].has(true))) fails.push('the rhyming pairs sit in one column');
          let run = 1;
          for (let i = 1; i < verdicts.length; i++) { run = verdicts[i] === verdicts[i - 1] ? run + 1 : 1; if (run >= 4) { fails.push('four equal verdicts in a row'); break; } }
          for (const t of textNodes(root)) if (words.has(lower(t))) fails.push(`the word "${t}" is printed on the page`);
          return fails;
        }

        if (mode === 'sort') {
          const wantBins = +root.dataset.lcsBins, per = +root.dataset.lcsPerBin, laneW = +root.dataset.lcsLaneW, laneH = +root.dataset.lcsLaneH, glyphH = +root.dataset.lcsGlyphH;
          if (glyphH < glyphFloor) fails.push(`glyphH ${glyphH} < the ${band} floor ${glyphFloor}`);
          const bank = root.querySelector('[data-lcs-numbered-bank]');
          const items = bank ? [...bank.querySelectorAll('[data-lcs-bank-index]')] : [];
          const bins = [...root.querySelectorAll('.ws-lane[data-ws-content][data-lcs-bin]')];
          if (bins.length !== wantBins) fails.push(`${bins.length} bins ≠ stamp ${wantBins}`);
          if (!bank) fails.push('no picture bank');
          const wantExtra = +(root.dataset.lcsExtras || 0);
          if (items.length !== wantBins * per + wantExtra) fails.push(`${items.length} bank pictures ≠ ${wantBins} × ${per}${wantExtra ? ' + ' + wantExtra : ''}`);
          const extraItems = items.filter((it) => it.dataset.lcsExtra === '1');
          if (extraItems.length !== wantExtra) fails.push(`${extraItems.length} pictures that fit no bin ≠ stamp ${wantExtra}`);
          const binCls = bins.map((b) => b.dataset.lcsClass);
          if (new Set(binCls).size !== binCls.length) fails.push(`two bins share a class (${binCls.join(',')})`);
          const words = new Set();
          const heads = new Set();
          bins.forEach((bin, i) => {
            const tag = (m) => fails.push(`bin ${i + 1}: ${m}`);
            if (!bin.dataset.lcsClass || !bin.dataset.lcsAnchor) tag('class / anchor stamp missing');
            once(bin.dataset.lcsAnchor, 'bin ' + (i + 1), tag); heads.add(bin.dataset.lcsAnchor);
            words.add(lower(bin.dataset.lcsAnchorWord || ''));
            picOk(bin.querySelector('[data-lcs-slot="head"] img.ws-icon'), tag, 'head');
            const lanes = [...bin.querySelectorAll('[data-lcs-prim="writing-row"]')];
            if (lanes.length !== per) tag(`${lanes.length} writing rows ≠ ${per}`);
            lanes.forEach((l, k) => laneEmpty(l, tag, 'lane ' + (k + 1), laneW, laneH));
            const br = rect(bin);
            bin.querySelectorAll('[data-lcs-slot="head"], [data-lcs-prim="writing-row"]').forEach((el) => inside(rect(el), br, 4, tag, '<' + (el.dataset.lcsSlot || 'lane') + '>'));
            if (br.bottom > foot + 0.6) tag('bin reaches into the footer band');
            if (br.left < body.left - 0.6 || br.right > body.right + 0.6) tag('bin outside the body column');
            const mine = items.filter((it) => it.dataset.lcsClass === bin.dataset.lcsClass);
            if (mine.length !== per) tag(`${mine.length} bank pictures of class "${bin.dataset.lcsClass}" ≠ ${per}`);
          });
          items.forEach((it, i) => {
            const tag = (m) => fails.push(`bank ${i + 1}: ${m}`);
            if (+it.dataset.lcsBankIndex !== i + 1) tag(`index ${it.dataset.lcsBankIndex} ≠ ${i + 1}`);
            if (!it.dataset.lcsVocab || !it.dataset.lcsClass || !it.dataset.lcsWord) tag('vocab / class / word stamp missing');
            if (it.dataset.lcsExtra === '1') { if (binCls.includes(it.dataset.lcsClass)) tag(`"${it.dataset.lcsVocab}" is stamped as fitting no bin but its class "${it.dataset.lcsClass}" is a bin's`); }
            else if (!binCls.includes(it.dataset.lcsClass)) tag(`class "${it.dataset.lcsClass}" is no bin's class`);
            if (heads.has(it.dataset.lcsVocab)) tag(`"${it.dataset.lcsVocab}" is also a bin head`);
            once(it.dataset.lcsVocab, 'bank ' + (i + 1), tag);
            words.add(lower(it.dataset.lcsWord));
            picOk(it.querySelector('img.ws-icon'), tag, 'picture');
            if (i > 0 && items[i - 1].dataset.lcsClass === it.dataset.lcsClass) tag(`adjacent to a picture of the same class "${it.dataset.lcsClass}"`);
            inside(rect(it), rect(bank), 2, tag, 'bank item');
          });
          for (const t of textNodes(root)) if (words.has(lower(t))) fails.push(`the word "${t}" is printed on the page`);
          return fails;
        }

        if (mode === 'couplet') {
          const want = +root.dataset.lcsRows, laneW = +root.dataset.lcsLaneW, laneH = +root.dataset.lcsLaneH, glyphH = +root.dataset.lcsGlyphH, fontPx = +root.dataset.lcsFontPx, textW = +root.dataset.lcsTextW, cueFree = +root.dataset.lcsCueFree;
          if (glyphH < 26) fails.push(`glyphH ${glyphH} < 26`);
          if (fontPx < 16) fails.push(`verse font ${fontPx} < 16`);
          const rows = [...root.querySelectorAll('.ws-lane[data-ws-content][data-lcs-couplet]')];
          if (rows.length !== want) fails.push(`${rows.length} couplets ≠ stamp ${want}`);
          if (rows.filter((r) => r.dataset.lcsCueFree).length !== cueFree) fails.push('cue-free count ≠ stamp');
          const answers = new Set(), partners = new Set();
          rows.forEach((row, i) => {
            const tag = (m) => fails.push(`couplet ${i + 1}: ${m}`);
            const ans = row.dataset.lcsAnswerWord, key = row.dataset.lcsAnswer, rw = row.dataset.lcsRhymeWith;
            if (!ans || !key || !row.dataset.lcsClass || !rw) tag('answer / class / rhyme-with stamp missing');
            if (answers.has(key)) tag(`answer "${key}" repeats`); answers.add(key);
            if (partners.has(lower(rw))) tag(`partner "${rw}" repeats`); partners.add(lower(rw));
            const v1 = row.querySelector('[data-lcs-verse="1"]'), v2 = row.querySelector('[data-lcs-verse="2"]');
            if (!v1 || !v2) { tag('two verse lines required'); return; }
            const t1 = lower(v1.textContent.trim()), t2 = lower(v2.textContent.trim());
            if (!t1) tag('line 1 is empty');
            if (!wordIn(lower(rw), t1)) tag(`line 1 "${t1}" does not end in / carry the partner "${rw}"`);
            if (wordIn(lower(ans), t1) || wordIn(lower(ans), t2)) tag(`the answer "${ans}" is printed in the verse`);
            if (t1.includes('___') || t2.includes('___')) tag('a literal ___ is printed (the blank is a writing row)');
            const lanes = [...row.querySelectorAll('[data-lcs-prim="writing-row"]')];
            if (lanes.length !== 1) tag(`${lanes.length} writing rows ≠ 1`);
            lanes.forEach((l) => laneEmpty(l, tag, 'lane', laneW, laneH));
            if (lanes[0] && !v2.contains(lanes[0])) tag('the writing row is not inside line 2');
            [v1, v2].forEach((v, k) => {
              const spans = [...v.querySelectorAll('[data-lcs-verse-text]')];
              spans.forEach((sp) => { const fs = parseFloat(getComputedStyle(sp).fontSize); if (fs < fontPx - 0.6) tag(`line ${k + 1} text ${fs} px < ${fontPx}`); });
              const col = rect(row.querySelector('[data-lcs-slot="text"]'));
              const ink = spans.length ? Math.max(...spans.map((s) => rect(s).right)) - Math.min(...spans.map((s) => rect(s).left)) : 0;
              const inkRight = spans.length ? Math.max(...spans.map((s) => rect(s).right)) : 0;
              if (k === 1 && lanes[0]) { const lr = rect(lanes[0]); if (lr.right > col.right + 0.6) tag('line 2 lane runs past the text column'); }
              if (inkRight > col.right + 0.6) tag(`line ${k + 1} spans ${Math.round(ink)} px of ink past the ${Math.round(col.width)} px column`);
              if (inkRight > body.right + 0.6) tag(`line ${k + 1} runs past the body column`);
              if (spans.length && Math.max(...spans.map((s) => rect(s).height - parseFloat(getComputedStyle(s).paddingBottom))) > fontPx + 6 + 4) tag(`line ${k + 1} wraps`);
            });
            // the line-2 text sits on the lane's base line (the child continues the sentence on the same line)
            if (lanes[0]) {
              const lr = rect(lanes[0]);
              const base = lr.top + Math.max(...[...lanes[0].querySelectorAll('line')].map((l) => +l.getAttribute('y1')));
              [...v2.querySelectorAll('[data-lcs-verse-text]')].forEach((sp) => {
                const probe = document.createElement('span'); probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
                sp.appendChild(probe); const bl = rect(probe).top; probe.remove();
                if (Math.abs(bl - base) > 1.5) tag(`line 2 text baseline ${Math.round(bl)} is ${Math.round(bl - base)} px off the lane's base line ${Math.round(base)}`);
              });
            }
            if (!row.dataset.lcsCueFree) picOk(row.querySelector('[data-lcs-slot="cue"] img.ws-icon'), tag, 'cue');
            else if (row.querySelector('[data-lcs-slot="cue"] img')) tag('a cue-free row carries a picture');
            const rr = rect(row);
            row.querySelectorAll('[data-lcs-slot], [data-lcs-verse]').forEach((el) => inside(rect(el), rr, 4, tag, '<' + (el.dataset.lcsSlot || 'verse') + '>'));
            if (rr.bottom > foot + 0.6) tag('row reaches into the footer band');
            if (rr.left < body.left - 0.6 || rr.right > body.right + 0.6) tag('row outside the body column');
          });
          // Level Set levels: the words to choose from (level 1, under each verse) and the page's word box (level 3)
          // are the ONLY places an answer may be printed
          const allowed = [...root.querySelectorAll('[data-lcs-choices], [data-lcs-bank-banner]')];
          const outside = (el) => { const out = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && !allowed.some((a) => a.contains(n))) out.push(t); } return out; };
          for (const row of rows) for (const t of outside(root)) if (wordIn(lower(row.dataset.lcsAnswerWord), lower(t))) { fails.push(`the answer "${row.dataset.lcsAnswerWord}" is printed on the page`); break; }
          const wantChoices = +(root.dataset.lcsWordChoices || 0);
          rows.forEach((row, i) => {
            const tag = (m) => fails.push(`couplet ${i + 1}: ${m}`);
            const box = row.querySelector('[data-lcs-choices]');
            if (!wantChoices) { if (box) tag('word choices on a page without them'); return; }
            const pills = box ? [...box.querySelectorAll('[data-lcs-choice-word]')] : [];
            if (pills.length !== wantChoices) tag(`${pills.length} word choices ≠ ${wantChoices}`);
            const right = pills.filter((p) => p.dataset.lcsCorrectChoice === '1');
            if (right.length !== 1 || right[0].dataset.lcsChoiceWord !== row.dataset.lcsAnswerWord) tag('the choices do not hold the answer exactly once');
            pills.forEach((p) => { if (p.textContent.trim() !== p.dataset.lcsChoiceWord) tag(`choice prints "${p.textContent.trim()}"`); inside(rect(p), rect(row), 4, tag, 'choice'); });
            if (box && rect(box).right > rect(row.querySelector('[data-lcs-slot="text"]')).right + 0.6) tag('the choices run past the text column');
          });
          const wantBox = +(root.dataset.lcsPageBank || 0);
          const banner = root.querySelector('[data-lcs-bank-banner]');
          if (wantBox) {
            const words = banner ? [...banner.querySelectorAll('[data-lcs-bank-word]')].map((p) => p.dataset.lcsBankWord) : [];
            if (words.length !== wantBox) fails.push(`word box of ${words.length} ≠ stamp ${wantBox}`);
            if (new Set(words.map(lower)).size !== words.length) fails.push('a word twice in the word box');
            for (const row of rows) if (words.filter((w) => w === row.dataset.lcsAnswerWord).length !== 1) fails.push(`the answer "${row.dataset.lcsAnswerWord}" is not in the word box exactly once`);
            if (banner) { const tops = new Set([...banner.querySelectorAll('[data-lcs-bank-word]')].map((p) => Math.round(rect(p).top))); if (tops.size > 2) fails.push(`the word box wraps to ${tops.size} rows`); }
          } else if (banner) fails.push('a word box on a page without one');
          return fails;
        }

        if (mode === 'string') {
          const wantA = +root.dataset.lcsAnchors, per = +root.dataset.lcsPer, wantF = +root.dataset.lcsFoils, laneW = +root.dataset.lcsLaneW, laneH = +root.dataset.lcsLaneH, glyphH = +root.dataset.lcsGlyphH, bankSize = +root.dataset.lcsBankSize;
          if (glyphH < glyphFloor) fails.push(`glyphH ${glyphH} < the ${band} floor ${glyphFloor}`);
          const bank = root.querySelector('[data-lcs-bank-banner]');
          const pills = bank ? [...bank.querySelectorAll('[data-lcs-bank-word]')] : [];
          const rows = [...root.querySelectorAll('.ws-lane[data-ws-content][data-lcs-string]')];
          if (!bank) fails.push('no word bank');
          if (rows.length !== wantA) fails.push(`${rows.length} anchors ≠ stamp ${wantA}`);
          if (pills.length !== bankSize || bankSize !== wantA * per + wantF) fails.push(`bank of ${pills.length} ≠ ${wantA} × ${per} + ${wantF}`);
          if (root.dataset.lcsNoFoils === '1') { if (wantF !== 0) fails.push(`${wantF} foils on a page declared to have none`); }
          else if (wantF < 2) fails.push('fewer than 2 foils — nothing to reject');
          const bankWords = pills.map((p) => lower(p.dataset.lcsBankWord));
          if (new Set(bankWords).size !== bankWords.length) fails.push('a bank word twice');
          pills.forEach((p, i) => {
            const tag = (m) => fails.push(`bank ${i + 1}: ${m}`);
            if (p.textContent.trim() !== p.dataset.lcsBankWord) tag(`prints "${p.textContent.trim()}" ≠ stamp "${p.dataset.lcsBankWord}"`);
            if (!p.dataset.lcsBank || !p.dataset.lcsClass || !['answer', 'foil'].includes(p.dataset.lcsRole)) tag('vocab / class / role stamp missing');
            const fs = parseFloat(getComputedStyle(p).fontSize);
            if (fs < 16) tag(`pill text ${fs} px < 16`);
            inside(rect(p), rect(bank), 2, tag, 'pill');
          });
          const tops = [...new Set(pills.map((p) => Math.round(rect(p).top)))];
          if (tops.length > 2) fails.push(`the bank wraps to ${tops.length} rows (max 2)`);
          const anchorCls = rows.map((r) => r.dataset.lcsClass);
          if (new Set(anchorCls).size !== anchorCls.length) fails.push(`two anchors share a class (${anchorCls.join(',')})`);
          const claimed = new Set();
          rows.forEach((row, i) => {
            const tag = (m) => fails.push(`anchor ${i + 1}: ${m}`);
            const key = row.dataset.lcsAnchor, cls = row.dataset.lcsClass, aw = row.dataset.lcsAnchorWord;
            if (!key || !cls || !aw) tag('anchor / class / word stamp missing');
            once(key, 'anchor ' + (i + 1), tag);
            const ans = (row.dataset.lcsAnswers || '').split('|').filter(Boolean);
            if (ans.length !== per) tag(`${ans.length} answers ≠ ${per}`);
            const idx = ans.map((w) => pills.findIndex((p) => p.dataset.lcsBankWord === w));
            ans.forEach((w, k) => {
              if (idx[k] < 0) { tag(`answer "${w}" is not in the bank`); return; }
              const p = pills[idx[k]];
              if (p.dataset.lcsClass !== cls) tag(`bank "${w}" class "${p.dataset.lcsClass}" ≠ the anchor's "${cls}"`);
              if (p.dataset.lcsRole !== 'answer') tag(`bank "${w}" is stamped "${p.dataset.lcsRole}"`);
              if (p.dataset.lcsBank === key) tag(`the anchor's own word "${w}" is in the bank`);
              claimed.add(idx[k]);
            });
            for (let a = 0; a < idx.length; a++) for (let b = a + 1; b < idx.length; b++) if (idx[a] >= 0 && idx[b] >= 0 && Math.abs(idx[a] - idx[b]) === 1) tag(`its answers "${ans[a]}" and "${ans[b]}" are adjacent in the bank`);
            if (bankWords.includes(lower(aw))) tag(`the anchor word "${aw}" is printed in the bank`);
            picOk(row.querySelector('[data-lcs-slot="anchor"] img.ws-icon'), tag, 'anchor');
            const lanes = [...row.querySelectorAll('[data-lcs-prim="writing-row"]')];
            if (lanes.length !== per) tag(`${lanes.length} writing rows ≠ ${per}`);
            lanes.forEach((l, k) => laneEmpty(l, tag, 'lane ' + (k + 1), laneW, laneH));
            const rr = rect(row);
            row.querySelectorAll('[data-lcs-slot], [data-lcs-prim="writing-row"]').forEach((el) => inside(rect(el), rr, 4, tag, '<' + (el.dataset.lcsSlot || 'lane') + '>'));
            if (rr.bottom > foot + 0.6) tag('row reaches into the footer band');
            if (rr.left < body.left - 0.6 || rr.right > body.right + 0.6) tag('row outside the body column');
          });
          pills.forEach((p, i) => {
            if (p.dataset.lcsRole === 'foil') {
              if (anchorCls.includes(p.dataset.lcsClass)) fails.push(`bank ${i + 1}: foil "${p.dataset.lcsBankWord}" is from an anchor's class "${p.dataset.lcsClass}" — it rhymes`);
              if (claimed.has(i)) fails.push(`bank ${i + 1}: "${p.dataset.lcsBankWord}" is both a foil and an answer`);
            } else if (!claimed.has(i)) fails.push(`bank ${i + 1}: "${p.dataset.lcsBankWord}" is stamped answer but no anchor claims it`);
          });
          const anchorWords = new Set(rows.map((r) => lower(r.dataset.lcsAnchorWord)));
          for (const t of textNodes(root)) { const lt = lower(t); if (anchorWords.has(lt)) fails.push(`the anchor word "${t}" is printed on the page`); else if (!/^\d+$/.test(lt) && !bankWords.includes(lt)) fails.push(`stray text "${t}" (not a bank word)`); }
          return fails;
        }

        if (mode === 'open') {
          const want = +root.dataset.lcsCards, lines = +root.dataset.lcsLines, laneW = +root.dataset.lcsLaneW, laneH = +root.dataset.lcsLaneH, glyphH = +root.dataset.lcsGlyphH, wordPx = +root.dataset.lcsWordPx;
          if (glyphH < 26) fails.push(`glyphH ${glyphH} < 26`);
          const cards = [...root.querySelectorAll('.ws-card')];
          if (cards.length !== want) fails.push(`${cards.length} cards ≠ stamp ${want}`);
          if (want < 4 || want > 12) fails.push(`${want} cards outside 4..12`);
          const clsSeen = new Set();
          cards.forEach((card, i) => {
            const tag = (m) => fails.push(`card ${i + 1}: ${m}`);
            const st = card.querySelector('.ws-card-stage[data-ws-content][data-lcs-open]');
            if (!st) { tag('no stamped stage'); return; }
            const key = st.dataset.lcsAnchor, cls = st.dataset.lcsClass, word = st.dataset.lcsWord;
            if (!key || !cls || !word) tag('anchor / class / word stamp missing');
            once(key, 'card ' + (i + 1), tag);
            if (clsSeen.has(cls)) tag(`class "${cls}" already on the page`); clsSeen.add(cls);
            if (root.dataset.lcsNoPic === '1') { if (st.querySelector('[data-lcs-slot="head"] img')) tag('a picture on a word-only page'); }
            else picOk(st.querySelector('[data-lcs-slot="head"] img.ws-icon'), tag, 'picture');
            const print = st.querySelector('[data-lcs-word-print]');
            if (!print) tag('the word is not printed');
            else {
              if (print.textContent.trim() !== word) tag(`prints "${print.textContent.trim()}" ≠ stamp "${word}"`);
              const fs = parseFloat(getComputedStyle(print).fontSize);
              if (fs < wordPx - 0.6) tag(`word ${fs} px < ${wordPx}`);
              if (rect(print).height > wordPx + 4 + 6) tag('the word wraps');
            }
            const texts = textNodes(st);
            if (texts.length !== 1 || texts[0] !== word) tag(`card text [${texts.join(' | ')}] ≠ the one printed word`);
            const lanes = [...st.querySelectorAll('[data-lcs-prim="writing-row"]')];
            if (lanes.length !== lines) tag(`${lanes.length} rulings ≠ ${lines}`);
            lanes.forEach((l, k) => laneEmpty(l, tag, 'ruling ' + (k + 1), laneW, laneH));
            const cr = rect(card);
            st.querySelectorAll('[data-lcs-slot], [data-lcs-prim="writing-row"]').forEach((el) => inside(rect(el), cr, 14, tag, '<' + (el.dataset.lcsSlot || 'ruling') + '>'));
            if (cr.bottom > foot + 0.6) tag('card reaches into the footer band');
            const badge = card.querySelector('.ws-card-badge'), head = st.querySelector('[data-lcs-slot="head"] img');
            if (badge && head) { const bb = rect(badge), hr = rect(head); if (hr.left < bb.right - 0.6 && hr.top < bb.bottom - 0.6) tag('picture under the card badge'); }
          });
          return fails;
        }
        return ['unknown face mode "' + mode + '"'];
      }
    });
  },
};
// live fix round 4 (2026-11-30, BRIEF-4 item 16): rhyming: the child says the word to hear the rhyme (K-352 keeps its own judgeRetired); a drawing the child names otherwise is never shown without its
// word (lib/ask-guard.js — a page that showed none keeps its draw)
// (live fix round 6, 2026-11-30, REVIEW-6: and never a drawing the rhyme lists name otherwise — data/literacy/named-otherwise.json,
// the K-221 / K-352 reviewers' list: the manta ray «rocka» a child reads as a fish cannot be rhymed with «docka»)
require('../../lib/ask-guard.js').guard(module.exports, ["G1-309","G1-343","G1-344","G1-345","G1-346"], { named: true, extra: (loc) => require('../../data/literacy/named-otherwise.json')[loc] || {} });
