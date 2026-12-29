/**
 * G1-249 — Unscramble the Sentence (nt20-B; `sentence-building`, G1,
 * L.1.1.j — Schüttelsätze / phrases mélangées / ordena las palabras).
 * Four lanes: a picture of the sentence's noun, a row of word tiles that
 * look like cut-out cards dropped on a desk, and a school-line ruling. The
 * child finds the ONE unmarked order and writes the sentence. Frames come
 * from the per-locale bank (`uses: unscramble` = the panel's certificate of
 * one natural order; no movable adverbials). Identical tiles (two "the")
 * are allowed — verify compares multisets.
 * d1: 3 lanes, capital + period shown · d2: 4, period stripped · d3: 4,
 * every tile lowercase except names, no end mark.
 */
'use strict';
const slot = require('../../lib/slot.js');
const { wordTiles, rulingBlock } = require('../../templates/components-b2.js');
const { entriesFor, displayWord, fileUri, countable } = require('../../lib/b2-common.js');
const { SENTENCES } = require('../../data/b2/sentences.js');
const SB = require('../../lib/sentence-bank.js');
const SECOND_ORDER = require('../../data/b2/unscramble-second-order.json');
// no-clue pages in these languages promise ONE order (en "Find the one order that works"): one-order frames only
const ONE_ORDER_LOCALES = new Set(['en', 'fr', 'it', 'pt']);
const SBL_SCREEN = require('../../lib/sentence-building-screen.js');

/*
 * Level Set 2026-09-30: new copies read the published sentence bank + new one-order unscramble frames
 * (data/b2/unscramble-frames-levelset.json); the published pages (level 2, copy 1) read the published bank only.
 */
let _ls;
function levelSetFrames() {
  if (_ls === undefined) {
    const p = require('path').join(__dirname, '..', '..', 'data', 'b2', 'unscramble-frames-levelset.json');
    _ls = require('../../lib/platform/index.js').exists(p) ? require('../../lib/platform/index.js').readJson(p) : {};
  }
  return _ls;
}
function mergedBank(loc) {
  const b = SENTENCES[loc];
  const extra = (levelSetFrames()[loc] || []).map((x) => ({ ...x, kind: 'simple', uses: ['unscramble'] }));
  return extra.length ? { ...b, frames: [...b.frames, ...extra] } : b;
}

// Level Set native review 2026-09-30: new pages use concrete, countable picture sets only (no space, weather,
// places, body parts, people, shapes, drinks, flowers …) — "My mum has two big clouds" is not a Grade 1 sentence.
const LS_THEMES = new Set(['accessories', 'animals', 'apparel', 'around the house', 'at the supermarket', 'bakery', 'birds', 'birds 2',
  'breakfast', 'classroom', 'clothing', 'dessert', 'desserts and sweets', 'dinosaurs', 'farm animals', 'food', 'forest creatures',
  'fruits', 'furniture', 'household', 'insects and bugs', 'kitchen', 'kitchen tools', 'ocean life', 'pets', 'reptiles and amphibians',
  'sea life', 'tools', 'toys', 'vegetables', 'zoo animals']);
// gift / "needs" frames (objectsOnly) never take a living thing: "Grandpa gave me two big lions"
const LS_ANIMAL_THEMES = SB.ANIMAL_THEMES;   // the living-thing themes (one list, lib/sentence-bank.js)
// nouns the native review flagged as unreadable, odd or wrongly inflected for Grade 1 in some locale
const LS_BLOCK = new Set(['medicine', 'cocktail', 'evergreen', 'vanity', 'dice', 'plunger', 'cast', 'columbine', 'heptagon', 'marigold', 'stage', 'ufo', 'chainsaw', 'sickle',
  'nail',   // one key for the fingernail AND the tools-theme metal nail: 8 locales print the fingernail word under the metal nail
  'cape']); // sv plural «caper» reads as capers

// published-bank wish / gift frames, treated as objectsOnly on NEW pages only (the published pages are unchanged)
const LS_PUB_OBJECTS = { es: ['s16'], pt: ['s7'], it: ['s13', 's15'], da: ['s9'], no: ['s14'], fi: ['s8'] };   // fi s8 «kantaa» (carries a kangaroo)
const themeFamily = (t) => String(t).replace(/ bw(\s+\d+)?$/i, '').toLowerCase();

// HOW MANY the sentence names (2026-11-15, en check review: "I can see two ducks." stood beside ONE duck — the picture
// contradicted its sentence): a lane whose frame prints a numeral 2-6 shows that many pictures. The numerals the frames
// print, per language (index 0 = two); a frame without one keeps its single picture, byte for byte.
const COUNT_WORDS = {
  en: ['two', 'three', 'four', 'five', 'six'], de: ['zwei', 'drei', 'vier', 'fünf', 'sechs'], es: ['dos', 'tres', 'cuatro', 'cinco', 'seis'],
  fr: ['deux', 'trois', 'quatre', 'cinq', 'six'], it: ['due', 'tre', 'quattro', 'cinque', 'sei'], pt: [['dois', 'duas'], 'três', 'quatro', 'cinco', 'seis'],
  nl: ['twee', 'drie', 'vier', 'vijf', 'zes'], sv: ['två', 'tre', 'fyra', 'fem', 'sex'], da: ['to', 'tre', 'fire', 'fem', 'seks'],
  no: ['to', 'tre', 'fire', 'fem', 'seks'], fi: ['kaksi', 'kolme', 'neljä', 'viisi', 'kuusi'],
};
function countOf(loc, frameText) {
  const L = COUNT_WORDS[loc] || [];
  for (const w of String(frameText).replace(/\{[a-z]+\}/g, ' ').toLocaleLowerCase(loc).split(/[^\p{L}]+/u)) {
    const i = L.findIndex((x) => [].concat(x).includes(w));
    if (i >= 0) return i + 2;
  }
  return 1;
}
// … and a PLURAL noun without a numeral (second check review 2026-11-15: "The bananas are so big." beside ONE banana,
// "Unsere Lehrerin zählt alle Leguane." beside one iguana): two pictures; three where the sentence says many or all.
const MANY_WORDS = {
  en: ['many', 'all'], de: ['viele', 'alle'], es: ['muchos', 'muchas', 'todos', 'todas'], fr: ['beaucoup', 'tous', 'toutes'],
  it: ['molti', 'molte', 'tanti', 'tante', 'tutti', 'tutte'], pt: ['muitos', 'muitas', 'todos', 'todas'], nl: ['veel', 'alle'],
  sv: ['många', 'alla', 'flest'], da: ['mange', 'alle', 'flest'], no: ['mange', 'alle', 'flest'], fi: ['monta', 'paljon', 'kaikki'],
};
function picturesOf(loc, frame) {
  const n = countOf(loc, frame.text);
  if (n > 1 || frame.noun !== 'pl') return n;
  const words = String(frame.text).replace(/\{[a-z]+\}/g, ' ').toLocaleLowerCase(loc).split(/[^\p{L}]+/u);
  return (MANY_WORDS[loc] || []).some((w) => words.includes(w)) ? 3 : 2;
}
/** n copies of the lane's picture in its W x H cell (as large as the cell allows; one to three columns). */
function picCluster(src, key, n, W, H) {
  let best = null;
  for (let cols = 1; cols <= 3; cols++) {
    const rows = Math.ceil(n / cols), sz = Math.floor(Math.min((W - (cols - 1) * 4) / cols, (H - (rows - 1) * 4) / rows));
    if (!best || sz > best.sz) best = { cols, sz };
  }
  const img = `<img class="ws-icon" src="${src}" alt="" data-lcs-noun="${key}" style="width:${best.sz}px;height:${best.sz}px">`;
  return `<div data-lcs-pics="${n}" style="width:${W}px;display:grid;grid-template-columns:repeat(${best.cols},${best.sz}px);gap:4px;justify-content:center;align-content:center">${img.repeat(n)}</div>`;
}

module.exports = {
  id: 'G1-249',
  slug: 'unscramble-the-sentence',
  gradeBand: 'G1',
  assetClass: 'icon-placement',
  exerciseType: 'sentence-building',
  themeAxis: { applicable: true, minNouns: 4, excludeBw: true, levelSetBw: true },   // Level Set: the picture is one noun icon — B&W themes serve new copies
  difficulty: {
    1: { lanes: 3, minTok: 3, maxTok: 5, showCap: true, showEnd: true, font: 20, tileH: 46, icon: 80, rulH: 78, glyphH: 30 },
    2: { lanes: 4, minTok: 4, maxTok: 6, showCap: true, showEnd: false, font: 18, tileH: 40, icon: 64, rulH: 64, glyphH: 26 },
    3: { lanes: 4, minTok: 5, maxTok: 7, showCap: false, showEnd: false, font: 17, tileH: 38, icon: 64, rulH: 58, glyphH: 24 },
  },
  i18n: {
    en: {
      title: 'Unscramble the Sentence',
      instruction: 'The words are mixed up. Put them in order and write the sentence on the line with a capital letter and an end mark.',
    },
  },

  build({ theme, difficulty, locale }, ctx) {
    const d = this.difficulty[difficulty];
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    if (!SENTENCES[loc]) throw new Error(`G1-249: no sentence bank for ${loc}`);
    const published = difficulty === 2 && ((ctx && ctx.variant) || 1) === 1;
    const bank = published ? SENTENCES[loc] : mergedBank(loc);
    if (!published && !LS_THEMES.has(themeFamily(theme))) throw new Error(`G1-249: theme ${theme} is not a Level Set sentence theme`);
    const animalTheme = LS_ANIMAL_THEMES.has(themeFamily(theme));
    // the screen version / answer key wrap the SAME printed instance (the print build, then its meta drives both)
    if ((!published || (ctx && ctx.publishedScreen && ctx.interactive)) && this.interactive && ctx && (ctx.interactive || ctx.answerKey)) {
      const built = this.build({ theme, difficulty, locale }, { ...ctx, interactive: false, answerKey: false });
      return SBL_SCREEN.screenOrKey(built, ctx, loc);
    }
    const laneMeta = [];
    const entries = entriesFor(theme, loc).filter(countable).filter((e) => !(loc === 'da' && e.vocabKey === 'crown')).filter((e) => !/\s/.test(e.singular.trim()) && !/\s/.test(e.plural.trim()))   // («fire kroner» is money, 2026-12-29)
      // Level Set (new pages only): a Grade 1 child must be able to READ the noun — no 11+-letter words
      // (a Danish dinosaur page printed "argentinosauruser")
      .filter((e) => published || ([...e.plural.trim()].length <= 10 && [...e.singular.trim()].length <= 10))
      // native review: blocked nouns + all-caps acronyms (a lowercased "ufo")
      .filter((e) => published || (!LS_BLOCK.has(e.vocabKey) && !/^[A-ZÆØÅÄÖ]{2,}$/.test(e.singular.trim())));
    // Level Set (new pages only): a noun every noun-form table of the bank covers (fi partitive) — one uncovered noun drawn
    // under a frame that needs the form failed the whole page (2026-11-15: fi «lumikko», forest creatures; as G2-274 does)
    const formTables = Object.values(bank.nounForms || {});
    if (!published) for (let k = entries.length - 1; k >= 0; k--) if (!formTables.every((t) => t[entries[k].vocabKey])) entries.splice(k, 1);
    if (entries.length < d.lanes) throw new Error(`G1-249: theme ${theme}/${loc} has ${entries.length} single-word countable nouns < ${d.lanes}`);
    // no capital and no end mark on the tiles: only frames whose words make ONE sentence for this page's noun class (the
    // native review, data/b2/unscramble-second-order.json — "the panda found mia", "can you find the ball" / "you can find
    // the ball", a V2 yes/no question "zählt Emma die Pandas"); a locale that cannot fill the page refuses it
    const noClues = !d.showCap && !d.showEnd;
    // every frame's OTHER grammatical orders (the native all-orders review 2026-11-04, data/b2/unscramble-second-order.json:
    // a fronted object "die Pandas zählt Emma", a V2 yes/no question, "the box is next to the panda", Finnish OVS …), each
    // with its sentence type. A page's clues rule an order out when it does not start with the capitalised first word
    // (showCap) or does not end on the marked last word, or is a question under a full stop (showEnd). What survives is a
    // second right answer: a page with clues never uses such a frame; a no-clue page accepts it (key + screen) when needed.
    const review = SECOND_ORDER[loc] || null;
    if (!review) throw new Error(`G1-249: no word-order review for ${loc} — REFUSED`);
    const cls = animalTheme ? 'animal' : 'thing';
    const rivalsOf = (f) => {
      const r = review[f.id]; if (!r) return null;   // a frame nobody reviewed is not used
      const P = r[cls + 'Perms'] || [], T = r[cls + 'Types'] || [], canonType = r[cls + 'Canon'];
      return P.map((p, i) => ({ p, t: T[i] })).filter(({ p, t }) => { const L = p.length - 1; return (!d.showCap || p[0] === 0) && (!d.showEnd || (p[L] === L && (t === canonType || t === 'E'))); });
    };
    const clean = (f) => { const r = rivalsOf(f); return r != null && r.length === 0; };
    // a no-clue lane may carry at most 3 other orders (the review: past that the exercise loses its point)
    const open = (f) => { const r = rivalsOf(f); return r != null && r.length > 0 && r.length <= 3; };
    const fitsIn = (minTok) => (f) => { const n = SB.tokenize(f.text).length; return n >= minTok && n <= d.maxTok && !(animalTheme && !published && (f.objectsOnly || (LS_PUB_OBJECTS[loc] || []).includes(f.id))); };
    const fits = fitsIn(d.minTok);
    // a frame that makes sense only with a living thing (fr «Que font les ballons ?», fi «syöttää» = feeds) on a thing page
    const wrongClass = (f) => !animalTheme && !!f.animalsOnly;
    const usable = (f) => clean(f) && !wrongClass(f);
    // where a page's own bank and length run short of frames with ONE right order, it takes the Level Set frames too (a
    // published page), then sentences one word shorter (G1-302 de/nl level 3: three clean 6-7-word frames) — never a
    // sentence with a second right answer
    const fallbacks = [[bank, d.minTok], ...(published ? [[mergedBank(loc), d.minTok]] : []), [mergedBank(loc), d.minTok - 1]];
    const unscrambleFrames = (b, minTok, more) => b.frames.filter((f) => f.kind === 'simple' && (f.uses || []).includes('unscramble') && fitsIn(minTok)(f) && more(f));
    let frames = null;
    if (!noClues) {
      // the page as it always drew; only a page that drew a frame with a second right answer draws again from the clean ones
      frames = SB.pickFrames(bank, { kind: 'simple', use: 'unscramble', count: d.lanes, rng, filter: fits });
      if (!frames.every(usable)) {
        const at = fallbacks.find(([b, m]) => unscrambleFrames(b, m, usable).length >= d.lanes);
        if (!at) throw new Error(`G1-249: ${loc} has too few frames with one right order under these clues for ${d.lanes} lanes — REFUSED`);
        frames = SB.pickFrames(at[0], { kind: 'simple', use: 'unscramble', count: d.lanes, rng, filter: (f) => fitsIn(at[1])(f) && usable(f) });
      }
    } else {
      // the one-order frames first; a language whose words order freely without the end mark (a V2 yes/no question, a
      // fronted object, a free subject) fills the page with frames that have other orders, and the key and the screen
      // accept them (en fr it pt: the instruction promises "the one order", so only one-order frames — from the wider
      // bank and shorter sentences when the page's own run short)
      const pool = unscrambleFrames(bank, d.minTok, (f) => !wrongClass(f));
      const one = rng.shuffle(pool.filter(clean));
      if (one.length >= d.lanes) frames = one.slice(0, d.lanes);
      else if (ONE_ORDER_LOCALES.has(loc)) {
        const at = fallbacks.find(([b, m]) => unscrambleFrames(b, m, usable).length >= d.lanes);
        if (!at) throw new Error(`G1-249: ${loc} has too few one-order frames for ${d.lanes} no-clue lanes — REFUSED`);
        frames = rng.shuffle(unscrambleFrames(at[0], at[1], usable)).slice(0, d.lanes);
      } else {
        const two = rng.shuffle(pool.filter(open));
        if (one.length + two.length < d.lanes) throw new Error(`G1-249: ${loc} has ${one.length + two.length} no-clue frames for ${d.lanes} lanes — REFUSED`);
        frames = rng.shuffle([...one, ...two.slice(0, d.lanes - one.length)]);
      }
    }
    const nouns = slot.pictures(ctx, rng.sample(entries, d.lanes), entries, theme);   // a teacher's pictures (maker): the sentence is made with its noun
    const lanes = frames.map((frame, i) => {
      const e = nouns[i];
      const nounText = SB.resolveNoun(bank, frame, { ...e, singular: displayWord(e.singular, loc, bank.nounCase === 'keep' ? 'keep' : 'lower'), plural: displayWord(e.plural, loc, bank.nounCase === 'keep' ? 'keep' : 'lower') }, loc);
      const name = rng.sample(bank.names, 2); // array: a second {name} gets the second name
      const canonical = SB.fillFrame(frame.text, { name, noun: nounText, n: '', color: '' });
      const toks = SB.tokenize(canonical);
      // ⚠ capsIndices INFERS a protected capital from the letter, so it is blind
      // at position 0, where a capital is ambiguous between sentence-initial and
      // a proper name. Measured: capsIndices(["Ana","can","see","the","apples."])
      // returns [] — so showCap:false lowercased the child's own name to "ana".
      // We do not have to infer: this line filled {name} itself, so take the name
      // indices from the fill and protect them outright.
      const nameSet = new Set([].concat(name).map((x) => String(x).toLocaleLowerCase(loc)));
      const nameIdx = toks.map((t, k) => (nameSet.has(t.replace(/[.?!¿¡]/g, '').toLocaleLowerCase(loc)) ? k : -1))
        .filter((k) => k >= 0);
      // Scoped to showCap:false. Where the capitals are SHOWN, nothing is
      // lowercased and the augmentation would only churn `data-lcs-caps` on 14
      // already-published coordinates for no visible change.
      const caps = d.showCap
        ? SB.capsIndices(toks)
        : [...new Set(SB.capsIndices(toks).concat(nameIdx))].sort((a, b) => a - b);
      const end = SB.endMark(canonical);
      // displayed tokens per level
      const shown = toks.map((t, k) => {
        let s = t;
        if (!d.showEnd && k === toks.length - 1 && end) s = s.replace(/[\s  ]*[.?!]$/, '');
        if (!d.showCap && k === 0 && !caps.includes(0)) s = s.toLocaleLowerCase(loc);
        if (!d.showCap && k === 0 && /^[¿¡]/.test(s)) s = s.replace(/^[¿¡]/, '');
        return s;
      });
      // shuffle: order ≠ canonical, first tile ≠ true first word
      let order, guard = 0;
      do { order = rng.shuffle(toks.map((_, k) => k)); guard++; }
      while ((order.every((v, k) => v === k) || order[0] === 0) && guard < 50);
      // the other orders this page's clues leave open (the native review): the same tiles in another order, accepted by the
      // key and the screen (a page with clues has none — it uses clean frames only)
      const rv = (rivalsOf(frame) || []).filter(({ p }) => p.length === toks.length);
      const alts = rv.map(({ p }) => p.map((k) => shown[k]));
      // the key writes each as the sentence it is: a capital, and the end mark of its type (a question «?» — es «¿…?»; an
      // order that reads either way is written as the question, its natural reading)
      const written = rv.map(({ p, t }) => { const w = p.map((k) => shown[k]).join(' '); const s0 = w.charAt(0).toLocaleUpperCase(loc) + w.slice(1); return t === 'S' ? s0 + '.' : (loc === 'es' ? '¿' + s0 + '?' : s0 + '?'); });
      // Mexican Spanish asks most yes/no questions in the statement's own order (¿Mi hermana puede ver cinco patos?): where the
      // statement has question orders, the key lists that one first (the screen accepts it already: same tiles, same order)
      if (loc === 'es' && SB.endMark(canonical) === '.' && rv.some(({ t }) => t !== 'S')) written.unshift('¿' + canonical.trim().replace(/\s*\.$/, '') + '?');
      const count = picturesOf(loc, frame);
      laneMeta.push({ frame: frame.id, noun: e.vocabKey, src: fileUri(theme, e.noun), names: [].concat(name), canonical, shown, order, ...(count > 1 ? { count } : {}), ...(alts.length ? { alts, altsWritten: written } : {}) });
      return `<div class="ws-lane" style="display:grid;grid-template-columns:${d.icon}px 1fr;gap:14px;align-items:center"${slot.attr(ctx, 'pic', i)} data-lcs-item data-lcs-frame="${frame.id}" data-lcs-canonical="${canonical.replace(/"/g, '&quot;')}" data-lcs-caps="${caps.join(',')}" data-lcs-end="${end}">` +
        (count > 1 ? picCluster(fileUri(theme, e.noun), e.vocabKey, count, d.icon, d.tileH + 10 + d.rulH)
          : `<img class="ws-icon" src="${fileUri(theme, e.noun)}" alt="" data-lcs-noun="${e.vocabKey}" style="width:${d.icon}px;height:${d.icon}px">`) +
        `<div style="display:flex;flex-direction:column;gap:10px;min-width:0">${wordTiles({ tokens: shown, order, fontPx: d.font, tileH: d.tileH })}${rulingBlock({ rows: 1, w: 660 - d.icon - 14 - 32, h: d.rulH, glyphH: d.glyphH })}</div></div>`;
    });
    return {
      bodyHtml: `<div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;gap:16px" data-ws-content data-lcs-showcap="${d.showCap ? 1 : 0}" data-lcs-showend="${d.showEnd ? 1 : 0}">${lanes.join('')}</div>`,
      meta: published ? {} : { showCap: !!d.showCap, showEnd: !!d.showEnd, lanes: laneMeta },
    };
  },
  mergedBank: (loc) => mergedBank(loc),
  countOf, picturesOf,

  /**
   * THE ITEM BANK (Part 7.6; docs/daily-teaching-system/PART-7-DESIGN.md "7.6"): the page as it is, but every sentence of it
   * as long as the others (2026-11-15, sv check review: form A's sentence had five word cards, form B's four, so B was the
   * easier form) — the level's longest sentences first, one word shorter where a language has too few; a language that
   * cannot fill a page of one length gets the page as the worksheet draws it.
   */
  checkPage({ theme, difficulty, locale }, ctx) {
    const d = this.difficulty[difficulty] || this.difficulty[2];
    const tilesPerLane = (html) => html.split('data-lcs-item').slice(1).map((l) => (l.match(/data-lcs-tile="/g) || []).length);
    for (let n = d.maxTok; n >= d.minTok; n--) {
      try {
        const built = this.build.call({ ...this, difficulty: { ...this.difficulty, [difficulty]: { ...d, minTok: n, maxTok: n } } }, { theme, difficulty, locale }, ctx);
        if (new Set(tilesPerLane(built.bodyHtml)).size === 1) return built;
      } catch (e) { /* too few frames of this length: one word shorter */ }
    }
    return this.build({ theme, difficulty, locale }, ctx);
  },
  /** What makes a copy different (build-waves): its sentence frames + its nouns. */
  levelSetWords(meta) { return (meta.lanes || []).flatMap((l) => [l.frame, l.noun]); },
  interactive: {
    kind: 'tap-spell', item: '[data-lcs-item]', tile: '[data-lcs-tile]', slot: '[data-lcs-slot]',
    answerAttr: 'data-lcs-word', labelAttr: 'data-lcs-frame', metaAttrs: ['data-lcs-frame', 'data-lcs-noun', 'data-lcs-names', 'data-lcs-rules', 'data-lcs-alts'],
    instructionKey: 'order', screenHeight: 6400,
    oracle: (items, l) => SBL_SCREEN.oracle(items, (l || 'en').slice(0, 2), mergedBank((l || 'en').slice(0, 2))),
  },

  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      const root = document.querySelector('[data-lcs-showcap]');
      const showCap = root.dataset.lcsShowcap === '1', showEnd = root.dataset.lcsShowend === '1';
      const lanes = [...document.querySelectorAll('[data-lcs-item]')];
      if (lanes.length < 3) fails.push(`only ${lanes.length} lanes`);
      const frames = new Set();
      const tokenize = (text) => {
        const raw = text.trim().split(/[   ]+/).filter(Boolean); const out = [];
        // ⚠ The joiner MUST be NBSP, byte-identical to lib/sentence-bank.js tokenize.
        // A gate that re-implements the thing it checks has to re-implement it EXACTLY:
        // build joins a stand-alone end mark with U+00A0, this copy joined with U+0020, and
        // French is the one locale whose bank writes a space before '?'. Measured: 33 of 40
        // fr builds of the showEnd:true faces (G1-282, G1-302) carry a 'figues ?' tile, and
        // every one of them failed QA on a CORRECT page. showEnd:false faces were clean only
        // because the mark is stripped before the comparison.
        for (const tok of raw) { if (/^[?!.¿¡…]+$/.test(tok) && out.length) out[out.length - 1] += '\u00a0' + tok; else if (out.length && /^[¿¡]+$/.test(out[out.length - 1])) out[out.length - 1] += tok; else out.push(tok); }
        return out;
      };
      lanes.forEach((lane, i) => {
        const canonical = lane.dataset.lcsCanonical;
        if (frames.has(lane.dataset.lcsFrame)) fails.push(`lane ${i + 1}: frame repeated`);
        frames.add(lane.dataset.lcsFrame);
        if (/\{/.test(canonical)) fails.push(`lane ${i + 1}: unfilled slot`);
        const toks = tokenize(canonical);
        const caps = lane.dataset.lcsCaps ? lane.dataset.lcsCaps.split(',').map(Number) : [];
        const tiles = [...lane.querySelectorAll('[data-lcs-tile]')];
        if (tiles.length !== toks.length) fails.push(`lane ${i + 1}: ${tiles.length} tiles for ${toks.length} tokens`);
        const idxs = tiles.map((t) => +t.dataset.lcsTile);
        if (idxs.every((v, k) => v === k)) fails.push(`lane ${i + 1}: tiles in canonical order`);
        if (idxs[0] === 0) fails.push(`lane ${i + 1}: first tile is the true first word`);
        if (idxs.slice().sort((a, b) => a - b).join(',') !== toks.map((_, k) => k).join(',')) fails.push(`lane ${i + 1}: tile indices not a permutation`);
        // expected displayed text per canonical index
        tiles.forEach((t) => {
          const k = +t.dataset.lcsTile;
          let exp = toks[k];
          if (!showEnd && k === toks.length - 1) exp = exp.replace(/[\s  ]*[.?!]$/, '');
          if (!showCap && k === 0 && !caps.includes(0)) exp = exp.toLocaleLowerCase(document.documentElement.lang || 'en').replace(/^[¿¡]/, '');
          // the page's French typography joins a hyphen to its next letter with U+2060 (peux-⁠tu): not a text change
          if (t.textContent.trim().replace(/⁠/g, '') !== exp.trim()) fails.push(`lane ${i + 1}: tile "${t.textContent.trim()}" != "${exp}"`);
          if (parseFloat(getComputedStyle(t).fontSize) < 16) fails.push(`lane ${i + 1}: tile font < 16px`);
        });
        if (!showEnd && tiles.some((t) => /[.?!]$/.test(t.textContent.trim()))) fails.push(`lane ${i + 1}: end mark shown`);
        if (!showCap) {
          tiles.forEach((t) => { const k = +t.dataset.lcsTile; const ch = [...t.textContent.trim()][0]; if (ch !== ch.toLowerCase() && !caps.includes(k)) fails.push(`lane ${i + 1}: capital shown on a non-name tile`); });
        }
        // the answer is not printed anywhere
        const vis = [...lane.querySelectorAll('*')].map((n) => n.textContent.trim());
        if (vis.some((v) => v === canonical.trim())) fails.push(`lane ${i + 1}: canonical printed`);
        if (!lane.querySelector('[data-lcs-prim="writing-row"]')) fails.push(`lane ${i + 1}: no ruling`);
        const img = lane.querySelector('img');
        if (!img || !img.complete || img.naturalWidth === 0) fails.push(`lane ${i + 1}: picture broken`);
      });
      return fails;
    });
  },
};
