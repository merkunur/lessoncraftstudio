/**
 * G1-353 — Question Words: Who, What, Where (nt10-D; family key
 * `question-words`; G1 in en; the national framework NAME + band elsewhere;
 * en L.K.1.d on the base). Design:
 * docs/worksheet-gen/b4-designs/G1-353-question-words.md §2/§5 (critic record
 * _work/G1-353-critic.md; build record _work/G1-353-build.md).
 *
 * "Seven portraits down the left, seven single lines each carrying one warm
 * highlight, twenty-eight identical white chips in seven neat rows." Seven
 * numbered cream lanes; each opens with the SUBJECT's portrait (56 px, the
 * pronouns bank's OPENED people), then ONE answer sentence (Nunito 800 18) in
 * which the asked constituent is highlighted (coralSoft bar + 3 px coral
 * underline, `markedSpan`), and under it the same four question-word chips in
 * the same order on every row (Who · What · Where · When). The child reads the
 * sentence, looks at the highlighted words and circles the chip that ASKS for
 * them: a name → Who, a thing → What, a place → Where, a clock time → When.
 * The answer is never printed.
 *
 * THEMELESS (design §1): things are the MECHANICAL pool — every objForms key
 * (bank('instructions', loc)) with a colour picture in one of the six
 * G1-308-opened themes (en 133); persons = the pronouns bank's 12 tagged names
 * + 32 portraits (read, never copied); places = the bank's 15 OPENED literals;
 * times = 6 o'clock literals. No unit axis.
 *
 * THE RULE THAT LOCKS THE TYPE (design §1): every item is a FRAME instance —
 * `{name}` FIRST + verb + exactly ONE complement slot of a declared kind
 * (thing | place | time | count) — so `who` is always the SUBJECT and the
 * complement decides the second kind. The composer chooses the row's `ask ∈
 * {who, kindAsk}`; the marked span = the substituted literal of the asked slot
 * (`count` → the number word ONLY); the answer is `chips.indexOf(ask)`,
 * re-derived from the stamps. The code substitutes and marks; it never
 * inflects, capitalises, strips or shortens a literal.
 *
 * RULED (critic #1): the picture is the SUBJECT's portrait on EVERY row, never
 * the marked constituent's own picture — a constituent picture gives every
 * row's kind away without reading (person → Who, clock → When: 7 of 7); a
 * portrait on every row is constant-kind and scores only the `who` rows
 * (2 of 7 = 0.29 <= 0.35, `pictureBot`, asserted by verify() and the gate).
 * ⚠ SUPERSEDED 2026-11-15 (the en / de / sv reviewers of the unit checks, two rounds): the portrait is an occupation
 * figure (a chef, a barber, a police officer) beside a sentence about a named CHILD — every reader took it as
 * contradicting the sentence. No row about a named child carries a picture any more, on any face (base, match's name
 * answers, fill, write); the deal still draws the persons (every page keeps its sentences). The ask face's scene names
 * nobody and keeps its person tile. qa/verify-b4-question-words.js still asserts the portraits and needs the same change.
 *
 * Difficulty is a CONFIG; every guard keys on the RESOLVED keys (never the
 * level index). resolveBase(d, bank):
 *   rows            6..12 (G1 window)
 *   chips           the page's chip kinds, a prefix-ordered subset of the fixed
 *                   who · what · where · when · howmany table (never shuffled)
 *   kinds           rows per ask (sum === rows; every key ∈ chips; each >= 1)
 *   picOf / picPx   'subject' (the portrait, base d2 / d3) | 'referent' (d1, the
 *                   unpublished scaffold: the marked constituent's own picture at
 *                   64 — a clock is refused at 64: round(64 x 0.115) = 7 px)
 *   maxChars        the FILLED sentence cap per row (a thing that overflows is
 *                   skipped, never squeezed); the strip guard: sum(chipW) +
 *                   12 x (n - 1) <= 531, chipW = the bank's MEASURED chipWidths
 *                   [label] else the estimate 24 + 12.4 x glyphs + 5, else the
 *                   page REFUSES that kind set
 *   chipPx / chipH / chipPad / rowMin / maxThings / botMax
 * build() reads ONLY data/b4/question-words.js (lib/b4-common.js bank) +
 * bank('pronouns') + bank('instructions').objForms (b3) + lib/b3-picture-index
 * candidates (pinned, deterministic) + fileUri + numberWord; never
 * image-vocabulary.js for any inflected form (the vocab is read ONLY for the
 * sv / da / no definite-clash exclusion, §5 rule 10), never pictureFor, never
 * SENTENCES frames, never approved-words.
 *
 * Chrome budget (design §2; the G1-352 gate MEASURED the README's "722" at 710
 * for a 3-line title + a 3-line instruction): row = max(56, 24 + 6 + 44) + 10
 * + 4 = 88; `repeat(7, minmax(88px, 1fr))` gap 8 = 664 <= 677 (a four-line fi
 * title) <= 710; slack opens inside the lanes.
 *
 * Answer hiding + stamps: root `[data-lcs-qw]` data-lcs-mode="base"
 * data-lcs-rows data-lcs-kinds data-lcs-botmax data-lcs-picof data-lcs-mixfloor;
 * lane `.ws-lane[data-ws-content][data-lcs-row]` data-lcs-frame data-lcs-kind
 * data-lcs-ask data-lcs-name data-lcs-slots (json of the filled literals);
 * `<p data-lcs-sentence>` with exactly one `<span data-lcs-mark>`; portrait
 * `img[data-lcs-pic="<theme>/<noun>"][data-lcs-pickind][data-lcs-depicted]`;
 * chips `[data-lcs-chip=<kind>][data-lcs-idx][data-lcs-label]` — no chip
 * carries a correct marker and all chips share one style string.
 *
 * PHASE 2 — the five faces (design §3; tools/b4var-rows/question-words.js;
 * record _work/G1-353-faces.md): ONE additive `mode` knob (`match` / `fill` /
 * `sort` / `write` / `ask`) dispatched in `_buildWith` BEFORE the base path
 * consumes the RNG (the base's default output stays byte-identical; the release
 * baseline proves it). Each face has its own resolver (guards on the CONFIG),
 * a builder over `dealFace` (the base deal with hooks: an explicit ask list,
 * the who-frame kinds, a per-row question filter, portraits at >= their minPx)
 * and a `VERIFY_FACE` branch keyed on data-lcs-mode with a SPARSE assertion:
 *   match  G1-373  5 questions left (no picture) + 5 deranged short answers right with their picture (portrait /
 *                  thing / place / 88 px clock / thing + count badge); items grow 100..120, bands <= 44 (the G1-368 rule)
 *   fill   G1-374  a 5-pill bank (deranged) + 6 lanes: the question with a UNIFORM gap box (gapW from the bank's
 *                  measured bankWidths) over the marked answer + portrait; the lanes stretch to the body bottom
 *   sort   G1-375  9 word tiles (3 names / 3 bare things / 3 place phrases under the 112 tile guard) on a two-row
 *                  shelf + 3 ruled bins Who? What? Where? in a FIXED 677 stack (bins 491, 8 lines at 55)
 *   write  G2-356  8 lane-less rows: portrait 48 + the marked answer over a 575 x 48 ruling; the canonical question
 *                  is a stamp only (need = glyphs x 18 + 16 <= 575); the rows stretch
 *   ask    G2-357  one four-tile scene (portrait · thing · place · 120 px clock) + six 72 px starter rulings
 *                  (Who What Where When Why How, the starter font from the measured metrics); open-ended
 */
'use strict';
const { bank: loadBank } = require('../../lib/b4-common.js');
const { QUESTION_WORDS } = require('../../data/b4/question-words.js');
const THING_TWINS = QUESTION_WORDS.THING_TWINS || [];
if (!THING_TWINS.length) throw new Error('G1-353: QUESTION_WORDS.THING_TWINS is empty — the global look-alike fence would be vacuous');
const { bank: loadB3 } = require('../../lib/b3-common.js');
const { fileUri, vocab, displayWord } = require('../../lib/b2-common.js');
const { candidates } = require('../../lib/b3-picture-index.js');
const { fillSlots, slotsIn } = require('../../lib/b3-instructions.js');
const { numberWord } = require('../../lib/number-words.js');
const { answerRow, qaMatch, questionFrame, qwBins, writeRow, writeRow2, askScene, starterLines } = require('../../templates/components-b4.js');
const { wordBank, rulingBlock } = require('../../templates/components-b2.js');

const KEY = 'question-words';
const QW_SCREEN = require('../../lib/question-words-screen.js');
/**
 * The bank of a NEW (Level Set) page: the published bank with the native panels' corrections — more excluded things
 * (a picture a child names otherwise), a frame re-worded (no "holder" = holds a bison), places a verb cannot take
 * (placeBan: frame id -> place keys), the sort tiles' thing form. Never read for the published page.
 */
function levelSetBank(b, loc) {
  let ls = {};
  try { ls = require('../../data/b4/question-words-levelset.json'); } catch (e) { return b; }
  const all = ls.all || {}, x = ls[loc] || {};
  const frames = b.frames.map((f) => (x.frames && x.frames[f.id] ? { ...f, ...x.frames[f.id], q: { ...f.q, ...(x.frames[f.id].q || {}) } } : f));
  return {
    ...b, frames, levelSet: true,
    excludeThings: [...(b.excludeThings || []), ...(all.excludeThings || []), ...(x.excludeThings || [])],
    // 2026-11-15: the bank's OWN placeBan stays (it was dropped here, so a new copy printed "Otto läser i bassängen" — reads
    // in the pool — and "Mia plays in bed", which the published page never does)
    placeBan: { ...(b.placeBan || {}), ...(all.placeBan || {}), ...(x.placeBan || {}) },
    ...(x.sortThingForm ? { sortThingForm: x.sortThingForm } : {}),
    ...(x.bins ? { bins: x.bins } : {}),
    ...(x.starters ? { starters: x.starters } : {}),
  };
}
/** The screen-version contract per page (tap-choice); the oracle re-derives every answer from the bank's frames. */
function interactiveFor(mode) {
  return {
    kind: 'tap-choice', item: '[data-lcs-item]', option: '[data-lcs-opt]',
    metaAttrs: ['data-lcs-sentence', 'data-lcs-mark', 'data-lcs-rest', 'data-lcs-question', 'data-lcs-tile'], instructionKey: mode, screenHeight: 3600,
    oracle: (items, l) => {
      const loc = (l || 'en').slice(0, 2);
      return QW_SCREEN.oracle(mode, items, loc, levelSetBank(loadBank(KEY, loc), loc), loadBank('pronouns', loc).names.map((n) => n.name));
    },
  };
}
const ID = 'G1-353';
// live fix round 8 (2026-12-01, REVIEW-9 ruling 3): a place whose drawing a child names otherwise in the language — printed or asked —
// is never dealt (the holiday cottage drawn as an ordinary house above «cabin»); skipped after the same shuffle
function placeRefused(p, loc) {
  if (!p || !p.pic || !p.pic.theme || !p.pic.noun) return false;
  let R4 = null; try { R4 = require('../../lib/picture-rules-r4.js'); } catch (e) { return false; }
  const L = String(loc || 'en').slice(0, 2), k = p.pic.theme + '/' + p.pic.noun;
  const e = (vocab()[p.key] ? p.key : null);
  return !!(R4.namedPic(p.pic.theme, p.pic.noun, L, e) || R4.askPics(L)[k]);
}
const MAX_TRIES = 400;
const KIND_ORDER = ['who', 'what', 'where', 'when', 'howmany'];             // the fixed chip order (design §1 table B)
const KIND_ASK = { thing: 'what', place: 'where', time: 'when', count: 'howmany' };
const ASK_KIND = { what: 'thing', where: 'place', when: 'time', howmany: 'count' };
const THING_SLOTS = ['thing', 'part', 'dat'];
const SENTENCE_COL = 531;                                                   // 639 - 30 - 10 - 56 - 12 (design §2)
const CHIP_GAP = 12;
const CLASH_LOCALES = new Set(['sv', 'da', 'no']);                          // §5 rule 10: `unique` IS the definite form
// 2026-11-15 (the sv reviewer of the unit checks: "Olle hittar tre färjor" — finds three ferries — makes no sense): the FIND
// frame (es / pt: "has") takes the small things a child finds or has — fruits and toys — never a vehicle or a zoo animal.
// Skipped at SELECTION (no draw of the RNG): only a row that had drawn such a thing changes.
const FIND_THEMES = new Set(['fruits', 'toys']);
const thingFits = (frame, th) => !(frame.id === 'find-count' && !FIND_THEMES.has(th.pic && th.pic.theme));
// … and the SLEEP frame takes an evening hour ("Eli sleeps at six / two o'clock" read oddly to the en reviewer): a sleep row
// whose drawn time is not seven, eight or nine swaps times with another time row of the page, else takes the first free
// evening time of the bank (no draw of the RNG). null = the row cannot be timed.
const SLEEP_HOURS = [7, 8, 9];
const timeFits = (frame, t) => !(frame.id === 'sleep-time' && !SLEEP_HOURS.includes(t.h));
function fitTimes(timeRows, times) {
  for (const r of timeRows) {
    if (timeFits(r.frame, r.time)) continue;
    const o = timeRows.find((x) => x !== r && timeFits(r.frame, x.time) && timeFits(x.frame, r.time));
    if (o) { const t = r.time; r.time = o.time; o.time = t; continue; }
    const free = times.find((t) => timeFits(r.frame, t) && !timeRows.some((x) => x.time.h === t.h));
    if (!free) return false;
    r.time = free;
  }
  return true;
}
const BW_MARKER = /(^|[\s_])(bw|sw|bn|nb|zw|sh|pb|mv|sv)$/i;

function nfd(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function glyphs(s) { return [...String(s || '')].length; }

/* ------------------------------------------------------------------ pure helpers (the gate imports them) ------------------------------------------------------------------ */

/** The chip's estimated width at Baloo 2 700 20 / pad 12 (design §2: the measured 10.5-13.6 px/glyph + the chrome). */
function chipEst(label) { return 24 + 12.4 * glyphs(label) + 5; }

/**
 * A chip's width for the strip guard: the bank's MEASURED `chipWidths[label]` (Baloo 2 700 20 / pad 12 through the real
 * render; the gate asserts every table entry within 3 px of the rendered chip) when the panel authored one, else the
 * design's estimate. DEVIATION (measured, _work/G1-353-build.md): the estimate alone REFUSES the fi / da five-chip strips
 * the design measured at 509 / 511 <= 531 (12.4 px/glyph over-reads "Kuinka monta" 152 → 178, "Hvor mange" 137 → 153).
 */
function chipW(bank, label) {
  const t = bank && bank.chipWidths;
  return t && typeof t[label] === 'number' && t[label] > 0 ? t[label] : chipEst(label);
}

/** The build guard on a chip strip: every chip on ONE row inside the 531 px sentence column. */
function stripFits(labels, bank, gap = CHIP_GAP) {
  return labels.reduce((s, l) => s + chipW(bank, l), 0) + gap * (labels.length - 1) <= SENTENCE_COL;
}

/** The slot name a frame uses for its thing ({thing} | {part} | {dat}), or null. */
function thingSlotOf(frame) { return slotsIn(frame.text).find((s) => THING_SLOTS.includes(s)) || null; }

/**
 * The slot values of a row context: `{name}` ← ctx.name.name; `{thing}` / `{part}` /
 * `{dat}` / `{pl}` ← ctx.thing.forms; `{place}` ← ctx.place.text; `{time}` ← ctx.time.text;
 * `{n}` ← numberWord(ctx.n, loc); `{name:ade}` ← ctx.nameAde (fi option). Only present values.
 */
function slotValues(ctx) {
  const v = {};
  if (ctx.name) v.name = ctx.name.name;
  if (ctx.thing && ctx.thing.forms) for (const k of ['thing', 'part', 'dat', 'pl']) if (typeof ctx.thing.forms[k === 'thing' ? 'unique' : k] === 'string') v[k] = ctx.thing.forms[k === 'thing' ? 'unique' : k];
  if (ctx.place) v.place = ctx.place.text;
  if (ctx.time) v.time = ctx.time.text;
  if (Number.isInteger(ctx.n)) v.n = numberWord(ctx.n, ctx.loc || 'en');
  return v;
}
function preAde(text, ctx) { return ctx.nameAde ? String(text).split('{name:ade}').join(ctx.nameAde) : String(text); }

/** The filled sentence of a frame (pure; throws on an unfilled slot). */
function fillFrame(frame, ctx) { return fillSlots(preAde(frame.text, ctx), slotValues(ctx)); }

/** The marked span for (frame, ask): the substituted literal of the asked slot; `count` → the number word ONLY. */
function markOf(frame, ask, ctx) {
  const v = slotValues(ctx);
  if (ask === 'who') return v.name;
  if (ask !== KIND_ASK[frame.kind]) throw new Error(`${ID}: ask "${ask}" is neither who nor the ${frame.kind} frame's own kind`);
  if (frame.kind === 'thing') { const s = thingSlotOf(frame); if (!s || !v[s]) throw new Error(`${ID}: frame ${frame.id} names no filled thing slot`); return v[s]; }
  if (frame.kind === 'place') return v.place;
  if (frame.kind === 'time') return v.time;
  if (frame.kind === 'count') return v.n;
  throw new Error(`${ID}: frame ${frame.id} kind "${frame.kind}"`);
}

/** The filled question literal of (frame, ask). */
function questionOf(frame, ask, ctx) {
  const q = frame.q && frame.q[ask];
  if (typeof q !== 'string') throw new Error(`${ID}: frame ${frame.id} has no q.${ask}`);
  return fillSlots(preAde(q, ctx), slotValues(ctx));
}

/** A question minus qPrefix minus its leading qwords[ask] literal (exact, case-sensitive); throws if it does not open with them. */
function gapOf(bank, q, ask) {
  const pre = bank.qPrefix || '', lit = bank.qwords[ask];
  if (!lit) throw new Error(`${ID}: no qwords.${ask}`);
  if (!q.startsWith(pre + lit)) throw new Error(`${ID}: the question "${q}" does not open with "${pre}${lit}"`);
  return q.slice(pre.length + lit.length).replace(/^\s+/, '');
}

/** The first colour candidate of a key in thingThemes order (deterministic; null when none). */
function pinThing(key, loc, bank) {
  const c = candidates(key, loc);
  for (const t of bank.thingThemes) { const hit = c.find((x) => x.theme === t); if (hit) return { theme: hit.theme, noun: hit.noun }; }
  return null;
}

/** sv / da / no: pool keys whose `unique` (the definite) equals another vocab key's singular / plural of the locale. */
function clashKeys(loc, objForms) {
  if (!CLASH_LOCALES.has(loc)) return new Set();
  const V = vocab();
  const out = new Set();
  for (const key of Object.keys(objForms)) {
    const u = nfd(objForms[key] && objForms[key].unique);
    if (!u) continue;
    for (const other of Object.keys(V)) {
      if (other === key) continue;
      const e = V[other] && V[other][loc];
      if (!e) continue;
      if (nfd(e[0]) === u || nfd(e[1]) === u) { out.add(key); break; }
    }
  }
  return out;
}

/**
 * The mechanical thing pool: objForms keys with a pinned colour picture in thingThemes, minus the clash keys +
 * excludeThings. Each entry carries the vocab GENDER CODE of the locale (a code, never an inflected form — the
 * pronouns-object precedent) so `genderFilter.count` (es / pt / it masculine plurals only) has something to read.
 */
function thingPool(loc, bank, objForms) {
  const clash = clashKeys(loc, objForms);
  const excl = new Set((bank.excludeThings || []).map(String));
  const V = vocab();
  const out = [];
  for (const key of Object.keys(objForms).sort()) {
    if (clash.has(key) || excl.has(key)) continue;
    const f = objForms[key];
    if (!f || typeof f.unique !== 'string' || !f.unique) continue;
    const pin = pinThing(key, loc, bank);
    if (!pin) continue;
    const e = V[key] && V[key][loc];
    out.push({ key, forms: f, pic: pin, gender: (Array.isArray(e) && typeof e[2] === 'string') ? e[2] : null });
  }
  return out;
}

/** The `pictureBot` of a resolved page: the share of rows whose picture kind alone predicts the ask. */
function pictureBot(rows) {
  const pred = { person: 'who', thing: 'what', place: 'where', clock: 'when' };
  if (!rows.length) return 0;
  return rows.filter((r) => pred[r.picKind] === r.ask).length / rows.length;
}

/** The resolved base config for (d, bank); guards run on the RESULT. Throws (a refusal) on a structural impossibility. */
function resolveBase(d, bank) {
  const cfg = {
    rows: d.rows, chips: (d.chips || []).slice(), kinds: { ...(d.kinds || {}) }, picOf: d.picOf || 'subject', picPx: d.picPx,
    maxChars: d.maxChars, chipPx: d.chipPx, chipH: d.chipH, chipPad: d.chipPad, rowMin: d.rowMin, maxThings: d.maxThings || 3, botMax: d.botMax == null ? 0.35 : d.botMax,
  };
  if (!Number.isInteger(cfg.rows) || cfg.rows < 6 || cfg.rows > 12) throw new Error(`${ID}: ${cfg.rows} rows outside the G1 window [6, 12]`);
  if (cfg.chips.length < 2 || cfg.chips.length > 5) throw new Error(`${ID}: ${cfg.chips.length} chips (2..5)`);
  const idx = cfg.chips.map((k) => KIND_ORDER.indexOf(k));
  if (idx.some((i) => i < 0) || idx.some((i, j) => j && i <= idx[j - 1])) throw new Error(`${ID}: chips "${cfg.chips.join(',')}" are not in the fixed order ${KIND_ORDER.join(' · ')}`);
  for (const k of cfg.chips) if (!bank.qwords || typeof bank.qwords[k] !== 'string' || !bank.qwords[k]) throw new Error(`${ID}: the bank has no qwords.${k} — REFUSED`);
  const sum = Object.values(cfg.kinds).reduce((s, x) => s + x, 0);
  if (sum !== cfg.rows) throw new Error(`${ID}: kinds sum ${sum} != rows ${cfg.rows}`);
  for (const [k, n] of Object.entries(cfg.kinds)) { if (!cfg.chips.includes(k)) throw new Error(`${ID}: kinds.${k} is not a chip of the page`); if (!Number.isInteger(n) || n < 1) throw new Error(`${ID}: kinds.${k} = ${n} (>= 1)`); }
  for (const k of cfg.chips) if (!cfg.kinds[k]) throw new Error(`${ID}: chip ${k} never appears as an ask`);
  if (!(cfg.picPx >= 44) || !(cfg.chipH >= 44)) throw new Error(`${ID}: picPx ${cfg.picPx} / chipH ${cfg.chipH} below the G1 element floor 44`);
  if (!(cfg.chipPx >= 18) || !(cfg.maxChars >= 20)) throw new Error(`${ID}: chipPx ${cfg.chipPx} / maxChars ${cfg.maxChars} out of range`);
  if (!['subject', 'referent'].includes(cfg.picOf)) throw new Error(`${ID}: picOf "${cfg.picOf}"`);
  if (cfg.picOf === 'referent') { for (const k of ['when', 'howmany']) if (cfg.kinds[k]) throw new Error(`${ID}: picOf 'referent' cannot draw a ${k} row (a clock at ${cfg.picPx} px is refused; a number has no picture) — REFUSED`); }
  const labels = cfg.chips.map((k) => bank.qwords[k]);
  if (!stripFits(labels, bank)) throw new Error(`${ID}: the chip strip ${labels.join(' | ')} does not fit ${SENTENCE_COL} px on one row — REFUSED`);
  cfg.labels = labels;
  cfg.mixFloor = Math.min(...Object.values(cfg.kinds));
  return cfg;
}

function portraitSrc(p) {
  if (BW_MARKER.test(p.pic.theme)) throw new Error(`${ID}: "${p.key}" pins a B&W theme "${p.pic.theme}" — refuse`);
  return fileUri(p.pic.theme, p.pic.noun);
}

/* ------------------------------------------------------------------ the composer ------------------------------------------------------------------ */

/**
 * The base deal, RNG order: the ask list (shuffled) → the frames (shuffled; distinct
 * ids; non-who rows take a frame of their kind, who rows a frame whose kind's ask is
 * on the page) → the names (distinct, drawn by index) → the portraits (matched to the
 * name's gender via `depicted`, no key twice) → the things (no key twice; a filled
 * sentence over maxChars skips to the next) → the places (distinct, one per twin
 * group) → the times (distinct) → the counts → the row order. null = no deal.
 */
function compose(rng, bank, cfg, loc, data) {
  const { pool, names, people, places, times } = data;
  const numbers = bank.numbers || [2, 3, 4, 5];
  const twinOf = new Map();
  // the ARTWORK look-alikes are global (QUESTION_WORDS.THING_TWINS), the locale's own `twins` are places
  [...THING_TWINS, ...(bank.twins || [])].forEach((g, i) => g.forEach((k) => twinOf.set(k, i)));
  for (let t = 0; t < MAX_TRIES; t++) {
    // 1. the ask list
    const asks = [];
    for (const k of cfg.chips) for (let i = 0; i < cfg.kinds[k]; i++) asks.push(k);
    const askOrder = rng.shuffle(asks);
    // 2. the frames — distinct ids
    const frames = rng.shuffle(bank.frames);
    const used = new Set();
    const rows = [];
    let ok = true;
    // deal the non-who asks FIRST (each needs a frame of ITS kind), then the who asks, which mark the
    // SUBJECT and may take any frame: an on-chip kind first, else a kind absent from the page (its own
    // constituent is unmarked, so it never leaks) — reviewer ruling 2026-09-21: a 3-chip d2 page has 6
    // on-chip frames for 7 rows and the who rows must not starve what/where.
    const dealOrder = [...askOrder.filter((a) => a !== 'who'), ...askOrder.filter((a) => a === 'who')];
    for (const ask of dealOrder) {
      const wantKind = ask === 'who' ? null : ASK_KIND[ask];
      const f = wantKind
        ? frames.find((x) => !used.has(x.id) && x.kind === wantKind)
        : (frames.find((x) => !used.has(x.id) && cfg.chips.includes(KIND_ASK[x.kind]))
           || frames.find((x) => !used.has(x.id) && !cfg.chips.includes(KIND_ASK[x.kind])));
      if (!f) { ok = false; break; }
      used.add(f.id);
      rows.push({ frame: f, kind: f.kind, ask });
    }
    if (!ok) continue;
    const thingRows = rows.filter((r) => r.kind === 'thing' || r.kind === 'count');
    if (thingRows.length > cfg.maxThings) continue;
    // 3. names — distinct, by index
    if (names.length < rows.length) return null;
    const nm = rng.sample(names, rows.length);
    rows.forEach((r, i) => { r.name = nm[i]; });
    // 4. portraits — matched to the name's gender, no key twice
    const byG = { m: rng.shuffle(people.filter((p) => p.depicted === 'm')), f: rng.shuffle(people.filter((p) => p.depicted === 'f')) };
    for (const r of rows) { const p = byG[r.name.gender] && byG[r.name.gender].pop(); if (!p) { ok = false; break; } r.person = p; }
    if (!ok) continue;
    // 5. things — no key twice; the filled sentence must fit maxChars (skip, never squeeze)
    const shuffledPool = rng.shuffle(pool);
    // ONE page-level look-alike set for things AND places (the groups are the artwork's, not a language's)
    const usedGroups = new Set();
    const usedThings = new Set();
    for (const r of thingRows) {
      const n = r.kind === 'count' ? rng.pick(numbers) : null;
      let hit = null;
      for (const th of shuffledPool) {
        if (usedThings.has(th.key)) continue;
        if (bank.avoidThings && bank.avoidThings.includes(th.key)) continue;   // a picture a child names otherwise (2026-09-29): skipped at SELECTION, so the pool's shuffle order - and every other page - stays as it was
        if (twinOf.has(th.key) && usedGroups.has(twinOf.get(th.key))) continue;   // one member per look-alike group per page
        if (bank.genderFilter && bank.genderFilter.count && r.kind === 'count' && th.gender !== bank.genderFilter.count) continue;   // a key without a code is refused for a count row
        if (!thingFits(r.frame, th)) continue;   // 2026-11-15: a find row takes a fruit or a toy
        const ctx = { name: r.name, thing: th, n, loc };
        let text;
        try { text = fillFrame(r.frame, ctx); } catch (e) { continue; }
        if (glyphs(text) > cfg.maxChars) continue;
        hit = { th, n, text };
        break;
      }
      if (!hit) { ok = false; break; }
      usedThings.add(hit.th.key); if (twinOf.has(hit.th.key)) usedGroups.add(twinOf.get(hit.th.key));
      r.thing = hit.th; r.n = hit.n;
    }
    if (!ok) continue;
    // 6. places — distinct, one per twin group
    const placeRows = rows.filter((r) => r.kind === 'place');
    const shuffledPlaces = rng.shuffle(places);
    const usedPlaces = new Set();
    for (const r of placeRows) {
      // placeBan (Level Set 2026-09-29, new pages only): a place the frame's verb cannot take ("reads in the pool")
      const p = shuffledPlaces.find((x) => !placeRefused(x, loc) && !usedPlaces.has(x.key) && !(twinOf.has(x.key) && usedGroups.has(twinOf.get(x.key))) && !(bank.placeBan && (bank.placeBan[r.frame.id] || []).includes(x.key)));
      if (!p) { ok = false; break; }
      usedPlaces.add(p.key); if (twinOf.has(p.key)) usedGroups.add(twinOf.get(p.key));
      r.place = p;
    }
    if (!ok) continue;
    // 7. times — distinct
    const timeRows = rows.filter((r) => r.kind === 'time');
    if (timeRows.length > times.length) return null;
    const tm = rng.sample(times, timeRows.length);
    timeRows.forEach((r, i) => { r.time = tm[i]; });
    if (!fitTimes(timeRows, times)) continue;   // 2026-11-15: a sleep row takes an evening hour
    // 8. fill + mark + cap
    for (const r of rows) {
      const ctx = { name: r.name, thing: r.thing, place: r.place, time: r.time, n: r.n, loc };
      try { r.text = fillFrame(r.frame, ctx); r.span = markOf(r.frame, r.ask, ctx); r.slots = slotValues(ctx); } catch (e) { ok = false; break; }
      if (glyphs(r.text) > cfg.maxChars) { ok = false; break; }
    }
    if (!ok) continue;
    // 9. the row order
    return rng.shuffle(rows);
  }
  return null;
}

/* ------------------------------------------------------------------ Phase 2: the five faces (design §3; tools/b4var-rows/question-words.js) ------------------------------------------------------------------ */

const FACES = ['match', 'fill', 'sort', 'write', 'ask'];
const GAP_MIN = 110, GAP_MAX = 220;      // the F2 gap box (design §3 F2)
const CLOCK_FLOOR = 74;                  // clock.js numerals round(size x 0.115) >= 9 (qa/lints.js:86)
const TILE_GUARD = 112, PX_PER_GLYPH_18 = 10.2;   // the F3 tile guard (design §3 F3): textW18(literal) <= 112, estimated at 10.2 px/glyph
const SHELF_INNER = 632;                 // the F3 shelf: .ws-card 660 - padding 24 - border 4
const TILE_CHROME = 28;                  // a .ws-tile--word: padding 24 + border 4 around its text
const TILE_MAX_W = TILE_GUARD + TILE_CHROME;   // the widest tile the guard admits (140)
const SHELF_TWO_ROWS = 122;              // MEASURED (the base gate's qwBins smoke): 2 rows of 44 px tiles at gap 10, padding 10, border 4
const SORT_HEAD = 40, SORT_GAP = 18, SORT_HEAD_GAP = 6;   // MEASURED: the .ws-pill head is 40 (not the design's 26); the shelf -> bins gap 18; head -> bin 6
const SORT_STACK = 677;                  // the F3 stack is FIXED at the fi four-line budget (SPARSE rule: the bins fill the page)
const LINE_GAP_MAX = 58;                 // K-288 gapY ceiling
const SCENE_GAP = 12;                    // F5: scene lane -> starters lane
const ASK_LANE_PAD = 24;                 // F5 starters lane: padding 10 x 2 + border 4
const HAND_PX = 18;                      // the pencil width per glyph on a 48/24 ruling (design §3 F4)
const PAGE_INNER = 675;                  // .ws-page inner width (the F4 rows are LANE-LESS, so they span the page, not a lane's 639)
const F4_GRID = 30 + 10 + 12;            // the writeRow grid gaps + badge; the ruling w = 675 - 52 - picPx (575 at 48)

function wordRe(w, flags = 'u') { return new RegExp('(?<!\\p{L})' + String(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\p{L})', flags); }
function hasWordCi(text, word) { return wordRe(nfd(word), 'iu').test(nfd(text)); }
function need(answer) { return glyphs(answer) * HAND_PX + 16; }
function tileEst(text) { return Math.round(glyphs(text) * PX_PER_GLYPH_18); }

/** A bank word's width at Nunito 800 18 for the F2 gap-box formula: the bank's MEASURED bankWidths[label], else the Baloo-20 chip proxy (chipW - 29). */
function bankW(bank, label) {
  const t = bank && bank.bankWidths;
  return t && typeof t[label] === 'number' && t[label] > 0 ? t[label] : chipW(bank, label) - 29;
}
/** The F2 gap box width: clamp(round(1.6 x widestBankWord18 + 24), gapMin, gapMax) — UNIFORM per page (a per-row width would leak the word length). */
function gapWidthOf(bank, kinds, gapMin = GAP_MIN, gapMax = GAP_MAX) {
  const widest = Math.max(...kinds.map((k) => bankW(bank, bank.qwords[k])));
  return Math.min(gapMax, Math.max(gapMin, Math.round(1.6 * widest + 24)));
}
/** The F3 tile text of a thing under the locale's ONE policy: 'bare' = displayWord of the vocab singular; 'unique' = objForms.unique. null = no form. */
function tileTextOf(th, loc, bank) {
  const policy = bank.sortThingForm || 'bare';
  if (policy === 'unique') return th.forms && typeof th.forms.unique === 'string' ? th.forms.unique : null;
  const V = vocab();
  const e = V[th.key] && V[th.key][loc];
  if (!Array.isArray(e) || typeof e[0] !== 'string' || !e[0]) return null;
  // 'nomArticle' (de, 2026-09-29 native audit): a standalone tile answering "Was?" is the NOMINATIVE with its article
  // ("der Roller"), never the accusative objForms.unique ("den Roller") and never a bare noun; no gender code = no tile
  if (policy === 'nomArticle') {
    const art = { m: 'der', f: 'die', n: 'das' }[e[2]];
    return art ? art + ' ' + displayWord(e[0], loc) : null;
  }
  return displayWord(e[0], loc);
}
/** Greedy flex-wrap over the estimated tile widths: the row count the shelf will take (the composer keeps it at 2). */
function shelfRowsEst(texts) {
  let rows = 1, x = 0;
  for (const t of texts) {
    const w = tileEst(t) + TILE_CHROME;
    if (x && x + 10 + w > SHELF_INNER) { rows++; x = w; } else x = x ? x + 10 + w : w;
  }
  return rows;
}
function derange(rng, n) {
  for (let t = 0; t < 200; t++) { const o = rng.shuffle([...Array(n).keys()]); if (o.every((x, i) => x !== i)) return o; }
  throw new Error(`${ID}: no derangement of ${n} found`);
}
function shuffleAway(rng, items, fixed) {
  for (let t = 0; t < 200; t++) { const o = rng.shuffle(items); if (o.join('|') !== fixed.join('|')) return o; }
  throw new Error(`${ID}: cannot shuffle ${items.length} items away from the fixed order`);
}
function askListOf(kinds, chips) {
  const asks = [];
  for (const k of chips) for (let i = 0; i < (kinds[k] || 0); i++) asks.push(k);
  return asks;
}
function kindsGuard(kinds, bank, label) {
  for (const [k, n] of Object.entries(kinds)) {
    if (!KIND_ORDER.includes(k)) throw new Error(`${ID} ${label}: kinds.${k} is not a question-word kind`);
    if (!Number.isInteger(n) || n < 1) throw new Error(`${ID} ${label}: kinds.${k} = ${n} (>= 1)`);
    if (!bank.qwords || typeof bank.qwords[k] !== 'string' || !bank.qwords[k]) throw new Error(`${ID} ${label}: the bank has no qwords.${k} — REFUSED`);
  }
}

/** F1 config: the match page (design §3 F1). */
function resolveMatch(d, bank) {
  if (d.whole) return resolveMatchWhole(d, bank);
  const cfg = { pairs: d.pairs, kinds: (d.kinds || []).slice(), picPx: d.picPx, itemH: d.itemH, itemMax: d.itemMax == null ? d.itemH + 20 : d.itemMax, leftW: d.leftW || 252, rightW: d.rightW || 248, fontPx: d.fontPx || 18, maxChars: d.maxChars, maxThings: d.maxThings || 4 };
  if (!Number.isInteger(cfg.pairs) || cfg.pairs < 3 || cfg.pairs > 7) throw new Error(`${ID} match: ${cfg.pairs} pairs (3..7)`);
  if (cfg.kinds.length !== cfg.pairs) throw new Error(`${ID} match: ${cfg.kinds.length} kinds for ${cfg.pairs} pairs (one question per kind)`);
  if (new Set(cfg.kinds).size !== cfg.kinds.length) throw new Error(`${ID} match: a kind twice (two questions of one kind would share their answer's shape)`);
  const idx = cfg.kinds.map((k) => KIND_ORDER.indexOf(k));
  if (idx.some((i) => i < 0)) throw new Error(`${ID} match: kinds "${cfg.kinds.join(',')}" outside ${KIND_ORDER.join(' · ')}`);
  for (const k of cfg.kinds) if (!bank.qwords || typeof bank.qwords[k] !== 'string' || !bank.qwords[k]) throw new Error(`${ID} match: the bank has no qwords.${k} — REFUSED`);
  if (!(cfg.picPx >= 44)) throw new Error(`${ID} match: picPx ${cfg.picPx} < 44`);
  if (cfg.kinds.includes('when') && !(cfg.picPx >= CLOCK_FLOOR)) throw new Error(`${ID} match: picPx ${cfg.picPx} < the clock floor ${CLOCK_FLOOR} (a when answer draws a clock)`);
  if (!(cfg.itemH >= 88) || !(cfg.itemH >= cfg.picPx + 12)) throw new Error(`${ID} match: itemH ${cfg.itemH} (>= 88 and >= picPx + 12)`);
  if (!(cfg.itemMax >= cfg.itemH) || cfg.itemMax > cfg.itemH + 44) throw new Error(`${ID} match: itemMax ${cfg.itemMax} outside [itemH, itemH + 44]`);
  // the SPARSE budget: at the fi four-line chrome (677) the items must fit; at the tallest en body the bands stay under 44
  if (cfg.pairs * cfg.itemH + 12 * (cfg.pairs - 1) + 12 > 677) throw new Error(`${ID} match: ${cfg.pairs} x ${cfg.itemH} does not fit the 677 chrome`);
  if (!(cfg.fontPx >= 16) || !(cfg.maxChars >= 20)) throw new Error(`${ID} match: fontPx ${cfg.fontPx} / maxChars ${cfg.maxChars}`);
  return cfg;
}
/**
 * F1 d3 (Level Set 2026-09-29): the WHOLE-SENTENCE match — questions left, whole answer sentences right, no pictures, and
 * at least `twins` name shared by two rows (so the name alone never finds the answer: the question word does).
 */
function resolveMatchWhole(d, bank) {
  const cfg = { whole: true, pairs: d.pairs, kinds: (d.kinds || []).slice(), twins: d.twins == null ? 1 : d.twins, itemH: d.itemH, itemMax: d.itemMax == null ? d.itemH + 20 : d.itemMax, leftW: d.leftW || 252, rightW: d.rightW || 248, fontPx: d.fontPx || 18, maxChars: d.maxChars, sentMax: d.sentMax || d.maxChars, maxThings: d.maxThings || 4 };
  if (!Number.isInteger(cfg.pairs) || cfg.pairs < 3 || cfg.pairs > 7) throw new Error(`${ID} match: ${cfg.pairs} pairs (3..7)`);
  if (cfg.kinds.length !== cfg.pairs) throw new Error(`${ID} match: ${cfg.kinds.length} kinds for ${cfg.pairs} pairs`);
  for (const k of cfg.kinds) if (!KIND_ORDER.includes(k) || !bank.qwords || !bank.qwords[k]) throw new Error(`${ID} match: kind "${k}" — REFUSED`);
  if (!Number.isInteger(cfg.twins) || cfg.twins < 1) throw new Error(`${ID} match: twins ${cfg.twins} (>= 1)`);
  if (!(cfg.itemH >= 88) || !(cfg.itemMax >= cfg.itemH) || cfg.itemMax > cfg.itemH + 44) throw new Error(`${ID} match: itemH ${cfg.itemH} / itemMax ${cfg.itemMax}`);
  if (cfg.pairs * cfg.itemH + 12 * (cfg.pairs - 1) + 12 > 677) throw new Error(`${ID} match: ${cfg.pairs} x ${cfg.itemH} does not fit the 677 chrome`);
  if (!(cfg.fontPx >= 16) || !(cfg.maxChars >= 20)) throw new Error(`${ID} match: fontPx ${cfg.fontPx} / maxChars ${cfg.maxChars}`);
  return cfg;
}
// twin rows share ONE name: two non-who rows whose questions tell them apart (never a thing and a count: "What does Mia see?")
const TWIN_OK = (a, b) => a !== b && !(new Set([a, b]).has('thing') && new Set([a, b]).has('count'));

/** F2 config: the fill page (design §3 F2). */
function resolveFill(d, bank) {
  const cfg = { bank: d.bank !== false, bankKinds: d.bankKinds || null, rows: d.rows, kinds: { ...(d.kinds || {}) }, picPx: d.picPx, gapH: d.gapH || 40, gapMin: d.gapMin || GAP_MIN, gapMax: d.gapMax || GAP_MAX, fontPx: d.fontPx || 18, maxRest: d.maxRest, maxChars: d.maxChars || 40, maxPerKind: d.maxPerKind || 2, maxThings: d.maxThings || 4, rowMin: d.rowMin || 84, rowGap: d.rowGap || 8 };
  if (!Number.isInteger(cfg.rows) || cfg.rows < 6 || cfg.rows > 12) throw new Error(`${ID} fill: ${cfg.rows} rows outside the G1 window [6, 12]`);
  kindsGuard(cfg.kinds, bank, 'fill');
  const sum = Object.values(cfg.kinds).reduce((s, x) => s + x, 0);
  if (sum > cfg.rows) throw new Error(`${ID} fill: kinds sum ${sum} > rows ${cfg.rows}`);
  cfg.chips = KIND_ORDER.filter((k) => bank.qwords && bank.qwords[k]);
  if (cfg.chips.length !== 5) throw new Error(`${ID} fill: the bank is the WHOLE qwords table (5), got ${cfg.chips.length} — REFUSED`);
  // bankKinds (Level Set 2026-09-29, the easier fill): a bank of the page's kinds only, in the fixed order (then deranged)
  if (cfg.bankKinds) {
    if (!cfg.bank) throw new Error(`${ID} fill: bankKinds on a bank-less page`);
    const idx = cfg.bankKinds.map((k) => KIND_ORDER.indexOf(k));
    if (cfg.bankKinds.length < 3 || idx.some((i) => i < 0) || idx.some((i, j) => j && i <= idx[j - 1])) throw new Error(`${ID} fill: bankKinds "${cfg.bankKinds.join(',')}" (>= 3, in the fixed order)`);
    cfg.chips = cfg.bankKinds.slice();
  }
  for (const k of Object.keys(cfg.kinds)) if (!cfg.chips.includes(k)) throw new Error(`${ID} fill: kinds.${k} is not a bank word`);
  if (!(cfg.picPx >= 44) || !(cfg.gapH >= 36)) throw new Error(`${ID} fill: picPx ${cfg.picPx} / gapH ${cfg.gapH} below the G1 floors`);
  if (!(cfg.gapMin >= GAP_MIN) || !(cfg.gapMax <= GAP_MAX) || cfg.gapMin > cfg.gapMax) throw new Error(`${ID} fill: gap bounds ${cfg.gapMin}..${cfg.gapMax} outside ${GAP_MIN}..${GAP_MAX}`);
  if (!(cfg.maxRest >= 10) || !(cfg.fontPx >= 16)) throw new Error(`${ID} fill: maxRest ${cfg.maxRest} / fontPx ${cfg.fontPx}`);
  cfg.gapW = gapWidthOf(bank, cfg.chips, cfg.gapMin, cfg.gapMax);
  // the question line guard (design §3 F2): restChars x 9.6 + gapW + 8 <= 531 at the widest legal box
  if (cfg.maxRest * 9.6 + cfg.gapW + 8 > SENTENCE_COL) throw new Error(`${ID} fill: maxRest ${cfg.maxRest} x 9.6 + gapW ${cfg.gapW} + 8 > ${SENTENCE_COL}`);
  return cfg;
}
/** F3 config: the sort page (design §3 F3 + the SPARSE rule: a FIXED 677 stack whose bins carry the ruled lines that fill them). */
function resolveSort(d, bank) {
  const cfg = { bins: (d.bins || []).slice(), perBin: d.perBin, tileGuard: d.tileGuard || TILE_GUARD, lineMin: d.lineMin || 5, stack: d.stack || SORT_STACK, grid2: !!d.grid2, shelfRows: d.shelfRows || 2, shelfMin: !!d.shelfMin };
  if (cfg.bins.length < 2 || cfg.bins.length > 4) throw new Error(`${ID} sort: ${cfg.bins.length} bins (2..4)`);
  const idx = cfg.bins.map((k) => KIND_ORDER.indexOf(k));
  if (idx.some((i) => i < 0 || i > 3) || idx.some((i, j) => j && i <= idx[j - 1])) throw new Error(`${ID} sort: bins "${cfg.bins.join(',')}" must be who|what|where|when in the fixed order`);
  // a when bin (Level Set 2026-09-29, the harder sort): only in the two-by-two layout, whose wide bins take a written clock time
  if (cfg.bins.includes('when') && !cfg.grid2) throw new Error(`${ID} sort: a when bin needs the two-by-two layout (grid2) — its time phrases do not fit a narrow bin`);
  if (!Number.isInteger(cfg.perBin) || cfg.perBin < 2 || cfg.perBin > 4) throw new Error(`${ID} sort: perBin ${cfg.perBin} (2..4)`);
  cfg.tiles = cfg.perBin * cfg.bins.length;
  if (Number.isInteger(d.tiles) && d.tiles !== cfg.tiles) throw new Error(`${ID} sort: tiles ${d.tiles} != perBin ${cfg.perBin} x ${cfg.bins.length} bins`);
  if (cfg.tiles < 6 || cfg.tiles > 12) throw new Error(`${ID} sort: ${cfg.tiles} tiles outside the G1 window [6, 12]`);
  cfg.heads = cfg.bins.map((k) => { const l = binHeadOf(bank, k); if (typeof l !== 'string' || !l.endsWith('?')) throw new Error(`${ID} sort: the bank has no bins.${k} head ending with "?" — REFUSED`); return { kind: k, label: l }; });
  cfg.binW = d.binW || (cfg.grid2 ? Math.floor((640 - 12) / 2) : Math.floor(640 / cfg.bins.length) - 12);
  if (!(cfg.binW >= 140)) throw new Error(`${ID} sort: binW ${cfg.binW} < 140`);
  if (!(cfg.tileGuard >= 60) || !(cfg.lineMin >= 4)) throw new Error(`${ID} sort: tileGuard ${cfg.tileGuard} / lineMin ${cfg.lineMin}`);
  if (!(cfg.stack >= 660) || cfg.stack > SORT_STACK) throw new Error(`${ID} sort: stack ${cfg.stack} outside [660, ${SORT_STACK}]`);
  if (!Number.isInteger(cfg.shelfRows) || cfg.shelfRows < 2 || cfg.shelfRows > 3) throw new Error(`${ID} sort: shelfRows ${cfg.shelfRows} (2..3)`);
  cfg.shelfH = cfg.shelfRows === 2 ? SHELF_TWO_ROWS : 3 * 44 + 2 * 10 + 24;   // three rows: 44 x 3 + 2 gaps + padding 20 + border 4 = 176
  cfg.binH = cfg.grid2
    ? Math.floor((cfg.stack - cfg.shelfH - SORT_GAP - 12 - 2 * (SORT_HEAD + SORT_HEAD_GAP)) / 2)   // two bin rows, 12 apart
    : cfg.stack - cfg.shelfH - SORT_GAP - SORT_HEAD - SORT_HEAD_GAP;   // 677 - 122 - 18 - 40 - 6 = 491
  cfg.lineCount = Math.max(cfg.lineMin, cfg.perBin, Math.round((cfg.binH - 10) / LINE_GAP_MAX));
  cfg.gapY = Math.min(LINE_GAP_MAX, Math.floor((cfg.binH - 20) / (cfg.lineCount + 0.5)));
  if (cfg.gapY < 34) throw new Error(`${ID} sort: ${cfg.lineCount} lines in a ${cfg.binH} bin give gapY ${cfg.gapY} < 34 (a G1 hand)`);
  return cfg;
}
/** A bin head: the bank's own, else (a when bin, Level Set) the who head with its question word swapped for qwords.when. */
function binHeadOf(bank, k) {
  const own = bank.bins && bank.bins[k];
  if (own) return own;
  const who = bank.bins && bank.bins.who, qw = bank.qwords || {};
  if (k !== 'when' || typeof who !== 'string' || !qw.who || !qw.when || !who.includes(qw.who)) return null;
  return who.replace(qw.who, qw.when);
}

/** F4 config: the write page (design §3 F4; G2). */
function resolveWrite(d, bank) {
  if (d.starter && d.twoAsks) throw new Error(`${ID} write: starter + twoAsks`);
  if (d.bank) throw new Error(`${ID} write: a bank on the write face (the answer is retrieved, never copied) — REFUSED`);
  if (d.ruling === false) throw new Error(`${ID} write: ruling:false`);
  const cfg = { starter: !!d.starter, twoAsks: !!d.twoAsks, rows: d.rows, kinds: { ...(d.kinds || {}) }, h: d.h || 48, glyphH: d.glyphH || 24, picPx: d.picPx || 48, fontPx: d.fontPx || 18, maxChars: d.maxChars, sentenceMax: d.sentenceMax || 40, maxThings: d.maxThings || 4, rowMin: d.rowMin || 78, rowGap: d.rowGap || 6, padB: d.padB || 0 };
  // twoAsks (Level Set 2026-09-29, the harder write): 5 sentences x TWO questions (who + the other part) = 10
  if (!Number.isInteger(cfg.rows) || cfg.rows < (cfg.twoAsks ? 4 : 6) || cfg.rows > 16) throw new Error(`${ID} write: ${cfg.rows} rows outside [${cfg.twoAsks ? 4 : 6}, 16]`);
  kindsGuard(cfg.kinds, bank, 'write');
  if (cfg.twoAsks && cfg.kinds.who) throw new Error(`${ID} write: twoAsks rows carry who on EVERY row — kinds names the other part only`);
  const sum = Object.values(cfg.kinds).reduce((s, x) => s + x, 0);
  if (sum !== cfg.rows) throw new Error(`${ID} write: kinds sum ${sum} != rows ${cfg.rows}`);
  if (!(cfg.glyphH >= 24) || !(cfg.h >= cfg.glyphH + 20)) throw new Error(`${ID} write: glyphH ${cfg.glyphH} / h ${cfg.h} below the G2 writing floor (glyphH >= 24, h >= glyphH + 20)`);
  if (!(cfg.picPx >= 36) || !(cfg.fontPx >= 16) || !(cfg.maxChars >= 20)) throw new Error(`${ID} write: picPx ${cfg.picPx} / fontPx ${cfg.fontPx} / maxChars ${cfg.maxChars}`);
  cfg.w = PAGE_INNER - F4_GRID - cfg.picPx;   // 575 at picPx 48
  if (need('x'.repeat(cfg.maxChars)) > cfg.w) throw new Error(`${ID} write: maxChars ${cfg.maxChars} needs ${need('x'.repeat(cfg.maxChars))} px > the ${cfg.w} ruling`);
  // 2026-11-15: the rows carry no portrait (see the base), so the ruling runs the whole text column (badge 30 + gap 12);
  // the deal keeps measuring against cfg.w, so every page keeps its rows
  cfg.ruleW = PAGE_INNER - 42;
  return cfg;
}
/** F5 config: the ask page (design §3 F5; G2, open-ended). */
function resolveAsk(d, bank) {
  // bank (Level Set 2026-09-29, the harder ask): the six words in a bank over six BARE rulings — the child picks each opening
  if (d.bank) {
    const st = Array.isArray(bank.starters) ? bank.starters : [];
    if (st.length !== 6 || new Set(st.map(nfd)).size !== 6) throw new Error(`${ID} ask: the bank has ${st.length} starters (want 6 distinct) — REFUSED`);
    const cfg = { bank: true, starters: ['who', 'what', 'where', 'when', 'why', 'how'], labels: st.slice(), rows: d.rows || 6, h: d.h || 56, glyphH: d.glyphH || 26, gap: d.gap || 8, tile: (d.scene && d.scene.tile) || 120 };
    if (cfg.rows !== 6) throw new Error(`${ID} ask: a bank page has 6 rulings`);
    if (!(cfg.glyphH >= 24) || !(cfg.h >= cfg.glyphH + 20)) throw new Error(`${ID} ask: glyphH ${cfg.glyphH} / h ${cfg.h} below the G2 writing floor`);
    if (!(cfg.tile >= 100)) throw new Error(`${ID} ask: tile ${cfg.tile} < 100`);
    return cfg;
  }
  const cfg = { starters: (d.starters || []).slice(), rows: d.rows, h: d.h || 56, glyphH: d.glyphH || 26, gap: d.gap || 8, tile: (d.scene && d.scene.tile) || 120 };
  if (cfg.starters.length < 4 || cfg.starters.length > 6) throw new Error(`${ID} ask: ${cfg.starters.length} starters (4..6)`);
  if (cfg.rows !== cfg.starters.length) throw new Error(`${ID} ask: rows ${cfg.rows} != starters ${cfg.starters.length}`);
  const st = Array.isArray(bank.starters) ? bank.starters : [];
  if (st.length !== 6) throw new Error(`${ID} ask: the bank has ${st.length} starters (want 6) — REFUSED`);
  cfg.labels = cfg.starters.map((k, i) => {
    const j = ['who', 'what', 'where', 'when', 'why', 'how'].indexOf(k);
    if (j < 0) throw new Error(`${ID} ask: starter "${k}"`);
    if (j !== i) throw new Error(`${ID} ask: starters must run who · what · where · when · why · how in order (got "${k}" at ${i})`);
    // a starter may carry the opening mark the child cannot add in front of a printed word (es "¿Quién", Level Set)
    if (j < 4 && st[j] !== bank.qwords[k] && st[j] !== (bank.qPrefix || '') + bank.qwords[k]) throw new Error(`${ID} ask: bank starters[${j}] "${st[j]}" != qwords.${k} "${bank.qwords[k]}"`);
    return st[j];
  });
  if (new Set(cfg.labels.map(nfd)).size !== cfg.labels.length) throw new Error(`${ID} ask: a starter twice`);
  if (!(cfg.glyphH >= 24) || !(cfg.h >= cfg.glyphH + 20)) throw new Error(`${ID} ask: glyphH ${cfg.glyphH} / h ${cfg.h} below the G2 writing floor`);
  if (!(cfg.tile >= 100) || !(cfg.tile >= CLOCK_FLOOR)) throw new Error(`${ID} ask: tile ${cfg.tile} < 100`);
  return cfg;
}

/**
 * The face deal (the base composer's shape with hooks): `asks` is the explicit ask list; who rows take a frame
 * of `whoKinds` (F1: thing | place) or the base fallback (an on-page kind first, else off-page); every row's
 * filled sentence <= maxChars; `rowFilter(row, ctx)` runs on every candidate thing (thing / count rows) and on
 * the final fill (all rows) — a row that fails is re-dealt, never squeezed. null = no deal.
 */
function dealFace(rng, bank, opts, loc, data) {
  const { pool, names, places, times } = data;
  // a portrait is drawn only at >= its minPx (the pronouns bank's per-picture floor: the 56-class full figures never at 48)
  const people = data.people.filter((p) => (p.minPx || 44) <= (opts.picPx || 56));
  const numbers = bank.numbers || [2, 3, 4, 5];
  const twinOf = new Map();
  // the ARTWORK look-alikes are global (QUESTION_WORDS.THING_TWINS), the locale's own `twins` are places
  [...THING_TWINS, ...(bank.twins || [])].forEach((g, i) => g.forEach((k) => twinOf.set(k, i)));
  const onPage = new Set(opts.asks);
  const filter = opts.rowFilter || (() => true);
  for (let t = 0; t < MAX_TRIES; t++) {
    const askOrder = rng.shuffle(opts.asks);
    const frames = rng.shuffle(bank.frames);
    const used = new Set();
    const rows = [];
    let ok = true;
    const dealOrder = [...askOrder.filter((a) => a !== 'who'), ...askOrder.filter((a) => a === 'who')];
    for (const ask of dealOrder) {
      const wantKind = ask === 'who' ? null : ASK_KIND[ask];
      let f;
      if (wantKind) f = frames.find((x) => !used.has(x.id) && x.kind === wantKind);
      else if (opts.whoKinds) f = frames.find((x) => !used.has(x.id) && opts.whoKinds.includes(x.kind));
      else f = frames.find((x) => !used.has(x.id) && onPage.has(KIND_ASK[x.kind])) || frames.find((x) => !used.has(x.id) && !onPage.has(KIND_ASK[x.kind]));
      if (!f) { ok = false; break; }
      used.add(f.id);
      rows.push({ frame: f, kind: f.kind, ask });
    }
    if (!ok) continue;
    const thingRows = rows.filter((r) => r.kind === 'thing' || r.kind === 'count');
    if (thingRows.length > (opts.maxThings || 4)) continue;
    if (names.length < rows.length) return null;
    const nm = rng.sample(names, rows.length);
    rows.forEach((r, i) => { r.name = nm[i]; });
    const byG = { m: rng.shuffle(people.filter((p) => p.depicted === 'm')), f: rng.shuffle(people.filter((p) => p.depicted === 'f')) };
    for (const r of rows) { const p = byG[r.name.gender] && byG[r.name.gender].pop(); if (!p) { ok = false; break; } r.person = p; }
    if (!ok) continue;
    const shuffledPool = rng.shuffle(pool);
    // ONE page-level look-alike set for things AND places (the groups are the artwork's, not a language's)
    const usedGroups = new Set();
    const usedThings = new Set();
    for (const r of thingRows) {
      const n = r.kind === 'count' ? rng.pick(numbers) : null;
      let hit = null;
      for (const th of shuffledPool) {
        if (usedThings.has(th.key)) continue;
        if (bank.avoidThings && bank.avoidThings.includes(th.key)) continue;   // a picture a child names otherwise (2026-09-29): skipped at SELECTION, so the pool's shuffle order - and every other page - stays as it was
        if (twinOf.has(th.key) && usedGroups.has(twinOf.get(th.key))) continue;   // one member per look-alike group per page
        if (bank.genderFilter && bank.genderFilter.count && r.kind === 'count' && th.gender !== bank.genderFilter.count) continue;
        if (!thingFits(r.frame, th)) continue;   // 2026-11-15: a find row takes a fruit or a toy
        const ctx = { name: r.name, thing: th, n, loc };
        let text;
        try { text = fillFrame(r.frame, ctx); } catch (e) { continue; }
        if (glyphs(text) > opts.maxChars) continue;
        if (!filter({ ...r, thing: th, n }, ctx)) continue;
        hit = { th, n, text };
        break;
      }
      if (!hit) { ok = false; break; }
      usedThings.add(hit.th.key); if (twinOf.has(hit.th.key)) usedGroups.add(twinOf.get(hit.th.key));
      r.thing = hit.th; r.n = hit.n;
    }
    if (!ok) continue;
    const placeRows = rows.filter((r) => r.kind === 'place');
    const shuffledPlaces = rng.shuffle(places);
    const usedPlaces = new Set();
    for (const r of placeRows) {
      // placeBan (Level Set 2026-09-29, new pages only): a place the frame's verb cannot take ("reads in the pool")
      const p = shuffledPlaces.find((x) => !placeRefused(x, loc) && !usedPlaces.has(x.key) && !(twinOf.has(x.key) && usedGroups.has(twinOf.get(x.key))) && !(bank.placeBan && (bank.placeBan[r.frame.id] || []).includes(x.key)));
      if (!p) { ok = false; break; }
      usedPlaces.add(p.key); if (twinOf.has(p.key)) usedGroups.add(twinOf.get(p.key));
      r.place = p;
    }
    if (!ok) continue;
    const timeRows = rows.filter((r) => r.kind === 'time');
    if (timeRows.length > times.length) return null;
    const tm = rng.sample(times, timeRows.length);
    timeRows.forEach((r, i) => { r.time = tm[i]; });
    if (!fitTimes(timeRows, times)) continue;   // 2026-11-15: a sleep row takes an evening hour
    for (const r of rows) {
      const ctx = { name: r.name, thing: r.thing, place: r.place, time: r.time, n: r.n, loc };
      try { r.text = fillFrame(r.frame, ctx); r.span = markOf(r.frame, r.ask, ctx); r.slots = slotValues(ctx); r.question = questionOf(r.frame, r.ask, ctx); } catch (e) { ok = false; break; }
      if (glyphs(r.text) > opts.maxChars || !filter(r, ctx)) { ok = false; break; }
      r.ctx = ctx;
    }
    if (!ok) continue;
    return rng.shuffle(rows);
  }
  return null;
}

/** The answer LITERAL of a row (F1 / F3 short answers): the constituent itself, never a sentence. */
function answerLiteralOf(r) {
  if (r.ask === 'who') return r.name.name;
  return r.span;
}
function rowKey(r) { return r.thing ? r.thing.key : (r.place ? r.place.key : (r.time ? String(r.time.h) : '')); }
function faceData(bank, loc, pron, objForms) {
  const pool = thingPool(loc, bank, objForms);
  const places = (bank.places || []).filter((p) => typeof p.text === 'string' && p.text);
  const times = (bank.times || []).filter((t) => t && typeof t.text === 'string' && Number.isInteger(t.h));
  if (pool.length < 4) throw new Error(`${ID}: the ${loc} thing pool has ${pool.length} keys (< 4) — REFUSED`);
  return { pool, places, times, names: pron.names, people: pron.people };
}
function rootStyle(gap) { return `flex:1 1 auto;display:flex;flex-direction:column;min-height:0${gap ? ';gap:' + gap + 'px' : ''}`; }
function rootAttrs(bank, mode) { return `data-lcs-qw data-lcs-mode="${mode}" data-lcs-qwords='${JSON.stringify(bank.qwords).replace(/'/g, '&#39;')}' data-lcs-qprefix="${bank.qPrefix || ''}"`; }

/* F1 — match */
function buildMatch(bank, d, loc, rng, data) {
  const cfg = resolveMatch(d, bank);
  if (cfg.whole) return buildMatchWhole(bank, cfg, loc, rng, data);
  if (cfg.kinds.includes('where') && data.places.length < 2) throw new Error(`${ID} match: the ${loc} bank has ${data.places.length} place literals (< 2) — REFUSED`);
  if (cfg.kinds.includes('when') && data.times.length < 2) throw new Error(`${ID} match: the ${loc} bank has ${data.times.length} time literals (< 2) — REFUSED`);
  const opts = { asks: cfg.kinds, whoKinds: ['thing', 'place'], maxChars: 40, maxThings: cfg.maxThings, picPx: cfg.picPx, rowFilter: (r, ctx) => glyphs(questionOf(r.frame, r.ask, ctx)) <= cfg.maxChars };
  for (let t = 0; t < 60; t++) {
    const rows = dealFace(rng, bank, opts, loc, data);
    if (!rows) break;
    const answers = rows.map(answerLiteralOf);
    // no question carries any row's answer literal (word-bounded, NFD, ci) — uniqueness beyond the construction
    if (rows.some((r) => answers.some((a) => hasWordCi(r.question, a)))) continue;
    if (new Set(answers.map(nfd)).size !== answers.length) continue;
    const order = derange(rng, rows.length);
    const left = rows.map((r) => ({ frame: r.frame.id, ask: r.ask, text: r.question, name: r.name.name, slots: { ...r.slots, key: rowKey(r) } }));
    const right = rows.map((r, i) => {
      const base = { kind: r.ask, literal: answers[i] };
      if (r.ask === 'who') return { ...base, noPic: true };   // 2026-11-15: no portrait under a child's name (see the base)
      if (r.ask === 'what') return { ...base, src: fileUri(r.thing.pic.theme, r.thing.pic.noun), pic: `${r.thing.pic.theme}/${r.thing.pic.noun}`, picKind: 'thing' };
      if (r.ask === 'howmany') return { ...base, src: fileUri(r.thing.pic.theme, r.thing.pic.noun), pic: `${r.thing.pic.theme}/${r.thing.pic.noun}`, picKind: 'thing', badge: r.n };
      if (r.ask === 'where') return { ...base, src: fileUri(r.place.pic.theme, r.place.pic.noun), pic: `${r.place.pic.theme}/${r.place.pic.noun}`, picKind: 'place' };
      if (r.ask === 'when') return { ...base, clock: { h: r.time.h } };
      throw new Error(`${ID} match: ask "${r.ask}"`);
    });
    const html = qaMatch({ left, right, order, leftW: cfg.leftW, rightW: cfg.rightW, itemH: cfg.itemH, itemMax: cfg.itemMax, picPx: cfg.picPx, fontPx: cfg.fontPx });
    const bodyHtml = `<div ${rootAttrs(bank, 'match')} data-lcs-pairs="${cfg.pairs}" data-lcs-kinds="${cfg.kinds.join(',')}" data-lcs-picpx="${cfg.picPx}" data-lcs-itemh="${cfg.itemH}" data-lcs-itemmax="${cfg.itemMax}" style="${rootStyle()}">${html}</div>`;
    return { bodyHtml, meta: { face: 'match', order, rows: rows.map((r, i) => ({ frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name, person: r.person.key, thing: r.thing ? r.thing.key : null, place: r.place ? r.place.key : null, time: r.time ? r.time.h : null, n: r.n == null ? null : r.n, question: r.question, answer: answers[i] })) } };
  }
  throw new Error(`${ID} match: ${loc} cannot deal ${cfg.pairs} questions of distinct kinds (${cfg.kinds.join(',')}) with answer-free questions — REFUSED`);
}

/* F1 d3 — the whole-sentence match (Level Set 2026-09-29) */
function buildMatchWhole(bank, cfg, loc, rng, data) {
  if (cfg.kinds.includes('where') && data.places.length < 2) throw new Error(`${ID} match: the ${loc} bank has ${data.places.length} place literals — REFUSED`);
  if (cfg.kinds.includes('when') && data.times.length < 2) throw new Error(`${ID} match: the ${loc} bank has ${data.times.length} time literals — REFUSED`);
  const fits = (r, ctx) => glyphs(questionOf(r.frame, r.ask, ctx)) <= cfg.maxChars;
  const opts = { asks: cfg.kinds, whoKinds: ['thing', 'place', 'time'], maxChars: cfg.sentMax, maxThings: cfg.maxThings, picPx: 56, rowFilter: fits };
  for (let t = 0; t < 120; t++) {
    const rows = dealFace(rng, bank, opts, loc, data);
    if (!rows) break;
    // the twins: each gives its name to a second non-who row of a kind its question tells apart
    let ok = true;
    const taken = new Set();
    for (let k = 0; k < cfg.twins && ok; k++) {
      const cand = [];
      rows.forEach((a, i) => rows.forEach((b, j) => { if (i < j && !taken.has(i) && !taken.has(j) && a.ask !== 'who' && b.ask !== 'who' && TWIN_OK(a.kind, b.kind)) cand.push([i, j]); }));
      if (!cand.length) { ok = false; break; }
      const [i, j] = rng.pick(cand);
      taken.add(i); taken.add(j);
      const b = rows[j];
      b.name = rows[i].name; b.person = rows[i].person;
      const ctx = { ...b.ctx, name: b.name };
      try { b.text = fillFrame(b.frame, ctx); b.span = markOf(b.frame, b.ask, ctx); b.slots = slotValues(ctx); b.question = questionOf(b.frame, b.ask, ctx); } catch (e) { ok = false; break; }
      if (glyphs(b.text) > cfg.sentMax || !fits(b, ctx)) { ok = false; break; }
      b.ctx = ctx;
    }
    if (!ok) continue;
    const texts = rows.map((r) => r.text), qs = rows.map((r) => r.question);
    if (new Set(texts.map(nfd)).size !== texts.length || new Set(qs.map(nfd)).size !== qs.length) continue;
    // exactly one sentence answers each question: the question re-derived from any OTHER row's frame + words never equals it
    const asksOf = (ri, rj) => { try { return rj.frame.q && rj.frame.q[ri.ask] && questionOf(rj.frame, ri.ask, rj.ctx) === ri.question; } catch (e) { return false; } };
    if (rows.some((ri, i) => rows.some((rj, j) => j !== i && asksOf(ri, rj)))) continue;
    const order = derange(rng, rows.length);
    const left = rows.map((r) => ({ frame: r.frame.id, ask: r.ask, text: r.question, name: r.name.name, slots: { ...r.slots, key: rowKey(r) } }));
    const right = rows.map((r) => ({ kind: r.ask, literal: r.text }));
    const html = qaMatch({ left, right, order, leftW: cfg.leftW, rightW: cfg.rightW, itemH: cfg.itemH, itemMax: cfg.itemMax, picPx: 0, fontPx: cfg.fontPx, textOnly: true });
    const bodyHtml = `<div ${rootAttrs(bank, 'match')} data-lcs-whole="1" data-lcs-twins="${cfg.twins}" data-lcs-pairs="${cfg.pairs}" data-lcs-kinds="${cfg.kinds.join(',')}" data-lcs-picpx="0" data-lcs-itemh="${cfg.itemH}" data-lcs-itemmax="${cfg.itemMax}" style="${rootStyle()}">${html}</div>`;
    return { bodyHtml, meta: { face: 'match', whole: true, order, rows: rows.map((r) => ({ frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name, person: r.person.key, thing: r.thing ? r.thing.key : null, place: r.place ? r.place.key : null, time: r.time ? r.time.h : null, n: r.n == null ? null : r.n, question: r.question, answer: r.text })) } };
  }
  throw new Error(`${ID} match: ${loc} cannot deal ${cfg.pairs} whole-sentence pairs with ${cfg.twins} twin name(s) — REFUSED`);
}

/* F2 — fill */
function buildFill(bank, d, loc, rng, data) {
  const cfg = resolveFill(d, bank);
  if (cfg.kinds.where && data.places.length < 2) throw new Error(`${ID} fill: the ${loc} bank has ${data.places.length} place literals — REFUSED`);
  if (cfg.kinds.when && data.times.length < 2) throw new Error(`${ID} fill: the ${loc} bank has ${data.times.length} time literals — REFUSED`);
  const asks = askListOf(cfg.kinds, cfg.chips);
  const count = { ...cfg.kinds };
  while (asks.length < cfg.rows) {
    const open = cfg.chips.filter((k) => (count[k] || 0) < cfg.maxPerKind);
    if (!open.length) throw new Error(`${ID} fill: ${cfg.rows} rows exceed ${cfg.maxPerKind} per kind over ${cfg.chips.length} kinds`);
    const k = rng.pick(open); count[k] = (count[k] || 0) + 1; asks.push(k);
  }
  const rows = dealFace(rng, bank, { asks, whoKinds: null, maxChars: cfg.maxChars, maxThings: cfg.maxThings, picPx: cfg.picPx, rowFilter: (r, ctx) => glyphs(gapOf(bank, questionOf(r.frame, r.ask, ctx), r.ask)) <= cfg.maxRest }, loc, data);
  if (!rows) throw new Error(`${ID} fill: ${loc} cannot deal ${cfg.rows} rows (${JSON.stringify(cfg.kinds)}; rest <= ${cfg.maxRest}) — REFUSED`);
  const fixed = cfg.chips.map((k) => bank.qwords[k]);
  // bank:false (Level Set 2026-09-29, the harder fill): no bank — the child writes the question word from memory
  const order = cfg.bank ? shuffleAway(rng, fixed, fixed) : [];
  const bankHtml = cfg.bank ? wordBank({ words: order.map((w) => ({ word: w })), wordPx: cfg.fontPx }) : '';
  // 2026-11-15: no portrait beside a sentence about a named child (see the base); the deal still draws the persons
  const lanes = rows.map((r, i) => questionFrame({
    n: i + 1, src: null, depicted: null, frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name,
    slots: { ...r.slots, key: rowKey(r) },
    question: r.question, qPrefix: bank.qPrefix || '', rest: gapOf(bank, r.question, r.ask), text: r.text, span: r.span, gapW: cfg.gapW, gapH: cfg.gapH, fontPx: cfg.fontPx, answer: bank.qwords[r.ask], picPx: cfg.picPx,
  })).join('');
  const bodyHtml = `<div ${rootAttrs(bank, 'fill')} data-lcs-rows="${cfg.rows}" data-lcs-kinds="${cfg.chips.join(',')}" data-lcs-gapw="${cfg.gapW}" data-lcs-botmax="0.35" data-lcs-maxperkind="${cfg.maxPerKind}"${cfg.bank ? '' : ' data-lcs-nobank="1"'} style="${rootStyle()}">` +
    bankHtml + `<div data-lcs-lanes style="flex:1 1 auto;display:grid;grid-template-rows:repeat(${cfg.rows},minmax(${cfg.rowMin}px,1fr));gap:${cfg.rowGap}px;min-height:0">${lanes}</div></div>`;
  return { bodyHtml, meta: { face: 'fill', bankOrder: order, gapW: cfg.gapW, rows: rows.map((r) => ({ frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name, person: r.person.key, thing: r.thing ? r.thing.key : null, place: r.place ? r.place.key : null, time: r.time ? r.time.h : null, n: r.n == null ? null : r.n, text: r.text, span: r.span, question: r.question })) } };
}

/* F3 — sort */
function buildSort(bank, d, loc, rng, data) {
  const cfg = resolveSort(d, bank);
  const { pool, places, names } = data;
  const heads = cfg.heads;
  const qLits = new Set(KIND_ORDER.map((k) => bank.qwords[k]).filter(Boolean).map(nfd));
  const okText = (t) => typeof t === 'string' && t.trim() && tileEst(t) <= cfg.tileGuard && !qLits.has(nfd(t)) && !heads.some((h) => nfd(h.label) === nfd(t) || nfd(h.label) === nfd(t) + '?');
  const placeOk = places.filter((p) => okText(p.text));
  const timeOk = (data.times || []).filter((x) => okText(x.text));
  if (cfg.bins.includes('when') && timeOk.length < cfg.perBin) throw new Error(`${ID} sort: ${loc} has ${timeOk.length} time literals under the tile guard (want ${cfg.perBin}) — REFUSED`);
  if (cfg.bins.includes('where') && placeOk.length < cfg.perBin) throw new Error(`${ID} sort: ${loc} has ${placeOk.length} place literals under the tile guard (want ${cfg.perBin}) — REFUSED`);
  const twinOf = new Map();
  // the ARTWORK look-alikes are global (QUESTION_WORDS.THING_TWINS), the locale's own `twins` are places
  [...THING_TWINS, ...(bank.twins || [])].forEach((g, i) => g.forEach((k) => twinOf.set(k, i)));
  for (let t = 0; t < MAX_TRIES; t++) {
    const tiles = [];
    let ok = true;
    for (let b = 0; b < cfg.bins.length && ok; b++) {
      const kind = cfg.bins[b];
      if (kind === 'who') {
        const nm = rng.sample(names, cfg.perBin);
        if (nm.length < cfg.perBin || nm.some((x) => !okText(x.name))) { ok = false; break; }
        nm.forEach((x) => tiles.push({ text: x.name, key: b, kind: 'who', item: x.name }));
      } else if (kind === 'what') {
        const seen = new Set();
        for (const th of rng.shuffle(pool)) {
          if (bank.avoidThings && bank.avoidThings.includes(th.key)) continue;
          if (tiles.filter((x) => x.kind === 'what').length >= cfg.perBin) break;
          // sortWhatObjects (it / fr, 2026-09-29 native audit): a standalone animal tile under "Che cosa? / Quoi ?" is ambiguous -
          // many children answer "Chi ? / Qui ?" for an animal - so the What bin takes objects only
          // (2026-12-16, German review: der Wolf, die Eule answered both Wer? and Was?) every animal theme, not only *animals*
          if (bank.sortWhatObjects && /animal|creature|bird|insect|bug|pet|ocean|sea_|reptile|amphib|dinosaur|fish|farm|zoo|forest/i.test(th.pic.theme + " " + th.key)) continue;
          const txt = tileTextOf(th, loc, bank);
          if (!okText(txt) || seen.has(nfd(txt))) continue;
          seen.add(nfd(txt));
          tiles.push({ text: txt, key: b, kind: 'what', item: th.key });
        }
        if (tiles.filter((x) => x.kind === 'what').length < cfg.perBin) { ok = false; break; }
      } else if (kind === 'where') {
        const usedGroups = new Set();
        for (const p of rng.shuffle(placeOk)) {
          if (tiles.filter((x) => x.kind === 'where').length >= cfg.perBin) break;
          if (twinOf.has(p.key) && usedGroups.has(twinOf.get(p.key))) continue;
          if (twinOf.has(p.key)) usedGroups.add(twinOf.get(p.key));
          tiles.push({ text: p.text, key: b, kind: 'where', item: p.key });
        }
        if (tiles.filter((x) => x.kind === 'where').length < cfg.perBin) { ok = false; break; }
      } else if (kind === 'when') {
        rng.sample(timeOk, cfg.perBin).forEach((x) => tiles.push({ text: x.text, key: b, kind: 'when', item: String(x.h) }));
      } else { ok = false; break; }
    }
    if (!ok) continue;
    if (new Set(tiles.map((x) => nfd(x.text))).size !== tiles.length) continue;
    if (shelfRowsEst(tiles.map((x) => x.text)) > cfg.shelfRows) continue;          // the shelf is TWO rows (the fixed 677 stack keys on it)
    const shuffled = rng.shuffle(tiles);
    const extra = (cfg.grid2 || cfg.shelfMin || cfg.shelfRows !== 2) ? { shelfMinH: cfg.shelfH, grid2: cfg.grid2 } : {};
    const html = qwBins({ tiles: shuffled.map((x) => ({ text: x.text, key: x.key, kind: x.kind, frame: x.item })), heads, lineCount: cfg.lineCount, binW: cfg.binW, binH: cfg.binH, ...extra });
    const bodyHtml = `<div ${rootAttrs(bank, 'sort')} data-lcs-tiles="${cfg.tiles}" data-lcs-perbin="${cfg.perBin}" data-lcs-kinds="${cfg.bins.join(',')}" data-lcs-heads='${JSON.stringify(heads.map((h) => h.label)).replace(/'/g, '&#39;')}' data-lcs-binw="${cfg.binW}" data-lcs-binh="${cfg.binH}" data-lcs-lines="${cfg.lineCount}" data-lcs-stack="${cfg.stack}" data-lcs-tileguard="${cfg.tileGuard}"${extra.shelfMinH ? ` data-lcs-shelfrows="${cfg.shelfRows}"${cfg.grid2 ? ' data-lcs-grid2="1"' : ''}` : ''} style="${rootStyle()}">${html}</div>`;
    return { bodyHtml, meta: { face: 'sort', tiles: shuffled.map((x) => ({ text: x.text, key: x.key, kind: x.kind, item: x.item })), lineCount: cfg.lineCount, binH: cfg.binH } };
  }
  throw new Error(`${ID} sort: ${loc} cannot deal ${cfg.tiles} tiles on a two-row shelf — REFUSED`);
}

/* F4 — write */
function buildWrite(bank, d, loc, rng, data) {
  const cfg = resolveWrite(d, bank);
  if (cfg.kinds.where && data.places.length < 2) throw new Error(`${ID} write: the ${loc} bank has ${data.places.length} place literals — REFUSED`);
  if (cfg.kinds.when && data.times.length < 2) throw new Error(`${ID} write: the ${loc} bank has ${data.times.length} time literals — REFUSED`);
  const asks = askListOf(cfg.kinds, KIND_ORDER);
  if (cfg.twoAsks) return buildWriteTwo(bank, cfg, asks, loc, rng, data);
  const rows = dealFace(rng, bank, { asks, whoKinds: null, maxChars: cfg.sentenceMax, maxThings: cfg.maxThings, picPx: cfg.picPx, rowFilter: (r, ctx) => { const q = questionOf(r.frame, r.ask, ctx); return glyphs(q) <= cfg.maxChars && need(q) <= cfg.w; } }, loc, data);
  if (!rows) throw new Error(`${ID} write: ${loc} cannot deal ${cfg.rows} rows (${JSON.stringify(cfg.kinds)}; question <= ${cfg.maxChars}) — REFUSED`);
  // 2026-11-15: no portrait beside a sentence about a named child (see the base); the ruling takes the whole column
  const html = rows.map((r, i) => writeRow({
    n: i + 1, src: null, depicted: null, frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name,
    slots: { ...r.slots, key: rowKey(r) },
    text: r.text, span: r.span, answer: r.question, w: cfg.ruleW, h: cfg.h, glyphH: cfg.glyphH, fontPx: cfg.fontPx, picPx: cfg.picPx,
    ...(cfg.starter ? { starter: (bank.qPrefix || '') + bank.qwords[r.ask] } : {}),
  })).join('');
  const bodyHtml = `<div ${rootAttrs(bank, 'write')} data-lcs-rows="${cfg.rows}" data-lcs-kinds="${KIND_ORDER.filter((k) => cfg.kinds[k]).join(',')}" data-lcs-glyphh="${cfg.glyphH}" data-lcs-w="${cfg.ruleW}" data-lcs-picpx="0" data-lcs-botmax="0.35"${cfg.starter ? ' data-lcs-starters="1"' : ''} style="${rootStyle()}">` +
    `<div data-lcs-lanes style="flex:1 1 auto;display:grid;grid-template-rows:repeat(${cfg.rows},minmax(${cfg.rowMin}px,1fr));gap:${cfg.rowGap}px;min-height:0${cfg.padB ? ';padding-bottom:' + cfg.padB + 'px' : ''}">${html}</div></div>`;
  return { bodyHtml, meta: { face: 'write', rows: rows.map((r) => ({ frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name, person: r.person.key, thing: r.thing ? r.thing.key : null, place: r.place ? r.place.key : null, time: r.time ? r.time.h : null, n: r.n == null ? null : r.n, text: r.text, span: r.span, answer: r.question })) } };
}

/* F4 d3 — two questions per sentence (Level Set 2026-09-29) */
function buildWriteTwo(bank, cfg, asks, loc, rng, data) {
  const ok2 = (r, ctx) => {
    let qa, qb;
    try { qa = questionOf(r.frame, 'who', ctx); qb = questionOf(r.frame, r.ask, ctx); } catch (e) { return false; }
    return [qa, qb].every((q) => glyphs(q) <= cfg.maxChars && need(q) <= cfg.w);
  };
  const rows = dealFace(rng, bank, { asks, whoKinds: null, maxChars: cfg.sentenceMax, maxThings: cfg.maxThings, picPx: cfg.picPx, rowFilter: ok2 }, loc, data);
  if (!rows) throw new Error(`${ID} write: ${loc} cannot deal ${cfg.rows} two-question rows (${JSON.stringify(cfg.kinds)}) — REFUSED`);
  const out = rows.map((r) => ({ r, spans: [markOf(r.frame, 'who', r.ctx), r.span], answers: [questionOf(r.frame, 'who', r.ctx), r.question] }));
  // 2026-11-15: no portrait beside a sentence about a named child (see the base); the rulings take the whole column
  const html = out.map(({ r, spans, answers }, i) => writeRow2({
    n: i + 1, src: null, depicted: null, frame: r.frame.id, kind: r.kind, asks: ['who', r.ask], name: r.name.name,
    slots: { ...r.slots, key: rowKey(r) },
    text: r.text, spans, answers, w: cfg.ruleW, h: cfg.h, glyphH: cfg.glyphH, fontPx: cfg.fontPx, picPx: cfg.picPx,
  })).join('');
  const bodyHtml = `<div ${rootAttrs(bank, 'write')} data-lcs-two="1" data-lcs-rows="${cfg.rows}" data-lcs-kinds="${KIND_ORDER.filter((k) => cfg.kinds[k]).join(',')}" data-lcs-glyphh="${cfg.glyphH}" data-lcs-w="${cfg.ruleW}" data-lcs-h="${cfg.h}" data-lcs-picpx="0" data-lcs-botmax="1" style="${rootStyle()}">` +
    `<div data-lcs-lanes style="flex:1 1 auto;display:grid;grid-template-rows:repeat(${cfg.rows},minmax(${cfg.rowMin}px,1fr));gap:${cfg.rowGap}px;min-height:0${cfg.padB ? ';padding-bottom:' + cfg.padB + 'px' : ''}">${html}</div></div>`;
  return { bodyHtml, meta: { face: 'write', two: true, rows: out.map(({ r, spans, answers }) => ({ frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name, person: r.person.key, thing: r.thing ? r.thing.key : null, place: r.place ? r.place.key : null, time: r.time ? r.time.h : null, n: r.n == null ? null : r.n, text: r.text, spans, answers })) } };
}

/* F5 — ask (open-ended) */
function buildAsk(bank, d, loc, rng, data) {
  const cfg = resolveAsk(d, bank);
  const { pool, places, times, names, people } = data;
  if (!places.length || !times.length || !pool.length || !names.length) throw new Error(`${ID} ask: the ${loc} bank lacks a place / time / thing / name — REFUSED`);
  const name = rng.pick(names);
  const person = rng.pick(people.filter((p) => p.depicted === name.gender && (p.minPx || 44) <= cfg.tile));
  if (!person) throw new Error(`${ID} ask: no ${name.gender} portrait for "${name.name}"`);
  let thing = rng.pick(pool);
  for (let t = 0; bank.avoidThings && bank.avoidThings.includes(thing.key) && t < 50; t++) thing = rng.pick(pool);   // re-pick only when the avoided picture came up
  const place = rng.pick(places);
  const time = rng.pick(times);
  const scene = askScene({
    portrait: { src: portraitSrc(person), pic: `${person.pic.theme}/${person.pic.noun}` },
    thing: { src: fileUri(thing.pic.theme, thing.pic.noun), pic: `${thing.pic.theme}/${thing.pic.noun}` },
    place: { src: fileUri(place.pic.theme, place.pic.noun), pic: `${place.pic.theme}/${place.pic.noun}` },
    time: { h: time.h }, tile: cfg.tile,
  });
  let lines, bankHtml = '';
  if (cfg.bank) {
    // the bank (deranged) over the scene; six bare rulings: the child picks each question's opening word
    const order = shuffleAway(rng, cfg.labels, cfg.labels);
    bankHtml = wordBank({ words: order.map((w) => ({ word: w })), wordPx: 18 });
    lines = `<div class="ws-lane" data-ws-content data-lcs-starters="" data-lcs-bare="1" style="padding:10px 16px"><div style="line-height:0">${rulingBlock({ rows: cfg.rows, w: 639, h: cfg.h, glyphH: cfg.glyphH, gap: cfg.gap })}</div></div>`;
  } else lines = starterLines({ starters: cfg.labels, h: cfg.h, glyphH: cfg.glyphH, gap: cfg.gap });
  const bodyHtml = `<div ${rootAttrs(bank, 'ask')} data-lcs-rows="${cfg.rows}" data-lcs-kinds="${cfg.starters.join(',')}" data-lcs-glyphh="${cfg.glyphH}" data-lcs-h="${cfg.h}" data-lcs-tile="${cfg.tile}" data-lcs-time="${time.h}" data-lcs-name="${name.name}" data-lcs-person="${person.key}" data-lcs-thing="${thing.key}" data-lcs-place="${place.key}"${cfg.bank ? ' data-lcs-bank="1"' : ''} style="${rootStyle(SCENE_GAP)}">${bankHtml}${scene}${lines}</div>`;
  return { bodyHtml, meta: { face: 'ask', name: name.name, person: person.key, thing: thing.key, place: place.key, time: time.h, starters: cfg.labels } };
}

/* ------------------------------------------------------------------ verify (page side; self-contained) ------------------------------------------------------------------ */

function VERIFY_BASE() {
  const fails = [];
  const root = document.querySelector('[data-lcs-qw]');
  if (!root) return ['no question-words root'];
  const mode = root.dataset.lcsMode;
  if (mode !== 'base') return [`mode "${mode}" has no verify branch (Phase 2)`];
  const nRows = +root.dataset.lcsRows, kinds = (root.dataset.lcsKinds || '').split(',').filter(Boolean);
  const botMax = parseFloat(root.dataset.lcsBotmax), mixFloor = +(root.dataset.lcsMixfloor || 1);
  const FLOOR = 44;
  const wordRe = (w) => new RegExp('(?<!\\p{L})' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\p{L})', 'u');
  const rows = [...root.querySelectorAll('[data-lcs-row]')];
  if (rows.length !== nRows) fails.push(`${rows.length} rows, config says ${nRows}`);
  if (rows.length < 6 || rows.length > 12) fails.push(`${rows.length} rows outside [6, 12]`);
  if (kinds.length < 2 || kinds.length > 5) fails.push(`${kinds.length} chip kinds`);
  let firstOrder = null, firstStyle = null;
  const hist = {}, names = new Set(), srcs = new Set(), frames = new Set();
  const botRows = [];
  let firstLeft = null;
  const pred = { person: 'who', thing: 'what', place: 'where', clock: 'when' };
  rows.forEach((row, i) => {
    const L = `row ${i + 1}`;
    const ask = row.dataset.lcsAsk, kind = row.dataset.lcsKind, name = row.dataset.lcsName, frame = row.dataset.lcsFrame;
    if (!kinds.includes(ask)) fails.push(`${L}: ask "${ask}" is not a chip of the page`);
    if (!['thing', 'place', 'time', 'count'].includes(kind)) fails.push(`${L}: kind "${kind}"`);
    if (!name) fails.push(`${L}: no name stamp`);
    if (frames.has(frame)) fails.push(`${L}: frame "${frame}" twice`); frames.add(frame);
    if (names.has(name.toLowerCase())) fails.push(`${L}: name "${name}" twice`); names.add(name.toLowerCase());
    let slots = null;
    try { slots = JSON.parse(row.dataset.lcsSlots || '{}'); } catch (e) { fails.push(`${L}: slots stamp is not json`); }
    if (slots && slots.name !== name) fails.push(`${L}: slots.name "${slots && slots.name}" != "${name}"`);
    if (!row.hasAttribute('data-ws-content')) fails.push(`${L}: no data-ws-content`);
    // the sentence + the ONE mark
    const ps = [...row.querySelectorAll('[data-lcs-sentence]')];
    if (ps.length !== 1) fails.push(`${L}: ${ps.length} sentences`);
    const p = ps[0];
    const text = p ? p.textContent.replace(/\s+/g, ' ').trim() : '';
    const marks = p ? [...p.querySelectorAll('[data-lcs-mark]')] : [];
    if (marks.length !== 1) fails.push(`${L}: ${marks.length} marks in the sentence`);
    const span = marks[0] ? marks[0].textContent.trim() : '';
    if (p) {
      const r = p.getBoundingClientRect();
      if (r.height > 26.6) fails.push(`${L}: the sentence wraps (${r.height.toFixed(1)} px > 26)`);
      const fs = parseFloat(getComputedStyle(p).fontSize);
      if (fs < 16) fails.push(`${L}: sentence font ${fs} < 16`);
      if (!text.startsWith(name)) fails.push(`${L}: the sentence "${text}" does not open with the name "${name}"`);
      if (!span) fails.push(`${L}: empty mark`);
      else if (span === text) fails.push(`${L}: the mark is the whole sentence`);
      else if ((text.match(new RegExp(wordRe(span).source, 'gu')) || []).length !== 1) fails.push(`${L}: the mark "${span}" is not a single word-bounded span of "${text}"`);
      if (ask === 'who' && span !== name) fails.push(`${L}: a who row marks "${span}", not the name "${name}"`);
      if (ask !== 'who' && span === name) fails.push(`${L}: a ${ask} row marks the name`);
      if (kind === 'count' && ask !== 'who' && /\s/.test(span)) fails.push(`${L}: a count mark "${span}" spans more than the number word`);
    }
    // chips — fixed order, identical style, no correct marker, one row, inside the column
    const strips = [...row.querySelectorAll('[data-lcs-chips]')];
    if (strips.length !== 1) fails.push(`${L}: ${strips.length} chip strips`);
    const chips = [...row.querySelectorAll('[data-lcs-chip]')];
    if (chips.length !== kinds.length) fails.push(`${L}: ${chips.length} chips, page kinds ${kinds.length}`);
    const order = chips.map((c) => c.dataset.lcsChip).join('|');
    if (order !== kinds.join('|')) fails.push(`${L}: chip order "${order}" != "${kinds.join('|')}" (position leak)`);
    if (firstOrder == null) firstOrder = order; else if (order !== firstOrder) fails.push(`${L}: chip order differs (position leak)`);
    const styles = new Set(chips.map((c) => c.getAttribute('style')));
    if (styles.size !== 1) fails.push(`${L}: chips styled differently`);
    if (firstStyle == null) firstStyle = [...styles][0]; else if ([...styles][0] !== firstStyle) fails.push(`${L}: chip style differs from row 1`);
    const labels = chips.map((c) => c.dataset.lcsLabel);
    if (new Set(labels.map((l) => l.toLowerCase())).size !== labels.length) fails.push(`${L}: duplicate chip labels`);
    if (chips.some((c) => c.dataset.lcsCorrect || c.dataset.lcsAnswer)) fails.push(`${L}: a chip carries a correct marker`);
    if (row.querySelector('[data-lcs-chips] [data-lcs-mark]')) fails.push(`${L}: a mark inside the chip strip`);
    const tops = new Set(chips.map((c) => Math.round(c.getBoundingClientRect().top)));
    if (tops.size > 1) fails.push(`${L}: the chip strip wraps (${tops.size} rows)`);
    const cs = getComputedStyle(row);
    const laneRight = row.getBoundingClientRect().right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth);
    const laneLeft = row.getBoundingClientRect().left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth);
    chips.forEach((c, k) => {
      const r = c.getBoundingClientRect();
      if (r.height < FLOOR - 0.6) fails.push(`${L}: chip ${k} ${r.height.toFixed(1)} high < ${FLOOR}`);
      if (r.right > laneRight + 0.6) fails.push(`${L}: chip ${k} past the lane's inner edge`);
      if (c.textContent.trim() !== c.dataset.lcsLabel) fails.push(`${L}: chip ${k} prints "${c.textContent.trim()}" not its label`);
      if (c.dataset.lcsIdx !== String(k)) fails.push(`${L}: chip ${k} stamped idx ${c.dataset.lcsIdx}`);
      if (text && wordRe(c.dataset.lcsLabel).test(text)) fails.push(`${L}: the chip label "${c.dataset.lcsLabel}" occurs in the sentence`);
      if (span && span.toLowerCase() === c.dataset.lcsLabel.toLowerCase()) fails.push(`${L}: the mark equals a chip label`);
    });
    // the picture: the marked referent's own on a d1 (referent) what / where row; NONE on a row whose subject is a named child
    // (2026-11-15: the occupation portrait contradicted the sentence about the child)
    const wantPic = root.dataset.lcsPicof === 'referent' && ask !== 'who';
    const imgs = [...row.querySelectorAll('img[data-lcs-pic]')];
    if (imgs.length !== (wantPic ? 1 : 0)) fails.push(`${L}: ${imgs.length} pictures (want ${wantPic ? 1 : 0})`);
    if (row.querySelector('img[data-lcs-pickind="person"]')) fails.push(`${L}: a portrait beside a sentence about a named child`);
    // (a picture-less row on a page of pictures keeps the picture's column: its sentence aligns with the others)
    const sentAt = root.dataset.lcsPicof === 'referent' ? null : 42;
    if (!imgs.length && p && sentAt != null) { const pr = p.getBoundingClientRect(); if (Math.abs(pr.left - laneLeft - sentAt) > 0.6) fails.push(`${L}: row geometry — the sentence sits at +${(pr.left - laneLeft).toFixed(1)}, want +${sentAt}`); }
    if (p) { const left = Math.round(p.getBoundingClientRect().left - laneLeft); if (firstLeft == null) firstLeft = left; else if (Math.abs(firstLeft - left) > 1) fails.push(`${L}: the sentence sits at +${left}, row 1's at +${firstLeft} (the rows do not align)`); }
    const img = imgs[0];
    if (img) {
      if (!img.complete || img.naturalWidth === 0) fails.push(`${L}: broken picture`);
      const r = img.getBoundingClientRect();
      if (r.width < FLOOR - 0.6) fails.push(`${L}: picture ${r.width.toFixed(1)} px < ${FLOOR}`);
      const pk = img.dataset.lcsPickind;
      if (!pred[pk]) fails.push(`${L}: picture kind "${pk}"`);
      if (pk === 'person' && !['m', 'f'].includes(img.dataset.lcsDepicted)) fails.push(`${L}: a portrait without a depicted tag`);
      if (srcs.has(img.src)) fails.push(`${L}: picture src twice on the page`);
      srcs.add(img.src);
      botRows.push({ picKind: pk, ask });
      // the row geometry: badge 30 + gap 10 → the picture at +40; picture + gap 12 → the sentence column (the P22 column-gap trap)
      if (Math.abs(r.left - laneLeft - 40) > 0.6) fails.push(`${L}: row geometry — the picture sits at +${(r.left - laneLeft).toFixed(1)}, want +40`);
      if (p) { const pr = p.getBoundingClientRect(); const want = 40 + r.width + 12; if (Math.abs(pr.left - laneLeft - want) > 0.6) fails.push(`${L}: row geometry — the sentence sits at +${(pr.left - laneLeft).toFixed(1)}, want +${want}`); }
    }
    // the lane holds its content
    if (row.scrollHeight > row.clientHeight + 0.6) fails.push(`${L}: lane overflow ${(row.scrollHeight - row.clientHeight).toFixed(1)} px`);
    const outside = [...row.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join('');
    if (outside) fails.push(`${L}: stray text "${outside}"`);
    hist[ask] = (hist[ask] || 0) + 1;
  });
  for (const k of kinds) if ((hist[k] || 0) < mixFloor) fails.push(`chip "${k}" appears ${hist[k] || 0} < ${mixFloor} times as the answer`);
  if (Object.keys(hist).length < 2) fails.push('only one chip is ever correct (no discrimination)');
  const bot = botRows.length ? botRows.filter((r) => pred[r.picKind] === r.ask).length / botRows.length : 0;
  if (bot > botMax + 1e-9) fails.push(`pictureBot ${bot.toFixed(2)} > ${botMax} (the picture alone solves too many rows)`);
  if (!rows.length) fails.push('non-vacuity: 0 rows');
  return fails;
}

/**
 * The face branches (one per data-lcs-mode). Self-contained (page.evaluate); the node cross-check in
 * qa/verify-b4-question-words.js re-derives every stamp from the banks. SPARSE is asserted per face:
 * the stretch faces (match / fill / write) end within 3 px of the body bottom with their items owning
 * their band (blank inside an item <= 24, F1 <= 32 = the 88 px picture in a 148 px item at the tallest
 * en body); the fixed stacks (sort 677 / ask >= 660) leave <= 180 px under them.
 */
function VERIFY_FACE() {
  const fails = [];
  const root = document.querySelector('[data-lcs-qw]');
  if (!root) return ['no question-words root'];
  const mode = root.dataset.lcsMode;
  const r = (el) => el.getBoundingClientRect();
  const body = r(document.querySelector('[data-lcs-body]'));
  const foot = r(document.querySelector('.ws-foot')).top;
  const rr = r(root);
  const BODY_FILL_TOL = 3, LANE_BLANK_MAX = 24, ITEM_BLANK_MAX = 32, SLACK_MAX = 180, G1 = 44, G2 = 36, CLOCK_FLOOR = 74;
  let qwords = {};
  try { qwords = JSON.parse(root.dataset.lcsQwords || '{}'); } catch (e) { fails.push('qwords stamp is not json'); }
  const qPrefix = root.dataset.lcsQprefix || '';
  const ORDER = ['who', 'what', 'where', 'when', 'howmany'];
  const nfd = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const wordRe = (w, f = 'u') => new RegExp('(?<!\\p{L})' + esc(w) + '(?!\\p{L})', f);
  const hasWordCi = (t, w) => wordRe(nfd(w), 'iu').test(nfd(t));
  const glyphs = (s) => [...String(s || '')].length;
  const text = (el) => (el ? el.textContent.replace(/[ \t\r\n]+/g, ' ').trim() : '');   // ASCII whitespace only: fr's NBSP before "?" is a literal
  const fontOf = (el) => parseFloat(getComputedStyle(el).fontSize);
  const srcs = new Set(), names = new Set(), frames = new Set();
  const pred = { person: 'who', thing: 'what', place: 'where', clock: 'when' };
  // common: top-anchored; nothing under the footer
  if (rr.top > body.top + 8) fails.push(`stage top ${Math.round(rr.top - body.top)} px under the body top: the stage floats (top-anchor it)`);
  let lowest = 0;
  root.querySelectorAll('*').forEach((el) => { const b = r(el); if (b.width && b.height && b.bottom > lowest) lowest = b.bottom; });
  if (lowest > foot + 0.6) fails.push(`ink ${Math.round(lowest)} reaches under the footer ${Math.round(foot)}`);
  /** the ONE mark of a sentence, as on the base */
  const checkSentence = (row, L, ask, name, kind) => {
    const ps = [...row.querySelectorAll('[data-lcs-sentence]')];
    if (ps.length !== 1) { fails.push(`${L}: ${ps.length} sentences`); return null; }
    const p = ps[0];
    const t = text(p);
    const marks = [...p.querySelectorAll('[data-lcs-mark]')];
    if (marks.length !== 1) fails.push(`${L}: ${marks.length} marks in the sentence`);
    const span = marks[0] ? marks[0].textContent.trim() : '';
    if (r(p).height > 26.6) fails.push(`${L}: the sentence wraps (${r(p).height.toFixed(1)} px > 26)`);
    if (p.scrollWidth > p.clientWidth + 0.6) fails.push(`${L}: the sentence overflows its column`);
    if (fontOf(p) < 16) fails.push(`${L}: sentence font ${fontOf(p)} < 16`);
    if (!t.startsWith(name)) fails.push(`${L}: the sentence "${t}" does not open with the name "${name}"`);
    if (!span) fails.push(`${L}: empty mark`);
    else if (span === t) fails.push(`${L}: the mark is the whole sentence`);
    else if ((t.match(wordRe(span, 'gu')) || []).length !== 1) fails.push(`${L}: the mark "${span}" is not a single word-bounded span of "${t}"`);
    if (ask === 'who' && span !== name) fails.push(`${L}: a who row marks "${span}", not the name "${name}"`);
    if (ask !== 'who' && span === name) fails.push(`${L}: a ${ask} row marks the name`);
    if (kind === 'count' && ask !== 'who' && /\s/.test(span)) fails.push(`${L}: a count mark "${span}" spans more than the number word`);
    for (const k of ORDER) if (qwords[k] && hasWordCi(t, qwords[k])) fails.push(`${L}: the question word "${qwords[k]}" is printed in the sentence`);
    return { p, t, span };
  };
  // 2026-11-15 (native reviewers, two rounds): a row about a named child carries NO portrait — the occupation figure (a chef,
  // a barber) contradicted the sentence. The rows of the fill and write faces are text only.
  const checkPortrait = (row, L) => {
    const imgs = [...row.querySelectorAll('img')];
    if (imgs.length) fails.push(`${L}: ${imgs.length} picture(s) beside a sentence about a named child (want none)`);
    return null;
  };
  const uniq = (row, L, needContent = true) => {
    const name = row.dataset.lcsName, frame = row.dataset.lcsFrame;
    if (!name) fails.push(`${L}: no name stamp`);
    if (names.has(nfd(name))) fails.push(`${L}: name "${name}" twice`); names.add(nfd(name));
    if (frames.has(frame)) fails.push(`${L}: frame "${frame}" twice`); frames.add(frame);
    if (needContent && !row.hasAttribute('data-ws-content')) fails.push(`${L}: no data-ws-content`);
  };
  /** the stretch faces: the lane grid fills the body; rows own their band */
  const laneGrid = (sel, L, contentOf, gapMax) => {
    const grid = root.querySelector('[data-lcs-lanes]');
    if (!grid) { fails.push('no lane grid'); return []; }
    const lanes = [...grid.querySelectorAll(sel)];
    const lastBottom = lanes.length ? Math.max(...lanes.map((ln) => r(ln).bottom)) : r(grid).top;
    if (body.bottom - lastBottom > BODY_FILL_TOL) fails.push(`the rows end ${Math.round(body.bottom - lastBottom)} px above the body bottom (sparse: rows must stretch)`);
    if (lastBottom > body.bottom + 0.6) fails.push(`the rows end ${Math.round(lastBottom - body.bottom)} px under the body bottom`);
    lanes.forEach((ln, i) => {
      const b = r(ln);
      const c = contentOf(ln);
      if (c) {
        const cs = getComputedStyle(ln);
        const pt = parseFloat(cs.paddingTop) || 0, pb = parseFloat(cs.paddingBottom) || 0, bt = parseFloat(cs.borderTopWidth) || 0, bb = parseFloat(cs.borderBottomWidth) || 0;
        const above = c.top - (b.top + pt + bt), below = (b.bottom - pb - bb) - c.bottom;
        if (above > LANE_BLANK_MAX + 0.6 || below > LANE_BLANK_MAX + 0.6) fails.push(`${L} ${i + 1}: blank ${Math.round(above)} above / ${Math.round(below)} below its content (> ${LANE_BLANK_MAX}: sparse)`);
        if (c.bottom > b.bottom + 0.6 || c.top < b.top - 0.6) fails.push(`${L} ${i + 1}: content spills out of its row`);
      }
      if (ln.scrollHeight > ln.clientHeight + 0.6) fails.push(`${L} ${i + 1}: overflow ${(ln.scrollHeight - ln.clientHeight).toFixed(1)} px`);
      if (i) { const gap = b.top - r(lanes[i - 1]).bottom; if (gap > gapMax + 0.6) fails.push(`${L} ${i + 1}: ${Math.round(gap)} px above it (> ${gapMax}: sparse)`); }
    });
    return lanes;
  };
  const contentBox = (el, sel) => { const kids = [...el.querySelectorAll(sel)].filter((k) => r(k).height); if (!kids.length) return null; return { top: Math.min(...kids.map((k) => r(k).top)), bottom: Math.max(...kids.map((k) => r(k).bottom)) }; };
  const botOf = (rows) => (rows.length ? rows.filter((x) => pred[x.picKind] === x.ask).length / rows.length : 0);

  if (mode === 'match' && root.dataset.lcsWhole === '1') {
    // Level Set 2026-09-29 (F1 d3): questions left, WHOLE answer sentences right, no pictures, >= twins names on two rows
    const pairs = +root.dataset.lcsPairs, twins = +root.dataset.lcsTwins, itemH = +root.dataset.lcsItemh, itemMax = +root.dataset.lcsItemmax;
    const match = root.querySelector('[data-lcs-match]');
    if (!match) return ['no match block'];
    const qs = [...match.querySelectorAll('[data-lcs-q]')], as = [...match.querySelectorAll('[data-lcs-a]')];
    if (qs.length !== pairs || as.length !== pairs) fails.push(`${qs.length} questions / ${as.length} answers, config says ${pairs}`);
    if (match.querySelector('img, svg')) fails.push('a picture on the whole-sentence match (the child reads the answers)');
    const qNames = qs.map((q) => q.dataset.lcsName);
    const shared = Object.values(qNames.reduce((m, n) => { m[n] = (m[n] || 0) + 1; return m; }, {})).filter((c) => c >= 2).length;
    if (shared < twins) fails.push(`${shared} names on two questions, config says >= ${twins} (the name alone would find the answer)`);
    const lits = as.map((a) => a.dataset.lcsLiteral);
    if (new Set(lits.map(nfd)).size !== lits.length) fails.push('an answer sentence twice');
    qs.forEach((q, i) => {
      const L = `question ${i + 1}`;
      const t = text(q.querySelector('[data-lcs-match-text]'));
      const ask = q.dataset.lcsAsk;
      if (!qwords[ask] || !t.startsWith(qPrefix + qwords[ask])) fails.push(`${L}: "${t}" does not open with "${qPrefix}${qwords[ask]}"`);
      if (!/\?$/.test(t)) fails.push(`${L}: "${t}" does not end with "?"`);
      // the question's own answer sentence is on the right and opens with the question's name
      const a = as.find((x) => +x.dataset.lcsA === i);
      if (!a) fails.push(`${L}: no answer ${i}`);
      else if (!text(a).startsWith(q.dataset.lcsName)) fails.push(`${L}: its answer "${text(a)}" does not open with "${q.dataset.lcsName}"`);
    });
    as.forEach((a, p) => {
      const L = `answer ${p + 1}`;
      if (+a.dataset.lcsA === p) fails.push(`${L}: sits at its own question's position (not deranged)`);
      const tp = a.querySelector('[data-lcs-match-text]');
      if (!tp || text(tp) !== a.dataset.lcsLiteral) fails.push(`${L}: prints "${tp ? text(tp) : ''}" not its sentence`);
      else if (fontOf(tp) < 16) fails.push(`${L}: font ${fontOf(tp)} < 16`);
      for (const k of ORDER) if (qwords[k] && hasWordCi(text(a), qwords[k])) fails.push(`${L}: the question word "${qwords[k]}" is printed in an answer`);
    });
    for (const [side, items] of [['question', qs], ['answer', as]]) {
      const last = Math.max(...items.map((it) => r(it).bottom));
      if (body.bottom - last > G1 + 6 + 0.6) fails.push(`${Math.round(body.bottom - last)} px of slack under the last ${side} item (> ${G1 + 6}: sparse)`);
      if (last > body.bottom + 0.6) fails.push(`the ${side} column ends under the body bottom`);
      items.forEach((it, i) => {
        const b = r(it);
        if (b.height < itemH - 0.6) fails.push(`${side} ${i + 1}: item ${b.height.toFixed(1)} < ${itemH}`);
        if (b.height > itemMax + 0.6) fails.push(`${side} ${i + 1}: item ${b.height.toFixed(1)} > itemMax ${itemMax}`);
        const tp = it.querySelector('[data-lcs-match-text]');
        if (tp && (r(tp).bottom > b.bottom + 0.6 || r(tp).top < b.top - 0.6)) fails.push(`${side} ${i + 1}: text spills out of its item`);
        if (tp && r(tp).height > 2 * 1.3 * fontOf(tp) + 1) fails.push(`${side} ${i + 1}: text wraps past 2 lines`);
        if (i) { const band = b.top - r(items[i - 1]).bottom; if (band > G1 + 0.6) fails.push(`${Math.round(band)} px between ${side} items ${i} and ${i + 1} (> ${G1}: sparse)`); }
      });
    }
    if (!qs.length) fails.push('non-vacuity: 0 questions');
    return fails;
  }

  if (mode === 'match') {
    const pairs = +root.dataset.lcsPairs, kinds = (root.dataset.lcsKinds || '').split(',').filter(Boolean), picPx = +root.dataset.lcsPicpx, itemH = +root.dataset.lcsItemh, itemMax = +root.dataset.lcsItemmax;
    const match = root.querySelector('[data-lcs-match]');
    if (!match) return ['no match block'];
    if (!match.hasAttribute('data-ws-content')) fails.push('the match block lacks data-ws-content');
    const qs = [...match.querySelectorAll('[data-lcs-q]')], as = [...match.querySelectorAll('[data-lcs-a]')];
    if (qs.length !== pairs || as.length !== pairs) fails.push(`${qs.length} questions / ${as.length} answers, config says ${pairs}`);
    if (pairs < 3 || pairs > 7) fails.push(`${pairs} pairs outside [3, 7]`);
    const asks = qs.map((q) => q.dataset.lcsAsk);
    if (new Set(asks).size !== asks.length) fails.push(`a kind asked twice: ${asks.join(',')} (two questions of one kind share an answer shape)`);
    if (asks.slice().sort().join(',') !== kinds.slice().sort().join(',')) fails.push(`asks ${asks.join(',')} != the page kinds ${kinds.join(',')}`);
    const rightKinds = as.map((a) => a.dataset.lcsKind);
    if (rightKinds.slice().sort().join(',') !== asks.slice().sort().join(',')) fails.push(`right kinds ${rightKinds.join(',')} != the left asks`);
    const literals = as.map((a) => a.dataset.lcsLiteral);
    if (new Set(literals.map(nfd)).size !== literals.length) fails.push('an answer literal twice');
    // the left column: question text, no picture, no answer literal anywhere
    qs.forEach((q, i) => {
      const L = `question ${i + 1}`;
      uniq(q, L, false);
      const t = text(q.querySelector('[data-lcs-match-text]'));
      const ask = q.dataset.lcsAsk;
      if (!qwords[ask]) fails.push(`${L}: ask "${ask}" is not in the qwords table`);
      else if (!t.startsWith(qPrefix + qwords[ask])) fails.push(`${L}: "${t}" does not open with "${qPrefix}${qwords[ask]}"`);
      if (!/\?$/.test(t)) fails.push(`${L}: "${t}" does not end with "?"`);
      for (const lit of literals) if (hasWordCi(t, lit)) fails.push(`${L}: "${t}" carries the answer literal "${lit}"`);
      if (q.querySelector('img, svg')) fails.push(`${L}: a picture on the question side (the picture-less left is the load-bearing act)`);
      const tp = q.querySelector('[data-lcs-match-text]');
      if (!tp) fails.push(`${L}: no text`);
      else { if (fontOf(tp) < 18) fails.push(`${L}: font ${fontOf(tp)} < 18`); if (r(tp).height > 2 * 1.3 * fontOf(tp) + 1) fails.push(`${L}: text wraps past 2 lines (${r(tp).height.toFixed(1)})`); }
      if (!q.querySelector('.ws-match-dot')) fails.push(`${L}: no dot`);
      if (r(q).width < 200) fails.push(`${L}: item ${r(q).width.toFixed(0)} wide`);
    });
    // the right column: rendered in a derangement; each picture matches its kind
    as.forEach((a, p) => {
      const L = `answer ${p + 1}`;
      const j = +a.dataset.lcsA;
      if (j === p) fails.push(`${L}: sits at its own question's position (not deranged)`);
      const kind = a.dataset.lcsKind;
      const img = a.querySelector('img'), clk = a.querySelector('[data-lcs-prim="clock"]');
      if (kind === 'when') { if (!clk) fails.push(`${L}: a when answer without a clock`); if (img) fails.push(`${L}: a when answer with a picture`); }
      else if (kind === 'who') { if (img || clk) fails.push(`${L}: a picture under a child's name (2026-11-15: no portrait)`); }
      else {
        if (!img) fails.push(`${L}: no picture`);
        else {
          if (!img.complete || img.naturalWidth === 0) fails.push(`${L}: broken picture`);
          const want = { who: 'person', what: 'thing', howmany: 'thing', where: 'place' }[kind];
          if (img.dataset.lcsPickind !== want) fails.push(`${L}: a ${img.dataset.lcsPickind} picture on a ${kind} answer (want ${want})`);
          if (kind === 'who' && !['m', 'f'].includes(img.dataset.lcsDepicted)) fails.push(`${L}: a portrait without a depicted tag`);
          if (r(img).width < Math.max(G1, picPx) - 0.6) fails.push(`${L}: picture ${r(img).width.toFixed(1)} < ${Math.max(G1, picPx)}`);
          if (srcs.has(img.src)) fails.push(`${L}: picture src twice`); srcs.add(img.src);
        }
        if (clk) fails.push(`${L}: a clock on a ${kind} answer`);
      }
      if (clk) { if (r(clk).width < CLOCK_FLOOR - 0.6) fails.push(`${L}: clock ${r(clk).width.toFixed(0)} < ${CLOCK_FLOOR}`); clk.querySelectorAll('text').forEach((tx) => { if (fontOf(tx) < 9) fails.push(`${L}: clock numerals ${fontOf(tx)} px`); }); }
      const badge = a.querySelector('[data-lcs-count-badge]');
      if (kind === 'howmany' && !badge) fails.push(`${L}: a howmany answer without its count badge`);
      if (kind !== 'howmany' && badge) fails.push(`${L}: a count badge on a ${kind} answer`);
      const tp = a.querySelector('[data-lcs-match-text]');
      if (!tp) fails.push(`${L}: no text`);
      else { if (text(tp) !== a.dataset.lcsLiteral) fails.push(`${L}: prints "${text(tp)}" not its literal`); if (fontOf(tp) < 20) fails.push(`${L}: font ${fontOf(tp)} < 20`); if (r(tp).height > 2 * 1.15 * fontOf(tp) + 2) fails.push(`${L}: literal wraps past 2 lines`); }
      if (!a.querySelector('.ws-match-dot')) fails.push(`${L}: no dot`);
    });
    const order = (match.dataset.lcsOrder || '').split(',').map(Number);
    if (order.join(',') !== as.map((a) => +a.dataset.lcsA).join(',')) fails.push('the order stamp differs from the rendered order');
    // no line pre-drawn: the only svg on the block is a clock or a count badge
    match.querySelectorAll('svg').forEach((s) => { if (s.dataset.lcsPrim !== 'clock' && !s.hasAttribute('data-lcs-count-badge')) fails.push('an svg on the match block that is neither a clock nor a badge (a line pre-drawn?)'); });
    // SPARSE (the G1-368 match precedent): items grow to itemMax, the band between consecutive items <= 44 (the G1 element
    // floor, tokens.density.G1.minElement), the slack under the last item <= 50 (44 + the block's 6 px padding)
    for (const [side, items] of [['question', qs], ['answer', as]]) {
      const last = Math.max(...items.map((it) => r(it).bottom));
      if (body.bottom - last > G1 + 6 + 0.6) fails.push(`${Math.round(body.bottom - last)} px of slack under the last ${side} item (> ${G1 + 6}: sparse)`);
      if (last > body.bottom + 0.6) fails.push(`the ${side} column ends under the body bottom`);
      items.forEach((it, i) => {
        const b = r(it);
        if (b.height < itemH - 0.6) fails.push(`${side} ${i + 1}: item ${b.height.toFixed(1)} < ${itemH}`);
        if (itemMax && b.height > itemMax + 0.6) fails.push(`${side} ${i + 1}: item ${b.height.toFixed(1)} > itemMax ${itemMax}`);
        const c = contentBox(it, 'img, svg[data-lcs-prim="clock"], [data-lcs-match-text]');
        if (c && (c.bottom > b.bottom + 0.6 || c.top < b.top - 0.6)) fails.push(`${side} ${i + 1}: content spills out of its item`);
        const tp = it.querySelector('[data-lcs-match-text]');
        if (tp && (r(tp).right > b.right - 6 + 0.6 || r(tp).left < b.left + 6 - 0.6)) fails.push(`${side} ${i + 1}: text past the item's edge`);
        if (i) { const band = b.top - r(items[i - 1]).bottom; if (band > G1 + 0.6) fails.push(`${Math.round(band)} px between ${side} items ${i} and ${i + 1} (> ${G1}: sparse)`); }
      });
      if (items.length && r(items[0]).top - rr.top > G1 + 6 + 0.6) fails.push(`the first ${side} item sits ${Math.round(r(items[0]).top - rr.top)} px under the stage top (sparse)`);
    }
    if (!qs.length) fails.push('non-vacuity: 0 questions');
    return fails;
  }

  if (mode === 'fill') {
    const nRows = +root.dataset.lcsRows, kinds = (root.dataset.lcsKinds || '').split(',').filter(Boolean), gapW = +root.dataset.lcsGapw, botMax = parseFloat(root.dataset.lcsBotmax), maxPer = +(root.dataset.lcsMaxperkind || 2);
    const noBank = root.dataset.lcsNobank === '1';   // Level Set 2026-09-29 (F2 d3): the word is written from memory
    const banner = root.querySelector('[data-lcs-bank-banner]');
    if (!banner && !noBank) fails.push('no bank banner (the face is bank:true)');
    if (banner && noBank) fails.push('a bank on the bank-less page');
    const bankWords = banner ? [...banner.querySelectorAll('[data-lcs-bank-word]')] : [];
    const bankSet = noBank ? kinds.map((k) => qwords[k]) : bankWords.map((w) => w.dataset.lcsBankWord);
    if (!noBank && bankSet.slice().sort().join('|') !== kinds.map((k) => qwords[k]).sort().join('|')) fails.push(`bank words ${bankSet.join('|')} != the qwords table ${kinds.map((k) => qwords[k]).join('|')}`);
    if (!noBank && bankSet.join('|') === kinds.map((k) => qwords[k]).join('|')) fails.push('the bank is in the fixed qwords order (position leak)');
    if (new Set(bankWords.map((w) => Math.round(r(w).top))).size > 1) fails.push('the bank wraps to two rows');
    bankWords.forEach((w) => { if (fontOf(w) < 16) fails.push(`bank word "${w.dataset.lcsBankWord}" font ${fontOf(w)} < 16`); if (text(w) !== w.dataset.lcsBankWord) fails.push(`bank word prints "${text(w)}" not "${w.dataset.lcsBankWord}"`); });
    if (banner && r(banner).top - rr.top > 8) fails.push('the bank does not sit at the stage top');
    const lanes = laneGrid('[data-lcs-row]', 'lane', (ln) => contentBox(ln, 'p, img'), 8);
    if (lanes.length !== nRows) fails.push(`${lanes.length} lanes, config says ${nRows}`);
    if (nRows < 6 || nRows > 12) fails.push(`${nRows} rows outside [6, 12]`);
    const hist = {}, botRows = [];
    lanes.forEach((row, i) => {
      const L = `lane ${i + 1}`;
      const ask = row.dataset.lcsAsk, name = row.dataset.lcsName, kind = row.dataset.lcsKind, answer = row.dataset.lcsAnswer;
      uniq(row, L);
      if (!kinds.includes(ask)) fails.push(`${L}: ask "${ask}" is not a bank kind`);
      if (answer !== qwords[ask]) fails.push(`${L}: answer stamp "${answer}" != qwords.${ask} "${qwords[ask]}"`);
      if (!bankSet.includes(answer)) fails.push(`${L}: the answer "${answer}" is not in the bank`);
      // line 1: prefix + ONE empty box + the rest; the answer literal nowhere in the lane
      const q = row.querySelector('[data-lcs-question]');
      if (!q) fails.push(`${L}: no question line`);
      else {
        const boxes = [...q.querySelectorAll('[data-lcs-gapbox]')];
        if (boxes.length !== 1) fails.push(`${L}: ${boxes.length} gap boxes`);
        const box = boxes[0];
        if (box) {
          if (text(box)) fails.push(`${L}: the gap box is not empty ("${text(box)}")`);
          if (Math.abs(r(box).width - gapW) > 1) fails.push(`${L}: gap box ${r(box).width.toFixed(1)} != the page gapW ${gapW}`);
          if (r(box).width < 110 - 0.6 || r(box).height < 36 - 0.6) fails.push(`${L}: gap box ${r(box).width.toFixed(0)} x ${r(box).height.toFixed(0)} under the 110 x 36 floor`);
          const before = q.textContent.slice(0, q.textContent.indexOf(box.textContent) ).trim();
          // the prefix is everything before the box: exactly qPrefix
          const nodesBefore = []; for (const n of q.childNodes) { if (n === box) break; nodesBefore.push(n.textContent); }
          if (nodesBefore.join('').trim() !== qPrefix.trim()) fails.push(`${L}: text before the box "${nodesBefore.join('')}" != the prefix "${qPrefix}"`);
          void before;
        }
        const rest = text(q).replace(qPrefix, '').trim();
        if (!rest || !/\?$/.test(rest)) fails.push(`${L}: the rest "${rest}" does not end with "?"`);
        if (hasWordCi(rest, answer) || nfd(rest).startsWith(nfd(answer))) fails.push(`${L}: the answer "${answer}" is printed in the question line`);
        if (r(q).height > 42.6) fails.push(`${L}: the question line wraps (${r(q).height.toFixed(1)} px)`);
        if (q.scrollWidth > q.clientWidth + 0.6) fails.push(`${L}: the question line overflows its column (${q.scrollWidth} > ${q.clientWidth})`);
        if (fontOf(q) < 16) fails.push(`${L}: question font ${fontOf(q)} < 16`);
      }
      const s = checkSentence(row, L, ask, name, kind);
      if (s && hasWordCi(s.t, answer)) fails.push(`${L}: the answer "${answer}" is printed in the sentence`);
      if (row.querySelector('[data-lcs-chip]')) fails.push(`${L}: a chip on the fill face`);
      const img = checkPortrait(row, L, G1);
      if (img) botRows.push({ picKind: img.dataset.lcsPickind, ask });
      hist[ask] = (hist[ask] || 0) + 1;
    });
    for (const k of kinds) { if (!(hist[k] >= 1)) fails.push(`kind "${k}" never asked (every bank word must be an answer once)`); if (hist[k] > maxPer) fails.push(`kind "${k}" asked ${hist[k]} > ${maxPer} times`); }
    const bot = botOf(botRows);
    if (bot > botMax + 1e-9) fails.push(`pictureBot ${bot.toFixed(2)} > ${botMax}`);
    if (!lanes.length) fails.push('non-vacuity: 0 lanes');
    return fails;
  }

  if (mode === 'sort') {
    const nTiles = +root.dataset.lcsTiles, perBin = +root.dataset.lcsPerbin, kinds = (root.dataset.lcsKinds || '').split(',').filter(Boolean), binW = +root.dataset.lcsBinw, binH = +root.dataset.lcsBinh, stackWant = +root.dataset.lcsStack, guard = +root.dataset.lcsTileguard;
    let heads = [];
    try { heads = JSON.parse(root.dataset.lcsHeads || '[]'); } catch (e) { fails.push('heads stamp is not json'); }
    const sort = root.querySelector('[data-lcs-sort]');
    if (!sort) return ['no sort block'];
    if (!sort.hasAttribute('data-ws-content')) fails.push('the sort block lacks data-ws-content');
    const shelf = sort.querySelector('[data-lcs-shelf]');
    const tiles = [...sort.querySelectorAll('[data-lcs-sortword]')], bins = [...sort.querySelectorAll('[data-lcs-sortbin]')];
    if (tiles.length !== nTiles) fails.push(`${tiles.length} tiles, config says ${nTiles}`);
    if (nTiles < 6 || nTiles > 12) fails.push(`${nTiles} tiles outside [6, 12]`);
    if (bins.length !== kinds.length || bins.length !== heads.length) fails.push(`${bins.length} bins for ${kinds.length} kinds / ${heads.length} heads`);
    if (bins.length < 2) fails.push('< 2 bins');
    bins.forEach((b, i) => {
      const L = `bin ${i + 1}`;
      if (+b.dataset.lcsSortbin !== i) fails.push(`${L}: stamped ${b.dataset.lcsSortbin}`);
      const head = b.querySelector('[data-lcs-sorthead]');
      if (!head) fails.push(`${L}: no head`);
      else {
        if (text(head) !== heads[i]) fails.push(`${L}: head "${text(head)}" != "${heads[i]}"`);
        if (!/\?$/.test(text(head))) fails.push(`${L}: head "${text(head)}" does not end with "?"`);
        if (kinds[i] && qwords[kinds[i]] && !hasWordCi(text(head), qwords[kinds[i]]) && !b.dataset.lcsAlias) { /* a nominative alias (fi Mikä?) is declared on the bank; the node check reads it */ }
        if (fontOf(head) < 16) fails.push(`${L}: head font ${fontOf(head)}`);
      }
      const bin = b.querySelector('.ws-bin');
      if (!bin) fails.push(`${L}: no bin box`);
      else {
        if (Math.abs(r(bin).width - binW) > 1) fails.push(`${L}: bin ${r(bin).width.toFixed(1)} wide != ${binW}`);
        if (Math.abs(r(bin).height - binH) > 1) fails.push(`${L}: bin ${r(bin).height.toFixed(1)} high != ${binH}`);
        if (bin.querySelector('[data-lcs-sortword]')) fails.push(`${L}: a tile pre-placed in the bin`);
        if (text(bin)) fails.push(`${L}: text in the bin ("${text(bin)}")`);
        const lines = [...bin.querySelectorAll('line')];
        const load = tiles.filter((t) => +t.dataset.lcsKey === i).length;
        if (load !== perBin) fails.push(`${L}: receives ${load} tiles, want ${perBin}`);
        if (lines.length < load) fails.push(`${L}: ${lines.length} ruled lines < ${load} tiles`);
        const gapY = +b.dataset.lcsGapy;
        if (!(gapY >= 34)) fails.push(`${L}: gapY ${gapY} < 34`);
        const lastY = lines.length ? Math.max(...lines.map((ln) => +ln.getAttribute('y1'))) : 0;
        if (r(bin).height - lastY > 64) fails.push(`${L}: the last line sits ${Math.round(r(bin).height - lastY)} px above the bin bottom (sparse: the lines must fill the bin)`);
      }
    });
    if (new Set(heads.map(nfd)).size !== heads.length) fails.push('two heads coincide');
    const headSet = new Set(heads.map((h) => nfd(h).replace(/[?¿]/g, '').trim()));
    const qLits = new Set(ORDER.map((k) => qwords[k]).filter(Boolean).map(nfd));
    const seen = new Set();
    const tops = new Set();
    tiles.forEach((t, i) => {
      const L = `tile ${i + 1}`;
      const w = t.dataset.lcsSortword;
      if (text(t) !== w) fails.push(`${L}: prints "${text(t)}" not its stamp "${w}"`);
      if (seen.has(nfd(w))) fails.push(`${L}: "${w}" twice`); seen.add(nfd(w));
      if (headSet.has(nfd(w).replace(/[?¿]/g, '').trim()) || qLits.has(nfd(w).replace(/[?¿]/g, '').trim())) fails.push(`${L}: "${w}" equals a head / a question word`);
      const k = +t.dataset.lcsKey;
      if (!(k >= 0 && k < bins.length)) fails.push(`${L}: key ${t.dataset.lcsKey} out of range`);
      if (r(t).height < G1 - 0.6) fails.push(`${L}: ${r(t).height.toFixed(1)} high < ${G1}`);
      if (fontOf(t) < 16) fails.push(`${L}: font ${fontOf(t)}`);
      const textW = r(t).width - 28;
      if (textW > guard + 12 + 0.6) fails.push(`${L}: "${w}" text ${textW.toFixed(0)} px > ${guard + 12} (the tile guard)`);
      if (!shelf || !shelf.contains(t)) fails.push(`${L}: not on the shelf`);
      tops.add(Math.round(r(t).top));
    });
    const shelfRows = +(root.dataset.lcsShelfrows || 2);
    if (tops.size > shelfRows) fails.push(`the shelf wraps to ${tops.size} rows (the fixed stack keys on ${shelfRows})`);
    if (shelf && root.dataset.lcsShelfrows && Math.abs(r(shelf).height - (shelfRows === 2 ? 122 : 176)) > 1) fails.push(`the shelf is ${r(shelf).height.toFixed(0)} high, not the fixed ${shelfRows}-row height`);
    if (sort.querySelector('img')) fails.push('a picture on the sort face (the constituent alone decides)');
    if (sort.querySelector('[data-lcs-chip], [data-lcs-sentence]')) fails.push('a chip / sentence on the sort face');
    // SPARSE: the fixed stack fills the 677 budget; one line of slack at most
    if (shelf && bins.length) {
      const stackTop = r(shelf).top, stackBottom = Math.max(...bins.map((b) => r(b).bottom));
      const stack = stackBottom - stackTop;
      if (Math.abs(stack - stackWant) > 4) fails.push(`stack ${Math.round(stack)} != the fixed ${stackWant}`);
      if (stack < 660) fails.push(`stack ${Math.round(stack)} < 660 (sparse)`);
      if (body.bottom - stackBottom > SLACK_MAX) fails.push(`slack ${Math.round(body.bottom - stackBottom)} px under the bins (> ${SLACK_MAX}: sparse)`);
      if (stackBottom > body.bottom + 0.6) fails.push(`the bins end ${Math.round(stackBottom - body.bottom)} px under the body bottom`);
      if (stackTop - rr.top > 8) fails.push('the shelf does not sit at the stage top');
    }
    if (!tiles.length) fails.push('non-vacuity: 0 tiles');
    return fails;
  }

  if (mode === 'write' && root.dataset.lcsTwo === '1') {
    // Level Set 2026-09-29 (F4 d3): each sentence carries TWO marks (the name + the other part) over TWO bare rulings
    const nRows = +root.dataset.lcsRows, glyphH = +root.dataset.lcsGlyphh, w = +root.dataset.lcsW, picPx = +root.dataset.lcsPicpx;
    const rows = laneGrid('[data-lcs-row]', 'row', (ln) => contentBox(ln, 'p, img, svg'), 6);
    if (rows.length !== nRows) fails.push(`${rows.length} rows, config says ${nRows}`);
    if (root.querySelector('[data-lcs-bank-banner], [data-lcs-chip], [data-lcs-starter]')) fails.push('a bank / chip / starter on the write face');
    const pageText = nfd(root.textContent);
    rows.forEach((row, i) => {
      const L = `row ${i + 1}`;
      const name = row.dataset.lcsName;
      uniq(row, L);
      const asks = (row.dataset.lcsAsks || '').split(',');
      let answers = [];
      try { answers = JSON.parse(row.dataset.lcsAnswers || '[]'); } catch (e) { fails.push(`${L}: answers stamp is not json`); }
      if (asks.length !== 2 || asks[0] !== 'who' || asks[1] === 'who') fails.push(`${L}: asks "${asks.join(',')}" (want who + one other)`);
      if (answers.length !== 2) fails.push(`${L}: ${answers.length} answers`);
      answers.forEach((a, k) => {
        if (!a.startsWith(qPrefix + (qwords[asks[k]] || '\u0000'))) fails.push(`${L}: answer "${a}" does not open with "${qPrefix}${qwords[asks[k]]}"`);
        if (!/\?$/.test(a)) fails.push(`${L}: answer "${a}" does not end with "?"`);
        if (pageText.includes(nfd(a))) fails.push(`${L}: the question "${a}" is printed on the page`);
        if (glyphs(a) * 18 + 16 > w + 0.6) fails.push(`${L}: "${a}" needs more than the ${w} ruling`);
      });
      const ps = [...row.querySelectorAll('[data-lcs-sentence]')];
      if (ps.length !== 1) fails.push(`${L}: ${ps.length} sentences`);
      else {
        const t = text(ps[0]);
        const marks = [...ps[0].querySelectorAll('[data-lcs-mark]')].map((m) => m.textContent.trim());
        if (marks.length !== 2) fails.push(`${L}: ${marks.length} marks (want 2)`);
        else { if (marks[0] !== name) fails.push(`${L}: the first mark "${marks[0]}" is not the name "${name}"`); if (marks[1] === name) fails.push(`${L}: both marks are the name`); }
        if (!t.startsWith(name)) fails.push(`${L}: the sentence does not open with the name`);
        if (r(ps[0]).height > 26.6) fails.push(`${L}: the sentence wraps`);
        if (ps[0].scrollWidth > ps[0].clientWidth + 0.6) fails.push(`${L}: the sentence overflows its column`);
        for (const k of ORDER) if (qwords[k] && hasWordCi(t, qwords[k])) fails.push(`${L}: the question word "${qwords[k]}" is printed in the sentence`);
      }
      const svgs = [...row.querySelectorAll('svg[data-lcs-prim="writing-row"]')];
      if (svgs.length !== 2) fails.push(`${L}: ${svgs.length} writing rows (want 2)`);
      svgs.forEach((svg) => {
        if (svg.querySelector('text')) fails.push(`${L}: text printed on a ruling`);
        if (r(svg).width < w - 0.6) fails.push(`${L}: ruling ${r(svg).width.toFixed(0)} < ${w}`);
        if (r(svg).height < glyphH + 20 - 0.6) fails.push(`${L}: ruling ${r(svg).height.toFixed(0)} high < glyphH + 20`);
      });
      checkPortrait(row, L, Math.max(G2, picPx));
    });
    if (!rows.length) fails.push('non-vacuity: 0 rows');
    return fails;
  }

  if (mode === 'write') {
    const nRows = +root.dataset.lcsRows, kinds = (root.dataset.lcsKinds || '').split(',').filter(Boolean), glyphH = +root.dataset.lcsGlyphh, w = +root.dataset.lcsW, picPx = +root.dataset.lcsPicpx, botMax = parseFloat(root.dataset.lcsBotmax);
    const rows = laneGrid('[data-lcs-row]', 'row', (ln) => contentBox(ln, 'p, img, svg'), 6);
    if (rows.length !== nRows) fails.push(`${rows.length} rows, config says ${nRows}`);
    if (nRows < 6 || nRows > 16) fails.push(`${nRows} rows outside [6, 16]`);
    if (root.querySelector('[data-lcs-bank-banner]')) fails.push('a bank on the write face');
    if (root.querySelector('[data-lcs-chip]')) fails.push('a chip on the write face');
    const withStarters = root.dataset.lcsStarters === '1';   // Level Set 2026-09-29 (F4 d1): the question word is printed on the ruling
    if (!withStarters && root.querySelector('[data-lcs-starter]')) fails.push('a starter on the ruling (the question is the child\'s)');
    if (!(glyphH >= 24)) fails.push(`glyphH ${glyphH} < 24`);
    const pageText = nfd(root.textContent);
    const hist = {}, botRows = [];
    rows.forEach((row, i) => {
      const L = `row ${i + 1}`;
      const ask = row.dataset.lcsAsk, name = row.dataset.lcsName, answer = row.dataset.lcsAnswer, frame = row.dataset.lcsFrame;
      uniq(row, L);
      if (!kinds.includes(ask)) fails.push(`${L}: ask "${ask}" is not a page kind`);
      if (!answer) fails.push(`${L}: no answer stamp`);
      else {
        if (!answer.startsWith(qPrefix + (qwords[ask] || '\u0000'))) fails.push(`${L}: the answer "${answer}" does not open with "${qPrefix}${qwords[ask]}"`);
        if (!/\?$/.test(answer)) fails.push(`${L}: the answer "${answer}" does not end with "?"`);
        if (pageText.includes(nfd(answer))) fails.push(`${L}: the canonical question "${answer}" is printed on the page`);
        if (glyphs(answer) * 18 + 16 > w + 0.6) fails.push(`${L}: "${answer}" needs ${glyphs(answer) * 18 + 16} px > the ${w} ruling`);
      }
      checkSentence(row, L, ask, name, row.dataset.lcsKind);
      const cells = [...row.querySelectorAll('[data-lcs-ruling-cell]')];
      if (cells.length !== 1) fails.push(`${L}: ${cells.length} ruling cells`);
      const svgs = row.querySelectorAll('svg[data-lcs-prim="writing-row"]');
      if (svgs.length !== 1) fails.push(`${L}: ${svgs.length} writing rows`);
      const svg = svgs[0];
      if (svg && withStarters) {
        const st = [...svg.querySelectorAll('text')];
        const want = qPrefix + (qwords[ask] || '');
        if (st.length !== 1 || !st[0].hasAttribute('data-lcs-starter')) fails.push(`${L}: ${st.length} texts on the ruling (want exactly the starter)`);
        else { if (text(st[0]) !== want) fails.push(`${L}: the starter "${text(st[0])}" != "${want}"`); if (answer && !answer.startsWith(text(st[0]))) fails.push(`${L}: the starter does not open the question`); }
      }
      if (svg) {
        if (!withStarters && svg.querySelector('text')) fails.push(`${L}: text printed on the ruling`);
        if (r(svg).width < w - 0.6) fails.push(`${L}: ruling ${r(svg).width.toFixed(0)} < ${w}`);
        if (r(svg).height < glyphH + 20 - 0.6) fails.push(`${L}: ruling ${r(svg).height.toFixed(0)} high < glyphH + 20`);
        if (svg.querySelectorAll('line').length < 3) fails.push(`${L}: fewer than 3 school lines`);
      }
      const img = checkPortrait(row, L, Math.max(G2, picPx));
      if (img) botRows.push({ picKind: img.dataset.lcsPickind, ask });
      void frame;
      hist[ask] = (hist[ask] || 0) + 1;
    });
    for (const k of kinds) if (!(hist[k] >= 1)) fails.push(`kind "${k}" never asked`);
    if (Object.keys(hist).length < 2) fails.push('only one question word is ever the answer');
    const bot = botOf(botRows);
    if (bot > botMax + 1e-9) fails.push(`pictureBot ${bot.toFixed(2)} > ${botMax}`);
    if (!rows.length) fails.push('non-vacuity: 0 rows');
    return fails;
  }

  if (mode === 'ask') {
    const nRows = +root.dataset.lcsRows, kinds = (root.dataset.lcsKinds || '').split(',').filter(Boolean), glyphH = +root.dataset.lcsGlyphh, h = +root.dataset.lcsH, tile = +root.dataset.lcsTile, time = +root.dataset.lcsTime;
    const scene = root.querySelector('[data-lcs-ask-scene]'), lane = root.querySelector('[data-lcs-starters]');
    const withBank = root.dataset.lcsBank === '1';   // Level Set 2026-09-29 (F5 d3): the six words in a bank, bare rulings
    const banner = root.querySelector('[data-lcs-bank-banner]');
    if (withBank) {
      if (!banner) fails.push('no bank on the bank page');
      else {
        const words = [...banner.querySelectorAll('[data-lcs-bank-word]')].map((x) => x.dataset.lcsBankWord);
        if (words.length !== 6 || new Set(words.map(nfd)).size !== 6) fails.push(`${words.length} bank words (want 6 distinct)`);
        if (new Set(banner.querySelectorAll('[data-lcs-bank-word]').length ? [...banner.querySelectorAll('[data-lcs-bank-word]')].map((x) => Math.round(r(x).top)) : []).size > 1) fails.push('the bank wraps to two rows');
        if (r(banner).top - rr.top > 8) fails.push('the bank does not sit at the stage top');
      }
    }
    if (!scene) fails.push('no scene'); if (!lane) fails.push('no starter lane');
    if (scene) {
      if (!scene.hasAttribute('data-ws-content')) fails.push('the scene lacks data-ws-content');
      const tilesEl = [...scene.querySelectorAll('[data-lcs-scene-tile]')];
      if (tilesEl.length !== 4) fails.push(`${tilesEl.length} scene tiles (want 4)`);
      if (tilesEl.map((t) => t.dataset.lcsSceneTile).join(',') !== 'person,thing,place,clock') fails.push(`scene tiles ${tilesEl.map((t) => t.dataset.lcsSceneTile).join(',')}`);
      tilesEl.forEach((t) => {
        const L = `tile ${t.dataset.lcsSceneTile}`;
        if (r(t).width < 100 + 12 - 0.6) fails.push(`${L}: ${r(t).width.toFixed(0)} wide < 112`);
        const img = t.querySelector('img'), clk = t.querySelector('[data-lcs-prim="clock"]');
        if (t.dataset.lcsSceneTile === 'clock') {
          if (!clk) fails.push(`${L}: no clock`);
          else { if (+clk.dataset.lcsH !== time) fails.push(`${L}: clock shows ${clk.dataset.lcsH}, the scene stamps ${time}`); if (+clk.dataset.lcsM !== 0) fails.push(`${L}: minutes ${clk.dataset.lcsM}`); if (r(clk).width < CLOCK_FLOOR - 0.6) fails.push(`${L}: clock ${r(clk).width.toFixed(0)} < ${CLOCK_FLOOR}`); clk.querySelectorAll('text').forEach((tx) => { if (fontOf(tx) < 9) fails.push(`${L}: numerals ${fontOf(tx)} px`); }); }
        } else {
          if (!img) fails.push(`${L}: no picture`);
          else { if (!img.complete || img.naturalWidth === 0) fails.push(`${L}: broken picture`); if (r(img).width < tile - 0.6) fails.push(`${L}: picture ${r(img).width.toFixed(0)} < ${tile}`); if (img.dataset.lcsPickind !== t.dataset.lcsSceneTile) fails.push(`${L}: a ${img.dataset.lcsPickind} picture`); if (srcs.has(img.src)) fails.push(`${L}: src twice`); srcs.add(img.src); }
        }
        const outside = [...t.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join('');
        if (outside || (t.dataset.lcsSceneTile !== 'clock' && text(t))) fails.push(`${L}: text printed on the scene ("${outside || text(t)}")`);
      });
      if (!withBank && r(scene).top - rr.top > 8) fails.push('the scene does not sit at the stage top');
    }
    if (lane) {
      if (!lane.hasAttribute('data-ws-content')) fails.push('the starter lane lacks data-ws-content');
      const rowsEl = [...lane.querySelectorAll('[data-lcs-ruling-row]')];
      if (rowsEl.length !== nRows || rowsEl.length !== kinds.length) fails.push(`${rowsEl.length} ruling rows, config says ${nRows} / ${kinds.length} starters`);
      const starters = withBank ? [] : (lane.dataset.lcsStarters || '').split(',');
      if (!withBank && starters.length !== kinds.length) fails.push(`starter stamp ${starters.join(',')} vs kinds ${kinds.join(',')}`);
      if (new Set(starters.map(nfd)).size !== starters.length) fails.push('a starter twice');
      if (!withBank) kinds.forEach((k, i) => { if (i < 4 && qwords[k] !== starters[i] && qPrefix + qwords[k] !== starters[i]) fails.push(`starter ${i + 1} "${starters[i]}" != qwords.${k} "${qwords[k]}"`); if (i >= 4 && ORDER.some((q) => nfd(qwords[q]) === nfd(starters[i]))) fails.push(`starter ${i + 1} "${starters[i]}" is a question word of the table (why / how only)`); });
      if (!(glyphH >= 24)) fails.push(`glyphH ${glyphH} < 24`);
      rowsEl.forEach((row, i) => {
        const L = `ruling ${i + 1}`;
        const svg = row.querySelector('svg[data-lcs-prim="writing-row"]');
        if (!svg) { fails.push(`${L}: no writing row`); return; }
        const st = [...svg.querySelectorAll('text')];
        if (withBank) { if (st.length) fails.push(`${L}: ${st.length} texts on a bare ruling`); }
        else if (st.length !== 1 || !st[0].hasAttribute('data-lcs-starter')) fails.push(`${L}: ${st.length} text nodes (want exactly the starter)`);
        else { if (text(st[0]) !== starters[i]) fails.push(`${L}: prints "${text(st[0])}", starter "${starters[i]}"`); if (fontOf(st[0]) < 16) fails.push(`${L}: starter font ${fontOf(st[0])}`); }
        if (Math.abs(r(svg).height - h) > 0.6) fails.push(`${L}: row ${r(svg).height.toFixed(0)} != h ${h}`);
        if (r(svg).width < 600) fails.push(`${L}: row ${r(svg).width.toFixed(0)} wide < 600`);
        if (i) { const gap = r(row).top - r(rowsEl[i - 1]).bottom; if (gap > 8.6) fails.push(`${L}: ${Math.round(gap)} px above it`); }
      });
    }
    if (root.querySelector('[data-lcs-sentence], [data-lcs-chip], [data-lcs-mark]') || (!withBank && banner)) fails.push('a sentence / chip / bank / mark on the open face');
    if (scene && lane) {
      const stack = r(lane).bottom - (withBank && banner ? r(banner).top : r(scene).top);
      if (stack < 660) fails.push(`stack ${Math.round(stack)} < 660 (sparse: the six rows must fill the 677 budget)`);
      if (body.bottom - r(lane).bottom > SLACK_MAX) fails.push(`slack ${Math.round(body.bottom - r(lane).bottom)} px under the rulings (> ${SLACK_MAX}: sparse)`);
      if (r(lane).bottom > body.bottom + 0.6) fails.push('the rulings end under the body bottom');
      if (r(lane).top - r(scene).bottom > 12.6) fails.push(`${Math.round(r(lane).top - r(scene).bottom)} px between the scene and the rulings`);
    }
    return fails;
  }
  return [`mode "${mode}" has no verify branch`];
}

module.exports = {
  id: ID,
  slug: 'question-words-who-what-where',
  gradeBand: 'G1',
  assetClass: 'icon-placement',
  exerciseType: KEY,
  themeAxis: { applicable: false },
  unitAxis: { applicable: false },
  difficulty: {
    // d1 = the unpublished scaffold (design §2 ladder): the marked referent's OWN picture at 64 (person / thing / place;
    // no when row, since a clock at 64 is refused); pictureBot is 1.0 by design, so botMax is not the base's 0.35.
    1: { mode: 'base', rows: 6, chips: ['who', 'what', 'where'], kinds: { who: 2, what: 2, where: 2 }, picOf: 'referent', picPx: 64, maxChars: 32, chipPx: 22, chipH: 44, chipPad: 14, rowMin: 96, maxThings: 3, botMax: 1 },
    2: { mode: 'base', rows: 7, chips: ['who', 'what', 'where'], kinds: { who: 2, what: 3, where: 2 }, picOf: 'subject', picPx: 56, maxChars: 40, chipPx: 20, chipH: 44, chipPad: 12, rowMin: 88, maxThings: 3, botMax: 0.35 },
    3: { mode: 'base', rows: 7, chips: ['who', 'what', 'where', 'when', 'howmany'], kinds: { who: 2, what: 2, where: 1, when: 1, howmany: 1 }, picOf: 'subject', picPx: 56, maxChars: 48, chipPx: 20, chipH: 44, chipPad: 12, rowMin: 88, maxThings: 4, botMax: 0.35, unpublished: true },
  },
  i18n: {
    en: {
      title: 'Question Words: Who, What, Where',
      instruction: 'Read the sentence. Look at the highlighted words. Circle the question word that asks for them.',
    },
  },
  KIND_ORDER, KIND_ASK, ASK_KIND,
  chipEst, chipW, stripFits, thingSlotOf, slotValues, fillFrame, markOf, questionOf, gapOf, pinThing, thingPool, clashKeys, pictureBot, resolveBase, compose,
  FACES, bankW, gapWidthOf, tileTextOf, tileEst, shelfRowsEst, need, resolveMatch, resolveFill, resolveSort, resolveWrite, resolveAsk, dealFace, faceData, TILE_GUARD, SORT_STACK,

  /** The real data doors: the family bank, the pronouns bank (persons), the b3 instructions objForms (things). */
  _deps(loc) {
    const bank = loadBank(KEY, loc);
    const pron = loadBank('pronouns', loc);
    const objForms = (loadB3('instructions', loc) || {}).objForms || {};
    return { bank, pron, objForms };
  },

  build({ theme, difficulty, locale }, ctx) {
    const loc = (locale || 'en').slice(0, 2);
    const deps = this._deps(loc);
    const { pron, objForms } = deps;
    // Level Set 2026-09-29: the published page (level 2, copy 1) reads the published bank ONLY, byte-identical; every
    // other copy reads it with the native panels' corrections (data/b4/question-words-levelset.json)
    const published = Number(difficulty) === 2 && ((ctx && ctx.variant) || 1) === 1;
    const bank = published ? deps.bank : levelSetBank(deps.bank, loc);
    const d = this.difficulty[difficulty];
    // Level Set 2026-09-29: the screen version / answer key wrap the SAME printed instance (the print build, then the
    // page drives both); the published page (level 2, copy 1) is never asked for either, so its print stays byte-identical
    if (this.interactive && ctx && (ctx.interactive || ctx.answerKey)) {
      // keyPadB (a QA retry knob, 2026-10-18): a bottom padding under the KEY's rows only — the printed page must keep its rows
      // stretched to the body bottom (its sparse rule), but a seated key answer's descender can reach past the footer line
      const dk = ctx.answerKey && d.keyPadB ? { ...d, padB: d.keyPadB } : d;
      const built = this._buildWith(bank, dk, { theme, locale: loc, pron, objForms }, { ...ctx, interactive: false, answerKey: false });
      return QW_SCREEN.screenOrKey((d && d.mode) || 'base', built, ctx, loc, bank);
    }
    return this._buildWith(bank, d, { theme, locale: loc, pron, objForms }, ctx);
  },
  interactive: interactiveFor('base'), interactiveFor,

  /**
   * THE ITEM BANK (Part 7.6; docs/daily-teaching-system/PART-7-DESIGN.md "7.6") — the unit checks' page, 2026-11-15 (the
   * reviewers of the en / de / sv checks):
   *   base (G1-353)  each card asks ALL THREE of who · what · where (one sentence each, in a drawn order, the level's chip
   *                  strip under each, the right chip carrying data-lcs-correct): two cards of one sentence each could never
   *                  ask the lesson's three words (de "Wer" and sv "vad" were the answer on no card of either form)
   *   write (G2-356) one sentence per card, and ONE sentence per frame: its name, thing, place and time are the frame's own
   *                  (the first of the bank that fits), so form B cannot ask form A's frame again with another name and
   *                  number (de "Max schläft um acht Uhr" after "Leon schläft um sieben Uhr" — the same card twice)
   * The rows carry no picture (as on the worksheet: no portrait beside a sentence about a named child). Every other face
   * gives the check its page as it is.
   */
  checkPage({ theme, difficulty, locale }, ctx) {
    const d = this.difficulty[difficulty] || this.difficulty[2];
    const loc = (locale || 'en').slice(0, 2);
    if (!d || (d.mode && d.mode !== 'base' && d.mode !== 'write')) return this.build({ theme, difficulty, locale }, ctx);
    const { checkGrid } = require('../../lib/check-page.js');
    const deps = this._deps(loc);
    const bank = levelSetBank(deps.bank, loc);
    const data = faceData(bank, loc, deps.pron, deps.objForms);
    const rng = ctx.rng;
    if (!d.mode || d.mode === 'base') {
      const chips = (d.chips || ['who', 'what', 'where']).map((k) => ({ kind: k, label: bank.qwords[k] }));
      const cfg = resolveBase({ ...d, rows: 6, chips: ['who', 'what', 'where'], kinds: { who: 2, what: 2, where: 2 }, picOf: 'subject' }, bank);
      const cards = [];
      for (let deal = 0; deal < 4; deal++) {
        const rows = compose(rng, bank, cfg, loc, data);
        if (!rows) throw new Error(`${ID} checkPage: ${loc} cannot deal the check's rows — refuse`);
        for (let k = 0; k < 2; k++) {
          const three = rng.shuffle(['who', 'what', 'where'].map((a) => rows.filter((r) => r.ask === a)[k]));
          cards.push(three.map((r, i) => answerRow({
            n: i + 1, src: null, frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name, slots: { ...r.slots, key: rowKey(r) },
            text: r.text, span: r.span, chips, chipPx: cfg.chipPx, chipPad: cfg.chipPad, rowH: cfg.chipH, padding: '4px 10px',
          }).replace(/<span data-lcs-badge [^>]*>\d+<\/span>/, '').replace('grid-template-columns:30px 12px 1fr', 'grid-template-columns:1fr')
            .replace(/grid-column:3;/g, 'grid-column:1;').replace(`data-lcs-chip="${r.ask}"`, `data-lcs-chip="${r.ask}" data-lcs-correct="1"`)).join(''));
        }
      }
      return { bodyHtml: `<div data-lcs-check-page>${checkGrid(cards.map((c) => `<div style="display:flex;flex-direction:column;gap:6px">${c}</div>`))}</div>`, meta: {} };
    }
    // write: one sentence per frame (see above); the two-question page (Level Set d3) gives its page as it is
    const cfg = resolveWrite(d, bank);
    if (cfg.twoAsks) return this.build({ theme, difficulty, locale }, ctx);
    const two = false;
    const places = data.places.filter((p) => p.text);
    const cards = [];
    for (const [fi, f] of rng.shuffle(bank.frames.map((x, i) => [i, x]))) {
      if (cards.length === 7) break;
      const ask = rng.pick(['who', KIND_ASK[f.kind]]);
      if (!cfg.kinds[ask]) continue;
      const name = data.names[fi % data.names.length];
      let row = null;
      const tryCtx = (c) => {
        try {
          const text = fillFrame(f, c), span = markOf(f, ask, c), question = questionOf(f, ask, c);
          if (glyphs(text) > cfg.sentenceMax || glyphs(question) > cfg.maxChars || need(question) > cfg.w) return null;
          if (two) { const qw = questionOf(f, 'who', c); if (glyphs(qw) > cfg.maxChars || need(qw) > cfg.w) return null; return { text, spans: [markOf(f, 'who', c), span], answers: [qw, question], ctx: c }; }
          return { text, span, question, ctx: c };
        } catch (e) { return null; }
      };
      if (f.kind === 'thing' || f.kind === 'count') {
        const at = (fi * 7) % data.pool.length;   // each frame starts at its own place in the (sorted) pool
        for (const th of data.pool.slice(at).concat(data.pool.slice(0, at))) {
          if ((bank.avoidThings || []).includes(th.key) || !thingFits(f, th)) continue;          if (f.kind === 'count' && bank.genderFilter && bank.genderFilter.count && th.gender !== bank.genderFilter.count) continue;
          if ((row = tryCtx({ name, thing: th, n: f.kind === 'count' ? (bank.numbers || [2, 3, 4, 5])[fi % (bank.numbers || [2, 3, 4, 5]).length] : null, loc }))) break;
        }
      } else if (f.kind === 'place') {
        for (const p of places.slice(fi % places.length).concat(places.slice(0, fi % places.length))) {
          if ((bank.placeBan && (bank.placeBan[f.id] || []).includes(p.key)) || placeRefused(p, loc)) continue;
          if ((row = tryCtx({ name, place: p, loc }))) break;
        }
      } else if (f.kind === 'time') {
        for (const t of data.times.slice(fi % data.times.length).concat(data.times.slice(0, fi % data.times.length))) {
          if (!timeFits(f, t)) continue;
          if ((row = tryCtx({ name, time: t, loc }))) break;
        }
      }
      if (!row) continue;
      const n = cards.length + 1;
      const slots = { ...slotValues(row.ctx), key: row.ctx.thing ? row.ctx.thing.key : row.ctx.place ? row.ctx.place.key : row.ctx.time ? String(row.ctx.time.h) : '' };
      cards.push(two
        ? writeRow2({ n, src: null, frame: f.id, kind: f.kind, asks: ['who', ask], name: name.name, slots, text: row.text, spans: row.spans, answers: row.answers, w: cfg.ruleW, h: cfg.h, glyphH: cfg.glyphH, fontPx: cfg.fontPx, picPx: cfg.picPx })
        : writeRow({ n, src: null, frame: f.id, kind: f.kind, ask, name: name.name, slots, text: row.text, span: row.span, answer: row.question, w: cfg.ruleW, h: cfg.h, glyphH: cfg.glyphH, fontPx: cfg.fontPx, picPx: cfg.picPx,
          ...(cfg.starter ? { starter: (bank.qPrefix || '') + bank.qwords[ask] } : {}) }));
    }
    if (cards.length < 6) throw new Error(`${ID} checkPage: ${loc} gives ${cards.length} write cards (< 6) — refuse`);
    return { bodyHtml: `<div data-lcs-check-page>${checkGrid(cards)}</div>`, meta: {} };
  },
  /** What makes a Level Set copy different: its things, places, times (the rows' words), or its tiles. */
  levelSetWords(m) {
    if (m.tiles) return m.tiles.map((t) => t.text);
    if (m.face === 'ask') return [m.name, m.thing, m.place, 't' + m.time];
    // the names are the cast (12 per locale; an 8-row page uses 8 of them), not the content: a copy is new when its things, places and times are
    return (m.rows || []).flatMap((r) => [r.thing, r.place, r.time == null ? null : 't' + r.time]).filter((x) => x != null);
  },

  /** The whole build over an INJECTED bank + resolved config (+ injected persons / objForms) — the gate's poison seam. */
  _buildWith(bank, d, { locale, pron, objForms }, ctx) {
    if (!d) throw new Error(`${ID}: no difficulty config`);
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    if (!bank || !bank.qwords || !Array.isArray(bank.frames) || bank.frames.length < 4) throw new Error(`${ID}: the ${loc} bank has no qwords / frames`);
    if (!pron || !Array.isArray(pron.names) || pron.names.length < 8 || !Array.isArray(pron.people) || pron.people.length < 8) throw new Error(`${ID}: the ${loc} pronouns bank (names + people) is missing — build G1-352 first`);
    if (!objForms || !Object.keys(objForms).length) throw new Error(`${ID}: no objForms for ${loc} (bank('instructions'))`);
    // Phase 2 faces — the additive `mode` knob, dispatched BEFORE the base path touches the RNG
    if (d.mode && d.mode !== 'base') return this._buildFace(bank, d, { locale: loc, pron, objForms }, ctx);
    const cfg = resolveBase(d, bank);
    const pool = thingPool(loc, bank, objForms);
    const places = (bank.places || []).filter((p) => typeof p.text === 'string' && p.text);
    const times = (bank.times || []).filter((t) => t && typeof t.text === 'string' && Number.isInteger(t.h));
    if (pool.length < 4) throw new Error(`${ID}: the ${loc} thing pool has ${pool.length} keys (< 4) — REFUSED`);
    if (cfg.kinds.where && places.length < 4) throw new Error(`${ID}: the ${loc} bank has ${places.length} place literals (< 4) — REFUSED`);
    if (cfg.kinds.when && times.length < 4) throw new Error(`${ID}: the ${loc} bank has ${times.length} time literals (< 4) — REFUSED`);
    const rows = compose(rng, bank, cfg, loc, { pool, names: pron.names, people: pron.people, places, times });
    if (!rows) throw new Error(`${ID}: ${loc} cannot deal ${cfg.rows} rows (${JSON.stringify(cfg.kinds)}; names ${pron.names.length}, pool ${pool.length}, places ${places.length}, times ${times.length}) — REFUSED`);
    const chips = cfg.chips.map((k) => ({ kind: k, label: bank.qwords[k] }));
    const html = rows.map((r, i) => {
      let pic;
      // 2026-11-15 (two rounds of native reviewers, en / de / sv): the subject's portrait is an occupation figure (a chef, a
      // barber) beside a sentence about a named child — every reader took it as contradicting the sentence. A row whose
      // subject is the child carries NO picture (the deal is untouched: the persons are still drawn, never shown)
      if (cfg.picOf === 'subject' || r.ask === 'who') pic = { src: null, pic: null, picKind: null, depicted: null };
      else if (r.kind === 'thing') pic = { src: fileUri(r.thing.pic.theme, r.thing.pic.noun), pic: `${r.thing.pic.theme}/${r.thing.pic.noun}`, picKind: 'thing' };
      else if (r.kind === 'place') pic = { src: fileUri(r.place.pic.theme, r.place.pic.noun), pic: `${r.place.pic.theme}/${r.place.pic.noun}`, picKind: 'place' };
      else throw new Error(`${ID}: picOf 'referent' has no picture for a ${r.kind} row`);
      return answerRow({
        n: i + 1, src: pic.src, pic: pic.pic, picKind: pic.picKind, depicted: pic.depicted,
        frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name, slots: { ...r.slots, ...(pic.pic ? { pic: pic.pic } : {}), key: r.thing ? r.thing.key : (r.place ? r.place.key : (r.time ? String(r.time.h) : '')) },
        text: r.text, span: r.span, chips, picPx: cfg.picPx, chipPx: cfg.chipPx, chipPad: cfg.chipPad, rowH: cfg.chipH, keepSlot: cfg.picOf === 'referent',
      });
    }).join('');
    const bodyHtml = `<div data-lcs-qw data-lcs-mode="base" data-lcs-rows="${cfg.rows}" data-lcs-kinds="${cfg.chips.join(',')}" data-lcs-botmax="${cfg.botMax}" data-lcs-picof="${cfg.picOf}" data-lcs-mixfloor="${cfg.mixFloor}" ` +
      `style="flex:1 1 auto;display:grid;grid-template-rows:repeat(${cfg.rows},minmax(${cfg.rowMin}px,1fr));gap:8px;min-height:0">${html}</div>`;
    return {
      bodyHtml,
      meta: {
        face: 'base', chips: cfg.chips, bot: pictureBot(rows.map((r) => ({ picKind: cfg.picOf === 'subject' || r.ask === 'who' ? null : r.kind, ask: r.ask }))),
        rows: rows.map((r) => ({ frame: r.frame.id, kind: r.kind, ask: r.ask, name: r.name.name, person: r.person.key, thing: r.thing ? r.thing.key : null, place: r.place ? r.place.key : null, time: r.time ? r.time.h : null, n: r.n == null ? null : r.n, text: r.text, span: r.span })),
      },
    };
  },

  /**
   * The five faces (design §3; tools/b4var-rows/question-words.js) on the additive `mode` knob —
   * dispatched before the base path touches the RNG:
   *   match   5 printed questions left, 5 deranged short answers with their picture right: draw the line (G1)
   *   fill    a 5-pill bank + 6 lanes: the question with a dashed box at its head over the marked answer: write the word (G1)
   *   sort    9 word tiles on a shelf + 3 ruled bins Who? What? Where?: write each tile under its question (G1)
   *   write   8 lane-less rows: the marked answer over a school-line ruling: write the whole question (G2)
   *   ask     one four-tile scene + six starter rulings incl. why / how: finish the questions (G2, open)
   * Guards key on the CONFIG (d.pairs / d.kinds / d.bank / d.bins / d.ruling / d.starters …), never the level.
   */
  _buildFace(bank, d, { locale, pron, objForms }, ctx) {
    if (!FACES.includes(d.mode)) throw new Error(`${ID}: unknown mode "${d.mode}" (${FACES.join(' | ')})`);
    if (!ctx || !ctx.rng) throw new Error(`${ID}: no rng in ctx`);
    const loc = (locale || 'en').slice(0, 2);
    const data = faceData(bank, loc, pron, objForms);
    const fn = { match: buildMatch, fill: buildFill, sort: buildSort, write: buildWrite, ask: buildAsk }[d.mode];
    return fn(bank, d, loc, ctx.rng, data);
  },

  /** The base branch re-derives the rows from the stamps; a face root (data-lcs-mode != base) is handed to VERIFY_FACE. */
  async verify(page) {
    const mode = await page.evaluate(() => { const r = document.querySelector('[data-lcs-qw]'); return r ? (r.dataset.lcsMode || null) : null; });
    if (mode && mode !== 'base') return page.evaluate(VERIFY_FACE);
    return page.evaluate(VERIFY_BASE);
  },
};
