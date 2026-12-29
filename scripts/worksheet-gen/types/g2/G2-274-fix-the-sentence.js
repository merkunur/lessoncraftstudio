/**
 * G2-274 — Fix the Sentence (nt20-B; `capitals-punctuation`, G2, L.1.2.b +
 * L.2.2 — Satzanfang groß, Punkt am Ende / majuscule et point). Five
 * "broken" sentences — no capital, no end mark, the name (and in German
 * every noun) in lowercase — each over a school-line ruling. The child plays
 * editor and rewrites it correctly. A checklist banner (A · Aa · .?!) says
 * what to look for without a paragraph. The corruption is a pure function
 * (lib/sentence-bank.js corrupt) that verify() re-derives inline.
 * d1: 4 lanes, capital + period · d2: 5 lanes, + names · d3: 5 lanes, the
 * end mark must be chosen (? and .; ! only for `exclaimStrict` frames).
 */
'use strict';
const slot = require('../../lib/slot.js');
const { rulingBlock, fixChecklist } = require('../../templates/components-b2.js');
const { entriesFor, displayWord, fileUri, countable } = require('../../lib/b2-common.js');
const { SENTENCES } = require('../../data/b2/sentences.js');
const SB = require('../../lib/sentence-bank.js');
const { makeRng } = require('../../lib/rng.js');
const { textWidthEm } = require('../../primitives/bankword-width.js');

/**
 * The frames copy `variant` of one (type, level, locale) prints. Every copy walks the SAME seeded order
 * of the pool, re-derives what copies 1..variant-1 took, and takes UNUSED frames first — within the
 * level's quotas (needQ questions, needCaps name frames, no names at all when needCaps is 0). Only
 * when the unused frames of a class run out does a copy reuse one. Deterministic; null if the quotas
 * cannot be met from the pool.
 * A copy whose frames would ALL be reused opens the next CYCLE instead: a new seeded order of the pool, every frame
 * unused again (2026-11-17: past the first cycle every copy took the FRONT of the order again — the maker's copies,
 * numbered 1, then jumps of 1 to 97, printed the same sentence frames on 11 or 12 of 12 copies). The copies of the
 * first cycle are what they were.
 */
function allocateFrames(pool, d, typeId, difficulty, loc, variant) {
  const need = d.joinPairs ? d.lanes * 2 : d.lanes;
  const sorted = pool.slice().sort((a, b) => (a.id < b.id ? -1 : 1));
  const orderOf = (cycle) => makeRng(`alloc|${typeId}|${difficulty}|${loc}` + (cycle ? `|cycle${cycle}` : '')).shuffle(sorted);
  let order = orderOf(0), cycle = 0, inCycle = 0;
  const isQ = (f) => SB.endMark(f.text) === '?';
  const hasName = (f) => /\{name\}/.test(f.text);
  const allowed = (f) => (d.needCaps === 0 ? !hasName(f) : true);
  let used = new Set();
  let pick = null;
  for (let c = 1; c <= variant; c++) {
    const take = [];
    let stale = 0;
    const prefer = (pred, n) => {
      const cands = order.filter((f) => pred(f) && allowed(f) && !take.includes(f));
      const fresh = cands.filter((f) => !used.has(f.id)), old = cands.filter((f) => used.has(f.id));
      for (const f of fresh.concat(old)) { if (n <= 0) break; take.push(f); if (used.has(f.id)) stale++; n--; }
    };
    prefer(isQ, d.needQ || 0);
    prefer((f) => hasName(f) && !isQ(f), Math.max(0, (d.needCaps || 0) - take.filter(hasName).length));
    prefer(() => true, need - take.length);
    // every frame this copy would take was used before (the copy would repeat the front of the order): it opens the
    // next cycle instead (a new order, nothing used). A copy with some unused frames keeps its draw, as it always did.
    if (take.length && stale === take.length && inCycle > 0) { cycle++; order = orderOf(cycle); used = new Set(); inCycle = 0; c--; continue; }
    if (take.length < need) return null;
    take.forEach((f) => used.add(f.id));
    inCycle++;
    pick = take;
  }
  return pick;
}

/** Would the frame, filled with a long noun and name, fit one line of the broken-sentence pill? */
function fitsPill(text, d) {
  // the pill shows the BROKEN sentence: lowercase, no marks — measure exactly that (letters + spaces)
  const probe = text.replace(/\{noun\}/g, 'wwwwwwwwwwww').replace(/\{name\}/g, 'wwwwwwww').toLowerCase().replace(/[^\p{L}\s]/gu, '').replace(/\s+/g, ' ').trim();
  const pillInner = 660 - d.icon - 12 - 28 - 28 - 4;
  return textWidthEm(probe) * d.font <= pillInner;
}

/** Estimated Nunito width (em) of any text: measured advances, 0.35 em for a character the table lacks. */
function widthEmAny(t) {
  let w = 0;
  for (const ch of String(t)) { try { w += textWidthEm(ch); } catch (e) { w += 0.35; } }
  return w;
}
/**
 * Answer key: a sentence printed on a writing line keeps the writing size (seated: x-height = the dashed band)
 * and, when it would run past the line's end (measured: 94 of 260 fr/de/fi/es keys), is fitted by WIDTH only
 * (textLength). Shrinking the font-size (the first fix) lifted the x-height off the dashed midline — the
 * alignment defect the operator reported twice (2026-09-21 starters, 2026-09-28 keys); qa/key-text-measure.js.
 */
function fitStarters(html, lineW) {
  return html.replace(/<text([^>]*?)font-size="([\d.]+)"([^>]*data-lcs-starter="1"[^>]*)>([^<]*)<\/text>/g, (m, a, px, b, txt) => {
    const plain = txt.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    const room = lineW - 16;
    if (widthEmAny(plain) * +px <= room) return m;
    return `<text${a}font-size="${px}"${b} textLength="${room}" lengthAdjust="spacingAndGlyphs">${txt}</text>`;
  });
}

/** Nouns never put in a fix sentence (2026-11-15, see build): their pictures read as another fruit, or the word is rare. */
const NOT_IN_A_SENTENCE = new Set(['peach', 'plum', 'persimmon', 'apricot', 'nectarine', 'lime']);

/** English colour words that are a thing on a drop of paint ("two violets", "a big orange" beside a paint drop): never in a sentence
 *  of the theme colors (the other languages leave those words out of the theme altogether: lib/b2-common.js OFF_THEME). */
const EN_COLOUR_OR_THING = new Set(['violet', 'orange', 'peach', 'coral', 'lime']);
/** A word with a capital of its own (T-shirt, Christmas tree, sapin de Noël): the broken sentence prints it small, and the checklist
 *  names no rule for it but « Names » at the best: another noun of the theme takes its place. (de: every noun has its capital.) */
const ownCapital = (e, loc) => loc !== 'de' && [e.singular, e.plural].some((w) => w && displayWord(w, loc, 'lower') !== String(w).toLocaleLowerCase(loc));

/** Two sentences run together: a sentence that begins with a time, a place or a clause («i morgon ska liam …», «demain lina …») can
 *  be read as the end of the sentence before it, so the pair has two right splits. Such a sentence is only ever the FIRST of its
 *  pair, and never two of them share a pair (review of 2026-12-23). */
const ADVERB_START = { sv: /^(I|På|När) /, no: /^(I|På|Når) /, nl: /^(Op|In) /, de: /^(Auf|Im|Am) /, fr: /^(Ce matin|Demain|Comme) /, fi: /^(Kirjan sivulla|Kuvassa|Tarinassa|Kirjassa|Julisteessa|Taululla) / };
function adverbsFirst(frames, loc, pool) {
  const re = ADVERB_START[loc];
  if (!re) return frames;
  const adv = (f) => re.test(f.text), f = frames.slice(), n = f.length / 2;
  const swap = (a, b) => { const x = f[a]; f[a] = f[b]; f[b] = x; };
  for (let i = 0; i < n; i++) if (adv(f[2 * i]) && adv(f[2 * i + 1])) {
    const j = Array.from({ length: n }, (_, k) => k).find((k) => !adv(f[2 * k]) && !adv(f[2 * k + 1]));
    if (j !== undefined) { swap(2 * i + 1, 2 * j); continue; }
    // more such sentences than lines: an ordinary one of the bank with the same mark takes the place (the one without a name goes)
    const k = /\{name\}/.test(f[2 * i].text) ? 2 * i + 1 : 2 * i;
    const r = pool.find((x) => !adv(x) && !f.includes(x) && !/\{name\}/.test(x.text) && SB.endMark(x.text) === SB.endMark(f[k].text));
    if (!r) throw new Error('G2-274: two sentences with an adverb first on one line');
    f[k] = r;
  }
  for (let i = 0; i < n; i++) if (adv(f[2 * i + 1])) swap(2 * i, 2 * i + 1);
  return f;
}

/** (review 2026-12-23) Parts of the body in the general sentences are grammatical and senseless (« our class counted five necks in the story »,
 *  « i colored the toe on my page »): this theme has its own English sentences, each one right for every part. */
const THEME_FRAMES = { en: { 'body parts': [
  'The doctor looked at my {noun}.', 'We learned about the {noun} today.', 'The arrow points to the {noun}.', 'I can spell the word {noun}.', 'This chart shows the {noun}.', 'Our teacher asked us about the {noun}.', 'I read a page about the {noun}.', 'My brother drew the {noun} on the chart.',
  '{name} pointed to the {noun} on the chart.', '{name} knows what the {noun} does.', '{name} asked the nurse about the {noun}.', '{name} put a label on the {noun}.', '{name} told {name} about the {noun}.', '{name} and {name} found the {noun} on the chart.', '{name} wrote the word {noun}.', '{name} read a book about the {noun}.',
  'What does the {noun} do?', 'Where is the {noun} on this chart?', 'Who can spell the word {noun}?', 'Why do we need the {noun}?', 'What a good drawing of the {noun} that is!',
].map((text, i) => ({ id: 'body-' + (i + 1), kind: 'simple', text, noun: 'sg', uses: ['fix'], ...(/!$/.test(text) ? { exclaimStrict: true } : {}) })) } };

let _lsFrames = null;
/** The Level Set fix frames (native-authored ×11, 2026-09-28); lazy — data/ is gitignored. */
function levelSetFrames() {
  if (!_lsFrames) {
    const f = require('path').join(__dirname, '..', '..', 'data', 'b2', 'fix-frames-levelset.json');
    _lsFrames = require('../../lib/platform/index.js').exists(f) ? require('../../lib/platform/index.js').readJson(f) : {};
  }
  return _lsFrames;
}

/**
 * The answers of one lane, from its CANONICAL sentence(s) alone: the words as the child sees them
 * (lowercase, no marks, no ¿¡), whether each starts with a capital, and the mark after it.
 */
function fixAnswers(canonical) {
  return SB.tokenize(canonical).map((tok) => {
    const t = tok.replace(/\u00a0/g, ' ');
    const mark = (t.match(/([.?!…])\s*$/) || [])[1] || '';
    const word = t.replace(/^[¿¡]+/, '').replace(/\s*[.?!…]+$/, '');
    const first = [...word][0] || '';
    return { word, cap: first !== first.toLowerCase() && first === first.toUpperCase(), mark: mark === '…' ? '' : mark };
  });
}

/** (fr-defects, 2026-12-22) a frame that is as right with « ! » as with « . » (« Mes chats sont magnifiques. ») asks the child to
 *  guess: a page of missing marks prints the frame's `fixText` instead; the word-order page (unscramble) keeps `text`. */
const forFix = (f) => (f.fixText ? { ...f, text: f.fixText } : f);

module.exports = {
  fixAnswers,
  id: 'G2-274',
  slug: 'fix-the-sentence',
  gradeBand: 'G2',
  assetClass: 'icon-placement',
  exerciseType: 'capitals-punctuation',
  // B&W allowed (Level Set 2026-09-28): the icons are decoration (ladder verdict)
  themeAxis: { applicable: true, minNouns: 5, excludeBw: false },
  difficulty: {
    1: { lanes: 4, needCaps: 0, ends: ['.'], font: 18, rulH: 66, glyphH: 28, icon: 56, chips: ['capital', 'end'] },
    2: { lanes: 5, needCaps: 3, ends: ['.'], font: 16, rulH: 60, glyphH: 26, icon: 44, chips: ['capital', 'name', 'end'] },
    3: { lanes: 5, needCaps: 3, ends: ['.', '?', '!'], needQ: 2, font: 16, rulH: 60, glyphH: 26, icon: 44, chips: ['capital', 'name', 'end'] },
  },
  i18n: {
    en: {
      title: 'Fix the Sentence',
      instruction: 'Each sentence has lost its capital letter and its end mark. Write it again correctly on the line.',
    },
  },

  // Level Set 2026-09-28 — the screen version: pick a tool (Aa or a mark), tap a word.
  // The lanes are LIVE HTML under a cropped header (render-instance `lanes` mode): word buttons
  // must stay >= 44 px on a phone, which a scaled page image cannot give.
  interactive: {
    kind: 'tap-edit', item: '[data-lcs-item]', lanes: true, instructionKey: 'tapFix', screenHeight: 0,
    /**
     * The robot gate's INDEPENDENT truth, recomputed from the canonical sentence alone (never the
     * bundle's answer map): per word, whether it starts with a capital and which mark follows it.
     */
    oracle: (items) => items.map((it) => fixAnswers(it.meta['data-lcs-canonical'])),
  },

  build({ theme, difficulty, locale }, ctx) {
    const rng = ctx.rng;
    const screen = !!(ctx && ctx.interactive), isKey = !!(ctx && ctx.answerKey);
    const variant = (ctx && ctx.variant) || 1;
    // fr's three-line title leaves no room for five 60 px writing lines (measured: the page reached 954
    // against the footer band at 921). Every fr page with five lanes gets 52 px lines — the published
    // level-2 page too (2026-11-03: it was left running into the footer; republished in place).
    const d0 = this.difficulty[difficulty];
    const d = (locale || 'en').slice(0, 2) === 'fr' && d0.lanes >= 5 && !d0.joinPairs
      ? { ...d0, rulH: d0.rulH - 8 } : d0;
    const loc = (locale || 'en').slice(0, 2);
    const bank = SENTENCES[loc];
    if (!bank) throw new Error(`G2-274: no sentence bank for ${loc}`);
    // the item bank of the unit checks (Part 7.6, checkPage): a check draws like a NEW copy (both frame banks, the covered
    // nouns, the one-line pill) but at random from its own seed — the copies' shared-out frames would give form A and
    // form B the same sentences
    const check = !!(ctx && ctx.check);
    // Level Set 2026-09-28: 20 more native-authored fix frames per locale (data/b2/fix-frames-levelset.json)
    // so that copies print NEW sentences. The PUBLISHED coordinate (level 2, copy 1) keeps the original
    // bank — its page stays byte-identical; every other level/copy draws from both.
    const published = difficulty === 2 && variant === 1 && !check;
    // Level Set: new copies draw only nouns every noun-form table of the bank covers (fi partitive …) —
    // one uncovered noun used to fail the whole page. The published page keeps its original draw.
    const tables = Object.values(bank.nounForms || {});
    const entries = entriesFor(theme, loc).filter(countable).filter((e) => !(loc === 'da' && e.vocabKey === 'crown'))   // («fire kroner» is money, 2026-12-29)
      .filter((e) => published || tables.every((t) => t[e.vocabKey]));
    const extra = published ? [] : (levelSetFrames()[loc] || []);
    const own = (THEME_FRAMES[loc] || {})[String(theme).replace(/_/g, ' ').toLowerCase()];
    const pool = (own || bank.frames.concat(extra)).map(forFix).filter((f) => f.kind === 'simple' && (f.uses || []).includes('fix'))
      .filter((f) => { const end = SB.endMark(f.text); if (!d.ends.includes(end)) return false; if (end === '!' && !f.exclaimStrict) return false; return true; })
      // ⚠ A question the child must MARK has to be recognisable as a question
      // once its mark is stripped. English/Germanic/Nordic questions invert
      // ("Is this your …", "Siehst du …") and Finnish carries -ko, so the word
      // order itself is the cue; a WH-word is a cue in any language. But a
      // Romance yes/no question has STATEMENT word order — "Você gosta de maçãs"
      // is a perfectly good sentence — so once the "?" is removed there is
      // nothing left to decide from and the page has no solution. Those frames
      // carry `qUncued: true` in the bank and are refused wherever the page asks
      // the child to supply the mark. Measured: all 4 pt question frames and 1 of
      // 4 es are uncued; en/de/nl/fr/it/sv/da/no/fi are clean.
      .filter((f) => !(d.needQ && f.qUncued && SB.endMark(f.text) === '?'))
      // Level Set: a new copy never takes a frame whose sentence cannot fit ONE line of the pill
      // (measured with a long noun and name; fr frames overflowed 5-lane pages). Published page unchanged.
      .filter((f) => published || fitsPill(f.text, d))
      // a check's random draw at a level without names takes only name-free frames (a copy's shared-out frames do that)
      .filter((f) => !check || d.needCaps !== 0 || !/\{name\}/.test(f.text));
    // choose frames: ≥ needCaps with a {name} (a capital inside), ≥ needQ questions at d3
    let frames = null, guard = 0;
    while (!frames && guard++ < 200) {
      // joinPairs needs TWO distinct frames per lane: the broken pill holds two
      // sentences run together, and the child must decide where the first one
      // ENDS before capitalising anything. That is a different noticing from
      // restoring a mark you can see is missing, and it is the run-on lesson
      // teachers print as its own sheet.
      const need = d.joinPairs ? d.lanes * 2 : d.lanes;
      // Level Set: the copies of one level SHARE OUT the bank (allocateFrames) so they print different
      // sentences — measured before: 172 copy pairs shared 5 sentences with independent draws. The
      // published page (level 2, copy 1) keeps its original random draw.
      let cand;
      if (!published && guard === 1 && !check) {
        const a = allocateFrames(pool, d, this.id, difficulty, loc, variant);
        cand = a ? rng.shuffle(a) : [];
      } else {
        cand = rng.shuffle(pool.slice()).slice(0, need);
      }
      if (cand.length < need) break;
      // a frame that makes sense only with a living thing (fr «Que font les ballons ?») never takes a thing
      if (!SB.isAnimalTheme(theme) && cand.some((f) => f.animalsOnly)) continue;
      const withName = cand.filter((f) => /\{name\}/.test(f.text)).length;
      const qs = cand.filter((f) => SB.endMark(f.text) === '?').length;
      if (withName < d.needCaps) continue;
      if (d.needQ && qs < d.needQ) continue;
      // Keyed on the CONFIG, not the difficulty index. A page whose checklist has
      // no Names chip must not print a name, and `needCaps === 0` is exactly the
      // config that omits that chip. Keying on `difficulty === 1` let a variation
      // that re-points the d1 config at d2 slip through: G2-281 shipped
      // "anna has a big fox" under a two-chip banner that never mentions names.
      // The nt20-B-VAR convention replicates one config across d1/d2/d3, so any
      // future face inherits the hole unless the guard reads the config.
      if (d.needCaps === 0 && cand.some((f) => /\{name\}/.test(f.text))) continue;
      frames = cand;
    }
    if (!frames) throw new Error(`G2-274: bank ${loc} cannot satisfy d${difficulty} (fix frames: ${pool.length})`);
    // 2026-11-15 (the reviewers of the unit checks: "mia glued the persimmon on the paper", the picture read as a tomato;
    // sv "tre limer"): fruits whose picture a child names otherwise (an apple, a tomato, an orange, a pear) or whose word
    // is a rare one never stand in a sentence. A page that drew one takes the first unused clean noun instead — no extra
    // draw, so only those pages change.
    const odd = (e) => NOT_IN_A_SENTENCE.has(e.vocabKey) || NOT_IN_A_SENTENCE.has(e.noun)
      || (loc === 'en' && theme === 'colors' && EN_COLOUR_OR_THING.has(e.noun))
      || ownCapital(e, loc);
    // a theme with fewer nouns than lanes (colors at level 3: four nouns, five sentences) draws all of them; the borrow below fills
    const drawn = rng.sample(entries, Math.min(d.lanes, entries.length));
    // … and a theme with too few clean nouns of its own (colors: orange, lime, peach, violet — 2026-11-15, live Level Set
    // copies es/fi/sv) borrows one from the fruits theme, its picture drawn from ITS theme's folder (e._theme)
    // (fi-defects, 2026-12-25: a black-and-white sheet borrows a black-and-white fruit; a red apple stood among line drawings. Finnish pages only)
    const FROM = loc === 'fi' && / bw/i.test(theme || '') ? 'fruits bw' : 'fruits';
    let borrow = null;
    const borrowPool = () => {
      if (borrow) return borrow;
      const words = new Set(entries.map((x) => String(x.singular).toLocaleLowerCase()));
      borrow = theme === 'fruits' ? [] : entriesFor(FROM, loc).filter(countable)
        .filter((x) => published || tables.every((t) => t[x.vocabKey]))
        .filter((x) => !odd(x) && !words.has(String(x.singular).toLocaleLowerCase()))
        .filter((x) => !require('../../lib/picture-name-risk.js').nameRisky(loc, x.vocabKey))   // a borrowed picture is one no review refused
        .map((x) => ({ ...x, _theme: FROM }));
      return borrow;
    };
    drawn.forEach((e, i) => {
      if (!odd(e)) return;
      const r = entries.find((x) => !odd(x) && !drawn.includes(x))
        || borrowPool().find((x) => !drawn.some((y) => y.vocabKey === x.vocabKey));
      if (!r) throw new Error(`G2-274: theme ${theme}/${loc} has no clean noun to take the place of "${e.noun}"`);
      drawn[i] = r;
    });
    while (drawn.length < d.lanes) {
      const r = borrowPool().find((x) => !drawn.some((y) => y.vocabKey === x.vocabKey));
      if (!r) throw new Error(`G2-274: theme ${theme}/${loc} has ${entries.length} nouns for ${d.lanes} sentences`);
      drawn.push(r);
    }
    const nouns = slot.pictures(ctx, drawn, entries.filter((x) => !odd(x)), theme);   // a teacher's pictures (maker): each lane's sentence is made with its noun
    if (d.joinPairs) frames = adverbsFirst(frames, loc, pool);
    // In joinPairs mode `frames` holds 2 per lane, so walk it in pairs.
    const laneFrames = d.joinPairs
      ? Array.from({ length: d.lanes }, (_, i) => [frames[i * 2], frames[i * 2 + 1]])
      : frames.map((f) => [f]);
    const canonList = [];   // the content identity of the page (render-instance asserts print = screen = key)
    const lanes = laneFrames.map((pair, i) => {
      const frame = pair[0];
      const e = nouns[i];
      const mode = bank.nounCase === 'keep' ? 'keep' : 'lower';
      const nounText = SB.resolveNoun(bank, frame, { ...e, singular: displayWord(e.singular, loc, mode), plural: displayWord(e.plural, loc, mode) }, loc);
      const name = rng.sample(bank.names, 2); // array: a second {name} gets the second name
      const one = SB.fillFrame(frame.text, { name, noun: nounText, n: '', color: '' });
      // ⚠ RESOLVE THE NOUN PER FRAME. `resolveNoun` keys on `frame.noun` (sg/pl),
      // and reusing the first frame's resolution for the second produced an
      // UNGRAMMATICAL model answer whenever the pair disagreed in number —
      // measured on shipped seeds: es "Cada frambuesas tiene su lugar",
      // "Mateo tiene dos kiwi", de "Lina malt Kamele fuer Mia",
      // it "Lorenzo cerca tre cammelli". On the one page whose whole subject is
      // writing a sentence correctly. Found by the Spanish panel.
      const nounText2 = pair[1] ? SB.resolveNoun(bank, pair[1], { ...e, singular: displayWord(e.singular, loc, mode), plural: displayWord(e.plural, loc, mode) }, loc) : null;
      const two = pair[1] ? SB.fillFrame(pair[1].text, { name: rng.sample(bank.names, 2), noun: nounText2, n: '', color: '' }) : null;
      const canonical = two ? one + ' ' + two : one;
      canonList.push(canonical);
      // ⚠ A GLOBAL mark strip, not the trailing-only one. SB.corrupt removes the
      // final mark; here the mark BETWEEN the two sentences is exactly what the
      // child has to restore, so it must go too. verify() re-derives the same
      // way under the same flag.
      // ⚠ The opening sign must be stripped GLOBALLY too, not just at position 0.
      // A Spanish question in SECOND position kept its inverted mark —
      // "diego dibuja su ciruela para martin ¿quien tiene mi ciruela" — which
      // marks exactly where the second sentence begins, i.e. gives away the whole
      // task, and an opening sign with no closing one is not Spanish anyway.
      const strip = (t) => t.replace(/[¿¡]/g, '').replace(/[.?!…]/g, '').replace(/\s+/g, ' ').trim().toLocaleLowerCase(loc);
      // markSplit (L1 support): a slash shows WHERE the first sentence ends; the child still
      // supplies the mark and the capital
      const broken = two
        ? (d.markSplit ? strip(one) + ' / ' + strip(two) : strip(canonical))
        : SB.corrupt(canonical, loc);
      const laneAttrs = `data-lcs-item${slot.attr(ctx, 'pic', i)} data-lcs-frame="${pair.map((f) => f.id).join('+')}"${d.joinPairs ? ' data-lcs-multi="1"' : ''}${d.markSplit && two ? ' data-lcs-split="1"' : ''} data-lcs-canonical="${canonical.replace(/"/g, '&quot;')}" data-lcs-end="${SB.endMark(canonical)}"`;
      if (screen) {
        // screen: the lane is carried as DATA (words, answers, icon); the runtime draws it live
        return `<div ${laneAttrs} data-lcs-broken-text="${broken.replace(/"/g, '&quot;')}" data-lcs-icon="${fileUri(e._theme || theme, e.noun)}" style="display:none"></div>`;
      }
      const keyStarters = isKey ? (two ? { 0: one, 1: two } : { 0: canonical }) : {};
      return `<div class="ws-lane" style="display:grid;grid-template-columns:${d.icon}px 1fr;gap:12px;align-items:center;padding:10px 14px" ${laneAttrs}>` +
        `<img class="ws-icon" src="${fileUri(e._theme || theme, e.noun)}" alt="" style="width:${d.icon}px;height:${d.icon}px">` +
        `<div style="display:flex;flex-direction:column;gap:6px;min-width:0">` +
        `<div style="background:#FFFFFF;border:2px solid #F0E4CB;border-radius:12px;padding:5px 14px;font-family:'Nunito';font-weight:700;font-size:${d.font}px;color:#3A3530" data-lcs-broken>${broken}</div>` +
        // ⚠ TWO sentences need TWO lines. The run-on faces ask the child to write
        // the pair out as two separate sentences and got a SINGLE rule — my
        // `rulH: 80` made that one line taller, which is not the same thing and is
        // exactly the kind of near-miss that reads as fixed. Found by the French
        // panel reading the page rather than the config.
        fitStarters(rulingBlock({ rows: d.joinPairs ? 2 : 1, w: 660 - d.icon - 12 - 28, h: d.rulH, glyphH: d.glyphH, starters: keyStarters }), 660 - d.icon - 12 - 28) + `</div></div>`;
    });
    // Keyed on the CONFIG, not the difficulty index -- the same hole as the
    // name guard above, in the one line that guard did not cover. G2-281
    // re-points the d1 config but overrides `ends: ['.','?']` with `needQ: 1`,
    // so at least one sentence needs a question mark while the banner showed a
    // bare '.', telling the child to look for the wrong thing. Byte-identical
    // for every shipped base coordinate (d1 and d2 are ['.'], d3 is ['.','?','!']),
    // so b2-baseline reports 0 drift; only G2-281 changes, and it changes to
    // the truth. Found by the Norwegian panel reading the source, not a gate.
    const glyphs = { capital: 'A', name: 'Aa', end: d.ends.join('') };
    // hideChips (L3 of G2-282): no checklist — the child must remember what to check
    // de: a noun has a capital in every German sentence, so the checklist always names it, also at the levels without names and
    // at the level that shows no checklist (the child would otherwise lose the mark for a rule the page never mentions)
    const kinds = loc === 'de' && !d.chips.includes('name') ? ['capital', 'name', 'end'] : d.chips;
    const hide = !!d.hideChips && loc !== 'de';
    const chips = hide ? '' : fixChecklist({ chips: kinds.map((k) => ({ key: k, glyph: glyphs[k], label: bank.fixLabels[k] })) });
    if (screen) {
      return {
        bodyHtml: `<div style="flex:1;display:flex;flex-direction:column;gap:10px" data-ws-content data-lcs-marks="${d.ends.join('')}"${hide ? ' data-lcs-nochips="1"' : ''}>${chips}${lanes.join('')}</div>`,
        meta: { canonical: canonList },
      };
    }
    return {
      bodyHtml: `<div style="flex:1;display:flex;flex-direction:column;gap:10px;justify-content:space-evenly" data-ws-content${hide ? ' data-lcs-nochips="1"' : ''}>${chips}${lanes.join('')}</div>`,
      meta: { canonical: canonList },
    };
  },

  /** THE ITEM BANK (Part 7.6; docs/daily-teaching-system/PART-7-DESIGN.md): seven lanes of the level drawn by build()
   *  itself (ctx.check: random frames of both banks), each lane a card of its own with the page's checklist made part of
   *  it; the lane's writing line carries the corrected sentence (data-lcs-answer). Seven: the cutter pairs a page's cards
   *  with the key page of build() by their place when the counts agree, and a worksheet page has four or five lanes. */
  checkPage({ theme, difficulty, locale }, ctx) {
    const { checkGrid } = require('../../lib/check-page.js');
    const d0 = this.difficulty[difficulty] || this.difficulty[2];
    const loc = (locale || 'en').slice(0, 2);
    // 2026-11-15 (sv reviewer of the unit checks): where the level's checklist names the names, every card has exactly ONE
    // name — form A had none and form B two ("oscar ritar tre limer till liam"), so B was the harder form
    const oneName = (d0.chips || []).includes('name') && !d0.joinPairs;
    const frameText = new Map([...((SENTENCES[loc] || {}).frames || []), ...(levelSetFrames()[loc] || [])].map((f) => [f.id, f.fixText || f.text]));
    const names = (lane) => ((frameText.get((lane.match(/data-lcs-frame="([^"]*)"/) || [])[1]) || '').match(/\{name\}/g) || []).length;
    // (six when the level's frames cannot fill seven: the name-free frames of a language are few)
    let built = null, n = 0, chips = null;
    const lanes = [], seen = new Set();
    for (let round = 0; round < 8 && lanes.length < 7; round++) {
      for (n of [7, 6]) {
        const self = Object.assign(Object.create(this), { difficulty: { ...this.difficulty, [difficulty]: { ...d0, lanes: n } } });
        try { built = this.build.call(self, { theme, difficulty, locale }, { rng: ctx.rng, variant: 1, check: true }); break; } catch (e) { if (n === 6) throw e; }
      }
      const at = built.bodyHtml.indexOf('<div class="ws-lane"');
      if (at < 0) throw new Error(`${this.id} checkPage: no lanes on the page`);
      if (chips == null) chips = built.bodyHtml.slice(built.bodyHtml.indexOf('>') + 1, at);
      const got = built.bodyHtml.slice(at).replace(/<\/div>\s*$/, '').split('<div class="ws-lane"').filter(Boolean).map((x) => '<div class="ws-lane"' + x);
      if (got.length !== n) throw new Error(`${this.id} checkPage: ${got.length} lanes, not ${n}`);
      for (const lane of got) {
        const id = (lane.match(/data-lcs-frame="([^"]*)"/) || [])[1];
        if (lanes.length >= 7 || seen.has(id) || (oneName && names(lane) !== 1)) continue;
        seen.add(id); lanes.push(lane);
      }
      if (!oneName && lanes.length >= n) break;
    }
    if (lanes.length < 6) throw new Error(`${this.id} checkPage: ${loc} gives ${lanes.length} lanes for the check (< 6)`);
    const COL = '<div style="display:flex;flex-direction:column;gap:6px;min-width:0">';
    const blocks = lanes.map((lane) => {
      const canonical = (lane.match(/data-lcs-canonical="([^"]*)"/) || [])[1];
      if (!canonical || lane.indexOf(COL) < 0) throw new Error(`${this.id} checkPage: a lane without its sentence`);
      // the answer: the corrected sentence, written by the key over the lane's writing line (its gap box)
      const rul = (d0.joinPairs ? 2 : 1) * (d0.rulH || 60);
      const withAnswer = lane.replace(COL, `<div style="display:flex;flex-direction:column;gap:6px;min-width:0;position:relative" data-lcs-answer="${canonical}">`)
        .replace(/<\/div><\/div>$/, `<div data-lcs-gapbox style="position:absolute;left:0;right:0;bottom:4px;height:${Math.min(44, rul - 12)}px"></div></div></div>`);
      return `<div style="display:flex;flex-direction:column;gap:8px">${chips}${withAnswer}</div>`;
    });
    return { bodyHtml: `<div>${checkGrid(blocks)}</div>`, meta: {} };
  },

  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      const lang = (document.documentElement.lang || 'en').slice(0, 2);
      const corrupt = (s) => s.trim().replace(/^[¿¡]+\s*/, '').replace(/[\s  ]*[.?!…]+$/, '').toLocaleLowerCase(lang);
      // Two corruptions, and the second is the whole point of the run-on face: the
      // mark BETWEEN the two sentences must go too, so the child has to find where
      // the first one ends. The trailing-only form would leave that period visible
      // and the assertion below would fail a correct page.
      const corruptAll = (s) => s.replace(/[¿¡]/g, '').replace(/[.?!…]/g, '').replace(/\s+/g, ' ').trim().toLocaleLowerCase(lang);
      const lanes = [...document.querySelectorAll('[data-lcs-item]')];
      // Floor of 3, not 4. The name-free variant cannot reach four lanes in every
      // language: measured, the fix frames that carry no name number 10 in en but
      // only 5 in pt and it, and no 4-lane name-free configuration builds in all
      // eleven. No shipped coordinate has fewer than four lanes, so relaxing the
      // floor changes nothing that exists (b2-baseline: 0 drift).
      if (lanes.length < 3) fails.push(`only ${lanes.length} lanes`);
      const frames = new Set(), canon = new Set();
      const ends = [];
      lanes.forEach((lane, i) => {
        const c = lane.dataset.lcsCanonical, b = lane.querySelector('[data-lcs-broken]');
        if (frames.has(lane.dataset.lcsFrame)) fails.push(`lane ${i + 1}: frame repeated`);
        frames.add(lane.dataset.lcsFrame);
        if (canon.has(c)) fails.push(`lane ${i + 1}: sentence repeated`);
        canon.add(c);
        if (!b) { fails.push(`lane ${i + 1}: no broken pill`); return; }
        const multi = !!lane.dataset.lcsMulti;
        const split = !!lane.dataset.lcsSplit;
        const want = multi ? (split ? corruptAll(c.replace(/([.?!])\s+(?=\S)/, '$1 \u0001 ')).replace('\u0001', '/') : corruptAll(c)) : corrupt(c);
        // fr typography adds WORD JOINERS inside inverted questions ("vois-⁠tu") in text nodes only
        if (b.textContent.replace(/⁠/g, '').trim() !== want) fails.push(`lane ${i + 1}: broken text is not corrupt(canonical)`);
        if (b.textContent.trim() === c.trim()) fails.push(`lane ${i + 1}: nothing to fix`);
        if (!/^[¿¡]?\p{Lu}/u.test(c)) fails.push(`lane ${i + 1}: canonical does not start with a capital`);
        if (!/[.?!]$/.test(c)) fails.push(`lane ${i + 1}: canonical has no end mark`);
        // A run-on lane must genuinely contain TWO sentences to rejoin.
        if (multi && (c.match(/[.?!]/g) || []).length < 2) fails.push(`lane ${i + 1}: run-on lane has only one sentence`);
        if (/[.?!¿¡]/.test(b.textContent) || /\p{Lu}/u.test(b.textContent)) fails.push(`lane ${i + 1}: broken text still has a capital or mark`);
        if (/\{/.test(c)) fails.push(`lane ${i + 1}: unfilled slot`);
        ends.push(lane.dataset.lcsEnd);
        if (!lane.querySelector('[data-lcs-prim="writing-row"]')) fails.push(`lane ${i + 1}: no ruling`);
        const vis = [...lane.querySelectorAll('*')].map((n) => n.textContent.trim());
        if (vis.some((v) => v === c.trim())) fails.push(`lane ${i + 1}: canonical printed`);
      });
      const chips = document.querySelectorAll('[data-lcs-fixchip]');
      if (chips.length < 2 && !document.querySelector('[data-lcs-nochips]')) fails.push('checklist missing');
      return fails;
    });
  },
};
// live fix round 6 (2026-11-30, REVIEW-6): the yellow parrot drawn twice (sv «aror» / «papegojor») — a page holding two look-alikes of one group (lib/picture-rules-r4.js
// SHEET_GROUPS) is drawn again without them (lib/ask-guard.js { clash }); a page that holds none keeps its draw, byte for byte
require('../../lib/ask-guard.js').guard(module.exports, ["G2-274","G2-281","G2-282","G2-307","G2-311"], { ask: false, clash: true });
