/**
 * G1-350 — Fill in the Blank Sentences (nt10-D; family key `cloze`; G1 in en;
 * the national framework NAME + band elsewhere; en L.1.1.b). Design:
 * docs/worksheet-gen/b4-designs/G1-350-cloze.md §2/§5 (critic record
 * _work/G1-350-critic.md; build record _work/G1-350-build.md).
 *
 * "Seven pictures down the left, seven coral boxes floating inside seven lines
 * of text, a dashed bank on top, nothing else." A two-row word bank across the
 * top, seven numbered cream lanes below. Each lane opens with the picture
 * (56 px), then ONE sentence in Nunito 800 18 that runs around a dashed coral
 * box exactly where the picture's name belongs. The child reads the sentence,
 * uses the picture to know WHICH noun, the bank to know HOW it is spelled, and
 * writes it in the box. The answer is never printed.
 *
 * THEMELESS (design §1): the binding pool is the FRAMES, not the nouns — a
 * frame is pinned to one noun by its exclusive predicate and a page needs 6-8
 * frames, so the panel authors 16+ singular frames per locale pinned to nouns
 * from the twelve strong themes and MIXED across themes on every page. The
 * picture per frame is PINNED by the panel (`pic:{theme, noun}`, `picOpened`),
 * rendered via `fileUri(pic.theme, pic.noun)`; `pictureFor` is NEVER called at
 * render (a random candidate would ship a picture nobody opened, the sv #35
 * lesson). No unit axis.
 *
 * THE RULE THAT LOCKS THE TYPE (design §1): a frame is a whole panel literal
 * with exactly one `{gap}` and NO answer text; the code READS the answer
 * literal from the reviewed bank (`answerFor(loc, noun, form)`: `sg` = the
 * vocab singular through displayWord — de keeps the capital; `pl` and every
 * other form = the b3 `objForms` literal of data/b3/locales/instructions.<loc>
 * via bank('instructions', loc)), prints it in the bank and stamps it; the
 * panel never types a noun form. Exclusivity is data: the composer places a
 * frame only when `bank ∩ fits === {answer}` (mechanical, poisoned) and the
 * panel signs `signedExclusive:true` (semantic). The article before the gap is
 * typed INSIDE the frame literal and checked against the locale's article
 * table for the declared case (de: `unique` = the ACCUSATIVE phrase for m nouns
 * and is FORBIDDEN; the gap prints the bare capitalised noun). Nothing
 * inflects; nothing is substituted but `{name}` (fillSlots, where `nameSlot`)
 * and the rendered gap.
 *
 * Difficulty is a CONFIG; every guard keys on the RESOLVED keys (never the
 * level index): rows / picPx / bank / extra / maxChars (frame text, gap removed)
 * / maxGlyphs (answer graphemes) / gapH / nameSlot ('perLocale' reads the bank)
 * / rowMin / rowGap / fontPx. d2 ships: 7 rows, 56 px pictures, a two-row bank
 * of the 7 answers, gapH 40, maxChars 48, maxGlyphs 12.
 *
 * Chrome budget (design §2; MEASURED by the gate — a 3-line title + a 3-line
 * instruction leave 710 px of body, not the README's 722, the G1-352 / G2-317
 * finding): bank two rows 108 + margin 10 = 118 (m), list
 * `repeat(rows, minmax(rowMin px, 1fr))` gap 8. The design's row of 78 gives
 * 118 + 7 x 78 + 48 = 712 > 710, so `rowMin` is 77 (a two-line row measures
 * 77.4 at 1.3 with the 40 box: 63.4 + 10 + 4 — but the row is a GRID track
 * and the lane's grid centres its content; at 710 the tracks resolve to
 * (710 - 118 - 48) / 7 = 77.7 >= 77.4, so nothing clips; recorded in the build
 * report). 118 + 7 x 77 + 48 = 705 <= 710; at one-line chrome the rows open to
 * ~92. At 677 (a four-line fi title) the base is 28 px over, so the fi title
 * of the base is validated <= 3 lines (design §5 rule 13, the gate's PR13).
 *
 * The gap box: ONE width for every box on the page (a per-row width would
 * leak word length): `gapW = clamp(round(1.6 * 10 * maxGlyphsOnPage + 24),
 * 150, 300)` where maxGlyphsOnPage is the longest answer's grapheme count
 * (spaces counted) and 10 px/glyph is the BUILD estimate (measured 9.3-10.2
 * at Nunito 800 18). The box is an inline-block, so a long frame wraps
 * BEFORE or AFTER it, never through it; two lines hold 1062 px, the longest
 * legal frame + the widest box = 860, so a third line cannot happen (verify
 * asserts every sentence <= 64 px).
 *
 * Answer hiding + stamps: root `[data-ws-content][data-lcs-cloze]`
 * data-lcs-mode="base" data-lcs-rows data-lcs-gapw data-lcs-bank (+ -extra);
 * each lane `.ws-lane[data-ws-content]` data-lcs-row data-lcs-frame
 * data-lcs-key data-lcs-form [data-lcs-case] data-lcs-answer; the picture
 * `img[data-lcs-pic=<key>]`; the box `[data-lcs-gapbox]`; the bank pills
 * `[data-lcs-bank-word]` under `[data-lcs-bank-order]`. verify(page) re-checks
 * the STRUCTURE from the stamps (one {gap} rendered per lane, the answer and
 * every bank word absent from every sentence, the picture on the row of its
 * frame and === the key, no key / answer / frame twice, uniform box width >=
 * 150, bank set === answers, bank deranged against the rows, <= 2 pill rows,
 * sentence height <= 64, floors, no stray text, no starter / chip); the node
 * gate (qa/verify-b4-cloze.js) re-derives every stamped answer from the bank
 * (`answerFor`), the `fits` disjointness, the article table, the twin
 * exclusion and the pinned pictures — diff, not trust.
 *
 * PHASE 2 — the five faces (design §3; record _work/G1-350-faces.md): ONE
 * additive `mode` knob (`letters` / `choice` / `plural` / `story` /
 * `match`), dispatched in `_buildWith` BEFORE the base path consumes the RNG
 * so the base's output stays byte-identical (tools/b3-baseline.js). Each face
 * is built by `_build<Face>` (guards on the RESOLVED config, the base
 * composer for the deal, `answerFor` for every literal, {name} filled LAST)
 * and verified by the VERIFY_FACE branch keyed on `data-lcs-mode`:
 *   letters (G1-366)  7 lanes, no bank; the gap = one dashed 44 px letter box per grapheme (letterGap) — SPELL
 *                     (the design's 26 px box is under the G1 element floor 44; 11 x 44 = 526 <= 531; the box
 *                     line wraps the frame to two lines = 84 px, so 7 rows: 7 x 84 + 48 = 636 <= 677 — measured)
 *   choice  (G1-367)  6 lanes; two chips (answer + the panel's same-gender foil) under a one-line sentence — DECIDE, then copy
 *   plural  (G2-349)  8 lanes, no bank, no hint; the picture cloned 2-3 times (cloneGapRow) — PRODUCE the plural
 *   story   (G2-350)  a 9-word bank + 3 three-sentence stories with a SHUFFLED picture strip (storyBlock) — READ ACROSS
 *   match   (G1-368)  6 gap sentences left, 6 deranged pictures right (sentenceMatch) — READ and connect, no writing
 * Every lane face top-anchors its list at the body top and lets the lanes
 * grow to fill it (minmax(rowMin, 1fr)); verify() measures the fill and the
 * blank band inside every lane / block (<= 44, the G1 element floor) — SPARSE
 * is a defect (nt10-D). A locale that refuses a face (`refuse.<mode>`, da
 * plural) THROWS at build: no filler, no en fallback.
 */
'use strict';
const slot = require('../../lib/slot.js');
const { slotFor, pageSalt } = require('../../lib/answer-slots.js');
let PAGE_SALT = '';
const { bank: loadBank, bankModule } = require('../../lib/b4-common.js');
const { nameRisky } = require('../../lib/picture-name-risk.js');
const { bank: b3Bank } = require('../../lib/b3-common.js');
const { fileUri, vocab, displayWord } = require('../../lib/b2-common.js');
const { fillSlots } = require('../../lib/b3-instructions.js');
const { SENTENCES } = require('../../data/b2/sentences.js');
const C4 = require('../../templates/components-b4.js');

const KEY = 'cloze';
const ID = 'G1-350';
const MAX_TRIES = 300;
const FORMS = ['sg', 'pl', 'unique', 'def', 'defPl', 'part', 'gen', 'a2'];
const BW_MARK = /(^|[\s_])(bw|sw|bn|nb|zw|sh|pb|mv|sv)$/i;   // the localized B&W theme marker (§20.5)
const PX_PER_GLYPH = 10;         // the BUILD estimate for the gap width (design §2; measured 9.3-10.2 at Nunito 800 18)
const HAND_FACTOR = 1.6;         // a G1 hand writes at ~1.6 x the printed width (glyphH 26 vs 18 print)
const ELIDED_BEFORE_GAP = /(^|\s)(l'|un'|lo|l’|un’)\s*$/iu;   // fr l' / un' · it lo / l' glued to the gap: off the letters + choice faces (the article would be part of the written answer)

function nfd(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function hasWord(text, word) {
  if (!word) return false;
  const w = nfd(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('(?<!\\p{L})' + w + '(?!\\p{L})', 'iu').test(nfd(text));
}
function graphemes(s) { return [...String(s).normalize('NFC')].length; }

/* ---------------------------------------------------------------- Level Set (2026-09-28)
 * New copies read data/b4/cloze-levelset.json (the native panels' extra frames / plural frames / stories,
 * merged onto the published block) and take their SHARE of each face's eligible pool, so the copies of one
 * level never repeat a sentence. The published page (level 2, copy 1) reads neither. */
let LS_CACHE;
function levelSetData() {
  if (LS_CACHE !== undefined) return LS_CACHE;
  const f = require('path').join(__dirname, '..', '..', 'data', 'b4', 'cloze-levelset.json');
  LS_CACHE = require('../../lib/platform/index.js').exists(f) ? require('../../lib/platform/index.js').readJson(f) : null;
  return LS_CACHE;
}
/** The published block + the panel's new content for a locale (a new object; the bank module is never mutated). */
function mergedBank(bank, loc) {
  const L = levelSetData(), x = (L && L[loc]) || {};
  return { ...bank, frames: [...bank.frames, ...(x.frames || [])], plural: [...(bank.plural || []), ...(x.plural || [])], stories: [...(bank.stories || []), ...(x.stories || [])], hardPlural: x.hardPlural || [] };
}
/**
 * Copy `share` (1..S) of a face pool: the pool sorted by id, dealt round-robin into S shares where S leaves each
 * share `need + slack` frames (the composer needs room to keep fits disjoint). A share past S THROWS (no copy).
 */
function shareOf(pool, need, share, slack = 1) {
  if (!share) return pool;
  const sorted = pool.slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const S = Math.floor(sorted.length / (need + slack));
  if (share > S) throw new Error(`${ID}: share ${share} past the ${S} shares of ${sorted.length} (need ${need} + ${slack})`);
  return sorted.filter((_, i) => i % S === share - 1);
}

/* ------------------------------------------------------------------ pure helpers (the gate imports them) ------------------------------------------------------------------ */

let _forms = new Map();
/** The reviewed objForms of a locale (data/b3/locales/instructions.<loc>.json via the b3 bank). */
function objFormsOf(loc) {
  if (!_forms.has(loc)) {
    const b = b3Bank('instructions', loc);
    if (!b || !b.objForms) throw new Error(`${ID}: bank('instructions', '${loc}') carries no objForms — refuse`);
    _forms.set(loc, b.objForms);
  }
  return _forms.get(loc);
}

/**
 * The answer literal of (noun, form) in a locale — READ, never typed:
 *   sg  -> displayWord(vocab()[noun][loc][0], loc)  (de keeps the capital; every other locale lowercases)
 *   pl  -> objForms[noun].pl
 *   unique | def | defPl | part | gen | a2 -> objForms[noun][form]
 * null / missing / an unknown form -> throws (the frame is REFUSED at validate time, never rendered).
 */
function answerFor(loc, noun, form) {
  if (!FORMS.includes(form)) throw new Error(`${ID}: form "${form}" is not one of ${FORMS.join('|')}`);
  if (form === 'sg') {
    const e = vocab()[noun] && vocab()[noun][loc];
    if (!e || !e[0]) throw new Error(`${ID}: no ${loc} vocab singular for "${noun}" — refuse`);
    return displayWord(e[0], loc);
  }
  const f = objFormsOf(loc)[noun];
  const v = f && f[form];
  if (typeof v !== 'string' || !v.trim()) throw new Error(`${ID}: objForms.${noun}.${form} is missing in ${loc} — refuse`);
  return v;
}

/** The vocab gender code of a noun in a locale (de m/f/n · fr/es/pt/it m/f · nl d/h · sv/da t/n · no m/f/n) or null (en/fi). */
function genderOf(loc, noun) {
  const e = vocab()[noun] && vocab()[noun][loc];
  return (e && e[2]) || null;
}

/** ONE box width for the page: clamp(round(1.6 * 10 * maxGlyphs + 24), 150, max) — max 300 (base) or a face's cap (choice / story 168). */
function gapWidth(answers, opts) {
  if (!Array.isArray(answers) || !answers.length) throw new Error(`${ID}: gapWidth needs answers`);
  const max = opts && opts.max != null ? opts.max : 300;
  if (max < 150 || max > 300) throw new Error(`${ID}: gapWidth max ${max} outside [150, 300]`);
  const maxGlyphs = Math.max(...answers.map(graphemes));
  const w = Math.round(HAND_FACTOR * PX_PER_GLYPH * maxGlyphs + 24);
  // the base clamps at 300 (its glyph filter refuses >= 18-glyph answers first); a face's explicit cap REFUSES above it (a wider box would wrap the one-line row)
  if (opts && opts.max != null && w > max) throw new Error(`${ID}: an answer of ${maxGlyphs} glyphs needs a ${w} px box > the face's cap ${max} — refuse`);
  return Math.max(150, Math.min(max, w));
}

/** The twin group index of a key (the GLOBAL `twins` list) or -1. */
function twinGroupOf(key, twins) {
  const i = twins.findIndex((g) => g.includes(key));
  return i;
}

/** The frames a config admits: no {name} unless nameSlot, text (gap removed) <= maxChars, answer <= maxGlyphs, an answer the bank carries. */
function eligibleFrames(frames, cfg, loc, who) {
  return frames.filter((f) => {
    if (!cfg.nameSlot && /\{name\}/.test(f.text)) return false;
    const bare = f.text.replace('{gap}', '').replace(/\{name\}/g, 'Emma');
    if ([...bare].length > cfg.maxChars) return false;
    let a;
    try { a = answerFor(loc, f.noun, f.form); } catch (e) { return false; }
    if (graphemes(a) > cfg.maxGlyphs) return false;
    return true;
  });
}

/**
 * The resolved base config for (d, bank): guards run on the RESULT. nameSlot
 * 'perLocale' reads the bank; a config outside the G1 floors throws.
 */
function resolveBase(d, bank) {
  const cfg = {
    rows: d.rows, picPx: d.picPx, bank: d.bank !== false, extra: d.extra || 0, maxChars: d.maxChars, maxGlyphs: d.maxGlyphs,
    gapH: d.gapH, nameSlot: d.nameSlot === 'perLocale' ? !!bank.nameSlot : !!d.nameSlot, rowMin: d.rowMin, rowGap: d.rowGap || 8, fontPx: d.fontPx || 18,
    padding: d.padding || '5px 16px',
  };
  if (!Number.isInteger(cfg.rows) || cfg.rows < 6 || cfg.rows > 12) throw new Error(`${ID}: rows ${cfg.rows} outside the G1 window [6, 12]`);
  if (cfg.picPx < 44) throw new Error(`${ID}: picPx ${cfg.picPx} below the G1 element floor 44`);
  if (cfg.gapH < 36) throw new Error(`${ID}: gapH ${cfg.gapH} below 36`);
  if (cfg.fontPx < 16) throw new Error(`${ID}: fontPx ${cfg.fontPx} below 16`);
  if (!cfg.bank && cfg.extra) throw new Error(`${ID}: extra bank words without a bank`);
  if (!(cfg.maxChars > 0) || !(cfg.maxGlyphs > 0) || !(cfg.rowMin > 0)) throw new Error(`${ID}: maxChars / maxGlyphs / rowMin required`);
  return cfg;
}

/**
 * The composer (design §2): over the rng-shuffled frames (sorted by id first, so
 * the deal is locale-neutral: same frame ids, same rows in every locale; only the
 * literals change), take `rows` frames with distinct nouns, distinct answers
 * (toLocaleLowerCase), at most 2 per pic.theme, at most ONE key per global twin
 * group, never both members of a panel `confusable` pair, and `bank ∩ fits ===
 * {answer}` for every taken frame (a frame whose `fits` collides with an
 * already-taken noun — or whose noun sits in an already-taken frame's `fits` —
 * is skipped, the next tried). null = no deal (the caller REFUSES).
 * RNG order: the frame shuffle ONLY — the bank derangement and the names are
 * drawn by the caller afterwards.
 */
/**
 * A NEW page's per-row draws (ctx.perRow — build() sets it for every page but the published one): each row's names come
 * from a stream of its own (the page seed + the frame), and a pick among candidates is the one with the lowest
 * per-candidate key, so a new or a lost candidate moves the pick only when it IS the pick (2026-11-04, own-input: a
 * teacher's sentence swap re-drew every other row's name and foil picture and the bank's extra words). Off, both are the
 * shared draw they always were.
 */
const { makeRng: rowMakeRng } = require('../../lib/rng.js');
const rowRng = (ctx, rng, tag) => (ctx && ctx.perRow ? rowMakeRng(String(rng.seed) + '|' + tag) : rng);
const steadyPick = (ctx, rng, tag, list, keyOf) => {
  if (!(ctx && ctx.perRow)) return rng.pick(list);
  let best = null, bk = Infinity;
  for (const x of list) { const k = rowMakeRng(String(rng.seed) + '|' + tag + '|' + keyOf(x)).next(); if (k < bk) { bk = k; best = x; } }
  return best;
};
const steadySample = (ctx, rng, tag, list, n, keyOf) => (ctx && ctx.perRow
  ? list.map((x) => [rowMakeRng(String(rng.seed) + '|' + tag + '|' + keyOf(x)).next(), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map((p) => p[1])
  : rng.sample(list, n));

/**
 * A teacher's sentences (maker, final phase 2026-11-03): row i's frame swapped for another frame of the page's pool (role
 * 'sent', key = the frame id; the picker shows labels[id] = the sentence with its answer) — refused when the rows together
 * break compose()'s rules (one noun / answer once, two pictures per theme, no twins or confusables, no frame another row's
 * word also fits) or the face's own extraOk. compose() over the whole set with an identity shuffle takes every frame
 * exactly when the set is valid (its rules are pairwise, the theme cap a count).
 */
function slotFrames(ctx, taken, pool, loc, gl, extraOk) {
  if (!ctx || !(ctx.slotsOut || ctx.overrides) || !taken) return taken;
  const label = (fr) => String(fr.text).replace('{gap}', answerFor(loc, fr.noun, fr.form));
  const tagged = pool.map((fr) => ({ word: fr.id, fr }));
  const cur = taken.map((fr) => tagged[pool.indexOf(fr)]);
  const chosen = slot.words(ctx, cur, tagged, 'sent', { derives: ['gapW'] });
  if (ctx.slotsOut && ctx.slotsOut.sent) ctx.slotsOut.sent.labels = Object.fromEntries(tagged.map((x) => [x.word, label(x.fr)]));
  const ok = (frs) => !!compose({ shuffle: (a) => a }, frs, { rows: frs.length }, loc, gl) && (!extraOk || extraOk(frs));
  // the picker offers only the frames the page takes at each row (the rule below, one row at a time; 2026-11-05)
  const offer = (shown) => slot.fits(ctx, 'sent', shown, tagged, (l) => ok(l.map((x) => x.fr)));
  if (!chosen.some((x, i) => x !== cur[i])) { offer(cur); return taken; }
  const list = chosen.map((x) => x.fr);
  if (ok(list)) { offer(chosen); return list; }
  slot.words({ ...ctx, overrides: null }, cur, tagged, 'sent', { derives: ['gapW'] }); slot.refuse(ctx, 'sent');
  if (ctx.slotsOut && ctx.slotsOut.sent) ctx.slotsOut.sent.labels = Object.fromEntries(tagged.map((x) => [x.word, label(x.fr)]));
  offer(cur);
  return taken;
}
/** the tap targets of slotFrames: the first data-lcs-frame="<id>" of each row (maker only) */
function tapFrames(ctx, out) {
  const rec = ctx && ctx.slotsOut && ctx.slotsOut.sent;
  if (!rec || !out || typeof out.bodyHtml !== 'string') return out;
  const seen = new Set();
  out.bodyHtml = out.bodyHtml.replace(/ data-lcs-(?:frame|match-left)="([^"]+)"/g, (m, id) => { const i = rec.values.indexOf(id); if (i < 0 || seen.has(id)) return m; seen.add(id); return m + slot.attr(ctx, 'sent', i); });
  return out;
}

function compose(rng, frames, cfg, loc, globals) {
  const twins = globals.twins || [];
  const confusable = (globals.confusable || []).map((p) => p.slice().sort().join('|'));
  const order = rng.shuffle(frames.slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)));
  const taken = [];
  const nouns = new Set(), answers = new Set(), themes = new Map(), groups = new Set();
  for (const f of order) {
    if (taken.length >= cfg.rows) break;
    if (nouns.has(f.noun)) continue;
    const a = answerFor(loc, f.noun, f.form);
    if (answers.has(a.toLocaleLowerCase(loc))) continue;
    if ((themes.get(f.pic.theme) || 0) >= 2) continue;
    // (live fix round 6, C24) a frame whose pinned picture a child of the language names otherwise (lib/picture-rules-r4.js
    // NAMED_PIC: the lime that reads as a lemon) is passed over — in the shuffled order, so a page that took none keeps its rows
    if (require('../../lib/picture-rules-r4.js').namedPic(f.pic.theme, f.pic.noun, String(loc || 'en').slice(0, 2))) continue;
    const g = twinGroupOf(f.noun, twins);
    if (g >= 0 && groups.has(g)) continue;
    if ([...nouns].some((n) => confusable.includes([n, f.noun].sort().join('|')))) continue;
    // exclusivity: no taken noun in this frame's fits; this noun in no taken frame's fits
    if (f.fits.some((x) => x !== f.noun && nouns.has(x))) continue;
    if (taken.some((t) => t.fits.includes(f.noun))) continue;
    // no sentence prints another row's answer ("Two ferries carry cars across the bay" beside a "cars" row — the page gate
    // refused it after the deal; the deal now never makes it, so a page the gate passed keeps its frames)
    if ([...answers].some((x) => hasWord(f.text, x)) || taken.some((t) => hasWord(t.text, a))) continue;
    taken.push(f);
    nouns.add(f.noun); answers.add(a.toLocaleLowerCase(loc)); themes.set(f.pic.theme, (themes.get(f.pic.theme) || 0) + 1);
    if (g >= 0) groups.add(g);
  }
  return taken.length === cfg.rows ? taken : null;
}

/** Picture src for a pinned pic (theme + noun through fileUri; a B&W theme dir is refused). */
function picSrc(pic, key) {
  if (!pic || !pic.theme || !pic.noun) throw new Error(`${ID}: "${key}" has no pinned pic — refuse`);
  if (BW_MARK.test(pic.theme)) throw new Error(`${ID}: "${key}" pins a B&W theme "${pic.theme}" — refuse`);
  return fileUri(pic.theme, pic.noun);
}


/* ---------------------------------------------------------------- Level Set screens + keys (2026-09-28)
 * The SCREEN version (one tap per item) or the ANSWER KEY (the print page + the answers written in) of a built
 * page. base / story: the sentence + 3 of the page's bank words (rotation); choice: the two printed chips; match:
 * the sentence + 3 of the page's pictures (rotation); letters / plural: tap-spell — the word's letters as shuffled
 * tiles filling one slot per letter. Every literal is read from the merged bank (never re-typed). */
const SCR_W = 660, OPT_H = 104, TILE = 100, SLOT = 74;
function sEsc(x) { return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
/** A frame / plural frame / story line of the merged bank by its id ("story-id/2" = line 2 of a story). */
function lineOf(bank, id) {
  const f = bank.frames.find((x) => x.id === id) || (bank.plural || []).find((x) => x.id === id);
  if (f) return { text: f.text, noun: f.noun, form: f.form, pic: f.pic };
  const m = /^(.*)\/(\d)$/.exec(id);
  const st = m && (bank.stories || []).find((x) => x.id === m[1]);
  if (!st) throw new Error(`${ID}: no frame or story line "${id}" in the merged bank`);
  const i = +m[2];
  return { text: st.text[i], noun: st.nouns[i], form: st.forms[i], pic: st.pics[i] };
}
function fillName(text, name) { const ns = String(name || '').split('+').filter(Boolean); let k = 0; return String(text).replace(/\{name\}/g, () => ns[Math.min(k++, ns.length - 1)] || ''); }
const GAP_HTML = `<span style="display:inline-block;width:110px;height:34px;border:3px dashed #F2784B;border-radius:10px;vertical-align:middle;margin:0 6px"></span>`;
function scrSentence(text, name) { const [pre, post] = fillName(text, name).split('{gap}'); return `<span style="font-family:Nunito,sans-serif;font-weight:800;font-size:30px;line-height:1.35;color:#3A3530">${sEsc(pre)}${GAP_HTML}${sEsc(post || '')}</span>`; }
function scrPic(src, key, px) { return `<img class="ws-icon" src="${src}" alt="" data-lcs-pic="${sEsc(key)}" style="width:${px}px;height:${px}px;object-fit:contain;flex:0 0 auto">`; }
function scrItem(attrs, top, body) {
  return `<div data-lcs-item ${attrs} data-ws-content style="display:flex;flex-direction:column;align-items:center;gap:12px;width:${SCR_W}px;padding:14px 10px;background:#FFFDF8;border:2px solid #EFE4D2;border-radius:16px;box-sizing:border-box">` +
    `<div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;text-align:center">${top}</div>${body}</div>`;
}
function scrOpt(i, label, html, correct, w) { return `<span class="ws-achip" data-lcs-opt="${i}" data-lcs-label="${sEsc(label)}"${correct ? ' data-lcs-correct="1"' : ''} style="width:${w}px;height:${OPT_H}px;box-sizing:border-box;font-size:32px;gap:8px">${html}</span>`; }
function scrOpts(html) { return `<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">${html}</div>`; }
function scrBody(mode, inner) { return `<div data-ws-content data-lcs-type="cloze" data-lcs-screen="${mode}" style="flex:1;display:flex;flex-direction:column;gap:14px;align-items:center;padding-top:10px">${inner}</div>`; }
/** Three options for item i: its own word + the next two of the list, the right one at position i % 3. */
function rotation(list, i) {
  const own = list[i];
  const others = [1, 2].map((k) => list[(i + k) % list.length]).filter((x) => x !== own);
  const opts = others.slice(0, 2);
  const at = slotFor(PAGE_SALT + own + '|' + i, opts.length + 1);   // never a fixed rotation (a position tell, 2026-10-06)
  opts.splice(at, 0, own);
  return { opts, at };
}
/** A deterministic shuffle of a word's letters that never leaves them in spelling order. */
function tileOrder(letters, seed) {
  const n = letters.length;
  const idx = letters.map((_, i) => i);
  let h = 2166136261; for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  if (n > 1 && idx.every((v, i) => letters[v] === letters[i])) idx.push(idx.shift());   // never the word itself
  return idx;
}
function screenOrKey(mode, built, ctx, loc) {
  PAGE_SALT = pageSalt(built);   // every slot hash of this page joins its fingerprint (2026-10-06)
  const bank = mergedBank(loadBank(KEY, loc), loc);
  const m = built.meta;
  const out = { bodyHtml: built.bodyHtml, meta: m };
  const coral = '#F2784B';
  if (ctx.interactive) {
    let items = [];
    if (mode === 'story') {
      const words = m.stories.flatMap((st) => st[4].split(',')).concat(m.extras || []);
      let k = 0;
      m.stories.forEach((st) => {
        const story = bank.stories.find((x) => x.id === st[0]);
        const pics = st[2].split('').map((o) => scrPic(picSrc(story.pics[+o], story.nouns[+o]), story.nouns[+o], 72)).join('');
        story.text.forEach((t, i) => {
          const r = rotation(words, k++);
          items.push(scrItem(`data-lcs-frame="${sEsc(st[0] + '/' + i)}" data-lcs-form="${sEsc(story.forms[i])}"`, `<div style="display:flex;gap:8px">${pics}</div>${scrSentence(t, st[3])}`,
            scrOpts(r.opts.map((w, j) => scrOpt(j, w, sEsc(w), j === r.at, 200)).join(''))));
        });
      });
    } else {
      const rows = m.rows;
      const words = rows.map((r) => r[3]).concat(m.extras || []);
      items = rows.map((r, i) => {
        const L = lineOf(bank, r[0]);
        const attrs = `data-lcs-frame="${sEsc(r[0])}" data-lcs-form="${sEsc(r[2])}"`;
        const pic = scrPic(picSrc(L.pic, L.noun), L.noun, mode === 'plural' ? 84 : 120);
        const pics = mode === 'plural' ? `<div style="display:flex;gap:6px">${Array.from({ length: r[6] }, () => pic).join('')}</div>` : pic;
        if (mode === 'letters' || mode === 'plural') {
          const letters = [...String(r[3]).normalize('NFC')];
          const order = tileOrder(letters, r[0] + '|' + loc);
          const slots = letters.map((_, k) => `<span data-lcs-slot="${k}" style="display:inline-block;width:${SLOT}px;height:${SLOT}px;box-sizing:border-box;border:3px dashed ${coral};border-radius:12px;background:#FFF"></span>`).join('');
          const tiles = order.map((v) => `<span class="ws-achip" data-lcs-tile data-lcs-label="${sEsc(letters[v])}" style="width:${TILE}px;height:${TILE}px;box-sizing:border-box;font-size:44px">${sEsc(letters[v])}</span>`).join('');
          return scrItem(`${attrs} data-lcs-word="${sEsc(r[3])}"`, `${pics}${scrSentence(L.text, r[5])}`,
            `<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;max-width:600px">${slots}</div><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;max-width:600px">${tiles}</div>`);
        }
        if (mode === 'choice') {
          const chips = r[8] === 0 ? [r[3], r[7]] : [r[7], r[3]];
          return scrItem(attrs, `${pic}${scrSentence(L.text, r[5])}`, scrOpts(chips.map((w, j) => scrOpt(j, w, sEsc(w), w === r[3], 240)).join('')));
        }
        if (mode === 'match') {
          const keys = rows.map((x) => x[1]);
          const rr = rotation(keys, i);
          return scrItem(attrs, scrSentence(L.text, r[5]), scrOpts(rr.opts.map((k, j) => { const LL = lineOf(bank, rows[keys.indexOf(k)][0]); return scrOpt(j, k, scrPic(picSrc(LL.pic, k), k, 92), j === rr.at, 180); }).join('')));
        }
        const rr = rotation(words, i);   // base
        return scrItem(attrs, `${pic}${scrSentence(L.text, r[5])}`, scrOpts(rr.opts.map((w, j) => scrOpt(j, w, sEsc(w), j === rr.at, 200)).join('')));
      });
    }
    out.bodyHtml = scrBody(mode, items.join(''));
    return out;
  }
  // answer key: the print page with every answer written in
  const css = [];
  const write = (sel, word) => css.push(`${sel} [data-lcs-gapbox]{position:relative}`, `${sel} [data-lcs-gapbox]::after{content:"${String(word).replace(/"/g, '\\"')}";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 22px 'Baloo 2',cursive;color:${coral};white-space:nowrap}`);
  if (mode === 'story') m.stories.forEach((st) => st[4].split(',').forEach((a, i) => write(`[data-lcs-frame="${st[0]}/${i}"]`, a)));
  else if (mode === 'match') {
    css.push('[data-lcs-match-left],[data-lcs-match-right]{position:relative}');
    m.rows.forEach((r, i) => { const b = `content:"${i + 1}";position:absolute;top:-10px;min-width:28px;height:28px;border-radius:14px;background:${coral};color:#fff;font:700 17px/28px 'Baloo 2',cursive;text-align:center;z-index:2`; css.push(`[data-lcs-match-left][data-lcs-key="${r[1]}"]::before{${b};left:-10px}`, `[data-lcs-match-right][data-lcs-key="${r[1]}"]::before{${b};right:-10px}`); });
  } else if (mode === 'letters') {
    // each letter in its own box (the starter box, if any, keeps its printed letter)
    const box = +(/data-lcs-box="(\d+)"/.exec(out.bodyHtml) || [])[1], gap = +(/data-lcs-gap="(\d+)"/.exec(out.bodyHtml) || [])[1];
    let k = 0;
    out.bodyHtml = out.bodyHtml.replace(/(<span data-lcs-lettergap[^>]*>)([\s\S]*?)(<\/svg><\/span>)/g, (all, open, svg, close) => {
      const letters = [...String(m.rows[k++][3]).normalize('NFC')];
      const starter = /data-lcs-starter="/.test(open);
      const t = letters.map((ch, i) => (starter && i === 0 ? '' : `<text x="${(1 + i * (box + gap) + box / 2).toFixed(1)}" y="${(1 + box * 0.74).toFixed(1)}" text-anchor="middle" font-family="Nunito, sans-serif" font-size="${Math.round(box * 0.62)}" font-weight="800" fill="${coral}" data-lcs-keyletter="1">${sEsc(ch)}</text>`)).join('');
      return open + svg + t + close;
    });
  } else {
    m.rows.forEach((r) => write(`[data-lcs-row][data-lcs-frame="${r[0]}"]`, r[3]));
    if (mode === 'choice') css.push(`[data-lcs-role="answer"]{outline:4px solid ${coral};outline-offset:2px}`);
  }
  out.bodyHtml = out.bodyHtml + (css.length ? `<style data-lcs-key>${css.join('')}</style>` : '');
  return out;
}
/**
 * The robot gate's INDEPENDENT truth per screen item, recomputed from the MERGED BANK (never from the page's
 * marks): the item's frame id + form → the noun → answerFor(loc, noun, form); tap-choice picks the option with
 * that word (match: that noun's picture), tap-spell returns the word.
 */
function clozeOracle(mode, items, loc) {
  const bank = mergedBank(loadBank(KEY, loc), loc);
  const lc = (x) => String(x).normalize('NFC').toLocaleLowerCase(loc);
  return items.map((it) => {
    const L = lineOf(bank, it.meta['data-lcs-frame']);
    const word = answerFor(loc, L.noun, it.meta['data-lcs-form'] || L.form);
    if (mode === 'letters' || mode === 'plural') return word;
    const labels = (it.options || []).map((o) => (o && typeof o === 'object' ? o.label : o));
    const want = mode === 'match' ? L.noun : word;
    const idx = labels.findIndex((l) => lc(l) === lc(want));
    if (idx < 0) throw new Error(`oracle: "${want}" not among ${labels.join('/')} (${mode})`);
    if (labels.filter((l) => lc(l) === lc(want)).length > 1) throw new Error(`oracle: "${want}" offered twice (${mode})`);
    return idx;
  });
}
function interactiveFor(mode) {
  const spell = mode === 'letters' || mode === 'plural';
  return {
    kind: spell ? 'tap-spell' : 'tap-choice', item: '[data-lcs-item]', option: spell ? undefined : '[data-lcs-opt]', tile: '[data-lcs-tile]', slot: '[data-lcs-slot]',
    answerAttr: spell ? 'data-lcs-word' : 'data-lcs-key', labelAttr: 'data-lcs-frame', metaAttrs: ['data-lcs-frame', 'data-lcs-form'],
    instructionKey: spell ? 'spell' : mode, screenHeight: spell ? 6400 : 3600,
    oracle: (items, l) => clozeOracle(mode, items, (l || 'en').slice(0, 2)),
  };
}

/* ------------------------------------------------------------------ verify (page side; self-contained) ------------------------------------------------------------------ */

function VERIFY_BASE() {
  const fails = [];
  const root = document.querySelector('[data-lcs-cloze]');
  if (!root) return ['no cloze root'];
  if (root.dataset.lcsMode !== 'base') return [`mode "${root.dataset.lcsMode}" has no verify branch (Phase 2)`];
  const FLOOR = 44;
  const nfd = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const hasWord = (text, word) => { if (!word) return false; const w = nfd(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return new RegExp('(?<!\\p{L})' + w + '(?!\\p{L})', 'iu').test(nfd(text)); };
  const r = (el) => el.getBoundingClientRect();
  const nRows = +root.dataset.lcsRows, gapW = +root.dataset.lcsGapw;
  const lanes = [...root.querySelectorAll('[data-lcs-row]')];
  if (lanes.length !== nRows) fails.push(`${lanes.length} lanes, config says ${nRows}`);
  if (lanes.length < 6 || lanes.length > 12) fails.push(`${lanes.length} lanes outside [6, 12]`);
  const keys = new Set(), answers = new Set(), frames = new Set(), srcs = new Set();
  const answerList = [];
  const widths = [];
  lanes.forEach((ln, i) => {
    const L = `lane ${i + 1}`;
    const n = +ln.dataset.lcsRow, key = ln.dataset.lcsKey, answer = ln.dataset.lcsAnswer, frame = ln.dataset.lcsFrame, form = ln.dataset.lcsForm;
    if (n !== i + 1) fails.push(`${L}: data-lcs-row ${n}`);
    if (!key || !answer || !frame || !form) fails.push(`${L}: missing stamps`);
    const badge = ln.querySelector('[data-lcs-badge]');
    if (!badge || badge.textContent.trim() !== String(i + 1)) fails.push(`${L}: badge "${badge && badge.textContent.trim()}" != ${i + 1}`);
    if (keys.has(key)) fails.push(`${L}: key "${key}" twice on the page`); keys.add(key);
    if (frames.has(frame)) fails.push(`${L}: frame "${frame}" twice`); frames.add(frame);
    const al = answer.toLowerCase();
    if (answers.has(al)) fails.push(`${L}: answer "${answer}" twice`); answers.add(al); answerList.push(answer);
    // the picture: one, the key, complete, >= floor, on the row of its frame
    const imgs = [...ln.querySelectorAll('img[data-lcs-pic]')];
    if (imgs.length !== 1) fails.push(`${L}: ${imgs.length} pictures`);
    const p = ln.querySelector('[data-lcs-sentence]');
    if (!p) fails.push(`${L}: no sentence`);
    imgs.forEach((img) => {
      if (!img.complete || img.naturalWidth === 0) fails.push(`${L}: broken picture`);
      if (img.dataset.lcsPic !== key) fails.push(`${L}: picture "${img.dataset.lcsPic}" != key "${key}"`);
      const b = r(img);
      if (b.width < FLOOR - 0.6 || b.height < FLOOR - 0.6) fails.push(`${L}: picture ${b.width.toFixed(1)} px < ${FLOOR}`);
      if (srcs.has(img.src)) fails.push(`${L}: picture src twice on the page`); srcs.add(img.src);
      if (p) { const pb = r(p); if (b.bottom < pb.top + 4 || b.top > pb.bottom - 4) fails.push(`${L}: the picture is not on the row of its sentence`); }
    });
    if (p) {
      const text = p.textContent;
      if (/\{|\}|___/.test(text)) fails.push(`${L}: an unfilled slot / ___ in "${text.trim()}"`);
      if (hasWord(text, answer)) fails.push(`${L}: the answer "${answer}" is printed in the sentence`);
      const boxes = [...p.querySelectorAll('[data-lcs-gapbox]')];
      if (boxes.length !== 1) fails.push(`${L}: ${boxes.length} gap boxes`);
      boxes.forEach((bx) => {
        if (bx.dataset.lcsSlim) fails.push(`${L}: a slim box on the base`);
        if (bx.textContent.trim()) fails.push(`${L}: the box is not empty`);
        const b = r(bx);
        widths.push(b.width);
        if (b.width < 150 - 0.6) fails.push(`${L}: box ${b.width.toFixed(1)} < 150`);
        if (b.height < 36 - 0.6) fails.push(`${L}: box ${b.height.toFixed(1)} high < 36`);
        if (Math.abs(b.width - gapW) > 1) fails.push(`${L}: box ${b.width.toFixed(1)} != stamped gapW ${gapW}`);
      });
      const ph = r(p).height;
      if (ph > 64.5) fails.push(`${L}: sentence ${ph.toFixed(1)} px high > 64 (a third line)`);
      const fs = parseFloat(getComputedStyle(p).fontSize);
      if (fs < 16) fails.push(`${L}: sentence font ${fs} < 16`);
      if (p.scrollWidth > p.clientWidth + 0.6) fails.push(`${L}: sentence overflows its column`);
    }
    if (ln.querySelector('[data-lcs-starter]')) fails.push(`${L}: a starter glyph on the base`);
    if (ln.querySelector('.ws-achip, [data-lcs-chip], [data-lcs-hint]')) fails.push(`${L}: a chip on the base (an answer printed)`);
    const outside = [...ln.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent.trim()).join('');
    if (outside) fails.push(`${L}: stray text "${outside}"`);
    if (ln.scrollHeight > ln.clientHeight + 0.6) fails.push(`${L}: lane content overflows its track by ${(ln.scrollHeight - ln.clientHeight).toFixed(1)} px`);
  });
  if (widths.length && Math.max(...widths) - Math.min(...widths) > 1) fails.push(`gap boxes not uniform: ${widths.map((w) => w.toFixed(1)).join('/')}`);
  // every bank word absent from every sentence (a bank word in a frame = a second answer printed)
  const bankWords = [...root.querySelectorAll('[data-lcs-bank-word]')].map((e) => e.dataset.lcsBankWord);
  lanes.forEach((ln, i) => { const p = ln.querySelector('[data-lcs-sentence]'); if (p) for (const w of bankWords) if (hasWord(p.textContent, w)) fails.push(`lane ${i + 1}: the bank word "${w}" is printed in the sentence`); });
  // the bank
  const hasBank = root.dataset.lcsBank === '1';
  const banner = root.querySelector('[data-lcs-bank-banner]');
  if (hasBank && !banner) fails.push('no bank banner');
  if (!hasBank && banner) fails.push('a bank banner without a bank config');
  if (banner) {
    const pills = [...banner.querySelectorAll('[data-lcs-bank-word]')];
    const extra = +(root.dataset.lcsExtra || 0);
    if (pills.length !== lanes.length + extra) fails.push(`${pills.length} bank pills for ${lanes.length} lanes + ${extra} extra`);
    const words = pills.map((e) => e.dataset.lcsBankWord);
    if (new Set(words.map((w) => w.toLowerCase())).size !== words.length) fails.push('a bank word twice');
    pills.forEach((e) => { if (e.textContent.trim() !== e.dataset.lcsBankWord) fails.push(`a pill prints "${e.textContent.trim()}" not its stamp`); });
    for (const a of answerList) if (!words.some((w) => w.toLowerCase() === a.toLowerCase())) fails.push(`the answer "${a}" is not in the bank`);
    if (!extra) for (const w of words) if (!answers.has(w.toLowerCase())) fails.push(`the bank word "${w}" is no answer on the page`);
    // deranged against the row order: pill i's word != row i's answer; not the reverse
    const inRow = words.map((w) => w.toLowerCase()), rowAns = answerList.map((a) => a.toLowerCase());
    let fixed = 0;
    for (let i = 0; i < Math.min(inRow.length, rowAns.length); i++) if (inRow[i] === rowAns[i]) fixed++;
    if (fixed) fails.push(`the bank is not deranged (${fixed} pills at their row index)`);
    if (!extra && rowAns.length > 2 && inRow.join('|') === rowAns.slice().reverse().join('|')) fails.push('the bank is the reverse of the rows');
    const tops = new Set(pills.map((e) => Math.round(r(e).top)));
    if (tops.size > 2) fails.push(`bank has ${tops.size} pill rows (> 2)`);
    pills.forEach((e) => { const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 16) fails.push(`bank pill font ${fs} < 16`); });
    if (banner.getBoundingClientRect().bottom > (lanes[0] ? r(lanes[0]).top : Infinity) + 0.6) fails.push('the bank overlaps the first lane');
  }
  if (!lanes.length) fails.push('non-vacuity: 0 lanes');
  return fails;
}

/**
 * verify() for the five faces (page side; self-contained — runs in page.evaluate, no require). Re-derives the STRUCTURE
 * from the stamps + geometry: floors, the answer never printed, the stage top-anchored at the body top AND filling it, and
 * the per-face SPARSE measure (the blank band inside a lane / block / between match items <= 44 = the G1 element floor:
 * a band you could seat another element in). The node gate re-derives the literals (answerFor / fits / foils / clones /
 * strip orders) from the bank.
 */
function VERIFY_FACE() {
  const fails = [];
  const root = document.querySelector('[data-lcs-cloze]');
  if (!root) return ['no cloze root'];
  const mode = root.dataset.lcsMode;
  const FLOOR = 44, BLANK_MAX = 44;
  const nfd = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const hasWord = (text, word) => { if (!word) return false; const w = nfd(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return new RegExp('(?<!\\p{L})' + w + '(?!\\p{L})', 'iu').test(nfd(text)); };
  const r = (el) => el.getBoundingClientRect();
  const body = r(document.querySelector('[data-lcs-body]'));
  const foot = r(document.querySelector('.ws-foot')).top;
  const lower = (s) => String(s || '').toLowerCase();
  // the stage: top-anchored at the body top, ending at the body bottom (never a small stage floating in the page)
  const stageOk = (el, what) => {
    const b = r(el);
    const bn = root.querySelector('[data-lcs-bank-banner]');
    const top = bn ? Math.min(r(bn).top, b.top) : b.top;   // the stage = the bank (when there is one) + the list
    if (Math.abs(top - body.top) > 2) fails.push(`${what} top ${Math.round(top - body.top)} px under the body top: the stage floats`);
    if (body.bottom - b.bottom > 2) fails.push(`${what} ends ${Math.round(body.bottom - b.bottom)} px above the body bottom: the stage does not fill the page (sparse)`);
    if (b.bottom > foot + 0.6) fails.push(`${what} reaches ${Math.round(b.bottom)} against the attribution band at ${Math.round(foot)}`);
  };
  const pad = (el) => { const cs = getComputedStyle(el); return parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom); };
  const contentH = (el) => Math.max(0, ...[...el.children].map((c) => r(c).height));
  const bankWords = [...root.querySelectorAll('[data-lcs-bank-word]')].map((e) => e.dataset.lcsBankWord);
  const banner = root.querySelector('[data-lcs-bank-banner]');
  const hasBank = root.dataset.lcsBank === '1';
  if (hasBank && !banner) fails.push('no bank banner');
  if (!hasBank && banner) fails.push(`a bank banner on the ${mode} face (config bank 0)`);
  const checkBank = (answerList, orderText) => {
    if (!banner) return;
    const pills = [...banner.querySelectorAll('[data-lcs-bank-word]')];
    const extraN = +(root.dataset.lcsExtra || 0);   // Level Set story d3: stamped extra words (answers of stories NOT on the page)
    if (pills.length !== answerList.length + extraN) fails.push(`${pills.length} bank pills for ${answerList.length} answers + ${extraN} extra`);
    const words = pills.map((e) => e.dataset.lcsBankWord);
    if (new Set(words.map(lower)).size !== words.length) fails.push('a bank word twice');
    pills.forEach((e) => { if (e.textContent.trim() !== e.dataset.lcsBankWord) fails.push(`a pill prints "${e.textContent.trim()}" not its stamp`); if (parseFloat(getComputedStyle(e).fontSize) < 16) fails.push('bank pill font < 16'); });
    for (const a of answerList) if (!words.some((w) => lower(w) === lower(a))) fails.push(`the answer "${a}" is not in the bank`);
    const strays = words.filter((w) => !answerList.some((a) => lower(a) === lower(w)));
    if (strays.length !== extraN) fails.push(`${strays.length} bank words are no answer on the page (stamp says ${extraN}): ${strays.join(', ')}`);
    let fixed = 0; for (let i = 0; i < Math.min(words.length, answerList.length); i++) if (lower(words[i]) === lower(answerList[i])) fixed++;
    if (fixed) fails.push(`the bank is not deranged (${fixed} pills at their ${orderText} index)`);
    if (answerList.length > 2 && words.map(lower).join('|') === answerList.map(lower).slice().reverse().join('|')) fails.push(`the bank is the reverse of the ${orderText}s`);
    if (new Set(pills.map((e) => Math.round(r(e).top))).size > 2) fails.push('bank > 2 pill rows');
    const first = root.querySelector('[data-lcs-list], [data-lcs-match]');
    if (first && r(banner).bottom > r(first).top + 0.6) fails.push('the bank overlaps the stage');
  };
  const sentenceChecks = (p, L, answer, maxH) => {
    const text = p.textContent;
    if (/\{|\}|___/.test(text)) fails.push(`${L}: an unfilled slot / ___ in "${text.trim()}"`);
    if (hasWord(text, answer)) fails.push(`${L}: the answer "${answer}" is printed in the sentence`);
    for (const w of bankWords) if (hasWord(text, w)) fails.push(`${L}: the bank word "${w}" is printed in the sentence`);
    const ph = r(p).height;
    if (ph > maxH + 0.5) fails.push(`${L}: sentence ${ph.toFixed(1)} px high > ${maxH}`);
    if (parseFloat(getComputedStyle(p).fontSize) < 16) fails.push(`${L}: sentence font < 16`);
    if (p.scrollWidth > p.clientWidth + 0.6) fails.push(`${L}: sentence overflows its column`);
  };

  /* ---------------- the lane faces: letters / choice / plural ---------------- */
  if (mode === 'letters' || mode === 'choice' || mode === 'plural') {
    const nRows = +root.dataset.lcsRows;
    const list = root.querySelector('[data-lcs-list]');
    if (!list) return ['no lane list'];
    stageOk(list, 'the lane list');
    const lanes = [...root.querySelectorAll('[data-lcs-row]')];
    if (lanes.length !== nRows) fails.push(`${lanes.length} lanes, config says ${nRows}`);
    if (lanes.length < 6 || lanes.length > (mode === 'plural' ? 16 : 12)) fails.push(`${lanes.length} lanes outside the band window`);
    const keys = new Set(), answers = new Set(), frames = new Set(), srcs = new Set();
    const answerList = [], widths = [], foilWords = [];
    let answerFirst = 0;
    const gapW = +root.dataset.lcsGapw;
    const picMin = mode === 'plural' ? Math.max(FLOOR, +root.dataset.lcsClonePx || 0) : Math.max(FLOOR, +root.dataset.lcsPicPx || 0);
    lanes.forEach((ln, i) => {
      const L = `lane ${i + 1}`;
      const n = +ln.dataset.lcsRow, key = ln.dataset.lcsKey, answer = ln.dataset.lcsAnswer, frame = ln.dataset.lcsFrame, form = ln.dataset.lcsForm;
      if (n !== i + 1) fails.push(`${L}: data-lcs-row ${n}`);
      if (!key || !answer || !frame || !form) fails.push(`${L}: missing stamps`);
      const badge = ln.querySelector('[data-lcs-badge]');
      if (!badge || badge.textContent.trim() !== String(i + 1)) fails.push(`${L}: badge "${badge && badge.textContent.trim()}" != ${i + 1}`);
      if (keys.has(key)) fails.push(`${L}: key "${key}" twice on the page`); keys.add(key);
      if (frames.has(frame)) fails.push(`${L}: frame "${frame}" twice`); frames.add(frame);
      if (answers.has(lower(answer))) fails.push(`${L}: answer "${answer}" twice`); answers.add(lower(answer)); answerList.push(answer);
      if (mode === 'plural' && !['pl', 'defPl'].includes(form)) fails.push(`${L}: form "${form}" on the plural face`);
      if (mode !== 'plural' && form !== 'sg') fails.push(`${L}: form "${form}" (the ${mode} face writes the singular)`);
      const p = ln.querySelector('[data-lcs-sentence]');
      if (!p) fails.push(`${L}: no sentence`);
      // the picture(s): the key, complete, >= the floor, on the row of the sentence, one src per key
      const imgs = [...ln.querySelectorAll('img[data-lcs-pic]')];
      if (mode === 'plural') {
        const strip = ln.querySelector('[data-lcs-clones]');
        const c = strip ? +strip.dataset.lcsClones : 0;
        if (!strip) fails.push(`${L}: no clone strip`);
        if (c < 2 || c > 3) fails.push(`${L}: ${c} clones outside 2..3`);
        if (imgs.length !== c) fails.push(`${L}: ${imgs.length} pictures for ${c} clones`);
        if (new Set(imgs.map((im) => im.src)).size > 1) fails.push(`${L}: the clones are not one picture`);
        if (ln.querySelector('.ws-achip, [data-lcs-chip], [data-lcs-hint]')) fails.push(`${L}: a hint chip on the plural face (the other number printed)`);
      } else if (imgs.length !== 1) fails.push(`${L}: ${imgs.length} pictures`);
      imgs.forEach((img, j) => {
        if (!img.complete || img.naturalWidth === 0) fails.push(`${L}: broken picture`);
        if (img.dataset.lcsPic !== key) fails.push(`${L}: picture "${img.dataset.lcsPic}" != key "${key}"`);
        const b = r(img);
        if (b.width < picMin - 0.6 || b.height < picMin - 0.6) fails.push(`${L}: picture ${b.width.toFixed(1)} px < ${picMin}`);
        if (j === 0) { if (srcs.has(img.src)) fails.push(`${L}: picture src twice on the page`); srcs.add(img.src); }
        if (p) { const pb = r(p); if (b.bottom < pb.top + 4 || b.top > pb.bottom - 4) fails.push(`${L}: the picture is not on the row of its sentence`); }
      });
      if (p) {
        const lineH = parseFloat(getComputedStyle(p).lineHeight) || 23.4;
        sentenceChecks(p, L, answer, mode === 'choice' ? 40 : mode === 'letters' ? (+root.dataset.lcsBox || 44) + 2 + lineH : 64);
        const boxes = [...p.querySelectorAll('[data-lcs-gapbox]')];
        const lgs = [...p.querySelectorAll('[data-lcs-lettergap]')];
        if (mode === 'letters') {
          if (boxes.length) fails.push(`${L}: a gap box on the letters face`);
          if (lgs.length !== 1) fails.push(`${L}: ${lgs.length} letter-box runs`);
          const want = [...answer.normalize('NFC')].length;
          lgs.forEach((lg) => {
            const nb = +lg.dataset.lcsBoxes, stamped = +ln.dataset.lcsBoxes;
            if (nb !== want) fails.push(`${L}: ${nb} boxes for "${answer}" (${want} graphemes)`);
            if (stamped !== want) fails.push(`${L}: lane stamps ${stamped} boxes, the answer has ${want}`);
            const rects = lg.querySelectorAll('rect');
            if (rects.length !== nb) fails.push(`${L}: ${rects.length} box rects for ${nb} boxes`);
            rects.forEach((rc) => { if (+rc.getAttribute('width') < 26) fails.push(`${L}: a box ${rc.getAttribute('width')} px < 26`); });
            if (root.dataset.lcsStarter !== '1' && (lg.querySelector('text') || lg.dataset.lcsStarter)) fails.push(`${L}: a letter glyph inside a box (a starter at d2)`);
            if (root.dataset.lcsStarter === '1') { const t = lg.querySelectorAll('text'); if (t.length !== 1) fails.push(`${L}: ${t.length} starters (want 1 at d1)`); }
            if (lg.scrollWidth > lg.clientWidth + 0.6) fails.push(`${L}: the letter run overflows`);
          });
          if (!/^\p{L}+$/u.test(answer)) fails.push(`${L}: the answer "${answer}" is not a single word`);
          if (/[Ĳĳ]/.test(answer)) fails.push(`${L}: the IJ ligature in "${answer}"`);
          if (ln.querySelector('.ws-achip, [data-lcs-chip]')) fails.push(`${L}: a chip on the letters face`);
        } else {
          if (lgs.length) fails.push(`${L}: letter boxes on the ${mode} face`);
          if (boxes.length !== 1) fails.push(`${L}: ${boxes.length} gap boxes`);
          boxes.forEach((bx) => {
            if (bx.dataset.lcsSlim) fails.push(`${L}: a slim box`);
            if (bx.textContent.trim()) fails.push(`${L}: the box is not empty`);
            const b = r(bx);
            widths.push(b.width);
            if (b.width < 150 - 0.6) fails.push(`${L}: box ${b.width.toFixed(1)} < 150`);
            if (b.height < 36 - 0.6) fails.push(`${L}: box ${b.height.toFixed(1)} high < 36`);
            if (Math.abs(b.width - gapW) > 1) fails.push(`${L}: box ${b.width.toFixed(1)} != stamped gapW ${gapW}`);
          });
          if (mode === 'choice' && gapW > 168) fails.push(`gapW ${gapW} > 168 (the one-line row)`);
        }
      }
      if (mode === 'choice') {
        const strip = ln.querySelector('[data-lcs-chips]');
        const chips = [...ln.querySelectorAll('[data-lcs-chip]')];
        if (!strip) fails.push(`${L}: no chip strip`);
        if (chips.length !== 2) fails.push(`${L}: ${chips.length} chips (want 2)`);
        if (new Set(chips.map((c) => lower(c.dataset.lcsChip))).size !== chips.length) fails.push(`${L}: duplicate chips`);
        const ans = chips.filter((c) => c.dataset.lcsRole === 'answer');
        if (ans.length !== 1) fails.push(`${L}: ${ans.length} answer chips`);
        if (ans[0] && ans[0].dataset.lcsChip !== answer) fails.push(`${L}: the answer chip "${ans[0].dataset.lcsChip}" != the stamped answer "${answer}"`);
        const idx = strip ? +strip.dataset.lcsIdx : -1;
        if (ans[0] && chips.indexOf(ans[0]) !== idx) fails.push(`${L}: data-lcs-idx ${idx} != the answer chip position ${chips.indexOf(ans[0])}`);
        if (idx === 0) answerFirst++;
        chips.forEach((c) => {
          if (c.textContent.trim() !== c.dataset.lcsChip) fails.push(`${L}: a chip prints "${c.textContent.trim()}" not its stamp`);
          if (c.children.length) fails.push(`${L}: a chip carries a child (pre-marked)`);
          const b = r(c);
          if (b.height < 44 - 0.6) fails.push(`${L}: chip ${b.height.toFixed(1)} px high < 44`);
          if (parseFloat(getComputedStyle(c).fontSize) < 16) fails.push(`${L}: chip font < 16`);
          if (c.dataset.lcsRole === 'foil') { foilWords.push(c.dataset.lcsChip); if (lower(c.dataset.lcsChip) === lower(answer)) fails.push(`${L}: the foil equals the answer`); }
          const lb = r(ln); if (b.right > lb.right + 0.6 || b.bottom > lb.bottom + 0.6) fails.push(`${L}: a chip leaves its lane`);
        });
        const cs = chips.map((c) => getComputedStyle(c));
        if (cs.length === 2 && (cs[0].borderColor !== cs[1].borderColor || cs[0].backgroundColor !== cs[1].backgroundColor || cs[0].borderWidth !== cs[1].borderWidth)) fails.push(`${L}: the two chips are styled differently (one pre-marked)`);
        if (strip && p && r(strip).top < r(p).bottom - 0.6) fails.push(`${L}: the chips overlap the sentence line`);
        if (ln.dataset.lcsFoil && ln.dataset.lcsFoil === key) fails.push(`${L}: the foil key is the lane's key`);
      } else if (ln.querySelector('[data-lcs-chips]')) fails.push(`${L}: a chip strip on the ${mode} face`);
      if (root.dataset.lcsStarter !== '1' && ln.querySelector('[data-lcs-starter]')) fails.push(`${L}: a starter glyph`);
      const outside = [...ln.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent.trim()).join('');
      if (outside) fails.push(`${L}: stray text "${outside}"`);
      if (ln.scrollHeight > ln.clientHeight + 0.6) fails.push(`${L}: lane content overflows its track by ${(ln.scrollHeight - ln.clientHeight).toFixed(1)} px`);
      // SPARSE: the blank band inside the lane (its inner height minus the tallest content block) <= 44
      const blank = ln.clientHeight - pad(ln) - contentH(ln);
      if (blank > BLANK_MAX) fails.push(`${L}: ${Math.round(blank)} px of blank band inside the lane > ${BLANK_MAX} (sparse)`);
    });
    if (widths.length && Math.max(...widths) - Math.min(...widths) > 1) fails.push(`gap boxes not uniform: ${widths.map((w) => w.toFixed(1)).join('/')}`);
    if (mode === 'choice') {
      const hi = Math.ceil(lanes.length / 2);
      if (answerFirst < 2 || answerFirst > hi) fails.push(`the answer chip is first on ${answerFirst} rows (want [2, ${hi}])`);
      const keyList = [...keys];
      lanes.forEach((ln, i) => { if (ln.dataset.lcsFoil && keyList.includes(ln.dataset.lcsFoil)) fails.push(`lane ${i + 1}: the foil "${ln.dataset.lcsFoil}" is a key on the page`); });
      for (const w of foilWords) { if (answerList.some((a) => lower(a) === lower(w))) fails.push(`the foil "${w}" is an answer on the page`); lanes.forEach((ln, i) => { const p = ln.querySelector('[data-lcs-sentence]'); if (p && hasWord(p.textContent, w)) fails.push(`lane ${i + 1}: the foil "${w}" is printed in the sentence`); }); }
    }
    // lane answers also never printed in ANOTHER lane's sentence (a second answer on the row)
    lanes.forEach((ln, i) => { const p = ln.querySelector('[data-lcs-sentence]'); if (!p) return; answerList.forEach((a, j) => { if (j !== i && hasWord(p.textContent, a)) fails.push(`lane ${i + 1}: lane ${j + 1}'s answer "${a}" is printed`); }); });
    checkBank(answerList, 'row');
    if (!lanes.length) fails.push('non-vacuity: 0 lanes');
    return fails;
  }

  /* ---------------- the story face ---------------- */
  if (mode === 'story') {
    const nStories = +root.dataset.lcsStories;
    const list = root.querySelector('[data-lcs-list]');
    if (!list) return ['no story list'];
    stageOk(list, 'the story list');
    const blocks = [...root.querySelectorAll('[data-lcs-story]')];
    if (blocks.length !== nStories) fails.push(`${blocks.length} blocks, config says ${nStories}`);
    if (blocks.length < 2 || blocks.length > 4) fails.push(`${blocks.length} blocks outside [2, 4]`);
    const gapW = +root.dataset.lcsGapw, picMin = Math.max(36, +root.dataset.lcsPicPx || 0), shuffle = root.dataset.lcsShuffle === '1';
    const allAnswers = [], allKeys = new Set(), lines = [], widths = [], srcs = new Set();
    blocks.forEach((bk, bi) => {
      const B = `block ${bi + 1}`;
      if (+bk.dataset.lcsStory !== bi + 1) fails.push(`${B}: data-lcs-story ${bk.dataset.lcsStory}`);
      const badge = bk.querySelector('[data-lcs-badge]');
      if (!badge || badge.textContent.trim() !== String(bi + 1)) fails.push(`${B}: badge != ${bi + 1}`);
      const keys = (bk.dataset.lcsKeys || '').split(',');
      if (keys.length !== 3 || new Set(keys).size !== 3) fails.push(`${B}: keys "${bk.dataset.lcsKeys}" are not three distinct`);
      keys.forEach((k) => { if (allKeys.has(k)) fails.push(`${B}: key "${k}" twice on the page`); allKeys.add(k); });
      const strip = bk.querySelector('[data-lcs-strip-order]');
      const order = strip ? strip.dataset.lcsStripOrder.split(',').map(Number) : [];
      if (order.slice().sort().join(',') !== '0,1,2') fails.push(`${B}: strip order "${strip && strip.dataset.lcsStripOrder}" is not a permutation of 0..2`);
      if (shuffle && order.join(',') === '0,1,2') fails.push(`${B}: strip not shuffled (in sentence order: the answers' positions printed)`);
      const pics = [...bk.querySelectorAll('img[data-lcs-strip-pic]')];
      if (pics.length !== 3) fails.push(`${B}: ${pics.length} strip pictures`);
      pics.forEach((img, j) => {
        if (!img.complete || img.naturalWidth === 0) fails.push(`${B}: broken picture`);
        const b = r(img); if (b.width < picMin - 0.6 || b.height < picMin - 0.6) fails.push(`${B}: picture ${b.width.toFixed(1)} < ${picMin}`);
        if (order[j] != null && img.dataset.lcsPic !== keys[order[j]]) fails.push(`${B}: strip picture ${j + 1} is "${img.dataset.lcsPic}", the order says ${keys[order[j]]}`);
        if (srcs.has(img.src)) fails.push(`${B}: picture src twice on the page`); srcs.add(img.src);
      });
      const ps = [...bk.querySelectorAll('[data-lcs-sentence]')];
      if (ps.length !== 3) fails.push(`${B}: ${ps.length} sentences`);
      ps.forEach((p, li) => {
        const L = `${B} line ${li + 1}`;
        if (+p.dataset.lcsLine !== li) fails.push(`${L}: data-lcs-line ${p.dataset.lcsLine}`);
        if (p.dataset.lcsKey !== keys[li]) fails.push(`${L}: key "${p.dataset.lcsKey}" != keys[${li}] "${keys[li]}"`);
        const answer = p.dataset.lcsAnswer;
        if (!answer) fails.push(`${L}: no answer stamp`);
        sentenceChecks(p, L, answer, 40);
        allAnswers.push(answer); lines.push({ p, answer, L });
        const boxes = [...p.querySelectorAll('[data-lcs-gapbox]')];
        if (boxes.length !== 1) fails.push(`${L}: ${boxes.length} gap boxes`);
        boxes.forEach((bx) => { const b = r(bx); widths.push(b.width); if (bx.textContent.trim()) fails.push(`${L}: the box is not empty`); if (b.height < 36 - 0.6) fails.push(`${L}: box ${b.height.toFixed(1)} high < 36`); if (Math.abs(b.width - gapW) > 1 || b.width < 150 - 0.6) fails.push(`${L}: box ${b.width.toFixed(1)} vs gapW ${gapW}`); });
      });
      if (bk.querySelector('.ws-achip, [data-lcs-chip], [data-lcs-starter], [data-lcs-lettergap]')) fails.push(`${B}: a chip / starter / letter box on the story face`);
      const outside = [...bk.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent.trim()).join('');
      if (outside) fails.push(`${B}: stray text "${outside}"`);
      if (bk.scrollHeight > bk.clientHeight + 0.6) fails.push(`${B}: block content overflows its track by ${(bk.scrollHeight - bk.clientHeight).toFixed(1)} px`);
      // SPARSE: the blank band inside the block (inner height minus strip + gap + the three lines) <= 44
      const inner = [...bk.children].reduce((s, c) => s + r(c).height, 0) + 8 * Math.max(0, bk.children.length - 1);
      const blank = bk.clientHeight - pad(bk) - inner;
      if (blank > BLANK_MAX) fails.push(`${B}: ${Math.round(blank)} px of blank band inside the block > ${BLANK_MAX} (sparse)`);
    });
    if (widths.length && Math.max(...widths) - Math.min(...widths) > 1) fails.push('gap boxes not uniform');
    if (gapW > 168) fails.push(`gapW ${gapW} > 168 (the one-line story sentence)`);
    if (new Set(allAnswers.map(lower)).size !== allAnswers.length) fails.push('an answer twice on the story page');
    // no line prints ANY answer of the page (its own is checked above; the other eight are the other pictures' names)
    lines.forEach(({ p, L }) => allAnswers.forEach((a) => { if (hasWord(p.textContent, a) && lower(a) !== lower(p.dataset.lcsAnswer)) fails.push(`${L}: the answer "${a}" of another line is printed`); }));
    checkBank(allAnswers, 'line');
    if (!blocks.length) fails.push('non-vacuity: 0 blocks');
    return fails;
  }

  /* ---------------- the match face ---------------- */
  if (mode === 'match') {
    const pairs = +root.dataset.lcsPairs;
    const m = root.querySelector('[data-lcs-match]');
    if (!m) return ['no match root'];
    stageOk(m, 'the match block');
    const left = [...m.querySelectorAll('[data-lcs-match-left]')], right = [...m.querySelectorAll('[data-lcs-match-right]')];
    if (left.length !== pairs || right.length !== pairs) fails.push(`${left.length} left / ${right.length} right items, config says ${pairs}`);
    if (pairs < 4 || pairs > 8) fails.push(`${pairs} pairs outside [4, 8]`);
    const picMin = Math.max(56, +root.dataset.lcsPicPx || 0), itemH = +root.dataset.lcsItemH || 74, itemMax = +root.dataset.lcsItemMax || 0;
    const lKeys = left.map((e) => e.dataset.lcsKey), rKeys = right.map((e) => e.dataset.lcsMatchRight);
    if (new Set(lKeys).size !== lKeys.length) fails.push('a key twice on the left');
    if (lKeys.slice().sort().join(',') !== rKeys.slice().sort().join(',')) fails.push(`the right keys (${rKeys.join(',')}) are not the left answers' keys (${lKeys.join(',')})`);
    rKeys.forEach((k, i) => { if (k === lKeys[i]) fails.push(`right item ${i + 1} sits straight across from its sentence (not a derangement)`); });
    const stampedOrder = (root.dataset.lcsOrder || '').split(',').map(Number);
    if (stampedOrder.length === pairs && stampedOrder.some((o, i) => lKeys[o] !== rKeys[i])) fails.push('the stamped order does not match the right column');
    const answers = left.map((e) => e.dataset.lcsAnswer);
    if (new Set(answers.map(lower)).size !== answers.length) fails.push('an answer twice');
    const srcs = new Set();
    left.forEach((it, i) => {
      const L = `left ${i + 1}`;
      if (it.querySelector('img')) fails.push(`${L}: a picture inside a sentence item (the picture is the answer)`);
      const t = it.querySelector('[data-lcs-match-text]');
      if (!t) { fails.push(`${L}: no text`); return; }
      const text = t.textContent;
      if (/\{|\}|___/.test(text)) fails.push(`${L}: an unfilled slot in "${text.trim()}"`);
      answers.forEach((a, j) => { if (hasWord(text, a)) fails.push(`${L}: the answer "${a}"${j === i ? '' : ` (of sentence ${j + 1})`} is printed`); });
      if (parseFloat(getComputedStyle(t).fontSize) < 16) fails.push(`${L}: text font < 16`);
      const boxes = [...t.querySelectorAll('[data-lcs-gapbox]')];
      if (boxes.length !== 1 || !boxes[0].dataset.lcsSlim) fails.push(`${L}: ${boxes.length} slim blanks`);
      if (boxes[0] && boxes[0].textContent.trim()) fails.push(`${L}: the blank is not empty`);
      if (!it.querySelector('.ws-match-dot--right')) fails.push(`${L}: no dot`);
      const b = r(it), tb = r(t);
      if (tb.bottom > b.bottom + 0.6 || tb.right > b.right + 0.6) fails.push(`${L}: the text leaves its item`);
      if (b.height < itemH - 0.6) fails.push(`${L}: item ${b.height.toFixed(1)} < ${itemH}`);
      if (t.textContent.trim().length === 0) fails.push(`${L}: empty sentence`);
      if (itemMax && b.height > itemMax + 0.6) fails.push(`${L}: item ${b.height.toFixed(1)} > itemMax ${itemMax}`);
    });
    right.forEach((it, i) => {
      const R = `right ${i + 1}`;
      const imgs = [...it.querySelectorAll('img')];
      if (imgs.length !== 1) fails.push(`${R}: ${imgs.length} pictures`);
      imgs.forEach((img) => { if (!img.complete || img.naturalWidth === 0) fails.push(`${R}: broken picture`); if (img.dataset.lcsPic !== it.dataset.lcsMatchRight) fails.push(`${R}: picture "${img.dataset.lcsPic}" != key`); const b = r(img); if (b.width < picMin - 0.6 || b.height < picMin - 0.6) fails.push(`${R}: picture ${b.width.toFixed(1)} < ${picMin}`); if (srcs.has(img.src)) fails.push(`${R}: picture src twice`); srcs.add(img.src); });
      if (it.textContent.trim()) fails.push(`${R}: a word inside a picture item ("${it.textContent.trim()}")`);
      if (!it.querySelector('.ws-match-dot--left')) fails.push(`${R}: no dot`);
      const b = r(it); if (b.height < itemH - 0.6) fails.push(`${R}: item ${b.height.toFixed(1)} < ${itemH}`);
    });
    // SPARSE: the band between consecutive items in a column <= 44, and the slack under the last item <= 44 + the 6 px block padding
    for (const col of [left, right]) for (let i = 1; i < col.length; i++) { const band = r(col[i]).top - r(col[i - 1]).bottom; if (band > BLANK_MAX) fails.push(`${Math.round(band)} px between items ${i} and ${i + 1} > ${BLANK_MAX} (sparse)`); }
    if (left.length && right.length) { const last = Math.max(...left.concat(right).map((e) => r(e).bottom)); if (foot - last > BLANK_MAX + 6) fails.push(`${Math.round(foot - last)} px of slack under the last item > ${BLANK_MAX + 6} (sparse)`); }
    if (left.length && right.length) { const dl = r(left[0].querySelector('.ws-match-dot--right')), dr = r(right[0].querySelector('.ws-match-dot--left')); if (dr.left - dl.right < 80) fails.push(`line zone ${Math.round(dr.left - dl.right)} px < 80`); }
    if (m.querySelector('.ws-achip, [data-lcs-chip], [data-lcs-starter], [data-lcs-lettergap], svg line, svg path')) fails.push('a chip / starter / letter box / pre-drawn line on the match face');
    if (bankWords.length) fails.push('a bank on the match face');
    if (!left.length) fails.push('non-vacuity: 0 pairs');
    return fails;
  }
  return [`mode "${mode}" has no verify branch`];
}

/** (fix round 2026-11-23, review of the placement checks) THE PLACEMENT CHECK OF SIGHT WORDS: a sentence and two
 *  high-frequency words that look alike, the child circles the one that fits (the bank's picture words tested the
 *  pictures, not the sight words). Each sentence takes one word only. Built only for a page of that check
 *  (build-checks.js seeds it "check|placement-sight-words|…"); every other page is the page it was. */
const PLACE_SIGHT = [
  { a: 'We', right: 'were', wrong: 'where', b: 'at the park yesterday.' },
  { a: 'She', right: 'said', wrong: 'sad', b: 'hello to me.' },
  { a: '', right: 'Where', wrong: 'Were', b: 'is my red cap?' },
  { a: 'Can you', right: 'give', wrong: 'live', b: 'me the ball?' },
];
function placementSightPage(ctx) {
  const { checkGrid } = require('../../lib/check-page.js');
  const rng = ctx.rng, at = rng.shuffle([0, 1, 0, 1]);
  const opt = (w, ok) => '<span data-lcs-choice="' + w + '"' + (ok ? ' data-lcs-correct="1"' : '') + ' style="padding:2px 12px;border:3px solid transparent;border-radius:999px;background:#FFFFFF;font:800 24px/1.15 \'Nunito\',sans-serif">' + w + '</span>';
  const cards = PLACE_SIGHT.map((x, i) => {
    const two = at[i] ? [opt(x.wrong, false), opt(x.right, true)] : [opt(x.right, true), opt(x.wrong, false)];
    return '<div data-lcs-sightcheck="' + x.right.toLowerCase() + '" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;padding:10px 12px;font:700 24px/1.3 \'Nunito\',sans-serif;color:#3A3530">' +
      (x.a ? '<span>' + x.a + '</span>' : '') + '<span data-lcs-twochoice style="display:inline-flex;align-items:center;gap:8px">' + two.join('') + '</span><span>' + x.b + '</span></div>';
  });
  return { bodyHtml: '<div data-lcs-sight-placement="1">' + checkGrid(cards, { cols: 1 }) + '</div>', meta: {} };
}
module.exports = {
  id: ID,
  slug: 'fill-in-the-blank-sentences',
  gradeBand: 'G1',
  assetClass: 'icon-placement',
  exerciseType: KEY,
  themeAxis: { applicable: false },
  unitAxis: { applicable: false },
  difficulty: {
    1: { rows: 6, picPx: 64, bank: true, extra: 0, maxChars: 34, maxGlyphs: 8, gapH: 44, nameSlot: false, rowMin: 82, rowGap: 8, fontPx: 18 },
    // DEVIATION (measured, _work/G1-350-build.md): the design's rowMin 78 gives 118 + 7 x 78 + 48 = 712 > the measured 710 chrome; 77 fits (705)
    2: { rows: 7, picPx: 56, bank: true, extra: 0, maxChars: 48, maxGlyphs: 12, gapH: 40, nameSlot: 'perLocale', rowMin: 77, rowGap: 7, fontPx: 18 },
    3: { rows: 7, picPx: 56, bank: true, extra: 2, maxChars: 60, maxGlyphs: 14, gapH: 40, nameSlot: 'perLocale', rowMin: 77, rowGap: 7, fontPx: 18 },
  },
  i18n: {
    en: {
      title: 'Fill in the Blank Sentences',
      instruction: 'Look at the picture. Find the word that fits the sentence in the word bank and write it in the box.',
    },
  },
  answerFor, genderOf, gapWidth, twinGroupOf, eligibleFrames, resolveBase, compose, objFormsOf, hasWord, graphemes, FORMS,
  interactive: interactiveFor('base'), interactiveFor, mergedBank, shareOf,

  build({ theme, difficulty, locale }, ctx) {
    const loc = (locale || 'en').slice(0, 2);
    const all = bankModule(KEY);
    const G = { twins: all.twins, excludeKeys: all.excludeKeys };
    const published = difficulty === 2 && ((ctx && ctx.variant) || 1) === 1;
    if (published) return tapFrames(ctx, this._buildWith(loadBank(KEY, loc), this.difficulty[difficulty], { theme, locale: loc, globals: G }, ctx));
    // Level Set: the merged bank, this copy's share of the frames; the screen / key wraps the print page
    const bank = mergedBank(loadBank(KEY, loc), loc);
    const d = { ...this.difficulty[difficulty], share: (ctx && ctx.seedVariant) || 1 };
    if (this.interactive && ctx && (ctx.interactive || ctx.answerKey)) {
      const built = this._buildWith(bank, d, { theme, locale: loc, globals: G }, { ...ctx, interactive: false, answerKey: false, perRow: true });
      return screenOrKey(d.mode || 'base', built, ctx, loc);
    }
    return tapFrames(ctx, this._buildWith(bank, d, { theme, locale: loc, globals: G }, { ...ctx, perRow: true }));
  },

  /**
   * THE ITEM BANK (Part 7.6; docs/daily-teaching-system/PART-7-DESIGN.md "7.6"): the page's task made small, each card a task
   * of its own with its answers in its markup (the lane / sentence carries data-lcs-answer, its gap box takes the key), drawn
   * by the face's own composer over the merged bank (a new copy).
   *   base  (G1-350) eight rows of the level, each card = a word bank of three (its answer + two answers of other rows of the
   *         check — the composer keeps every row's `fits` clear of the other rows' nouns, so the small bank holds one right
   *         word), each word under its picture, over its row WITHOUT the row's picture (the picture beside the gap was the
   *         answer: the child read nothing). Eight: the page has six or seven rows.
   *   plural (G2-349) cards of two rows, one hard plural (the panel's hardPlural) and one other, every picture labelled with
   *         its word.
   *   story (G2-350) seven stories, each card = a word bank of five (its three answers + two of the other stories or the
   *         level's extra words) over its story block. Seven: the page has three stories.
   * Every other face gives the check its page as it is.
   */
  checkPage({ theme, difficulty, locale }, ctx) {
    // (fix round 2026-11-23) the placement check of sight words asks high-frequency words in a sentence (placementSightPage)
    if (this.id === 'G1-350' && /^check\|placement-sight-words\|/.test(String((ctx && ctx.rng && ctx.rng.seed) || '')) && String(locale || 'en').slice(0, 2) === 'en') return placementSightPage(ctx);
    const d = this.difficulty[difficulty] || this.difficulty[2];
    if (d.mode && d.mode !== 'base' && d.mode !== 'story' && d.mode !== 'plural') return this.build({ theme, difficulty, locale }, ctx);
    const { checkGrid } = require('../../lib/check-page.js');
    const loc = (locale || 'en').slice(0, 2);
    const all = bankModule(KEY);
    const G = { twins: all.twins, excludeKeys: all.excludeKeys };
    const bank = mergedBank(loadBank(KEY, loc), loc);
    const rng = ctx.rng;
    const cctx = { rng, variant: ctx.variant, perRow: true, check: true };
    const { wordBank } = require('../../templates/components-b2.js');
    const smallBank = (words, srcs) => wordBank({ words: words.map((w, k) => ({ word: w, src: srcs && srcs[k] })), wordPx: 17, withIcons: !!srcs }).replace('data-lcs-bank-banner>', 'data-lcs-bank-banner style="margin:0 0 8px">');
    const lanesOf = (html) => { const at = html.indexOf('<div data-lcs-list'); return html.slice(html.indexOf('>', at) + 1, -'</div></div>'.length).split(/(?=<div class="ws-lane" data-ws-content data-lcs-row=")/).filter(Boolean); };
    let cards;
    if (d.mode === 'plural') {
      // PLURAL (G2-349; 2026-11-15, en / de / sv check reviews): a card is TWO lanes, one plural of the panel's hard class
      // (hardPlural: -es, a changed stem, an umlaut) and one other, in either order — so every form asks one of each — and
      // every picture carries its word (a child who says «Hühner» for the hens, «Fohlen» for the horses, or reads a hint
      // under one form's picture only, is not marked by the picture: the direction reads «the word under the picture»)
      if (bank.refuse && bank.refuse.plural === true) throw new Error(`${ID}: ${loc} REFUSES the plural face`);
      const built = this._buildPlural(bank, { ...d, rows: 12, hardMin: (bank.hardPlural || []).length >= 6 ? 6 : 0, share: undefined, bank: false, labelAll: true }, loc, G, rng, cctx);
      // (each lane without its number on the page: two lanes stand in one card, and the check numbers its cards itself)
      const lanes = lanesOf(built.bodyHtml).map((lane) => lane.replace('<div class="ws-lane" data-ws-content', '<div data-ws-content').replace('padding:5px 16px;', 'padding:0;')
        .replace(/<span data-lcs-badge [^>]*>\d+<\/span>/, '').replace(/grid-template-columns:30px (\d+px) minmax\(0,1fr\)/, 'grid-template-columns:$1 minmax(0,1fr)'));
      const hard = new Set(bank.hardPlural || []);
      const H = [], E = [];
      built.meta.rows.forEach((r, i) => (hard.has(r[0]) ? H : E).push(lanes[i]));
      const n = Math.min(H.length, E.length);
      cards = n >= 3 ? Array.from({ length: n }, (_, k) => (rng.next() < 0.5 ? [H[k], E[k]] : [E[k], H[k]]).join('<div style="height:10px"></div>'))
        : lanes;   // a locale without the hard class: one lane a card, every picture with its word
    } else if (d.mode === 'story') {
      if (bank.refuse && bank.refuse.story === true) throw new Error(`${ID}: ${loc} REFUSES the story face`);
      const built = this._buildStory(bank, { ...d, stories: 7, bank: false }, loc, G, rng, cctx);   // (no page bank: each card carries its own)
      const blocks = built.bodyHtml.split(/(?=<div class="ws-lane" data-ws-content data-lcs-story=")/).slice(1);
      const ans = built.meta.stories.map((s) => s[4].split(','));
      const pool = ans.flat().concat(built.meta.extras || []);
      cards = blocks.map((b, i) => {
        const own = ans[i], other = rng.sample(pool.filter((w) => !own.includes(w)), 2);
        const words = own.concat(other);
        const html = b.replace(/(<\/div><\/div>)(<\/div><\/div>)?$/, '$1');
        return smallBank(C4.derange(words.map((_, k) => k), rng).map((k) => words[k])) + html.replace('<div class="ws-lane" data-ws-content', '<div data-ws-content').replace("padding:" + (d.storyPadding || '6px 16px') + ';', 'padding:0;');
      });
    } else {
      const built = this._buildWith(bank, { ...d, rows: 8, bank: false, extra: 0 }, { locale: loc, globals: G }, cctx);   // (no page bank: each card carries its own; the other rows give its wrong words)
      const lanes = lanesOf(built.bodyHtml);
      const answers = built.meta.rows.map((r) => r[3]);
      // the picture stands over EVERY word of the small bank, not beside the sentence (2026-11-15, en / sv check reviews: the
      // picture beside the gap IS the answer, so the child matched it to its word without reading the sentence)
      const imgRe = /<img class="ws-icon"[^>]*>/;
      const srcOf = lanes.map((lane) => (/src="([^"]+)"/.exec((imgRe.exec(lane) || [''])[0]) || [])[1]);
      const pos = rng.shuffle(lanes.map((_, i) => i % 3));
      cards = lanes.map((lane, i) => {
        const others = rng.sample(answers.map((w, j) => j).filter((j) => answers[j] !== answers[i]), 2);
        others.splice(pos[i], 0, i);
        const row = lane.replace('<div class="ws-lane" data-ws-content', '<div data-ws-content').replace('padding:' + (d.padding || '5px 16px') + ';', 'padding:0;')
          .replace(imgRe, '').replace(/grid-template-columns:30px \d+px minmax\(0,1fr\)/, 'grid-template-columns:30px minmax(0,1fr)');
        return smallBank(others.map((j) => answers[j]), srcOf.every(Boolean) ? others.map((j) => srcOf[j]) : null) + row;
      });
    }
    if (cards.length < (d.mode === 'plural' ? 3 : 7)) throw new Error(`${ID}: check page cut ${cards.length} cards`);
    return { bodyHtml: `<div data-lcs-check-page>${checkGrid(cards)}</div>`, meta: {} };
  },

  /** The whole build over an INJECTED bank + resolved config (the gate's poison seam); build() passes the real ones. */
  _buildWith(bank, d, { locale, globals }, ctx) {
    if (!d) throw new Error(`${ID}: no difficulty config`);
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const G = globals || { twins: bankModule(KEY).twins, excludeKeys: bankModule(KEY).excludeKeys };
    if (!bank || !Array.isArray(bank.frames) || bank.frames.length < 8) throw new Error(`${ID}: the ${loc} bank has < 8 frames`);
    if (!bank.strings || !bank.strings.base) throw new Error(`${ID}: the ${loc} bank has no strings.base`);
    // Phase 2 faces — the additive `mode` knob, dispatched BEFORE the base path touches the RNG
    if (d.mode && d.mode !== 'base') return this._buildFace(bank, d, { locale: loc, globals: G }, ctx);
    const cfg = resolveBase(d, bank);
    const gl = { twins: G.twins, confusable: bank.confusable || [] };
    const excluded = new Set(G.excludeKeys || []);
    const full = eligibleFrames(bank.frames, cfg, loc, ID).filter((f) => !excluded.has(f.noun));
    const pool = shareOf(full, cfg.rows, d.share);
    if (pool.length < cfg.rows) throw new Error(`${ID}: ${loc} has ${pool.length} eligible frames for ${cfg.rows} rows (maxChars ${cfg.maxChars}, maxGlyphs ${cfg.maxGlyphs}, nameSlot ${cfg.nameSlot}) — REFUSED`);
    let taken = null;
    for (let t = 0; t < MAX_TRIES && !taken; t++) taken = compose(rng, pool, cfg, loc, gl);
    if (!taken) throw new Error(`${ID}: ${loc} cannot compose ${cfg.rows} exclusive frames from ${pool.length} (fits / twins / themes) — REFUSED`);
    taken = slotFrames(ctx, taken, pool, loc, gl);
    const answers = taken.map((f) => answerFor(loc, f.noun, f.form));
    // d3 extras: frame-invalid bank words from fits-disjoint pool nouns (never an answer, never in any taken frame's fits)
    let extras = [];
    if (cfg.extra) {
      const takenNouns = new Set(taken.map((f) => f.noun));
      const cands = full.filter((f) => !takenNouns.has(f.noun) && !taken.some((t) => t.fits.includes(f.noun)) && !f.fits.some((x) => takenNouns.has(x)))
        .map((f) => answerFor(loc, f.noun, f.form)).filter((a, i, arr) => arr.indexOf(a) === i && !answers.some((x) => x.toLocaleLowerCase(loc) === a.toLocaleLowerCase(loc)));
      if (cands.length < cfg.extra) throw new Error(`${ID}: ${loc} has ${cands.length} frame-invalid extras for ${cfg.extra} — REFUSED`);
      extras = steadySample(ctx, rng, 'extra', cands, cfg.extra, (w) => w);
    }
    const bankWords = answers.concat(extras);
    const bankOrder = cfg.bank ? C4.derange(bankWords.map((_, i) => i), rng) : null;
    // names LAST (locale-dependent count of {name} frames must not move the deal)
    const names = (SENTENCES[loc] && SENTENCES[loc].names) || [];
    const rows = taken.map((f, i) => {
      const slots = {};
      const nameCount = (f.text.match(/\{name\}/g) || []).length;
      if (nameCount) {
        if (!cfg.nameSlot) throw new Error(`${ID}: frame ${f.id} carries {name} but nameSlot is off`);
        if (!names.length) throw new Error(`${ID}: no SENTENCES.${loc}.names for {name}`);
        slots.name = Array.from({ length: nameCount }, (_, k) => rowRng(ctx, rng, 'name|' + f.id + '|' + k).pick(names));
      }
      // {gap} is not a fillSlots slot: park it, fill {name}, restore
      const text = fillSlots(f.text.replace('{gap}', ''), slots).replace('', '{gap}');
      return { f, text, answer: answers[i], name: slots.name ? slots.name.join('+') : '' };
    });
    const gapW = gapWidth(bankWords.length ? bankWords : answers);
    const list = rows.map((row, i) => C4.gapRow({
      n: i + 1, src: picSrc(row.f.pic, row.f.noun), key: row.f.noun, frameId: row.f.id, form: row.f.form, kase: row.f.case || null,
      text: row.text, answer: row.answer, slot: C4.gapBox({ w: gapW, h: cfg.gapH }), picPx: cfg.picPx, fontPx: cfg.fontPx, padding: cfg.padding,
    })).join('');
    const bankHtml = cfg.bank ? C4.gapBank({ words: bankWords, order: bankOrder, wordPx: 18 }) : '';
    const bodyHtml = `<div data-ws-content data-lcs-cloze data-lcs-mode="base" data-lcs-rows="${cfg.rows}" data-lcs-gapw="${gapW}" data-lcs-bank="${cfg.bank ? 1 : 0}"${cfg.extra ? ` data-lcs-extra="${cfg.extra}"` : ''} ` +
      `style="flex:1 1 auto;display:flex;flex-direction:column;min-height:0">${bankHtml}` +
      `<div data-lcs-list style="flex:1 1 auto;display:grid;grid-template-rows:repeat(${cfg.rows},minmax(${cfg.rowMin}px,1fr));row-gap:${cfg.rowGap}px;min-height:0">${list}</div></div>`;
    return {
      bodyHtml,
      meta: {
        face: 'base', gapW, bankOrder, extras,
        rows: rows.map((r) => [r.f.id, r.f.noun, r.f.form, r.answer, r.f.pic.theme, r.name]),
      },
    };
  },

  /* ================================================================== Phase 2: the five faces (design §3) ================================================================== */

  /**
   * The additive `mode` knob: `letters` / `choice` / `plural` / `story` / `match`, dispatched by _buildWith BEFORE the base path
   * touches the RNG (the base's output stays byte-identical). Every face reads its answers through `answerFor` (never typed),
   * deals its frames through the base composer (bank ∩ fits === {answer}, <= 1 key per twin group, no confusable pair, <= 2 per
   * theme) and fills {name} LAST; every guard keys on the RESOLVED config. A locale that refuses a face (`refuse.<mode>`) or lacks
   * its strings THROWS: no filler, no en fallback.
   */
  _buildFace(bank, d, { locale, globals }, ctx) {
    const fn = { letters: '_buildLetters', choice: '_buildChoice', plural: '_buildPlural', story: '_buildStory', match: '_buildMatch' }[d.mode];
    if (!fn) throw new Error(`${ID}: unknown mode "${d.mode}" (letters | choice | plural | story | match)`);
    if (!ctx || !ctx.rng) throw new Error(`${ID}: no rng in ctx`);
    if (bank.refuse && bank.refuse[d.mode] === true) throw new Error(`${ID}: ${locale} REFUSES the ${d.mode} face (refuse.${d.mode}: the record, never a filler)`);
    if (!bank.strings[d.mode] || !bank.strings[d.mode].title) throw new Error(`${ID}: the ${locale} bank has no strings.${d.mode} — refuse`);
    return this[fn](bank, d, locale, globals, ctx.rng, ctx);
  },

  /** The composer over a pool under a face's rows + an extra page predicate (`extraOk(taken)`); MAX_TRIES then REFUSED. */
  _deal(rng, pool, cfg, loc, gl, extraOk, what, ctx) {
    if (pool.length < cfg.rows) throw new Error(`${ID}: ${loc} has ${pool.length} eligible frames for ${cfg.rows} ${what} rows — REFUSED`);
    for (let t = 0; t < MAX_TRIES; t++) {
      const taken = compose(rng, pool, cfg, loc, gl);
      if (taken && (!extraOk || extraOk(taken))) return slotFrames(ctx, taken, pool, loc, gl, extraOk);
    }
    throw new Error(`${ID}: ${loc} cannot compose ${cfg.rows} exclusive ${what} frames from ${pool.length} (fits / twins / themes / foils) — REFUSED`);
  },

  /** {name} filled LAST (one rng.pick per slot; the SENTENCES names); {gap} parked so the shared fillSlots never sees it. */
  _fillNames(text, cfg, loc, rng, frameId) {
    const nameCount = (text.match(/\{name\}/g) || []).length;
    if (!nameCount) return { text, name: '' };
    if (!cfg.nameSlot) throw new Error(`${ID}: frame ${frameId} carries {name} but nameSlot is off`);
    const names = (SENTENCES[loc] && SENTENCES[loc].names) || [];
    if (!names.length) throw new Error(`${ID}: no SENTENCES.${loc}.names for {name}`);
    const picked = Array.from({ length: nameCount }, () => rng.pick(names));
    return { text: fillSlots(text.replace('{gap}', '\u0001'), { name: picked }).replace('\u0001', '{gap}'), name: picked.join('+') };
  },

  _faceRoot(mode, cfg, attrs, inner) {
    return `<div data-ws-content data-lcs-cloze data-lcs-mode="${mode}" ${attrs} style="flex:1 1 auto;display:flex;flex-direction:column;min-height:0">${inner}</div>`;
  },

  _laneList(rows, rowMin, rowGap, list) {
    // the lanes GROW to fill the body (minmax(rowMin, 1fr)): the stage is top-anchored at the body top and ends at its bottom — verify measures both
    return `<div data-lcs-list style="flex:1 1 auto;display:grid;grid-template-rows:repeat(${rows},minmax(${rowMin}px,1fr));row-gap:${rowGap}px;min-height:0">${list}</div>`;
  },

  /**
   * F1 `letters` (G1-366): SPELL the noun without a bank — the same picture-cued frame, the gap a run of dashed letter boxes
   * inside the sentence, one per grapheme (NFC; nl ij = 2, fi long vowel = 2, de ß = 1). Eligibility is a CONFIG guard on the
   * frame: `sg`, ^\p{L}+$, minLetters..maxLetters graphemes, the article outside the gap and not elided (fr l' / it lo, l').
   * d1 = a bank + a starter in box 1 (starterFontPx); d2 ships rows 8, box 26, no bank, no starter.
   */
  _buildLetters(bank, d, loc, G, rng, ctx) {
    const cfg = {
      rows: d.rows, picPx: d.picPx, box: d.box, gap: d.gap == null ? 4 : d.gap, starter: !!d.starter, bank: !!d.bank, maxLetters: d.maxLetters, minLetters: d.minLetters == null ? 2 : d.minLetters,
      maxChars: d.maxChars, maxGlyphs: d.maxLetters, fontPx: d.fontPx || 18, rowMin: d.rowMin, rowGap: d.rowGap || 8, nameSlot: d.nameSlot === 'perLocale' ? !!bank.nameSlot : !!d.nameSlot, padding: d.padding || '5px 16px',
      pxPerChar: ['de', 'fi', 'pt'].includes(loc) ? 9.2 : 8.6,
    };
    const longestName = ((SENTENCES[loc] && SENTENCES[loc].names) || ['Emma']).slice().sort((a, b) => graphemes(b) - graphemes(a))[0];
    if (!Number.isInteger(cfg.rows) || cfg.rows < 6 || cfg.rows > 12) throw new Error(`${ID}: letters rows ${cfg.rows} outside the G1 window [6, 12]`);
    if (!(cfg.box >= 44)) throw new Error(`${ID}: letters box ${cfg.box} below the G1 element floor 44 (the design's 26 is a component minimum, not a G1 box)`);
    if (cfg.picPx < 44) throw new Error(`${ID}: letters picPx ${cfg.picPx} below the G1 floor 44`);
    if (!(cfg.maxLetters >= cfg.minLetters && cfg.minLetters >= 1)) throw new Error(`${ID}: letters minLetters / maxLetters`);
    if (cfg.maxLetters * cfg.box + (cfg.maxLetters - 1) * cfg.gap + 2 > 531) throw new Error(`${ID}: ${cfg.maxLetters} boxes of ${cfg.box} exceed the 531 sentence column`);
    if (!(cfg.maxChars > 0) || !(cfg.rowMin > 0) || cfg.fontPx < 16) throw new Error(`${ID}: letters maxChars / rowMin / fontPx`);
    if (!cfg.bank && d.extra) throw new Error(`${ID}: letters extra bank words without a bank`);
    const excluded = new Set(G.excludeKeys || []);
    const gl = { twins: G.twins, confusable: bank.confusable || [] };
    const pool = eligibleFrames(bank.frames, cfg, loc, ID).filter((f) => {
      if (excluded.has(f.noun) || f.form !== 'sg') return false;
      const a = answerFor(loc, f.noun, f.form);
      if (!/^\p{L}+$/u.test(a)) return false;                                   // one word: no space / hyphen / apostrophe
      const n = graphemes(a);
      if (n < cfg.minLetters || n > cfg.maxLetters) return false;
      if (/[Ĳĳ]/.test(a)) return false;                                 // nl: never the IJ ligature (i + j = 2 boxes)
      if (ELIDED_BEFORE_GAP.test(f.text.split('{gap}')[0])) return false;       // fr l' / un' · it lo / l' before the gap
      // two lines at most: the box run (n x box + gaps + 2 + the 8 px margins) wraps as a unit, so the sentence fits when
      // pre + run + post is one line, or pre + run then post, or pre then run + post (px/char: de / fi / pt 9.2, others 8.6)
      const run = n * cfg.box + (n - 1) * cfg.gap + 2 + 8;
      const [pre, post] = f.text.replace(/{name}/g, longestName).split('{gap}');
      const ePre = [...pre].length * cfg.pxPerChar, ePost = [...post].length * cfg.pxPerChar;
      if (!((ePre + run + ePost <= 531) || (ePre + run <= 531 && ePost <= 531) || (ePre <= 531 && run + ePost <= 531))) return false;
      return true;
    });
    const taken = this._deal(rng, shareOf(pool, cfg.rows, d.share), cfg, loc, gl, null, 'letters', ctx);
    const answers = taken.map((f) => answerFor(loc, f.noun, f.form));
    const bankOrder = cfg.bank ? C4.derange(answers.map((_, i) => i), rng) : null;
    const rows = taken.map((f, i) => ({ f, ...this._fillNames(f.text, cfg, loc, rowRng(ctx, rng, 'name|' + f.id), f.id), answer: answers[i] }));
    const list = rows.map((row, i) => {
      const n = graphemes(row.answer);
      const starter = cfg.starter ? [...row.answer.normalize('NFC')][0] : null;
      return C4.gapRow({
        n: i + 1, src: picSrc(row.f.pic, row.f.noun), key: row.f.noun, frameId: row.f.id, form: row.f.form, kase: row.f.case || null,
        text: row.text, answer: row.answer, slot: C4.letterGap({ n, box: cfg.box, gap: cfg.gap, starter }), picPx: cfg.picPx, fontPx: cfg.fontPx, padding: cfg.padding,
        attrs: `data-lcs-boxes="${n}"`,
      });
    }).join('');
    const bankHtml = cfg.bank ? C4.gapBank({ words: answers, order: bankOrder, wordPx: 18 }) : '';
    const attrs = `data-lcs-rows="${cfg.rows}" data-lcs-bank="${cfg.bank ? 1 : 0}" data-lcs-box="${cfg.box}" data-lcs-gap="${cfg.gap}" data-lcs-starter="${cfg.starter ? 1 : 0}" data-lcs-pic-px="${cfg.picPx}" data-lcs-max-letters="${cfg.maxLetters}"`;
    return { bodyHtml: this._faceRoot('letters', cfg, attrs, bankHtml + this._laneList(cfg.rows, cfg.rowMin, cfg.rowGap, list)), meta: { face: 'letters', bankOrder, rows: rows.map((r) => [r.f.id, r.f.noun, r.f.form, r.answer, r.f.pic.theme, r.name, graphemes(r.answer)]) } };
  },

  /**
   * F2 `choice` (G1-367): DECIDE between two printed words and COPY the right one — the frame + picture, then two chips under the
   * sentence (the answer + the panel's frame-valid same-gender foil, `answerFor(foil, 'sg')`), the child circles one and writes it
   * in the 36-high box. The sentence must NOT wrap (row = 36 + 6 + 44 = 86 + 14 = 100): the pool guard is the one-line estimate
   * est(pre) + gapW + est(post) + 12 <= 531 at the locale's px/char (de / fi / pt 9.2, others 8.6) plus maxChars 38 / 40; gapW is
   * capped at 168 (maxGlyphs 9). foilKind: 'near' | 'far' = the panel's foil; 'page' (d3) = another row's answer. The foil is never a
   * noun whose picture is on the page. Chip order per row = rng; answer-first count over the page in [2, ceil(rows / 2)].
   */
  _buildChoice(bank, d, loc, G, rng, ctx) {
    const longLoc = ['de', 'fi', 'pt'].includes(loc);
    const maxChars = typeof d.maxChars === 'object' ? (longLoc ? d.maxChars.long : d.maxChars.short) : d.maxChars;
    const cfg = {
      rows: d.rows, chips: d.chips, foilKind: d.foilKind || 'near', write: d.write !== false, gapH: d.gapH || 36, chipPx: d.chipPx || 20, chipH: d.chipH || 44, picPx: d.picPx,
      fontPx: d.fontPx || 18, maxGlyphs: d.maxGlyphs, maxChars, pxPerChar: longLoc ? 9.2 : 8.6, rowMin: d.rowMin, rowGap: d.rowGap || 8, nameSlot: d.nameSlot === 'perLocale' ? !!bank.nameSlot : !!d.nameSlot, padding: d.padding || '5px 16px',
    };
    if (!Number.isInteger(cfg.rows) || cfg.rows < 6 || cfg.rows > 12) throw new Error(`${ID}: choice rows ${cfg.rows} outside the G1 window [6, 12]`);
    if (cfg.chips !== 2) throw new Error(`${ID}: choice chips ${cfg.chips} (the face is a two-way decision)`);
    if (!['near', 'far', 'page'].includes(cfg.foilKind)) throw new Error(`${ID}: foilKind "${cfg.foilKind}"`);
    if (cfg.chipH < 44) throw new Error(`${ID}: chipH ${cfg.chipH} below the G1 floor 44`);
    if (cfg.gapH < 36) throw new Error(`${ID}: choice gapH ${cfg.gapH} below 36`);
    if (cfg.picPx < 44 || cfg.fontPx < 16) throw new Error(`${ID}: choice picPx / fontPx below the floor`);
    if (!(cfg.maxGlyphs > 0 && cfg.maxGlyphs <= 9)) throw new Error(`${ID}: choice maxGlyphs ${cfg.maxGlyphs} (<= 9 keeps gapW <= 168 and the row on one line)`);
    if (!(cfg.maxChars > 0) || !(cfg.rowMin > 0)) throw new Error(`${ID}: choice maxChars / rowMin`);
    if (d.bank) throw new Error(`${ID}: the choice face never prints a bank (the chips are the choice)`);
    const excluded = new Set(G.excludeKeys || []);
    const gl = { twins: G.twins, confusable: bank.confusable || [] };
    const gapMax = 168;
    const oneLine = (f) => {
      const [pre, post] = f.text.replace(/\{name\}/g, 'Emma').split('{gap}');
      return [...pre].length * cfg.pxPerChar + gapMax + [...post].length * cfg.pxPerChar + 12 <= 531;
    };
    const mechFar = cfg.foilKind === 'far' && d.share;   // Level Set: a foil from ANOTHER theme, drawn from the bank (the panel foil is the near one)
    const pool = eligibleFrames(bank.frames, cfg, loc, ID).filter((f) => {
      if (excluded.has(f.noun) || f.form !== 'sg') return false;                 // the article outside the gap (no unique / def / a2)
      if (ELIDED_BEFORE_GAP.test(f.text.split('{gap}')[0])) return false;
      if (!oneLine(f)) return false;
      if (cfg.foilKind !== 'page' && !mechFar) {
        if (!f.foil || f.foil === f.noun || (f.fits || []).includes(f.foil) || excluded.has(f.foil)) return false;
        try { answerFor(loc, f.foil, 'sg'); } catch (e) { return false; }
        const g1 = genderOf(loc, f.noun), g2 = genderOf(loc, f.foil);
        if (g1 && g2 && g1 !== g2) return false;
      }
      return true;
    });
    const dealPool = shareOf(pool, cfg.rows, d.share);
    const taken = this._deal(rng, dealPool, cfg, loc, gl, (tk) => {
      if (cfg.foilKind === 'page' || mechFar) return true;
      const nouns = new Set(tk.map((f) => f.noun));
      const ans = new Set(tk.map((f) => answerFor(loc, f.noun, f.form).toLocaleLowerCase(loc)));
      return tk.every((f) => !nouns.has(f.foil) && !ans.has(answerFor(loc, f.foil, 'sg').toLocaleLowerCase(loc)));
    }, 'choice', ctx);
    const answers = taken.map((f) => answerFor(loc, f.noun, f.form));
    let foils;
    if (cfg.foilKind === 'page') { const o = C4.derange(answers.map((_, i) => i), rng); foils = o.map((i) => ({ key: taken[i].noun, word: answers[i] })); }
    else if (mechFar) {
      // per row: a bank noun of the SAME gender from a DIFFERENT picture theme, outside the frame's fits, not on the page,
      // not a twin / confusable partner, its sg a single word no longer than the gap allows; never the same foil twice
      // a NEW page (ctx.perRow) keeps every noun of the page's sentence pool out of the foils, not only the nouns on the page,
      // so a teacher's sentence swap never frees a foil another row then takes (own-input 2026-11-04)
      const onPage = new Set((ctx && ctx.perRow ? dealPool : taken).map((f) => f.noun)), usedF = new Set();
      const conf = (bank.confusable || []).map((pp) => pp.slice().sort().join('|'));
      const cands = [...new Map(bank.frames.map((f) => [f.noun, f])).values()];
      const pageAns = new Set((ctx && ctx.perRow ? dealPool : taken).map((f) => answerFor(loc, f.noun, f.form).toLocaleLowerCase(loc)));
      foils = taken.map((f) => {
        const ok = cands.filter((c) => {
          if (onPage.has(c.noun) || usedF.has(c.noun) || (f.fits || []).includes(c.noun) || excluded.has(c.noun) || c.pic.theme === f.pic.theme) return false;
          if (conf.includes([c.noun, f.noun].sort().join('|'))) return false;
          const g = twinGroupOf(c.noun, G.twins || []); if (g >= 0 && g === twinGroupOf(f.noun, G.twins || [])) return false;
          const g1 = genderOf(loc, f.noun), g2 = genderOf(loc, c.noun); if (g1 && g2 && g1 !== g2) return false;
          let w; try { w = answerFor(loc, c.noun, 'sg'); } catch (e) { return false; }
          if (!/^\p{L}+$/u.test(w) || graphemes(w) > cfg.maxGlyphs || pageAns.has(w.toLocaleLowerCase(loc))) return false;
          if (loc === 'en' && /(^|\s)an?\s*$/i.test(f.text.split('{gap}')[0]) && /^[aeiou]/i.test(w) !== /^[aeiou]/i.test(answerFor(loc, f.noun, 'sg'))) return false;
          return true;
        });
        if (!ok.length) throw new Error(`${ID}: ${loc} no far foil for ${f.id} — REFUSED`);
        const c = steadyPick(ctx, rng, 'foil|' + f.id, ok.sort((a, b) => (a.noun < b.noun ? -1 : 1)), (x) => x.noun);
        usedF.add(c.noun);
        return { key: c.noun, word: answerFor(loc, c.noun, 'sg') };
      });
    } else foils = taken.map((f) => ({ key: f.foil, word: answerFor(loc, f.foil, 'sg') }));
    // chip order: the answer first on [2, ceil(rows/2)] rows
    const lo = 2, hi = Math.ceil(cfg.rows / 2);
    let idx = null;
    for (let t = 0; t < MAX_TRIES && !idx; t++) { const v = taken.map(() => rng.int(0, 1)); const first = v.filter((x) => x === 0).length; if (first >= lo && first <= hi) idx = v; }
    if (!idx) throw new Error(`${ID}: no chip order with the answer first on [${lo}, ${hi}] rows`);
    const rows = taken.map((f, i) => ({ f, ...this._fillNames(f.text, cfg, loc, rowRng(ctx, rng, 'name|' + f.id), f.id), answer: answers[i], foil: foils[i], idx: idx[i] }));
    const gapW = gapWidth(answers, { max: gapMax });
    const list = rows.map((row, i) => {
      const chips = row.idx === 0 ? [{ word: row.answer, role: 'answer' }, { word: row.foil.word, role: 'foil' }] : [{ word: row.foil.word, role: 'foil' }, { word: row.answer, role: 'answer' }];
      return C4.gapRow({
        n: i + 1, src: picSrc(row.f.pic, row.f.noun), key: row.f.noun, frameId: row.f.id, form: row.f.form, kase: row.f.case || null,
        text: row.text, answer: row.answer, slot: C4.gapBox({ w: gapW, h: cfg.gapH }), picPx: cfg.picPx, fontPx: cfg.fontPx, padding: cfg.padding,
        attrs: `data-lcs-foil="${row.foil.key}"`, below: C4.choiceGap({ chips, idx: row.idx, px: cfg.chipPx, h: cfg.chipH, ml: 2 }),
      });
    }).join('');
    const attrs = `data-lcs-rows="${cfg.rows}" data-lcs-gapw="${gapW}" data-lcs-bank="0" data-lcs-chips="${cfg.chips}" data-lcs-write="${cfg.write ? 1 : 0}" data-lcs-foil-kind="${cfg.foilKind}" data-lcs-chip-h="${cfg.chipH}" data-lcs-pic-px="${cfg.picPx}" data-lcs-gap-h="${cfg.gapH}"`;
    return { bodyHtml: this._faceRoot('choice', cfg, attrs, this._laneList(cfg.rows, cfg.rowMin, cfg.rowGap, list)), meta: { face: 'choice', gapW, idx, rows: rows.map((r) => [r.f.id, r.f.noun, r.f.form, r.answer, r.f.pic.theme, r.name, r.foil.key, r.foil.word, r.idx]) } };
  },

  /**
   * F3 `plural` (G2-349): PRODUCE the plural — the picture cloned 2-3 times on the row, the frame's predicate agreeing with a
   * plural subject / object, the child writes the plural literal from the picture alone (no bank, no hint chip at d2: a hint
   * would print the noun's OTHER number). Frames come from the separate `plural` list (form pl | defPl); `clones` = the frame's
   * number word when it names one, else rng.int(2, 3). Sentence width 431 (two lines budgeted). da REFUSES (refuse.plural).
   */
  _buildPlural(bank, d, loc, G, rng, ctx) {
    const cfg = {
      rows: d.rows, clonePx: d.clonePx || 48, cloneGap: d.cloneGap == null ? 6 : d.cloneGap, colW: d.colW || 156, clones: Array.isArray(d.clones) ? d.clones : [2, 3], bank: !!d.bank, hint: !!d.hint,
      fontPx: d.fontPx || 18, maxChars: d.maxChars, maxGlyphs: d.maxGlyphs, gapH: d.gapH || 40, rowMin: d.rowMin, rowGap: d.rowGap || 8, nameSlot: d.nameSlot === 'perLocale' ? !!bank.nameSlot : !!d.nameSlot,
    };
    if (!Number.isInteger(cfg.rows) || cfg.rows < 6 || cfg.rows > 16) throw new Error(`${ID}: plural rows ${cfg.rows} outside [6, 16]`);
    if (cfg.hint) throw new Error(`${ID}: a plural hint chip prints the singular (the noun's other number) — refused by rule`);
    if (cfg.clonePx < 36) throw new Error(`${ID}: clonePx ${cfg.clonePx} below the G2 floor 36`);
    if (!(cfg.clones[0] >= 2 && cfg.clones[1] <= 3 && cfg.clones[0] <= cfg.clones[1])) throw new Error(`${ID}: clones ${JSON.stringify(cfg.clones)} outside 2..3`);
    if (cfg.gapH < 36 || cfg.fontPx < 16 || !(cfg.maxChars > 0) || !(cfg.maxGlyphs > 0) || !(cfg.rowMin > 0)) throw new Error(`${ID}: plural gapH / fontPx / maxChars / maxGlyphs / rowMin`);
    if (!Array.isArray(bank.plural) || !bank.plural.length) throw new Error(`${ID}: the ${loc} bank has no plural frames — REFUSED`);
    const excluded = new Set(G.excludeKeys || []);
    const gl = { twins: G.twins, confusable: bank.confusable || [] };
    const pool = eligibleFrames(bank.plural, cfg, loc, ID).filter((f) => {
      if (excluded.has(f.noun) || !['pl', 'defPl'].includes(f.form)) return false;
      let sg; try { sg = answerFor(loc, f.noun, 'sg'); } catch (e) { return false; }
      if (sg.toLocaleLowerCase(loc) === answerFor(loc, f.noun, f.form).toLocaleLowerCase(loc)) return false;   // invariant plural (fr bus)
      if (f.clones != null && (f.clones < cfg.clones[0] || f.clones > cfg.clones[1])) return false;
      return true;
    });
    const hard = new Set(bank.hardPlural || []);
    const hardMin = d.hardMin || 0;
    let ppool = pool;
    if (hardMin) {
      // Level Set harder level: the hard-plural frames first, then the others, each list shared out on its own
      const H = pool.filter((f) => hard.has(f.id)), E = pool.filter((f) => !hard.has(f.id));
      ppool = [...shareOf(H, hardMin, d.share, 0), ...shareOf(E, cfg.rows - hardMin, d.share)];
    } else ppool = shareOf(pool, cfg.rows, d.share);
    const deal = (p) => this._deal(rng, p, cfg, loc, gl, hardMin ? (tk) => tk.filter((f) => hard.has(f.id)).length >= hardMin : null, 'plural', ctx);
    let taken;
    // (nl-defects, 2026-12-23) a Dutch copy whose share of the sentences no longer gives a page (new pictures) takes them from the whole list
    try { taken = deal(ppool); } catch (e) { if (loc !== 'nl' || ppool === pool) throw e; taken = deal(pool); }
    const answers = taken.map((f) => answerFor(loc, f.noun, f.form));
    const bankOrder = cfg.bank ? C4.derange(answers.map((_, i) => i), rng) : null;
    const clones = taken.map((f) => (f.clones != null ? f.clones : rowRng(ctx, rng, 'clones|' + f.id).int(cfg.clones[0], cfg.clones[1])));
    const rows = taken.map((f, i) => ({ f, ...this._fillNames(f.text, cfg, loc, rowRng(ctx, rng, 'name|' + f.id), f.id), answer: answers[i], clones: clones[i] }));
    const gapW = gapWidth(answers);
    const list = rows.map((row, i) => C4.cloneGapRow({
      n: i + 1, src: picSrc(row.f.pic, row.f.noun), key: row.f.noun, clones: row.clones, clonePx: cfg.clonePx, gap: cfg.cloneGap, colW: cfg.colW,
      text: row.text, answer: row.answer, slot: C4.gapBox({ w: gapW, h: cfg.gapH }), frameId: row.f.id, form: row.f.form, kase: row.f.case || null,
      // a picture a child names otherwise carries its own word (no bank to name it): "hen" under the chickens, so the
      // answer is "hens", not "chickens" too (lib/picture-name-risk.js, native review 2026-11-03)
      // (labelAll: the check page only — every picture carries its word, see checkPage)
      label: d.labelAll || (!cfg.bank && nameRisky(loc, row.f.noun)) ? answerFor(loc, row.f.noun, 'sg') : null,
    })).join('');
    const bankHtml = cfg.bank ? C4.gapBank({ words: answers, order: bankOrder, wordPx: 18 }) : '';
    const attrs = `data-lcs-rows="${cfg.rows}" data-lcs-gapw="${gapW}" data-lcs-bank="${cfg.bank ? 1 : 0}" data-lcs-clone-px="${cfg.clonePx}" data-lcs-clones-min="${cfg.clones[0]}" data-lcs-clones-max="${cfg.clones[1]}" data-lcs-gap-h="${cfg.gapH}"`;
    return { bodyHtml: this._faceRoot('plural', cfg, attrs, bankHtml + this._laneList(cfg.rows, cfg.rowMin, cfg.rowGap, list)), meta: { face: 'plural', gapW, bankOrder, rows: rows.map((r) => [r.f.id, r.f.noun, r.f.form, r.answer, r.f.pic.theme, r.name, r.clones]) } };
  },

  /**
   * F4 `story` (G2-350): HOLD a text in mind — `stories` three-sentence mini-stories, one {gap} per sentence, a three-picture strip
   * above each in an order that is NOT the sentence order (shuffleStrip), one shared bank of all the answers (deranged against the
   * line order). Any `stories` of the six make a legal page (the 18 nouns are pairwise distinct and every fits is disjoint from the
   * other stories' nouns: validated data); the composer still refuses a twin-group repeat or a confusable pair across the taken
   * stories. Block = strip 44 + 8 + 3 x gapH + 2 x 6 + padding; the stack is measured by the gate under the 710 chrome.
   */
  _buildStory(bank, d, loc, G, rng, ctx) {
    const cfg = {
      stories: d.stories, sentences: d.sentences || 3, bank: d.bank !== false, shuffleStrip: d.shuffleStrip !== false, picPx: d.picPx || 44, gapH: d.gapH || 36, fontPx: d.fontPx || 18,
      maxChars: d.maxChars, maxGlyphs: d.maxGlyphs, blockMin: d.blockMin, blockGap: d.blockGap == null ? 10 : d.blockGap, padding: d.storyPadding || '6px 16px', nameSlot: d.nameSlot === 'perLocale' ? !!bank.nameSlot : !!d.nameSlot,
    };
    if (!Number.isInteger(cfg.stories) || cfg.stories < 2 || cfg.stories > (ctx && ctx.check ? 8 : 4)) throw new Error(`${ID}: stories ${cfg.stories} outside [2, 4]`);   // (a check page: seven stories as cards of their own, checkPage)
    if (cfg.sentences !== 3) throw new Error(`${ID}: sentences ${cfg.sentences} (the story block is three sentences; a fourth no-gap sentence is not built)`);
    if (cfg.picPx < 36) throw new Error(`${ID}: story picPx ${cfg.picPx} below the G2 floor 36`);
    if (cfg.gapH < 36 || cfg.fontPx < 16 || !(cfg.maxChars > 0) || !(cfg.maxGlyphs > 0 && cfg.maxGlyphs <= 9) || !(cfg.blockMin > 0)) throw new Error(`${ID}: story gapH / fontPx / maxChars / maxGlyphs (<= 9) / blockMin`);
    if (!Array.isArray(bank.stories) || bank.stories.length < cfg.stories) throw new Error(`${ID}: the ${loc} bank has ${(bank.stories || []).length} stories for ${cfg.stories} — REFUSED`);
    const excluded = new Set(G.excludeKeys || []);
    const confusable = (bank.confusable || []).map((p) => p.slice().sort().join('|'));
    const longestName = ((SENTENCES[loc] && SENTENCES[loc].names) || ['Emma']).slice().sort((a, b) => graphemes(b) - graphemes(a))[0];
    const okStory = (s) => {
      if (!Array.isArray(s.nouns) || s.nouns.length !== 3 || !Array.isArray(s.text) || s.text.length !== 3 || !Array.isArray(s.forms) || !Array.isArray(s.fits) || !Array.isArray(s.pics)) return false;
      if (s.nouns.some((n) => excluded.has(n))) return false;
      for (let i = 0; i < 3; i++) {
        if (!cfg.nameSlot && /\{name\}/.test(s.text[i])) return false;
        if ([...s.text[i].replace('{gap}', '').replace(/\{name\}/g, longestName)].length > cfg.maxChars) return false;
        let a; try { a = answerFor(loc, s.nouns[i], s.forms[i]); } catch (e) { return false; }
        if (graphemes(a) > cfg.maxGlyphs) return false;
      }
      return true;
    };
    const pool = shareOf(bank.stories.filter(okStory), cfg.stories, d.share, 1);
    if (pool.length < cfg.stories) throw new Error(`${ID}: ${loc} has ${pool.length} eligible stories for ${cfg.stories} — REFUSED`);
    let taken = null;
    for (let t = 0; t < MAX_TRIES && !taken; t++) {
      const order = rng.shuffle(pool.slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)));
      const tk = [], nouns = new Set(), groups = new Set();
      for (const s of order) {
        if (tk.length >= cfg.stories) break;
        if (s.nouns.some((n) => nouns.has(n))) continue;
        const gs = s.nouns.map((n) => twinGroupOf(n, G.twins || [])).filter((g) => g >= 0);
        if (new Set(gs).size !== gs.length || gs.some((g) => groups.has(g))) continue;
        if (s.nouns.some((n) => [...nouns].some((m) => confusable.includes([m, n].sort().join('|'))))) continue;
        if (s.fits.some((fl) => fl.some((x) => !s.nouns.includes(x) && nouns.has(x)))) continue;
        if (tk.some((o) => o.fits.some((fl) => fl.some((x) => s.nouns.includes(x))))) continue;
        tk.push(s); s.nouns.forEach((n) => nouns.add(n)); gs.forEach((g) => groups.add(g));
      }
      if (tk.length === cfg.stories) taken = tk;
    }
    if (!taken) throw new Error(`${ID}: ${loc} cannot compose ${cfg.stories} stories (twins / confusable / fits) — REFUSED`);
    const names = (SENTENCES[loc] && SENTENCES[loc].names) || [];
    const blocks = taken.map((s, bi) => {
      let order = [0, 1, 2];
      if (cfg.shuffleStrip) { for (let t = 0; t < MAX_TRIES; t++) { const o = rng.shuffle([0, 1, 2]); if (o.join(',') !== '0,1,2') { order = o; break; } } if (order.join(',') === '0,1,2') throw new Error(`${ID}: no shuffled strip order`); }
      let name = null;
      if (s.text.some((t) => /\{name\}/.test(t))) { if (!cfg.nameSlot) throw new Error(`${ID}: story ${s.id} carries {name} but nameSlot is off`); if (!names.length) throw new Error(`${ID}: no SENTENCES.${loc}.names`); name = rowRng(ctx, rng, 'name|' + s.id).pick(names); }
      const lines = s.text.map((t, i) => ({
        text: name ? fillSlots(t.replace('{gap}', '\u0001'), { name: [name, name] }).replace('\u0001', '{gap}') : t,
        key: s.nouns[i], form: s.forms[i], answer: answerFor(loc, s.nouns[i], s.forms[i]), frameId: `${s.id}/${i}`, kase: s.cases ? s.cases[i] : null,
      }));
      return { s, order, name: name || '', lines, pics: s.nouns.map((n, i) => ({ src: picSrc(s.pics[i], n), key: n })) };
    });
    const answers = blocks.flatMap((b) => b.lines.map((l) => l.answer));
    if (new Set(answers.map((a) => a.toLocaleLowerCase(loc))).size !== answers.length) throw new Error(`${ID}: two story gaps share an answer — REFUSED`);
    // Level Set harder level: `extra` bank words = answers of stories NOT on the page (their nouns never fit this page's gaps: validated data)
    let extras = [];
    if (d.extra) {
      const onPage = new Set(taken.map((s) => s.id));
      const cands = [...new Set(bank.stories.filter((s) => !onPage.has(s.id) && okStory(s)).flatMap((s) => s.nouns.map((n, i) => { try { return answerFor(loc, n, s.forms[i]); } catch (e) { return null; } })).filter(Boolean))]
        .filter((w) => !answers.some((a) => a.toLocaleLowerCase(loc) === w.toLocaleLowerCase(loc)) && graphemes(w) <= cfg.maxGlyphs).sort();
      if (cands.length < d.extra) throw new Error(`${ID}: ${loc} has ${cands.length} story extras for ${d.extra} — REFUSED`);
      extras = steadySample(ctx, rng, 'extra', cands, d.extra, (w) => w);
    }
    const words = answers.concat(extras);
    const gapW = gapWidth(answers, { max: 168 });
    const bankOrder = cfg.bank ? C4.derange(words.map((_, i) => i), rng) : null;
    const bankHtml = cfg.bank ? C4.gapBank({ words, order: bankOrder, wordPx: 18 }) : '';
    const list = blocks.map((b, i) => C4.storyBlock({ n: i + 1, pics: b.pics, order: b.order, lines: b.lines, gapW, picPx: cfg.picPx, storyId: b.s.id, padding: cfg.padding, gapH: cfg.gapH })).join('');
    const grid = `<div data-lcs-list style="flex:1 1 auto;display:grid;grid-template-rows:repeat(${cfg.stories},minmax(${cfg.blockMin}px,1fr));row-gap:${cfg.blockGap}px;min-height:0">${list}</div>`;
    const attrs = `data-lcs-stories="${cfg.stories}" data-lcs-sentences="${cfg.sentences}" data-lcs-gapw="${gapW}" data-lcs-bank="${cfg.bank ? 1 : 0}"${extras.length ? ` data-lcs-extra="${extras.length}"` : ''} data-lcs-shuffle="${cfg.shuffleStrip ? 1 : 0}" data-lcs-pic-px="${cfg.picPx}" data-lcs-gap-h="${cfg.gapH}"`;
    return { bodyHtml: this._faceRoot('story', cfg, attrs, bankHtml + grid), meta: { face: 'story', gapW, bankOrder, extras, stories: blocks.map((b) => [b.s.id, b.s.nouns.join(','), b.order.join(''), b.name, b.lines.map((l) => l.answer).join(',')]) } };
  },

  /**
   * F5 `match` (G1-368): READ, not write — `pairs` gap sentences in the LEFT column with NO picture beside them, the `pairs`
   * pictures (the answers) deranged in the RIGHT column; the child draws one line from each sentence to the picture that fills
   * its gap. The predicate is the only key, so the base composer's exclusivity (fits pairwise disjoint over the page, <= 1 key per
   * twin group, no confusable pair) carries the whole page. fr / it `unique` frames are fine here (nothing is written).
   */
  _buildMatch(bank, d, loc, G, rng, ctx) {
    const cfg = {
      rows: d.pairs, itemH: d.itemH || 92, itemMax: d.itemMax == null ? null : d.itemMax, leftW: d.leftW || 330, rightW: d.rightW || 100, picPx: d.picPx || 64, blankW: d.blankW || 90, fontPx: d.fontPx || 18,
      maxChars: d.maxChars, maxGlyphs: d.maxGlyphs || 14, nameSlot: d.nameSlot === 'perLocale' ? !!bank.nameSlot : !!d.nameSlot,
    };
    if (!Number.isInteger(cfg.rows) || cfg.rows < 4 || cfg.rows > 8) throw new Error(`${ID}: pairs ${cfg.rows} outside [4, 8]`);
    if (cfg.picPx < 56) throw new Error(`${ID}: match picPx ${cfg.picPx} below the K-late floor 56`);
    if (cfg.itemH < 74) throw new Error(`${ID}: itemH ${cfg.itemH} below 74 (a two-line text)`);
    if (cfg.itemMax != null && cfg.itemMax < cfg.itemH) throw new Error(`${ID}: itemMax ${cfg.itemMax} below itemH ${cfg.itemH}`);
    if (cfg.leftW + cfg.rightW > 615 - 100) throw new Error(`${ID}: leftW + rightW leave no line zone`);
    if (cfg.fontPx < 16 || !(cfg.maxChars > 0)) throw new Error(`${ID}: match fontPx / maxChars`);
    if (d.bank) throw new Error(`${ID}: the match face never prints a bank (nothing is written)`);
    const excluded = new Set(G.excludeKeys || []);
    const gl = { twins: G.twins, confusable: bank.confusable || [] };
    const pool = eligibleFrames(bank.frames, cfg, loc, ID).filter((f) => !excluded.has(f.noun));
    // no answer may be printed in another sentence of the page (nl "bij" = bee AND the preposition): the page verify refuses it
    const noEcho = (tk) => tk.every((f) => { const a = answerFor(loc, f.noun, f.form); return tk.every((g) => g === f || !hasWord(g.text.replace('{gap}', ''), a)); });
    const taken = this._deal(rng, shareOf(pool, cfg.rows, d.share), cfg, loc, gl, noEcho, 'match', ctx);
    const answers = taken.map((f) => answerFor(loc, f.noun, f.form));
    const rows = taken.map((f, i) => ({ f, ...this._fillNames(f.text, cfg, loc, rowRng(ctx, rng, 'name|' + f.id), f.id), answer: answers[i] }));
    const order = C4.derange(rows.map((_, i) => i), rng);
    const html = C4.sentenceMatch({
      left: rows.map((r) => ({ frameId: r.f.id, key: r.f.noun, text: r.text, form: r.f.form, answer: r.answer })),
      right: rows.map((r) => ({ key: r.f.noun, src: picSrc(r.f.pic, r.f.noun) })),
      order, itemH: cfg.itemH, itemMax: cfg.itemMax, leftW: cfg.leftW, rightW: cfg.rightW, picPx: cfg.picPx, blankW: cfg.blankW,
    });
    const attrs = `data-lcs-pairs="${cfg.rows}" data-lcs-bank="0" data-lcs-item-h="${cfg.itemH}" data-lcs-item-max="${cfg.itemMax == null ? '' : cfg.itemMax}" data-lcs-pic-px="${cfg.picPx}" data-lcs-blank-w="${cfg.blankW}" data-lcs-order="${order.join(',')}"`;
    return { bodyHtml: this._faceRoot('match', cfg, attrs, html), meta: { face: 'match', order, rows: rows.map((r) => [r.f.id, r.f.noun, r.f.form, r.answer, r.f.pic.theme, r.name]) } };
  },

  /** The base branch (VERIFY_BASE, byte-untouched) or, when the root stamps a face mode, the VERIFY_FACE branch. */
  async verify(page) {
    const mode = await page.evaluate(() => { const r = document.querySelector('[data-lcs-cloze]'); return r ? (r.dataset.lcsMode || null) : null; });
    if (mode && mode !== 'base') return page.evaluate(VERIFY_FACE);
    return page.evaluate(VERIFY_BASE);
  },
};
