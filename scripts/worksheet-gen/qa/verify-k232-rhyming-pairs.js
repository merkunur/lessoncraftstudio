#!/usr/bin/env node
/**
 * K-232 Rhyming Pairs: native pairs in every language (2026-11-30, live fix; then the native review REVIEW-1.tsv).
 *
 * The pairs of data/literacy/rhyming-pairs.json are ENGLISH (cat/hat, dog/frog …): in every other language the pictures
 * did not rhyme (Katze/Hut, Hund/Frosch). Since the fix en keeps that file and its pages, every other locale draws from
 * data/literacy/rhyming-pairs-native.json: a pair with `cls` is two members of ONE class of the reviewed rhyme bank
 * (data/b3/rhyming-words.js + data/b3/locales, classes by sound, every picture opened), with the members' pictures or a
 * picture the native review chose (REVIEWED_PICS below); a pair without `cls` is a reviewed pair outside the bank
 * (REVIEWED_PAIRS below: its rime and sound are this gate's record, never the data's).
 *
 * DATA (read from disk, never from the poisoned copy a poison builds with):
 *   D0 the bank of every locale passes its own validator (qa/verify-b3-rhyming-words.js validateBank);
 *   D1 every non-en locale has a native list;
 *   D2 a bank pair is two DIFFERENT members of the class it names (word + vocabulary key) and carries the class's sound; a
 *      picture other than the member's own is a REVIEWED picture the vocabulary names with that very word; a pair outside
 *      the bank is a REVIEWED pair: its rime and sound as recorded here, both words ending in the rime, both words the
 *      vocabulary words of their pictures, neither word a bank member of a class with another sound;
 *   D3 one pair per rime and every SOUND distinct (no left picture rhymes with a second right picture); es, it and pt also
 *      keep every VOWEL PATTERN distinct (an assonance counts as a rhyme in their verse) and never two rimes that differ
 *      only in their last vowel (-era/-ero, -illa/-illo, -ana/-ane: near-rhymes a child hears as rhymes);
 *   D4 every picture is a colour library picture (no localized B&W theme), opened (by the bank or the review), not on
 *      lib/picture-refusals.js, not one the native review found to read as another word (REVIEW_REJECTED: the farm goose
 *      read as a duck, the golden hen, the sponge, the waistcoat, the pink cloud, the cabbage, the sand heap, the plain box,
 *      the deep pan, the US flag, the thin rake), and its file exists;
 *   D5 no word, vocabulary key or picture twice in a locale's list;
 *   D6 it / pt / es: a list with a DIMINUTIVE rime (-ino/-ina, -inho/-inha, -ito/-ita) holds no picture of a young animal
 *      (a kitten, a puppy, a duckling: a child names them gattino, gatinho, patito … — a second partner for the pair);
 *   D7 the instruction in every locale speaks of every picture and its partner, never of ONE pair («the two pictures»);
 *   D8 da / no carry the conflict goose/swan, nl nest/bag (CONFLICT_TRUTH): the two white birds, the two red jackets never
 *      share a page (R5).
 * PAGES (11 locales × levels 1-3 × seeds 1..N × print / key / screen):
 *   R0 a locale with no list REFUSES (never the English pairs);
 *   R1 every left picture and every right picture is a pair of the locale's list (en: rhyming-pairs.json), each pair whole;
 *   R2 the page has the pairs its level asks for — a list shorter than that REFUSES (never a short page);
 *   R3 the right column is a derangement (no partner straight across);
 *   R4 en pages are byte-identical to the factory built straight from rhyming-pairs.json (en untouched).
 * POISONS (each must FAIL on its own rule; the real data and correct additions must PASS):
 *   P1 de: a pair split across two classes (Maus/Schuh)         → D2 · P2 de: one class twice → D3
 *   P3 de bank: two classes with one sound → D3                   · P4 es: an assonance pair (corbata/lata) → D3
 *   P5 sv: a refused picture (sol) → D4                           · P6 fr: a B&W picture → D4
 *   P7 de: the English pairs copied in → D2                       · P8 da: no list + an English fallback → R0
 *   P9 the type without its refusal, a list of 3 pairs → R2       · P10 es: pera/bandera beside sombrero/bombero → D3 near
 *   P11 it: pinguino/delfino beside the kitten (gatto) → D6       · P12 da: the farm goose (a duck) back → D2
 *   P13 fr: a reviewed pair with a word the picture is not (poêle on fraise) → D2 · P14 de: the old one-pair instruction → D7
 *   P15 da: the goose/swan conflict dropped from the data → D8 · P16 no: the same, the pages → R5 (goose and swan on one page)
 *   P17 nl: the nest/bag conflict dropped → D8 · P18 nl: the same, the pages → R5 (the cardigan beside the coat)
 *   (REVIEW-5) D9 no LIVE pair holds a picture a child names with another word in its language: the K-352 list (data/b3/
 *   rhyme-judge-retired.json, all but foil-only drops) or a K-221 naming retirement (not the letter-sound ones); D10 every
 *   retired pair carries at + why; R6 no page shows a retired pair. P19 it cane/pane un-retired → D9 · P20 en dog/frog
 *   un-retired → D9 · P21 a factory drawing retired pairs → R6.
 *   (REVIEW-4-SIBLINGS, ruled) D11 no live pair shows a kitten drawing where the pair needs the grown animal's word (en
 *   cat–hat: animals/cat and its twin pets/cat are kittens, a child says «kitten»; the pair shows farm animals/cat, a grown
 *   cat); D12 a changed picture carries pictureChanged { at, was, why }. P22 cat–hat back on animals/cat → D11 ·
 *   P23 pictureChanged without why → D12.
 *   PASS1 de + Rose/Dose (a correct bank pair) · PASS2 pt + a diminutive pair with no young animal (pintinho/… none) ·
 *   PASS3 the new instructions in all 11 locales
 *
 *   node scripts/worksheet-gen/qa/verify-k232-rhyming-pairs.js [--seeds=40]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const url = require('url');
const Module = require('module');
const WG = path.resolve(__dirname, '..');
const { makeRng } = require(path.join(WG, 'lib', 'rng.js'));
const { bank } = require(path.join(WG, 'lib', 'b3-common.js'));
const { entriesFor } = require(path.join(WG, 'lib', 'b2-common.js'));
const { refusedPicture } = require(path.join(WG, 'lib', 'picture-refusals.js'));
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const NATIVE_F = path.join(WG, 'data', 'literacy', 'rhyming-pairs-native.json');
const EN_F = path.join(WG, 'data', 'literacy', 'rhyming-pairs.json');
const TYPE_F = path.join(WG, 'types', 'k', 'K-232-rhyming-pairs.js');
const FACTORY = path.join(WG, 'types', '_shared', 'science-pair-match.js');
const LOCS = ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];
const SEEDS = Number((process.argv.find((a) => a.startsWith('--seeds=')) || '--seeds=40').slice(8));
const BW = /(^|\s)(bw|sw|bn|nb|zw|sh|pb|mv|sv)(\s|\d|$)/i;
// REVIEW-5: the pictures a child names with another word, per language (read from disk)
const JR352 = JSON.parse(fs.readFileSync(path.join(WG, 'data', 'b3', 'rhyme-judge-retired.json'), 'utf8'));
const K221_SRC = fs.readFileSync(path.join(WG, 'types', 'k', 'K-221-beginning-sounds.js'), 'utf8').replace(/\r/g, '');
const K221_RET = Function('return ' + /retired: (\{\}|\{[\s\S]*?\n  \}),/.exec(K221_SRC)[1])();
const K221_LETTER = new Set(['Things That Fly/bird', 'spring/birdhouse', 'toys/car', 'music/xylophone', 'bakery/waffle']);
const namedOtherwise = (L, key) => { const e = (JR352[L] || {})[key]; if (e && !e.noFoilOf) return 'K-352: ' + e.why; const r = K221_RET[key]; if (r && !K221_LETTER.has(key) && (!r.locales || r.locales.includes(L))) return 'K-221: ' + r.why; return null; };
const isRetiredPair = (q, L) => q.retired === true || (Array.isArray(q.retired) && q.retired.includes(L));
// D11: kitten drawings, per language, and the words they cannot carry on a rhyming card (the gate's own table)
const KITTEN = { en: { 'animals/cat': { words: ['cat'], why: 'a kitten: a child says «kitten», which does not rhyme (REVIEW-4-SIBLINGS)' }, 'pets/cat': { words: ['cat'], why: 'a kitten (the same drawing as animals/cat): a child says «kitten» (REVIEW-4-SIBLINGS)' } } };
function namedFaults(list, L) { const f = []; for (const q of list) { if (q.retired && !(q.at && q.why)) f.push(`D10 ${L}: the retired pair ${q.left.word || q.left.noun} / ${q.right.word || q.right.noun} has no at + why`); if (isRetiredPair(q, L)) continue; for (const x of [q.left, q.right]) { const w = namedOtherwise(L, x.theme + '/' + x.noun); if (w) f.push(`D9 ${L}: the live pair ${q.left.word || q.left.noun} / ${q.right.word || q.right.noun} holds ${x.theme}/${x.noun} — ${w.slice(0, 90)}`); const k = KITTEN[L] && KITTEN[L][x.theme + '/' + x.noun]; if (k && k.words.includes(x.word || x.noun)) f.push(`D11 ${L}: the live pair ${q.left.word || q.left.noun} / ${q.right.word || q.right.noun} shows ${x.theme}/${x.noun} — ${k.why}`); } if (q.pictureChanged && !(q.pictureChanged.at && q.pictureChanged.was && q.pictureChanged.why)) f.push(`D12 ${L}: the pair ${q.left.word || q.left.noun} / ${q.right.word || q.right.noun} changed its picture without at + was + why`); } return f; }   // the localized B&W theme markers (CLAUDE.md §20.5)
const ROMANCE = new Set(['es', 'it', 'pt']);
const VOWELS = /[aeiouyæøåäöüɐɛɔəɪʊʏœɑɒɶʉɨ]/;
/** the vowel pattern of an IPA rime: its vowels in order (nasal marks kept, glides j/w dropped) */
const vowels = (snd) => [...String(snd).normalize('NFD')].reduce((a, c) => { if (VOWELS.test(c)) a.push(c); else if (/[̃]/.test(c) && a.length) a[a.length - 1] += c; return a; }, []);
const vowelPattern = (snd) => vowels(snd).join('');
/** the rime with its LAST vowel left open: two rimes with one frame differ only in their last vowel (a near-rhyme) */
const nearFrame = (snd) => { const s = String(snd).normalize('NFD'); const m = /([aeiouyæøåäöüɐɛɔəɪʊʏœɑɒɶʉɨ]̃?)$/.exec(s); return m ? s.slice(0, m.index) + '*' : null; };
// the native review REVIEW-1.tsv (2026-11-30): the pictures it chose (locale|theme/noun), and its pairs outside the bank
const REVIEWED_PICS = new Set(['da|Things That Fly/goose', 'sv|Things That Fly/goose', 'no|Things That Fly/goose', 'no|spring/cloud', 'de|farm animals/rooster', 'nl|clothing/cardigan',
  'de|forest creatures/hedgehog', 'de|furniture/mirror', 'es|space/moon', 'es|furniture/crib', 'es|flowers/rose', 'es|spring/butterfly', 'fr|fruits/strawberry', 'fr|furniture/chair', 'pt|body parts/tooth', 'pt|around the house/comb']);
const REVIEWED_PAIRS = {
  'de|Igel/Spiegel': { rime: '-igel', sound: 'iːɡl̩', spellings: ['igel', 'iegel'] }, 'es|luna/cuna': { rime: '-una', sound: 'una' }, 'es|rosa/mariposa': { rime: '-osa', sound: 'osa' },
  'fr|fraise/chaise': { rime: '-aise', sound: 'ɛz' }, 'pt|dente/pente': { rime: '-ente', sound: 'ẽtʃi' },
};
// young animals a child names with a diminutive (read on the pictures: a kitten, a puppy, a duckling)
// pictures the native review found to read as another word in that locale: never on the list again
const REVIEW_REJECTED = new Set(['da|farm animals/goose', 'sv|farm animals/goose', 'no|farm animals/goose', 'de|birds 2/rooster', 'de|kitchen tools/sponge', 'nl|clothing/vest',
  'no|beach/cloud', 'pt|vegetables/cabbage', 'sv|summer/sand', 'sv|post office/package', 'fi|post office/package', 'fr|around the house/pan', 'es|4th of July/flag', 'es|around the house/rake']);
const YOUNG = new Set(['animals/cat', 'pets/cat', 'animals/dog', 'farm animals/duck', 'farm animals/chick', 'easter/chick']);
const DIMINUTIVE = { it: /(ino|ina)$/u, pt: /(inho|inha)$/u, es: /(ito|ita)$/u };
// left pictures that never share a page: the white goose and the white swan (a child calls the goose «svane», which rhymes
// with hane on the same page). This gate's record; the data must carry it as `conflicts` (D8) and no page may break it (R5)
// nl: the cardigan (vest) and the coat (jas) are both red button-up jackets; a child may call the cardigan «jas»/«jasje»,
// which rhymes with tas: nest/vest and tas/jas (left nouns nest, bag) never share a page
const CONFLICT_TRUTH = { da: [['goose', 'swan']], no: [['goose', 'swan']], nl: [['nest', 'bag']] };
// an instruction that speaks of ONE pair (the old strings)
const ONE_PAIR = { en: /the two pictures/i, de: /die beiden Bilder/i, es: /los dos dibujos/i, fr: /les deux images/i, it: /le due immagini/i, pt: /as duas figuras/i, nl: /de twee plaatjes/i, sv: /de två bilderna/i, da: /de to billeder/i, no: /de to bildene/i, fi: /kahden kuvan/i };
const vocabWord = (x, L) => { const e = entriesFor(x.theme, L).find((v) => v.noun === x.noun); return e ? e.singular.toLocaleLowerCase(L) : null; };

// ---------------------------------------------------------------- DATA
function checkData(native, bankOf, instructions) {
  const f = [];
  const { validateBank } = require('./verify-b3-rhyming-words.js');
  for (const L of LOCS) {
    if (instructions && ONE_PAIR[L].test(instructions[L] || '')) f.push(`D7 ${L}: the instruction «${instructions[L]}» speaks of one pair; the page has 4-5`);
    if (L === 'en') continue;
    const B = bankOf(L);
    const v = validateBank(B, L);
    if (v.fails.length) f.push(`D0 ${L}: the bank fails its own validator: ${v.fails.slice(0, 2).join(' | ')}`);
    const list = native.locales && native.locales[L] && native.locales[L].pairs;
    if (!Array.isArray(list) || !list.length) { f.push(`D1 ${L}: no native list`); continue; }
    const byId = new Map(B.classes.map((c) => [c.id, c]));
    const memberOf = (w) => { for (const c of B.classes) { const m = c.members.find((x) => x.word === w); if (m) return { c, m }; } return null; };
    const seenRime = new Map(), seenSound = new Map(), seenPat = new Map(), seenFrame = new Map(), seenWord = new Set(), seenKey = new Set(), seenPic = new Set();
    let dimin = null;
    for (const p of list) {
      const tag = `${L} ${p.left && p.left.word}/${p.right && p.right.word}`;
      let rimeId, sound;
      if (p.cls) {
        const c = byId.get(p.cls);
        if (!c) { f.push(`D2 ${tag}: class ${p.cls} is not in the bank`); continue; }
        rimeId = 'cls:' + c.id; sound = c.sound;
        for (const side of ['left', 'right']) {
          const x = p[side], m = c.members.find((y) => y.word === x.word);
          if (!m) { f.push(`D2 ${tag}: the ${side} word ${x.word} is not a member of class ${p.cls}`); continue; }
          const own = m.vocabKey === x.vocabKey && m.pic && m.pic.theme === x.theme && m.pic.noun === x.noun;
          if (!own && !REVIEWED_PICS.has(L + '|' + x.theme + '/' + x.noun)) f.push(`D2 ${tag}: ${x.word} on ${x.theme}/${x.noun}, a picture neither the bank nor the review opened`);
          if (!own && vocabWord(x, L) !== x.word.toLocaleLowerCase(L)) f.push(`D2 ${tag}: the picture ${x.theme}/${x.noun} is «${vocabWord(x, L)}» in the vocabulary, not ${x.word}`);
          if (own && !m.picOpened) f.push(`D4 ${tag}: ${x.word} was not opened by the bank`);
        }
        if (p.sound !== c.sound) f.push(`D2 ${tag}: the pair's sound ${p.sound} is not the class's ${c.sound}`);
      } else {
        const R = REVIEWED_PAIRS[L + '|' + p.left.word + '/' + p.right.word];
        if (!R) { f.push(`D2 ${tag}: a pair outside the bank that the review did not make`); continue; }
        if (p.rime !== R.rime || p.sound !== R.sound) f.push(`D2 ${tag}: rime/sound ${p.rime} /${p.sound}/ is not the review's ${R.rime} /${R.sound}/`);
        rimeId = 'rime:' + R.rime; sound = R.sound;
        for (const side of ['left', 'right']) {
          const x = p[side];
          if (!(R.spellings || [R.rime.slice(1)]).some((e) => x.word.toLocaleLowerCase(L).endsWith(e))) f.push(`D2 ${tag}: ${x.word} does not end in ${(R.spellings || [R.rime]).join(' or ')}`);
          if (vocabWord(x, L) !== x.word.toLocaleLowerCase(L)) f.push(`D2 ${tag}: the picture ${x.theme}/${x.noun} is «${vocabWord(x, L)}» in the vocabulary, not ${x.word}`);
          if (!REVIEWED_PICS.has(L + '|' + x.theme + '/' + x.noun)) f.push(`D4 ${tag}: ${x.theme}/${x.noun} was not opened by the review`);
          const mm = memberOf(x.word); if (mm && mm.c.sound !== R.sound) f.push(`D2 ${tag}: ${x.word} is in bank class ${mm.c.id} /${mm.c.sound}/, not /${R.sound}/`);
        }
      }
      if (seenRime.has(rimeId)) f.push(`D3 ${tag}: rime ${rimeId} twice (with ${seenRime.get(rimeId)})`); else seenRime.set(rimeId, tag);
      if (seenSound.has(sound)) f.push(`D3 ${tag}: the sound /${sound}/ is also the sound of ${seenSound.get(sound)}`); else seenSound.set(sound, tag);
      if (ROMANCE.has(L)) {
        const pat = vowelPattern(sound), fr = nearFrame(sound);
        if (seenPat.has(pat)) f.push(`D3 ${tag}: the vowel pattern ${pat} is also ${seenPat.get(pat)}'s (an assonance)`); else seenPat.set(pat, tag);
        if (fr && seenFrame.has(fr)) f.push(`D3 ${tag}: /${sound}/ differs from ${seenFrame.get(fr)} only in its last vowel (a near-rhyme)`); else if (fr) seenFrame.set(fr, tag);
        if (DIMINUTIVE[L] && DIMINUTIVE[L].test(p.left.word.toLocaleLowerCase(L)) && DIMINUTIVE[L].test(p.right.word.toLocaleLowerCase(L))) dimin = tag;
      }
      for (const side of ['left', 'right']) {
        const x = p[side];
        if (BW.test(x.theme)) f.push(`D4 ${tag}: ${x.word} is a B&W picture (${x.theme})`);
        if (REVIEW_REJECTED.has(L + '|' + x.theme + '/' + x.noun)) f.push(`D4 ${tag}: ${x.word} on ${x.theme}/${x.noun}, a picture the native review found to read as another word`);
        if (refusedPicture(x.theme, x.noun)) f.push(`D4 ${tag}: ${x.word} is a refused picture (${x.theme}/${x.noun})`);
        let file = null; try { file = url.fileURLToPath(resolve.fileUri(x.theme, x.noun)); } catch (e) {}
        if (!file || !fs.existsSync(file)) f.push(`D4 ${tag}: ${x.word} has no picture file (${x.theme}/${x.noun})`);
        if (seenWord.has(x.word)) f.push(`D5 ${tag}: the word ${x.word} twice`); seenWord.add(x.word);
        if (seenKey.has(x.vocabKey)) f.push(`D5 ${tag}: the key ${x.vocabKey} twice`); seenKey.add(x.vocabKey);
        if (seenPic.has(x.theme + '/' + x.noun)) f.push(`D5 ${tag}: the picture ${x.theme}/${x.noun} twice`); seenPic.add(x.theme + '/' + x.noun);
      }
    }
    if (dimin) for (const p of list) for (const x of [p.left, p.right]) if (YOUNG.has(x.theme + '/' + x.noun)) f.push(`D6 ${L}: ${x.word} (${x.theme}/${x.noun}) is drawn young (a diminutive) beside the diminutive pair ${dimin}`);
    for (const c of CONFLICT_TRUTH[L] || []) if (!(native.locales[L].conflicts || []).some((x) => x.join('|') === c.join('|'))) f.push(`D8 ${L}: the list does not carry the conflict ${c.join('/')}`);
    f.push(...namedFaults(list, L));
    const ln = list.map((p) => p.left.noun);
    if (new Set(ln).size !== ln.length) f.push(`D5 ${L}: a left picture noun twice (the page keys on it)`);
  }
  return f;
}
function instructionsOnDisk() {
  const o = {};
  for (const L of LOCS) o[L] = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.' + L + '.json'), 'utf8'))['K-232'].instruction;
  return o;
}

// ---------------------------------------------------------------- PAGES
function freshType(native, typeSrc) {
  for (const k of Object.keys(require.cache)) if (k === NATIVE_F || k === TYPE_F || k === FACTORY) delete require.cache[k];
  const data = require(NATIVE_F);
  if (native) { for (const k of Object.keys(data)) delete data[k]; Object.assign(data, JSON.parse(JSON.stringify(native))); }
  if (typeSrc) {
    const m = new Module(TYPE_F, module);
    m.filename = TYPE_F; m.paths = Module._nodeModulePaths(path.dirname(TYPE_F));
    m._compile(typeSrc, TYPE_F); m.loaded = true; require.cache[TYPE_F] = m;
  }
  return require(TYPE_F);
}
// each match item: its key attribute, then (after a key number, if any) its picture — the first img after the attribute
const attrs = (html, name) => [...html.matchAll(new RegExp(' ' + name + '="([^"]+)"[^>]*>[\\s\\S]*?<img class="ws-icon" src="([^"]+)"', 'g'))].map((m) => ({ key: m[1], src: decodeURIComponent(m[2]) }));
const srcOf = (x) => decodeURIComponent(resolve.fileUri(x.theme, x.noun));

async function checkPages(native, typeSrc, seeds) {
  const type = freshType(native, typeSrc);
  const truthNative = native || JSON.parse(fs.readFileSync(NATIVE_F, 'utf8'));
  const truthEn = JSON.parse(fs.readFileSync(EN_F, 'utf8')).pairs;
  const need = { 1: 4, 2: 5, 3: 5 };
  const f = [];
  let pages = 0;
  for (const L of LOCS) {
    const list = L === 'en' ? truthEn : ((truthNative.locales || {})[L] || {}).pairs;
    for (const lv of [1, 2, 3]) for (let s = 1; s <= seeds; s++) for (const mode of ['print', 'key', 'screen']) {
      const ctx = { rng: makeRng('k232|' + L + '|' + lv + '|' + s), variant: 1, ...(mode === 'key' ? { answerKey: true } : mode === 'screen' ? { screen: true } : {}) };
      let r;
      try { r = await type.build({ theme: null, difficulty: lv, locale: L, unit: null }, ctx); }
      catch (e) {
        if (!list || !list.length) continue;                       // R0: no list → refused, as it must be
        if (list.length < need[lv]) continue;                       // R2: a short list → refused, as it must be
        f.push(`R2 ${L} L${lv} #${s}: no page (${e.message})`); continue;
      }
      pages++;
      if (!list || !list.length) { f.push(`R0 ${L} L${lv} #${s}: a page was built with no native list (${(r.meta.pairs || []).slice(0, 2).join(' ')})`); continue; }
      const left = attrs(r.bodyHtml, 'data-sci-left'), right = attrs(r.bodyHtml, 'data-sci-right');
      if (left.length !== need[lv]) f.push(`R2 ${L} L${lv} #${s} ${mode}: ${left.length} pairs, the level asks for ${need[lv]}`);
      if (right.length !== left.length) f.push(`R1 ${L} L${lv} #${s} ${mode}: ${left.length} left, ${right.length} right`);
      const byLeft = new Map(list.map((p) => [p.left.noun, p]));
      left.forEach((x, i) => {
        const p = byLeft.get(x.key);
        if (!p || srcOf(p.left) !== x.src) f.push(`R1 ${L} L${lv} #${s} ${mode}: left ${i + 1} (${x.key}) is no left picture of the ${L} list`);
      });
      right.forEach((x, i) => { const p = byLeft.get(x.key); if (!p || srcOf(p.right) !== x.src) f.push(`R1 ${L} L${lv} #${s} ${mode}: right ${i + 1} is not the partner it is keyed to (${x.key})`); });
      const lk = left.map((x) => x.key), rk = right.map((x) => x.key);
      if ([...lk].sort().join() !== [...rk].sort().join()) f.push(`R1 ${L} L${lv} #${s} ${mode}: the right column is not the left column's partners`);
      if (lk.length > 1 && lk.some((k, i) => rk[i] === k)) f.push(`R3 ${L} L${lv} #${s} ${mode}: a partner sits straight across`);
      for (const c of CONFLICT_TRUTH[L] || []) if (c.every((n) => lk.includes(n))) f.push(`R5 ${L} L${lv} #${s} ${mode}: ${c.join(' and ')} share the page`);
      for (const q of list) if (isRetiredPair(q, L) && lk.includes(q.left.noun)) f.push(`R6 ${L} L${lv} #${s} ${mode}: the retired pair ${q.left.word || q.left.noun} / ${q.right.word || q.right.noun} is on the page`);
    }
  }
  // R4: en is the factory on rhyming-pairs.json, byte for byte
  if (!typeSrc && !native) {
    const { makeSciencePairMatch } = require(FACTORY);
    const ref = makeSciencePairMatch({ id: 'K-232', slug: 'rhyming-pairs', gradeBand: 'K', exerciseType: 'phonological-awareness', data: JSON.parse(fs.readFileSync(EN_F, 'utf8')), i18n: type.i18n });
    for (const lv of [1, 2, 3]) for (let s = 1; s <= seeds; s++) {
      const a = await type.build({ theme: null, difficulty: lv, locale: 'en', unit: null }, { rng: makeRng('k232en|' + lv + '|' + s), variant: 1 });
      const b = await ref.build({ theme: null, difficulty: lv, locale: 'en', unit: null }, { rng: makeRng('k232en|' + lv + '|' + s), variant: 1 });
      if (a.bodyHtml !== b.bodyHtml) { f.push(`R4 en L${lv} #${s}: the English page differs from rhyming-pairs.json's`); break; }
    }
  }
  return { f, pages };
}

// ---------------------------------------------------------------- run
(async () => {
  const real = JSON.parse(fs.readFileSync(NATIVE_F, 'utf8'));
  const instr = instructionsOnDisk();
  const typeEn = require(TYPE_F).i18n.en.instruction;
  const bankOf = (L) => bank('rhyming-words', L);
  const out = [];
  const d0 = checkData(real, bankOf, instr);
  d0.push(...namedFaults(JSON.parse(fs.readFileSync(EN_F, 'utf8')).pairs, 'en'));
  if (typeEn !== instr.en) d0.push(`D7 en: the spec's i18n.en instruction «${typeEn}» is not strings.en.json's «${instr.en}»`);
  const p0 = await checkPages(null, null, SEEDS);
  out.push(`REAL DATA: ${d0.length} data failures, ${p0.f.length} page failures over ${p0.pages} pages`);
  d0.concat(p0.f).slice(0, 30).forEach((x) => out.push('  ' + x));
  let bad = d0.length + p0.f.length;
  const clone = () => JSON.parse(JSON.stringify(real));
  const pairOf = (L, a, b) => { for (const c of bankOf(L).classes) { const A = c.members.find((m) => m.word === a), Bm = c.members.find((m) => m.word === b); if (A && Bm) return { cls: c.id, sound: c.sound, left: { theme: A.pic.theme, noun: A.pic.noun, vocabKey: A.vocabKey, word: A.word }, right: { theme: Bm.pic.theme, noun: Bm.pic.noun, vocabKey: Bm.vocabKey, word: Bm.word } }; } return null; };
  const memberAny = (L, w) => { for (const c of bankOf(L).classes) { const m = c.members.find((x) => x.word === w); if (m) return { c, m }; } return null; };
  const typeSrc = fs.readFileSync(TYPE_F, 'utf8');
  const poisons = [
    ['P1', /^D2 de .*Schuh is not a member of class aus/, () => { const n = clone(); const p = n.locales.de.pairs.find((x) => x.cls === 'aus'); const s = memberAny('de', 'Schuh').m; p.right = { theme: s.pic.theme, noun: s.pic.noun, vocabKey: s.vocabKey, word: s.word }; return { data: n }; }],
    ['P2', /^D3 de .*rime cls:\w+ twice/, () => { const n = clone(); n.locales.de.pairs.push(JSON.parse(JSON.stringify(n.locales.de.pairs[0]))); return { data: n }; }],
    ['P3', /^D3 de .*is also the sound of/, () => { const B = bankOf('de'); const a = B.classes.find((c) => c.id === 'ase'), b = B.classes.find((c) => c.id === 'ahn'); const keep = a.sound; a.sound = b.sound; const n = clone(); n.locales.de.pairs.find((x) => x.cls === 'ase').sound = b.sound; return { data: n, undo: () => { a.sound = keep; } }; }],
    ['P4', /^D3 es .*vowel pattern/, () => { const n = clone(); n.locales.es.pairs.push(pairOf('es', 'corbata', 'lata')); return { data: n }; }],
    ['P5', /^D4 sv .*refused picture/, () => { const n = clone(); n.locales.sv.pairs.push(pairOf('sv', 'sol', 'stol')); return { data: n }; }],
    ['P6', /^D4 fr .*B&W picture/, () => { const n = clone(); n.locales.fr.pairs[0].left.theme = 'animals bw'; return { data: n }; }],
    ['P7', /^D2 de .* is not a member of class/, () => { const n = clone(); n.locales.de.pairs = JSON.parse(fs.readFileSync(EN_F, 'utf8')).pairs.map((p) => ({ cls: 'at', sound: 'æt', left: { ...p.left, vocabKey: p.left.noun, word: p.left.noun }, right: { ...p.right, vocabKey: p.right.noun, word: p.right.noun } })); return { data: n }; }],
    ['P8', /^R0 da /, () => { const n = clone(); delete n.locales.da; return { data: n, typeSrc: typeSrc.replace("if (L === 'en') return EN;", "if (L === 'en' || !(NATIVE.locales && NATIVE.locales[L])) return EN;").replace("if (L !== 'en') {", "if (L !== 'en' && NATIVE.locales[L]) {") }; }],
    ['P9', /^R2 nl L\d .*pairs, the level asks for/, () => { const n = clone(); n.locales.nl.pairs = n.locales.nl.pairs.slice(0, 3); return { data: n, typeSrc: typeSrc.replace('if (have < need)', 'if (false && have < need)') }; }],
    ['P10', /^D3 es .*only in its last vowel/, () => { const n = clone(); n.locales.es.pairs.splice(2, 1, pairOf('es', 'pera', 'bandera')); return { data: n }; }],
    ['P11', /^D6 it: gatto .*diminutive pair/, () => { const n = clone(); n.locales.it.pairs.push(pairOf('it', 'pinguino', 'delfino')); return { data: n }; }],
    ['P12', /^D4 da .*gås on farm animals\/goose, a picture the native review found/, () => { const n = clone(); const g = n.locales.da.pairs.find((x) => x.left.word === 'gås'); g.left.theme = 'farm animals'; return { data: n }; }],
    ['P13', /^D2 fr fraise\/chaise: the picture around the house\/pan is «poêle»/, () => { const n = clone(); const p = n.locales.fr.pairs.find((x) => x.left.word === 'fraise'); p.left = { ...p.left, theme: 'around the house', noun: 'pan' }; return { data: n }; }],
    ['P15', /^D8 da: the list does not carry the conflict goose\/swan/, () => { const n = clone(); delete n.locales.da.conflicts; return { data: n }; }],
    ['P16', /^R5 no .*goose and swan share the page/, () => { const n = clone(); delete n.locales.no.conflicts; return { data: n, seeds: 20 }; }],
    ['P17', /^D8 nl: the list does not carry the conflict nest\/bag/, () => { const n = clone(); delete n.locales.nl.conflicts; return { data: n }; }],
    ['P18', /^R5 nl .*nest and bag share the page/, () => { const n = clone(); delete n.locales.nl.conflicts; for (const q of n.locales.nl.pairs) if (q.left.noun === 'nest' || q.right.noun === 'nest') { delete q.retired; delete q.at; delete q.why; } return { data: n, seeds: 20 }; }],   // (REVIEW-5 retired nest/vest: the poison brings it back so the conflict can show)
    ['P19', /^D9 it: the live pair cane \/ pane/, () => { const n = clone(); const q = n.locales.it.pairs.find((x) => x.left.word === 'cane' || x.right.word === 'cane'); delete q.retired; delete q.at; delete q.why; return { data: n }; }],
    ['P21', /^R6 it .*the retired pair/, () => { const t = fs.readFileSync(TYPE_F, 'utf8'); const bad = t.replace('_byLoc[L] = makeSciencePairMatch({ ...CFG, data: d, badPage });', '_byLoc[L] = makeSciencePairMatch({ ...CFG, data: { ...d, pairs: d.pairs.map((q) => ({ ...q, retired: undefined })) }, badPage });'); if (bad === t) throw new Error('P21 needle gone'); return { data: clone(), typeSrc: bad, seeds: 30 }; }],
    ['P14', /^D7 de: the instruction «Verbinde die beiden Bilder, die sich reimen\.»/, () => ({ data: clone(), instr: { ...instr, de: 'Verbinde die beiden Bilder, die sich reimen.' } })],
  ];
  for (const [id, want, make] of poisons) {
    const m = make();
    const df = checkData(m.data, bankOf, m.instr || instr);
    const pf = m.instr ? [] : (await checkPages(m.data, m.typeSrc || null, m.seeds || 3)).f;
    if (m.undo) m.undo();
    const all = df.concat(pf);
    const hit = all.some((x) => want.test(x));
    if (!all.length) { bad++; out.push(`${id}: SILENT (no failure)`); } else if (!hit) { bad++; out.push(`${id}: WRONG REASON: ${all[0]}`); } else out.push(`${id}: killed (${all.find((x) => want.test(x)).slice(0, 110)})`);
  }
  // must-pass: correct additions are accepted
  { const n = clone(); n.locales.de.pairs.push(pairOf('de', 'Rose', 'Dose')); const all = checkData(n, bankOf, instr).concat((await checkPages(n, null, 3)).f); if (all.length) { bad++; out.push('PASS1: a correct extra pair (Rose/Dose) was REJECTED: ' + all[0]); } else out.push('PASS1: a correct extra pair (de Rose/Dose) passes'); }
  // P20 (en): dog/frog un-retired in a copy of rhyming-pairs.json → D9
  { const e = JSON.parse(fs.readFileSync(EN_F, 'utf8')); const q = e.pairs.find((x) => x.left.noun === 'dog'); delete q.retired; delete q.at; delete q.why; const hit = namedFaults(e.pairs, 'en').some((x) => /^D9 en: the live pair dog \/ frog/.test(x)); if (!hit) { bad++; out.push('P20: SILENT (en dog/frog un-retired passed)'); } else out.push('P20: killed (en dog/frog un-retired → D9)'); }
  // P22 / P23 (en, REVIEW-4-SIBLINGS): cat–hat back on the kitten → D11; the picture change without why → D12
  { const e = JSON.parse(fs.readFileSync(EN_F, 'utf8')); const q = e.pairs.find((x) => x.left.noun === 'cat' || x.right.noun === 'cat'); const c = q.left.noun === 'cat' ? q.left : q.right; const was = c.theme; c.theme = 'animals'; const hit = namedFaults(e.pairs, 'en').some((x) => /^D11 en: the live pair cat \/ hat shows animals\/cat/.test(x)); if (!hit || was !== 'farm animals') { bad++; out.push('P22: SILENT (cat–hat on the kitten passed, or the real pair is not on farm animals/cat: ' + was + ')'); } else out.push('P22: killed (cat–hat on animals/cat → D11)'); }
  { const e = JSON.parse(fs.readFileSync(EN_F, 'utf8')); const q = e.pairs.find((x) => x.pictureChanged); if (q) delete q.pictureChanged.why; const hit = q && namedFaults(e.pairs, 'en').some((x) => /^D12 en: the pair cat \/ hat changed its picture/.test(x)); if (!hit) { bad++; out.push('P23: SILENT (a picture change without why passed)'); } else out.push('P23: killed (pictureChanged without why → D12)'); }
  { const n = clone(); n.locales.it.pairs = n.locales.it.pairs.filter((p) => !['gatto', 'cane'].includes(p.left.word)); n.locales.it.pairs.push(pairOf('it', 'pinguino', 'delfino')); const all = checkData(n, bankOf, instr); if (all.length) { bad++; out.push('PASS2: a diminutive pair with no young animal was REJECTED: ' + all[0]); } else out.push('PASS2: it pinguino/delfino with no kitten or puppy on the list passes'); }
  { const all = checkData(real, bankOf, instr).filter((x) => /^D7/.test(x)); if (all.length) { bad++; out.push('PASS3: ' + all[0]); } else out.push('PASS3: the new instructions pass in all 11 locales'); }
  freshType(real, null);
  console.log(out.join('\n'));
  console.log(bad ? `FAIL (${bad})` : `PASS — ${p0.pages} pages, ${LOCS.length} locales, ${poisons.length}/${poisons.length} poisons killed, 3/3 must-pass`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
