/**
 * K-317 — Letter of the Week (nt20-C; `letter-of-the-week`, K, RF.K.1.d +
 * RF.K.3.a + L.K.1.a). Design: docs/worksheet-gen/b3-designs/K-317-letter-of-the-week.md §2/§5.
 *
 * One letter owns the page, three zones a non-reader follows top to bottom:
 *   1  letterCard "Mm" + a capital lane and a small lane (model, dashed reps,
 *      one empty slot — strokeLetterLane);
 *   2  the HUNT: 8 picture cards, 4 whose name BEGINS with the letter + 4 foils,
 *      shuffled; the child circles the four (no caption, no word printed);
 *   3  two write rows: one solid model on a school-line trio, the rest empty
 *      (strokeWordLane stack:true reps:1 — K-284's caption trick).
 * No word is printed anywhere, so the answer is never on the page; the ground
 * truth is the data-lcs-* stamps and verify() re-derives every hit from them.
 *
 * THEMELESS (README ruling): the page draws from a cross-theme per-letter pool
 * in data/b3/letter-of-the-week.js (panel-opened pictures pinned per item);
 * the LETTER is the unit axis (lib/unit-axis.js): `build()` renders
 * `unit || bank.exemplar`, a wave fans letters with unitsPerType/unitOverrides.
 *
 * Difficulty is a CONFIG, guards key on the resolved config (never the level):
 *   hunt.n / hunt.hits / hunt.foilPolicy ('any' = any foil, 'avoid' = foils
 *   beginning with a confusable `avoid` letter, 'pair-noninitial' = two foils
 *   beginning with the `pair` letter + one word carrying L NON-initially + one
 *   other) / hunt.hitPos ('initial' base; 'noninitial'|'any' are the face-2
 *   knobs the base already carries, stamped as data-lcs-scope; with
 *   hunt.minMedial the page carries at least that many MEDIAL hits, stamped
 *   data-lcs-min-medial) / trace.* / write.* px sizes. A pool that cannot fill
 *   the config THROWS (refusal).
 *
 * FACE KNOBS (nt20-C Phase 2, design §3; each ADDITIVE — absent on the base,
 * so the base's output stays byte-identical; stamped data-lcs-face only when
 * declared; every face keeps zone 1):
 *   trace.lanes:'upper'      the SLIM zone 1 (letterCard 110 + ONE capital lane)
 *   write:null               no write rows (faces 3 / 4 / 6)
 *   positions:{cards, cols, split:[b,m,e], cardW, cardH, iconPx, boxPx, glyphH,
 *              laneH, mode?}  face 3 — WHERE is the letter: positionCard × cards,
 *              split beginning/middle/end, letter ONCE per word; mode
 *              'letter'|'syllable' (default = the bank's positionMode), the word
 *              printed as a stroke model iff the bank says showWordInPositions
 *   wordHunt:{rows, capsRows, maxLetters, occ:[min,max], minTotal, iconPx, laneW,
 *             laneH, glyphH, boxPx, gap}  face 4 — circle the letter INSIDE
 *             printed picture words (stroke glyphs, never <text>) and count
 *             it; capsRows rows in block capitals; total >= minTotal
 *   pair:{cards, cols, split:[a,b], cardW, cardH, iconPx, chipPx}  face 6 —
 *             a | b letterChips under each picture, a = L, b = block.pair;
 *             the pair-side pictures are the block's pair-initial foils
 *   unit:{huntPos:'any'|'initial', foilPolicy:'components'|'any'}  face 5 —
 *             the two-letter UNIT (bank.units) is the page's target: hit iff
 *             graphemes include the unit as ONE grapheme; foils carry no unit
 *             substring ('components' = every component letter separately)
 */
'use strict';
const { strokeLetterLane, strokeWordLane } = require('../../primitives/trace-path.js');
const { bank: loadBank, nfdBase } = require('../../lib/b3-common.js');
const { fileUri, traceable } = require('../../lib/b2-common.js');
const { answerBox } = require('../../templates/components.js');
const { letterCard, huntCard, positionCard, letterChips } = require('../../templates/components-b3.js');
const { alphabets } = require('../../data/literacy/letter-knowledge.json');
const letterStrokes = require('../../data/tracing/letter-strokes.js');

const BANK = 'letter-of-the-week';

/* ---------------------------------------------------------------- Level Set (2026-09-28)
 * The whole alphabet: data/b3/letter-of-the-week-levelset.json carries the native panels' NEW letter blocks
 * (tools/level-set/import-lotw-panels.js) + the pair-page title template. New copies read the published block
 * merged with them; the published pages (level 2, copy 1) never do. */
let LS_CACHE;
function levelSetData() {
  if (LS_CACHE !== undefined) return LS_CACHE;
  // through the platform layer: the maker bundle reads the same file from its data folder (fs is Node-only)
  const platform = require('../../lib/platform/index.js');
  const f = require('path').join(__dirname, '..', '..', 'data', 'b3', 'letter-of-the-week-levelset.json');
  LS_CACHE = platform.exists(f) ? platform.readJson(f) : null;
  return LS_CACHE;
}
// live fix round 4 (2026-11-30, lib/ask-guard.js): while a page is drawn again without the drawings a child names
// otherwise, every letter and unit block leaves them out (the items to find and the foils)
function askBank(bank, loc) {
  const B2 = require('../../lib/b2-common.js');
  if (!B2.askOffOn(loc)) return bank;
  const A = require('../../lib/picture-rules-r4.js').askPics(loc);
  const ok = (x) => !(x && x.theme && (A[x.theme + '/' + x.noun] || B2.picExcluded(x.theme, x.noun, loc)));   // (round 7: + the look-alikes of the redraw)
  const blk = (b) => ({ ...b, ...(b.items ? { items: b.items.filter(ok) } : {}), ...(b.foils ? { foils: b.foils.filter(ok) } : {}) });
  // live fix round 7 (2026-12-01, in place first): in this redraw a block may run short of pictures; it takes, after its own, the
  // words of the bank's OTHER blocks that BEGIN with its letter, heard there (data/literacy/unheard-letters.json, _silentStart),
  // each with its own picture and graphemes — and a pair block the same for the pair letter's foils (askBank spare)
  const level = bank.level === 'sound' ? 'sound' : 'letter';
  const firstOf = (x) => (level === 'sound' ? x.graphemes[0] : [...x.word.toLocaleLowerCase()][0]);
  const U7 = unheardMap(), silent = new RegExp(((U7._silentStart || {})[loc]) || '^$', 'u');
  // (sound fix 2026-12-16: a spare that begins with the letter but not its sound stays in the list — the draw is kept byte for
  // byte — and is swapped off the page after the draw by deaf(), like every word of the block)
  const heardAt0 = (x, L) => firstOf(x) === L && !silent.test(x.word.toLocaleLowerCase()) && !['all', 'initial'].includes((((U7[loc] || {})[L]) || {})[x.word]);
  const all = [];
  for (const b of bank.letters || []) for (const x of [...(b.items || []), ...(b.foils || [])]) if (x && x.word && Array.isArray(x.graphemes) && ok(x) && !all.some((y) => y.word === x.word)) all.push(x);
  const blk7 = (b) => {
    const b2 = blk(b);
    if (!b2.L || !b2.items) return b2;
    const have = new Set([...(b2.items || []), ...(b2.foils || [])].map((x) => x.word));
    const sp = all.filter((x) => !have.has(x.word) && heardAt0(x, b2.L));
    const spF = b2.pair && b2.foils ? all.filter((x) => !have.has(x.word) && heardAt0(x, b2.pair) && ![...x.word.toLocaleLowerCase()].includes(b2.L)) : [];
    return { ...b2, items: b2.items.concat(sp), ...(b2.foils ? { foils: b2.foils.concat(spF) } : {}) };
  };
  return { ...bank, letters: (bank.letters || []).map(blk7), ...(bank.units ? { units: bank.units.map(blk) } : {}) };
}
// live fix round 7 (2026-12-01, REVIEW-7 #12 fr «loup» on «le p caché dans le mot», #42 en «pie, tie, blue» on «Where is the
// E?»): a word in which the child does not HEAR the page's letter where the page looks for it (data/literacy/unheard-letters.json,
// judged word by word in every language) never stands as a word that has the letter there. It is swapped off the page AFTER the
// draw for the first word of its own list the same rule takes (no rng), so a page that drew none keeps its draw byte for byte.
// The faces that PRINT the word and ask the child to READ it (K-327 everywhere, fr K-326 «Lis le mot») keep it.
let _unheardMap = null, _uLoc = 'en', _uRead = false, _uBank = null;   // set per build by _buildWith (build() is synchronous)
function unheardMap() {
  if (_unheardMap) return _unheardMap;
  const platform = require('../../lib/platform/index.js');
  const f = require('path').join(__dirname, '..', '..', 'data', 'literacy', 'unheard-letters.json');
  return (_unheardMap = platform.exists(f) ? platform.readJson(f) : {});
}
/** the letter L is not heard in item's word where the page looks: at the start ('initial') or inside ('inner') */
function deafListed(item, L, where) {
  if (_uRead || !item || !item.word) return false;
  // fi (2026-12-24): nk and ng are the sound [ŋ] (äng-äänne): sänky, penkki, enkeli hold no n-sound a child hears; for N, K and G
  // such a word stands only where it begins with the letter itself (two words joined, sateen + kaari, keep their n)
  if (_uLoc === 'fi' && 'nkg'.includes(L) && /n[kg]/i.test(item.word) && !/^(sateenkaari|kanankoipi|riikinkukko|sudenkorento|kaivinkone)$/i.test(item.word) && !beginsWithLetter(item, L)) return true;
  const m = ((unheardMap()[_uLoc] || {})[L] || {})[item.word];
  return m === 'all' || (m === 'initial' && where === 'initial');
}
// (sound fix 2026-12-16) the letter-initial FOILS of K-325 L3 ("the sound in the middle, not at the start") keep the round-7
// list only (deafListed): a word like «ear» there is no wrong answer — it has no e sound in the middle either
function deaf(item, L, where) {
  if (_uRead || !item || !item.word) return false;
  if (deafListed(item, L, where)) return true;
  // (sound fix 2026-12-16, lib/first-sound.js) a word that BEGINS with the letter but not with its sound — en arm / owl /
  // oven on A / O, fr short on S, a pair page's oil on «A or O?» — is no word for that letter's start (en de es fr it)
  return where === 'initial' && beginsWithLetter(item, L) && FS.wrongStart(item.word, L, _uLoc) === true;
}
const FS = require('../../lib/first-sound.js');
const beginsWithLetter = (item, L) => (Array.isArray(item.graphemes) && item.graphemes[0] === L) || fold(item.word).startsWith(L);
/**
 * (sound fix 2026-12-16) a foil that a child who JUDGES BY SOUND would also circle: on a page that asks for the start
 * (hitPos initial / any), a foil that begins with the letter's sound (en car on K, fr eau on O); on a page that asks for the
 * middle or the end (K-325), a foil that carries the letter's sound there spelled another way (en fox on K, es pez on S,
 * de Hund on T). Swapped after the draw like round 7 (pickFoils), so a page that drew none keeps its draw byte for byte.
 */
function soundFoil(item, L, hitPos) {
  if (_uRead || !item || !item.word) return false;
  const pos = hitPos || 'initial';
  if (_uLoc === 'nl' && L === 'g' && item.word === 'kruis') return true;   // (review 2026-12-23) the wooden cross on its mound is a « graf » to a child
  if ((pos === 'initial' || pos === 'any') && FS.soundsLike(item.word, L, _uLoc)) return true;
  return pos !== 'initial' && FS.carriesSound(item.word, L, _uLoc);
}
/** a hit: heard at the start (an initial hit, or an 'any' hit that begins with the letter), else inside */
const deafHit = (item, L, hitPos) => deaf(item, L, hitPos === 'initial' || (hitPos === 'any' && (item.graphemes || [])[0] === L) ? 'initial' : 'inner')
  || (hitPos === 'medial' && misheardAt(item, L, 1)) || (hitPos === 'final' && misheardAt(item, L, 2));   // round 10b: heard there (heardPos below)
// live fix round 10b (2026-12-06, REVIEW-10B: en «knife» f keyed middle, no «blad» a keyed middle, pt «urso» u keyed at the
// start, pt foils «vaso», «oval» on «termina com o som de U»): where the child HEARS the letter can differ from where it is
// written. (1) heard last: the letter is followed only by a silent letter (en a consonant before a final silent e; da/no a
// letter before a final letter unheard-letters.json marks 'all' for that word, «blad») — so it is heard at the END, not in the
// middle. (2) heard again: pt final unstressed -o/-os/-l is said [u]/[w], -e/-es [i] — the sound of u / i heard at the end of
// a word that does not write it there. A position card is keyed only where the letter is heard and nowhere else; a foil never
// carries the page's sound. Swapped after the draw like round 7, so a page that drew none keeps its draw byte for byte.
const VOWELS = 'aeiouyæøåäö';
function heardPos(item, L) {
  if (_uRead || !item || !item.word || !Array.isArray(item.graphemes)) return null;
  const g = item.graphemes, at = g.indexOf(L), n = g.length;
  if (at < 0) return null;
  let pos = at === 0 ? 0 : at === n - 1 ? 2 : 1;
  if (at === n - 2 && n >= 3) {
    const last = g[n - 1];
    if (_uLoc === 'en' && last === 'e' && !VOWELS.includes(L)) pos = 2;
    if ((_uLoc === 'da' || _uLoc === 'no') && ((unheardMap()[_uLoc] || {})[last] || {})[item.word] === 'all') pos = 2;
  }
  const out = new Set([pos]);
  for (const q of alsoHeard(item, L)) out.add(q);
  return out;
}
/** the positions (2 = end) where L's SOUND is heard in a word that does not write L there (pt final -o/-l → u, -e → i) */
function alsoHeard(item, L) {
  if (_uRead || !item || !item.word) return [];
  if ((((unheardMap()._carries || {})[_uLoc] || {})[L] || []).includes(item.word)) return [1];   // da «grankogle» carries ng
  if (_uLoc === 'en' && L === 's' && /x/.test(String(item.word).toLowerCase()) && !String(item.word).toLowerCase().startsWith('x')) return [1];   // x is said k+s: saxophone (REVIEW-10F)
  if (_uLoc !== 'pt') return [];
  const w = String(item.word).toLocaleLowerCase('pt');
  if (L === 'u' && !w.endsWith('u') && /(o|os|l)$/.test(w)) return [2];
  if (L === 'i') { const q = []; if (!w.startsWith('i') && /^e[sx]/.test(w)) q.push(0); if (!w.endsWith('i') && /(e|es)$/.test(w)) q.push(2); return q; }   // re-check: pt «esponja», «escadas» begin [is]
  return [];
}
/** a position card keyed at p: the letter is heard at p and nowhere else */
const misheardAt = (item, L, p) => { const h = heardPos(item, L); return !!h && (h.size !== 1 || !h.has(p)); };
/** a foil that carries the page's sound where the word does not write the letter */
const foilSounds = (item, L) => alsoHeard(item, L).length > 0;
const swapFoils = (list, pool, L, used) => swapDeaf(list, pool, () => true, (x) => foilSounds(x, L), used);
/** in place first: the judged spare words of letter L (another block of the same bank, data _spare) — only when the page's own run out */
function spareFor(L) {
  const words = (((unheardMap()._spare || {})[_uLoc] || {})[L]) || [];
  if ((!words.length && !(((unheardMap()._spareItems || {})[_uLoc] || {})[L])) || !_uBank) return [];
  const out = [];
  for (const w of words) for (const b of _uBank.letters || []) { const it = (b.items || []).find((i) => i.word === w && Array.isArray(i.graphemes)); if (it) { out.push(it); break; } }
  // round 10b: judged spare words that sit in no block of the bank (data _spareItems: full items, picture + graphemes)
  for (const it of (((unheardMap()._spareItems || {})[_uLoc] || {})[L]) || []) if (!out.some((x) => x.word === it.word)) out.push(it);
  return out;
}
/** the words in which the letter is not heard → the first word of pool (its own order) that passes ok, is heard, is not on the page */
function swapDeaf(list, pool, ok, isDeaf, used) {
  return list.map((x) => {
    if (!isDeaf(x)) return x;
    const r = pool.find((y) => !isDeaf(y) && ok(y) && !used.has(y.word));
    if (!r) throw new Error(`K-317: no word left in which the letter is heard, to replace "${x.word}" (refuse)`);
    used.add(r.word);
    return r;
  });
}
function mergedBank(loc) {
  const b = loadBank(BANK, loc);
  const x = (levelSetData() || {})[loc];
  if (!x || !Array.isArray(x.letters)) return b;
  const have = new Set(b.letters.map((l) => l.L));
  // pubDrop: words in a PUBLISHED letter block that do not carry that letter's sound (native panels, Level Set
  // 2026-09-28 — no: kirke/geit/hund…; da: rare words). New copies leave them out; the published page is untouched.
  const drop = x.pubDrop || {};
  const pub = b.letters.map((l) => (drop[l.L] ? { ...l, items: l.items.filter((i) => !drop[l.L].includes(i.word)) } : l));
  return { ...b, own: OWN_LETTERS[loc] || '', letters: [...pub, ...x.letters.filter((l) => !have.has(l.L))] };
}
/**
 * Letters that are letters of their OWN in a locale's alphabet (de Bär has no a; sv/fi båt/bär no a; es ñ ≠ n).
 * Level Set 2026-09-28: the old fold (nfdBase) stripped every mark, so an ä page could take a wrong picture WITH ä and
 * an a page counted Bär. New copies (mergedBank) fold with this list; the published bank carries none → old fold, byte-identical.
 */
const { OWN_LETTERS } = require('../../lib/b3-common.js');
let _own = '';   // set per build from the bank (build() is synchronous)
function fold(str) {
  if (!_own) return nfdBase(str);
  return [...String(str).normalize('NFC').toLowerCase()].map((c) => (_own.includes(c) ? c : c.normalize('NFD').replace(/[̀-ͯ]/g, ''))).join('');
}
/** hit iff the letter is the FINAL grapheme and occurs nowhere else / only strictly inside the word. */
function finalOnly(g, L) { return g.length > 1 && g[g.length - 1] === L && g.indexOf(L) === g.length - 1; }
function medialOnly(g, L) { return g.length > 2 && g[0] !== L && g[g.length - 1] !== L && g.includes(L); }
const COLUMN = 660;   // the design column inside the 675 px body (page 703 − 2 × 14)
const GAP = 12;       // hunt-grid gap
const CARD_GAP = 14;  // letterCard ↔ lanes

const slot = require('../../lib/slot.js');
/**
 * A teacher's pictures (maker, final phase 2026-11-03): card i swapped for a bank word of the SAME kind — the rule that
 * drew that card (a hit with the letter at the asked place, a foil of the page's policy, the letter at the same place,
 * the same number of letters to circle, the same pair letter). pred[kind] tests a candidate; carry(old, new) keeps the
 * card's answer fields. Refused when the word is already a word on the page. One role per kind (pic0, pic1 … in order of
 * first appearance, slot.byKind — 2026-11-04: one role over every kind's words refused two of three choices on K-326), so
 * the picker offers only the words of the card's own rule; the list carries tap(i) and stamp(i, html), its cards' targets.
 */
function slotCards(ctx, cards, pred, all, carry) {
  const poolFor = (k) => { const seen = new Set(), out = []; for (const w of all) if (!seen.has(w.word) && pred[k] && pred[k](w)) { seen.add(w.word); out.push(w); } return out; };
  const KS = slot.byKind(ctx, cards, (c) => c._kind, poolFor, { multi: true, prefix: 'pic', ok: (x, old) => !cards.some((c) => c !== old && c.word === x.word) });
  const out = KS.items.map((w, i) => (w === cards[i] ? w : { ...w, ...carry(cards[i], w), _kind: cards[i]._kind }));
  Object.defineProperty(out, 'tap', { value: KS.tap, enumerable: false });
  return out;
}
const tapOf = (list, i) => (list && list.tap ? list.tap(i) : '');
const stampOf = (list, i, html) => { const a = tapOf(list, i); return a ? String(html).replace(/^(\s*<[a-zA-Z][\w-]*)/, '$1' + a) : html; };
/** the hunt's card kinds (base / face 2 / face 5): pickHits / pickFoils / unitHits / unitFoils as predicates */
function huntKinds(face, block, d, level, hitPos) {
  const cfg = d.hunt, items = block.items || [], foilsAll = block.foils || [];
  if (face === 'unit') {
    const u = block.u, pos = d.unit.huntPos || 'any', comps = [...u];
    const hit = (i) => items.includes(i) && Array.isArray(i.graphemes) && (pos === 'initial' ? i.graphemes[0] === u : i.graphemes.includes(u));
    const clean = (x) => foilsAll.includes(x) && !fold(x.word).includes(u) && !(x.graphemes || []).includes(u);
    const foil = (x) => clean(x) && ((d.unit.foilPolicy || 'any') !== 'components' || comps.every((c) => fold(x.word).includes(c)));
    return { kindOf: (c) => (c.hit ? 'hit' : 'foil'), is: { hit, foil } };
  }
  const L = block.L, policy = cfg.foilPolicy || 'any';
  const isH = (i) => items.includes(i) && isHit(i, L, level, hitPos) && !deafHit(i, L, hitPos);
  const medial = (i) => i.graphemes.indexOf(L) < i.graphemes.length - 1;
  const clean = (x) => foilsAll.includes(x) && !fold(x.word).includes(L) && !soundFoil(x, L, hitPos);   // (sound fix 2026-12-16)
  const first = (x) => [...x.word.toLocaleLowerCase()][0];
  const is = {
    hit: isH,
    'hit-medial': (i) => isH(i) && medial(i),
    foil: policy === 'avoid' ? (x) => clean(x) && (block.avoid || []).includes(first(x))
      : policy === 'initial' ? (i) => items.includes(i) && i.graphemes[0] === L && i.graphemes.indexOf(L, 1) < 0 && [...fold(i.word)].filter((c) => c === L).length === 1 && !deafListed(i, L, 'initial')
        : clean,
    'foil-pair': (x) => clean(x) && first(x) === block.pair,
    'foil-carrier': (i) => items.includes(i) && i.graphemes.indexOf(L) > 0 && !soundFoil(i, L, hitPos),
    'foil-other': (x) => clean(x) && first(x) !== block.pair,
  };
  const kindOf = (c) => {
    if (c.hit) return cfg.hitPos === 'noninitial' && cfg.minMedial && medial(c) ? 'hit-medial' : 'hit';
    if (policy !== 'pair-noninitial') return 'foil';
    return items.some((i) => i.word === c.word) ? 'foil-carrier' : first(c) === block.pair ? 'foil-pair' : 'foil-other';
  };
  return { kindOf, is };
}
/**
 * (live fix round 10a, 2026-12-01) a LISTED page's own extra words (data/literacy/in-place-grid.json `bankAdd`: { L, items, foils }):
 * drawings the library already holds, with the page's letter where the page needs it, added to that page's bank only — every other
 * page reads the bank as it is (lib/in-place-grid.js current() is null outside a listed build).
 */
function withBankAdd(bank) {
  const ip = require('../../lib/in-place-grid.js').current();
  const a = ip && ip.bankAdd;
  if (!a) return bank;
  return { ...bank, letters: (bank.letters || []).map((l) => (l.L === a.L ? { ...l, items: [...(l.items || []), ...(a.items || [])], foils: [...(l.foils || []), ...(a.foils || [])] } : l)) };
}
function letterBlock(bank, L) {
  const b = (bank.letters || []).find((x) => x.L === L);
  if (!b) throw new Error(`K-317: letter "${L}" is not in the bank (letters: ${(bank.letters || []).map((x) => x.L).join(',')})`);
  return b;
}
/**
 * RETIRED unit words (Stage F 2026-11-29): a word whose letters do not carry the sound the page asks the child to HEAR
 * (de ch: Ochse, chs = [ks]; de sch foils Storch / Specht, st / sp = [ʃt] / [ʃp]) left the unit's items / foils into
 * `unit.retired: [{ of, at, why, item }]`. A new page never sees it. The PUBLISHED page (level 2, copy 1) draws from the
 * lists as they were published — every retired word back at its place — and swaps a drawn retired word off the page
 * (swapRetiredUnit), so only a published page that SHOWED one changes. `_published` is set by build() (synchronous).
 */
let _published = false;
function unitBlock(bank, u) {
  const b = (bank.units || []).find((x) => x.u === u);
  if (!b) throw new Error(`K-317: unit "${u}" is not in the bank (units: ${(bank.units || []).map((x) => x.u).join(',')})`);
  if (!_published || !Array.isArray(b.retired) || !b.retired.length) return b;
  const back = (of) => { const out = (b[of] || []).slice(); for (const x of b.retired.filter((r) => r.of === of).sort((p, q) => p.at - q.at)) out.splice(x.at, 0, { ...x.item, retired: true }); return out; };
  return { ...b, items: back('items'), foils: back('foils') };
}
/** a retired word drawn onto a published page → the first word of its own list (no rng) that the same draw would take */
function swapRetiredUnit(list, pool, ok, used) {
  return list.map((x) => {
    if (!x.retired) return x;
    const r = pool.find((y) => !y.retired && ok(y) && !used.has(y.word));
    if (!r) throw new Error(`K-317: no word left to replace the retired "${x.word}" (refuse)`);
    used.add(r.word);
    return r;
  });
}
function isHit(item, L, level, hitPos) {
  const first = level === 'sound' ? item.graphemes[0] : [...item.word.toLocaleLowerCase()][0];
  // (sound fix 2026-12-16) fr: é, è, ê are the letter e — éléphant, étoile begin with e and with its sound (lib/first-sound.js)
  if (hitPos === 'initial') return first === L || (_uLoc === 'fr' && L === 'e' && level !== 'sound' && /^[éèê]$/.test(first));
  if (hitPos === 'final') return finalOnly(item.graphemes, L);
  if (hitPos === 'medial') return medialOnly(item.graphemes, L);
  const at = item.graphemes.indexOf(L);
  if (hitPos === 'noninitial') return at > 0;
  return at >= 0;   // 'any'
}
function pickHits(rng, block, cfg, level) {
  const cand = block.items.filter((i) => isHit(i, block.L, level, cfg.hitPos || 'initial'));
  if (cfg.hitPos === 'noninitial' && cfg.minMedial) {
    const medial = cand.filter((i) => i.graphemes.indexOf(block.L) < i.graphemes.length - 1);
    if (medial.length < cfg.minMedial) throw new Error(`K-317: letter ${block.L} has ${medial.length} medial items < ${cfg.minMedial}`);
    if (cand.length < cfg.hits) throw new Error(`K-317: letter ${block.L} has ${cand.length} ${cfg.hitPos} items < ${cfg.hits} hits`);
    // face 2: the page must CARRY minMedial medial hits (design §3 F2 "≥ 2 medial"),
    // not merely draw from a pool that has them — sample the medial quota first.
    const med = rng.sample(medial, cfg.minMedial);
    const usedW = new Set(med.map((i) => i.word));
    const rest = rng.sample(cand.filter((i) => !usedW.has(i.word)), cfg.hits - cfg.minMedial);
    const isDeaf = (x) => deafHit(x, block.L, cfg.hitPos), used = new Set([...med, ...rest].map((x) => x.word));   // round 7
    const sp = spareFor(block.L).filter((i) => isHit(i, block.L, level, cfg.hitPos)), spMed = sp.filter((i) => i.graphemes.indexOf(block.L) < i.graphemes.length - 1);
    const med2 = swapDeaf(med, medial.concat(spMed), () => true, isDeaf, used), rest2 = swapDeaf(rest, cand.concat(sp), () => true, isDeaf, used);
    return rng.shuffle([...med2, ...rest2]);
  }
  if (cand.length < cfg.hits) throw new Error(`K-317: letter ${block.L} has ${cand.length} ${cfg.hitPos || 'initial'} items < ${cfg.hits} hits`);
  const hits = rng.sample(cand, cfg.hits);   // round 7: a word whose letter is not heard there → swapped after the draw
  const sp = spareFor(block.L).filter((i) => isHit(i, block.L, level, cfg.hitPos || 'initial'));
  return swapDeaf(hits, cand.concat(sp), () => true, (x) => deafHit(x, block.L, cfg.hitPos || 'initial'), new Set(hits.map((x) => x.word)));
}
function pickFoils(rng, block, cfg, hits) {
  let got = pickFoils0(rng, block, cfg, hits);
  const L = block.L;   // round 10b: a foil never carries the page's sound
  if (got.some((x) => foilSounds(x, L))) {
    const pool = (cfg.foilPolicy === 'initial' ? block.items.filter((i) => i.graphemes[0] === L && i.graphemes.indexOf(L, 1) < 0) : block.foils.filter((f) => !fold(f.word).includes(L)));
    got = swapFoils(got, pool, L, new Set([...hits, ...got].map((x) => x.word)));
  }
  // (sound fix 2026-12-16) a foil a child judging by sound would also circle → the first word of the SAME kind (the pair
  // letter's, an avoid letter's, a carrier, the letter-initial list) that is not one, in list order (no rng)
  const bad = (x) => soundFoil(x, L, cfg.hitPos) || foilSounds(x, L);
  // … and a word the draw took twice (a redraw's lists can hold it twice) leaves the same way: a page never shows one twice
  const twice = (x, i) => got.findIndex((y) => y.word === x.word) !== i;
  if (!got.some((x, i) => bad(x) || twice(x, i))) return got;
  const clean = block.foils.filter((f) => !fold(f.word).includes(L));
  const first = (x) => [...x.word.toLocaleLowerCase()][0];
  const used = new Set([...hits, ...got].map((x) => x.word));
  return got.map((x, i) => {
    if (!bad(x) && !twice(x, i)) return x;
    const carrier = block.items.includes(x);
    const pool = cfg.foilPolicy === 'initial' ? block.items.filter((i) => i.graphemes[0] === L && i.graphemes.indexOf(L, 1) < 0 && !deafListed(i, L, 'initial'))
      : carrier ? block.items.filter((i) => i.graphemes.indexOf(L) > 0)
        : cfg.foilPolicy === 'avoid' ? clean.filter((f) => (block.avoid || []).includes(first(f)))
          : cfg.foilPolicy === 'pair-noninitial' ? clean.filter((f) => (first(f) === block.pair) === (first(x) === block.pair))
            : clean;
    const r = pool.find((y) => !bad(y) && !used.has(y.word));
    if (!r) throw new Error(`K-317: no foil left that does not sound like ${L}, to replace "${x.word}" (refuse)`);
    used.add(r.word);
    return r;
  });
}
function pickFoils0(rng, block, cfg, hits) {
  const L = block.L;
  const clean = block.foils.filter((f) => !fold(f.word).includes(L));
  const nFoils = cfg.n - cfg.hits;
  const policy = cfg.foilPolicy || 'any';
  const want = (arr, n, what) => {
    if (arr.length < n) throw new Error(`K-317: letter ${L} has ${arr.length} ${what} foils < ${n}`);
    return rng.sample(arr, n);
  };
  // folded initial: verify() folds too; an un-folded de capital never matched an avoid letter (de panel 2026-09-14)
  if (policy === 'initial') {
    const usedW = new Set(hits.map((x) => x.word));
    const pool = block.items.filter((i) => i.graphemes[0] === L && i.graphemes.indexOf(L, 1) < 0 && [...fold(i.word)].filter((c) => c === L).length === 1 && !usedW.has(i.word));
    const got = want(pool, nFoils, 'letter-initial');   // round 7: the letter heard at the start of every one
    return swapDeaf(got, pool, () => true, (x) => deafListed(x, L, 'initial'), new Set([...hits, ...got].map((x) => x.word)));
  }
  if (policy === 'avoid') return want(clean.filter((f) => (block.avoid || []).includes([...f.word.toLocaleLowerCase()][0])), nFoils, `avoid-initial (${(block.avoid || []).join('/')})`);
  if (policy === 'pair-noninitial') {
    const pairFoils = want(clean.filter((f) => [...f.word.toLocaleLowerCase()][0] === block.pair), 2, `pair-initial (${block.pair})`);
    const usedWords = new Set([...hits, ...pairFoils].map((x) => x.word));
    const nonInit = block.items.filter((i) => i.graphemes.indexOf(L) > 0 && !usedWords.has(i.word));
    const carrier = want(nonInit, 1, 'non-initial carrier');
    const rest = want(clean.filter((f) => !usedWords.has(f.word) && [...f.word.toLocaleLowerCase()][0] !== block.pair), nFoils - 3, 'other');
    return [...pairFoils, ...carrier, ...rest];
  }
  return want(clean, nFoils, '');
}

/* ----------------------------------------------------- face 5: the unit */
function unitHits(rng, ub, cfg, ucfg) {
  const u = ub.u;
  const pos = ucfg.huntPos || 'any';
  const cand = (ub.items || []).filter((i) => Array.isArray(i.graphemes) && (pos === 'initial' ? i.graphemes[0] === u : i.graphemes.includes(u)));
  if (cand.length < cfg.hits) throw new Error(`K-317: unit ${u} has ${cand.length} ${pos} items < ${cfg.hits} hits`);
  return rng.sample(cand, cfg.hits);
}
function unitFoils(rng, ub, cfg, ucfg) {
  const u = ub.u;
  const comps = [...u];
  const clean = (ub.foils || []).filter((f) => !fold(f.word).includes(u) && !(f.graphemes || []).includes(u));
  const policy = ucfg.foilPolicy || 'any';
  const pool = policy === 'components' ? clean.filter((f) => comps.every((c) => fold(f.word).includes(c))) : clean;
  const n = cfg.n - cfg.hits;
  if (pool.length < n) throw new Error(`K-317: unit ${u} has ${pool.length} ${policy} foils < ${n}`);
  return rng.sample(pool, n);
}

/* --------------------------------------------- face 3: where is the letter */
function positionOf(item, L, mode) {
  if (mode === 'syllable') {
    const s = item.split || [];
    const k = s.findIndex((syl) => fold(syl).includes(L));
    if (k < 0 || s.length < 2) return -1;
    return k === 0 ? 0 : k === s.length - 1 ? 2 : 1;
  }
  const g = item.graphemes;
  const at = g.indexOf(L);
  if (at < 0) return -1;
  return at === 0 ? 0 : at === g.length - 1 ? 2 : 1;
}
function occursOnce(item, L, mode) {
  if (mode === 'syllable') return (item.split || []).filter((syl) => fold(syl).includes(L)).length === 1;
  return item.graphemes.filter((g) => g === L).length === 1 && [...fold(item.word)].filter((c) => c === L).length === 1;
}
function pickPositions(rng, block, cfg, mode) {
  const L = block.L;
  const once = block.items.filter((i) => Array.isArray(i.graphemes) && occursOnce(i, L, mode));
  const out = [];
  const used = new Set();
  cfg.split.forEach((n, p) => {
    const cand = once.filter((i) => positionOf(i, L, mode) === p && !used.has(i.word));
    if (cand.length < n) throw new Error(`K-317: letter ${L} has ${cand.length} once-only ${['beginning', 'middle', 'end'][p]} items (${mode}) < ${n}`);
    for (const it of rng.sample(cand, n)) { used.add(it.word); out.push({ ...it, pos3: p }); }
  });
  // round 7: a word whose letter is not heard at its place → the first once-only word of the same place in which it is
  const used2 = new Set(out.map((x) => x.word));
  const out2 = out.map((x) => {
    const where = x.pos3 === 0 ? 'initial' : 'inner';
    const bad = (y) => deaf(y, L, where) || (mode !== 'syllable' && misheardAt(y, L, x.pos3));   // round 10b: heard there, and only there
    if (!bad(x)) return x;
    const r = once.concat(spareFor(L).filter((i) => occursOnce(i, L, mode))).find((y) => positionOf(y, L, mode) === x.pos3 && !bad(y) && !used2.has(y.word));
    if (!r) throw new Error(`K-317: no once-only word left in which ${L} is heard at the ${['beginning', 'middle', 'end'][x.pos3]}, to replace "${x.word}" (refuse)`);
    used2.add(r.word);
    return { ...r, pos3: x.pos3 };
  });
  // (review 2026-12-23) en A: a word with the clear short a stands at the start before acorn / angel / apron / airplane, as long as one is left
  if (_uLoc === 'en' && L === 'a') out2.forEach((x, i) => {
    const long = (y) => ['acorn', 'angel', 'apron', 'airplane'].includes(y.word), have = new Set(out2.map((y) => y.word));
    const r = x.pos3 === 0 && long(x) && once.find((y) => positionOf(y, L, mode) === 0 && !long(y) && !deaf(y, L, 'initial') && !have.has(y.word));
    if (r) out2[i] = { ...r, pos3: 0 };
  });
  return rng.shuffle(out2);
}

/* ----------------------------------------- face 4: circle it in the words */
function letterCount(item, L, chunkLayer) {
  const inWord = [...fold(item.word)].filter((c) => c === L).length;
  const inGraph = (item.graphemes || []).filter((g) => g === L).length;
  // de/nl/sv/no: every L must be its OWN grapheme (a c inside "sch" is not a sound)
  if (chunkLayer && inGraph !== inWord) return -1;
  return inWord;
}
/** a word that is a name in loc (lib/proper-nouns.js): it never stands lower-case */
const { properCase } = require('../../lib/proper-nouns.js');
function isName(word, loc) { const p = properCase(word, loc); return p !== null && p !== String(word).toLocaleLowerCase(loc); }
function pickWordHunt(rng, block, cfg, chunkLayer) {
  const L = block.L;
  const [lo, hi] = cfg.occ;
  const cand = block.items.filter((i) => [...i.word].length <= cfg.maxLetters)
    .map((i) => ({ ...i, count: letterCount(i, L, chunkLayer) })).filter((i) => i.count >= lo && i.count <= hi);
  if (cand.length < cfg.rows) throw new Error(`K-317: letter ${L} has ${cand.length} words with ${lo}-${hi} occurrences (<= ${cfg.maxLetters} letters) < ${cfg.rows} rows`);
  // reach minTotal: take the richest words first, as many as the shortfall needs, then fill
  const need = Math.max(0, cfg.minTotal - cfg.rows);
  const multi = cand.filter((i) => i.count > 1);
  const rich = [];
  let extra = 0;
  for (const it of rng.shuffle(multi)) { if (extra >= need) break; rich.push(it); extra += it.count - 1; }
  if (extra < need) throw new Error(`K-317: letter ${L}: ${cfg.rows} words cannot reach ${cfg.minTotal} occurrences (multi-occurrence words carry ${extra})`);
  const usedW = new Set(rich.map((i) => i.word));
  const rest = rng.sample(cand.filter((i) => !usedW.has(i.word)), cfg.rows - rich.length);
  const rows = rng.shuffle([...rich, ...rest]);
  // capsRows rows in block capitals: re-check traceable() AFTER uppercasing (K-284 lesson)
  const capIdx = new Set(rng.sample(rows.map((_, k) => k), cfg.capsRows));
  // (live fix round 8: a name — «Earth», «Terra», «Maa», «Neptun» — on a lower-case row would print without its capital; it takes
  // a capitals row instead, the row it displaces goes lower-case. The draw is untouched on every page that holds no name.)
  for (let k = 0; k < rows.length; k++) {
    if (capIdx.has(k) || !isName(rows[k].word, cfg.locale)) continue;
    const j = [...capIdx].find((x) => !isName(rows[x].word, cfg.locale));
    if (j === undefined) {
      // (live fix round 10a, 2026-12-01) more names than capitals rows, on a LISTED page (data/literacy/in-place-grid.json `capsSwap`):
      // the name gives its row to the first unused word of the same letter count that is no name (no new draw). Every other page
      // refuses here as before — a page whose guard redrew it after this refusal stays the page it was.
      const ip = require('../../lib/in-place-grid.js').current();
      const inRows = new Set(rows.map((x) => x.word));
      const sub = ip && ip.capsSwap ? cand.find((x) => !inRows.has(x.word) && x.count === rows[k].count && !isName(x.word, cfg.locale)) : null;
      if (!sub) throw new Error(`K-317: letter ${L}: more names than capitals rows (refuse)`);
      rows[k] = sub;
      continue;
    }
    capIdx.delete(j); capIdx.add(k);
  }
  return rows.map((r, k) => {
    const upper = capIdx.has(k);
    const text = upper ? r.word.toLocaleUpperCase(cfg.locale) : r.word;
    if (upper && !traceable(text)) throw new Error(`K-317: "${text}" is not traceable() in block capitals`);
    return { ...r, upper, text };
  });
}

module.exports = {
  id: 'K-317',
  slug: 'letter-of-the-week',
  gradeBand: 'K',
  assetClass: 'icon-placement',
  exerciseType: 'letter-of-the-week',
  themeAxis: { applicable: false },
  unitAxis: {
    applicable: true,
    units: (loc) => mergedBank(loc).letters.map((l) => l.L),
    exemplar: (loc) => loadBank(BANK, loc).exemplar,
    tokens: (unit, loc) => { const b = letterBlock(mergedBank(loc), unit); return { U: b.upper, L: b.L, UNIT: unit, P: b.pair || '', PU: b.pair ? b.pair.toLocaleUpperCase(loc) : '' }; },
  },
  difficulty: {
    1: { hunt: { n: 6, hits: 3, cols: 3, cardW: 212, cardH: 150, iconPx: 110, foilPolicy: 'any', hitPos: 'initial' }, trace: { glyphH: 56, laneH: 90, reps: 4 }, write: { glyphH: 44, laneH: 60 }, card: { w: 150, h: 150, glyphH: 64 } },
    2: { hunt: { n: 8, hits: 4, cols: 4, cardW: 156, cardH: 140, iconPx: 100, foilPolicy: 'avoid', hitPos: 'initial' }, trace: { glyphH: 52, laneH: 80, reps: 5 }, write: { glyphH: 40, laneH: 56 }, card: { w: 150, h: 150, glyphH: 64 } },
    3: { hunt: { n: 8, hits: 4, cols: 4, cardW: 156, cardH: 140, iconPx: 100, foilPolicy: 'pair-noninitial', hitPos: 'initial' }, trace: { glyphH: 48, laneH: 74, reps: 5 }, write: { glyphH: 40, laneH: 56 }, card: { w: 150, h: 150, glyphH: 64 } },
  },
  i18n: {
    en: {
      title: 'Letter of the Week: {U}{L}',
      instruction: 'Trace the big and small letter, circle the four pictures whose name begins with {U}, then write a row of each.',
    },
  },

  build({ theme, difficulty, locale, unit }, ctx) {
    const loc = (locale || 'en').slice(0, 2);
    // the published pages (core level, copy 1) read the published bank ONLY, byte-identical; a letter that bank
    // does not carry is a new copy of the whole-alphabet expansion and reads the merged bank like every other copy
    const pubBank = loadBank(BANK, loc);
    const published = difficulty === 2 && ((ctx && ctx.variant) || 1) === 1 && (!unit || pubBank.letters.some((l) => l.L === unit) || (pubBank.units || []).some((u) => u.u === unit));
    _published = published;
    try { return this._buildWith(askBank(withBankAdd(published ? pubBank : mergedBank(loc)), loc), { theme, difficulty, locale: loc, unit }, ctx); } finally { _published = false; }
  },
  levelSetData, mergedBank,

  /** The whole build over an INJECTED bank (the gate's poison seam); build() passes the real one. */
  _buildWith(bank, { difficulty, locale, unit }, ctx) {
    _own = bank.own || '';
    _uLoc = (locale || 'en').slice(0, 2); _uBank = bank;
    const d = this.difficulty[difficulty];
    if (!d) throw new Error('K-317: no difficulty ' + difficulty);
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const level = bank.level === 'sound' ? 'sound' : 'letter';
    const face = d.unit ? 'unit' : d.positions ? 'positions' : d.wordHunt ? 'word-hunt' : d.pair ? 'pair' : null;
    // (round 7) a face that prints the word and asks the child to READ where the letter is keeps the words whose letter is not heard
    _uRead = face === 'word-hunt' || (face === 'positions' && (unheardMap()._readPositions || []).includes(_uLoc));

    // the page's target: a letter block (base + faces 2/3/4/6) or a unit block (face 5)
    let block, L, U;
    if (face === 'unit') {
      block = unitBlock(bank, unit || bank.unitExemplar || (bank.units && bank.units[0] && bank.units[0].u));
      L = block.u; U = block.upper;
    } else {
      block = letterBlock(bank, unit || bank.exemplar);
      L = block.L; U = block.upper;
    }
    const hitPos = (d.hunt && d.hunt.hitPos) || 'initial';
    const scope = hitPos === 'initial' ? 'initial' : hitPos === 'final' || hitPos === 'medial' ? hitPos : 'anywhere';
    const rootStamps = [];
    let zone2, meta;

    if (face === 'positions') {
      // face 3 — WHERE is the letter (beginning / middle / end), the letter once per word
      const p = d.positions;
      const mode = p.mode || bank.positionMode || 'letter';
      const showWord = !!bank.showWordInPositions;
      const posPred = (q) => (x) => block.items.includes(x) && Array.isArray(x.graphemes) && occursOnce(x, L, mode) && positionOf(x, L, mode) === q && !deaf(x, L, q === 0 ? 'initial' : 'inner') && !(mode !== 'syllable' && misheardAt(x, L, q));
      const items = slotCards(ctx, pickPositions(rng, block, p, mode).map((it) => ({ ...it, _kind: 'pos' + it.pos3 })), { pos0: posPred(0), pos1: posPred(1), pos2: posPred(2) }, block.items, (old) => ({ pos3: old.pos3 }));
      const html = items.map((it, ii) => stampOf(items, ii, positionCard({
        src: fileUri(it.theme, it.noun), vocabKey: it.key, word: it.word, graphemes: it.graphemes, pos: it.pos3,
        split: mode === 'syllable' ? it.split : null, w: p.cardW, h: p.cardH, iconPx: p.iconPx, boxPx: p.boxPx,
        showWord, glyphH: p.glyphH, laneH: p.laneH, keyMark: !!(ctx && ctx.answerKey),   // the key rings the box where the letter is heard
      }))).join('');
      const rows = Math.ceil(p.cards / p.cols);
      zone2 = `<div data-lcs-zone="positions" style="display:grid;grid-template-columns:repeat(${p.cols},${p.cardW}px);` +
        `grid-template-rows:repeat(${rows},${p.cardH}px);gap:${GAP}px;width:${COLUMN}px;justify-content:space-between">${html}</div>`;
      rootStamps.push(`data-lcs-face="positions" data-lcs-pos-mode="${mode}" data-lcs-show-word="${showWord ? 1 : 0}" data-lcs-split="${p.split.join(',')}" data-lcs-cards="${p.cards}" data-lcs-icon-px="${p.iconPx}" data-lcs-box-px="${p.boxPx}"`);
      meta = { letter: L, face, words: items.map((i) => i.word), positions: items.map((i) => i.pos3) };
    } else if (face === 'word-hunt') {
      // face 4 — circle every L inside six printed picture words (stroke glyphs), count it
      const w = d.wordHunt;
      const chunkLayer = bank.level === 'sound' && ['de', 'nl', 'sv', 'no'].includes(loc);
      const drawnRows = pickWordHunt(rng, block, { ...w, locale: loc }, chunkLayer).map((r) => ({ ...r, _kind: 'n' + r.count + (r.upper ? 'U' : '') }));
      const huntPred = {};   // a row's word: as many letters to circle as the one it replaces (the page's total stays), traceable in capitals on a capitals row
      for (const r of drawnRows) huntPred[r._kind] = (x) => block.items.includes(x) && [...x.word].length <= w.maxLetters && letterCount(x, L, chunkLayer) === r.count && (!r.upper || traceable(x.word.toLocaleUpperCase(loc))) && (r.upper || !isName(x.word, loc));
      const rows = slotCards(ctx, drawnRows, huntPred, block.items, (old, x) => ({ count: old.count, upper: old.upper, text: old.upper ? x.word.toLocaleUpperCase(loc) : x.word }));
      const total = rows.reduce((n, r) => n + r.count, 0);
      const html = rows.map((r, ri) => {
        const lane = strokeWordLane({ text: r.text, w: w.laneW, h: w.laneH, glyphH: w.glyphH, reps: 1, stack: true, padLeft: 10 });
        return `<div class="ws-card" data-lcs-row="1"${tapOf(rows, ri)} data-lcs-word="${r.word}" data-lcs-vocab="${r.key}" data-lcs-count="${r.count}" data-lcs-casemode="${r.upper ? 'upper' : 'lower'}" ` +
          `style="width:${COLUMN}px;height:${w.iconPx + 12}px;flex:0 0 auto;padding:4px 8px;flex-direction:row;align-items:center;gap:12px;box-sizing:border-box">` +
          `<img class="ws-icon" src="${fileUri(r.theme, r.noun)}" alt="" data-lcs-pic="${r.key}" style="width:${w.iconPx}px;height:${w.iconPx}px;flex:0 0 auto">` +
          `<div style="flex:0 0 auto">${lane.svg}</div>` +
          `<div style="flex:1 1 auto;display:flex;justify-content:flex-end">${answerBox({ w: w.boxPx, h: w.boxPx, answer: r.count })}</div></div>`;
      }).join('');
      zone2 = `<div data-lcs-zone="word-hunt" style="display:flex;flex-direction:column;gap:${w.gap}px;width:${COLUMN}px">${html}</div>`;
      rootStamps.push(`data-lcs-face="word-hunt" data-lcs-rows="${w.rows}" data-lcs-caps-rows="${w.capsRows}" data-lcs-min-total="${w.minTotal}" data-lcs-total="${total}" data-lcs-occ="${w.occ.join(',')}" data-lcs-icon-px="${w.iconPx}" data-lcs-box-px="${w.boxPx}"`);
      meta = { letter: L, face, words: rows.map((r) => r.text), counts: rows.map((r) => r.count), total };
    } else if (face === 'pair') {
      // face 6 — L or its confusable pair, a | b chips under each picture
      const p = d.pair;
      const a = block.L, b = block.pair;
      if (!b) throw new Error(`K-317: letter ${a} has no pair letter`);
      const alpha = alphabets[loc] || alphabets.en;
      for (const x of [a, b]) if (!alpha.includes(x)) throw new Error(`K-317: pair letter "${x}" is not in the ${loc} alphabet`);
      const aItems = block.items.filter((i) => isHit(i, a, level, 'initial'));
      let bItems = block.foils.filter((f) => !fold(f.word).includes(a) && (level === 'sound' && f.graphemes ? f.graphemes[0] === b : [...f.word.toLocaleLowerCase(loc)][0] === b));
      const [na, nb] = p.split;
      // (sound fix 2026-12-16) a b-word that begins with b but not with its sound (en «A or O?» oil, owl, oven) leaves for
      // the first word of the list heard as b — then, when the list runs out, the b letter's OWN words (its block's items
      // that begin with b's sound and never write a — the face's own rule)
      const deafA = (x) => deaf(x, a, 'initial'), deafB = (x) => deaf(x, b, 'initial');
      const bBlock = (askBank(mergedBank(loc), loc).letters || []).find((x) => x.L === b);   // the b letter's block wherever it lives (a published page reads the published bank, which may not hold b), ask-guarded like the page
      const bSpare = bBlock ? bBlock.items.filter((i) => isHit(i, b, level, 'initial') && !fold(i.word).includes(a) && !bItems.some((y) => y.word === i.word)) : [];
      // a list too short for the page (live «O or A?» en, 2026-12-16: it drew arm, oven, owl, airplane) takes its b words
      // heard as b first; a page whose list is long enough draws exactly as before
      if (bItems.length < nb + (p.legend ? 1 : 0)) bItems = bItems.concat(bSpare.filter((i) => !deafB(i)));
      if (aItems.length < na) throw new Error(`K-317: letter ${a} has ${aItems.length} initial items < ${na}`);
      if (bItems.length < nb) throw new Error(`K-317: pair letter ${b} has ${bItems.length} initial foils < ${nb} (${bItems.map((x) => x.word).join(", ")})`);
      // Level Set L1: a KEY picture per letter (a legend row), never one of the cards
      let legend = '', legendOf = null, legKeys = null;
      let aPool = aItems, bPool = bItems;
      if (p.legend) {
        if (aItems.length < na + 1 || bItems.length < nb + 1) throw new Error(`K-317: letter ${a}/${b} cannot spare a key picture for the legend`);
        const ka = rng.pick(aItems), kb = rng.pick(bItems);
        aPool = aItems.filter((i) => i !== ka); bPool = bItems.filter((i) => i !== kb);
        const key = (x, t) => `<div data-lcs-legend="${t}" data-lcs-legend-word="${x.word}" style="display:flex;align-items:center;gap:10px;padding:6px 14px;border:2px dashed #D8CFBE;border-radius:14px">` +
          `<span data-lcs-legend-letter="${t}" style="display:inline-flex;align-items:center;justify-content:center;width:${p.chipPx}px;height:${p.chipPx}px;box-sizing:border-box;border:2px solid #D8CFBE;border-radius:10px;background:#FFF;font-family:'Baloo 2',cursive;font-weight:700;font-size:${Math.round(p.chipPx * 0.58)}px;color:#146B5E">${t}</span>` +
          `<img class="ws-icon" src="${fileUri(x.theme, x.noun)}" alt="" style="width:${p.legendPx}px;height:${p.legendPx}px;flex:0 0 auto"></div>`;
        legendOf = (xa, xb) => `<div data-lcs-zone="legend" style="display:flex;gap:28px;justify-content:center;width:${COLUMN}px">${key(xa, a)}${key(xb, b)}</div>`;
        legKeys = [ka, kb];
      }
      // (round 7) the same draw; a word whose first letter is not heard is swapped after it (no rng)
      const sa0 = rng.sample(aPool, na), sb0 = rng.sample(bPool, nb);
      const usedP = new Set([...sa0, ...sb0].map((x) => x.word));
      const sa = swapDeaf(sa0, aPool, () => true, deafA, usedP), sb = swapDeaf(sb0, bPool.concat(bSpare.filter((i) => !bItems.includes(i))), () => true, deafB, usedP);
      if (legendOf) legend = legendOf(...swapDeaf([legKeys[0]], aItems, () => true, deafA, usedP), ...swapDeaf([legKeys[1]], bItems.concat(bSpare.filter((i) => !bItems.includes(i))), () => true, deafB, usedP));
      let cards = rng.shuffle([
        ...sa.map((i) => ({ ...i, answer: a, _kind: 'a' })),
        ...sb.map((f) => ({ ...f, graphemes: f.graphemes || [...f.word.toLocaleLowerCase(loc)], answer: b, _kind: 'b' })),
      ]);
      // a teacher's pictures (maker): a card keeps its letter — an a-word for an a-word, a b-word for a b-word (never a legend picture)
      cards = slotCards(ctx, cards, { a: (x) => aPool.includes(x) && !deafA(x), b: (x) => bPool.includes(x) && !deafB(x) }, [...aPool, ...bPool], (old, x) => ({ answer: old.answer, graphemes: x.graphemes || [...x.word.toLocaleLowerCase(loc)] }));
      const seen = new Set();
      for (const c of cards) { if (seen.has(c.word)) throw new Error('K-317: duplicate word on the page: ' + c.word); seen.add(c.word); }
      const html = cards.map((c, ci) => `<div class="ws-card"${tapOf(cards, ci)} style="width:${p.cardW}px;height:${p.cardH}px;flex:0 0 auto;padding:8px;align-items:center;justify-content:space-between" ` +
        `data-lcs-word="${c.word}" data-lcs-vocab="${c.key}" data-lcs-graphemes="${JSON.stringify(c.graphemes).replace(/"/g, '&quot;')}" data-lcs-answer="${c.answer}">` +
        `<img class="ws-icon" src="${fileUri(c.theme, c.noun)}" alt="" data-lcs-pic="${c.key}" style="width:${p.iconPx}px;height:${p.iconPx}px;flex:0 0 auto">` +
        letterChips({ a, b, px: p.chipPx, ...(ctx && ctx.answerKey ? { ring: c.answer } : {}) }) + `</div>`).join('');   // the key rings the letter each picture begins with
      const rows = Math.ceil(p.cards / p.cols);
      zone2 = legend + `<div data-lcs-zone="pair" style="display:grid;grid-template-columns:repeat(${p.cols},${p.cardW}px);` +
        `grid-template-rows:repeat(${rows},${p.cardH}px);gap:${GAP}px;width:${COLUMN}px;justify-content:space-between">${html}</div>`;
      rootStamps.push(`data-lcs-face="pair" data-lcs-pair-a="${a}" data-lcs-pair-b="${b}" data-lcs-split="${p.split.join(',')}" data-lcs-cards="${p.cards}" data-lcs-icon-px="${p.iconPx}" data-lcs-chip-px="${p.chipPx}"`);
      meta = { letter: L, face, pair: b, words: cards.map((c) => c.word), answers: cards.map((c) => c.answer) };
    } else {
      // zone 2 — the hunt (base / face 2 / face 5)
      let hits = face === 'unit' ? unitHits(rng, block, d.hunt, d.unit) : pickHits(rng, block, d.hunt, level);
      let foils = face === 'unit' ? unitFoils(rng, block, d.hunt, d.unit) : pickFoils(rng, block, d.hunt, hits);
      if (face === 'unit' && foils.some((x) => foilSounds(x, L))) {   // round 10b: a foil never carries the unit's sound
        const uPool = (block.foils || []).filter((f) => !fold(f.word).includes(L) && !(f.graphemes || []).includes(L));
        foils = swapFoils(foils, uPool, L, new Set([...hits, ...foils].map((x) => x.word)));
      }
      if (face === 'unit' && [...hits, ...foils].some((x) => x.retired)) {
        // a published page that drew a retired word: the same draw's rule, the first word of the list not on the page
        const K = huntKinds('unit', block, d, level, hitPos), used = new Set([...hits, ...foils].filter((x) => !x.retired).map((x) => x.word));
        hits = swapRetiredUnit(hits, block.items || [], K.is.hit, used);
        foils = swapRetiredUnit(foils, block.foils || [], K.is.foil, used);
      }
      let cards = rng.shuffle([...hits.map((i) => ({ ...i, hit: true })), ...foils.map((f) => ({ ...f, hit: false }))]);
      // a teacher's pictures (maker): each card swapped for a bank word drawn by the same rule (slotCards)
      const swapW = new Map();   // drawn word → the teacher's (the meta names the words on the page)
      {
        const K = huntKinds(face, block, d, level, hitPos);
        const before = cards.map((c) => c.word);
        cards = slotCards(ctx, cards.map((c) => ({ ...c, _kind: K.kindOf(c) })), K.is, [...(block.items || []), ...(block.foils || [])], (old) => ({ hit: old.hit }));
        before.forEach((w, i) => { if (cards[i].word !== w) swapW.set(w, cards[i].word); });
      }
      const seenW = new Set();
      for (const c of cards) { if (seenW.has(c.word)) throw new Error('K-317: duplicate word on the page: ' + c.word); seenW.add(c.word); }
      const huntHtml = cards.map((c, ci) => stampOf(cards, ci, huntCard({
        src: fileUri(c.theme, c.noun), vocabKey: c.key, word: c.word,
        graphemes: c.graphemes || [...c.word.toLocaleLowerCase(loc)], hit: c.hit,
        w: d.hunt.cardW, h: d.hunt.cardH, iconPx: d.hunt.iconPx, rot: rng.next() * 8 - 4, keyMark: !!(ctx && ctx.answerKey),   // the key rings the right pictures
      }))).join('');
      const huntRows = Math.ceil(d.hunt.n / d.hunt.cols);
      zone2 = `<div data-lcs-zone="hunt" style="display:grid;grid-template-columns:repeat(${d.hunt.cols},${d.hunt.cardW}px);` +
        `grid-template-rows:repeat(${huntRows},${d.hunt.cardH}px);gap:${GAP}px;width:${COLUMN}px;justify-content:space-between">${huntHtml}</div>`;
      if (face === 'unit') rootStamps.push(`data-lcs-face="unit" data-lcs-unit="${L}" data-lcs-unit-pos="${d.unit.huntPos || 'any'}" data-lcs-unit-foils="${d.unit.foilPolicy || 'any'}"`);
      if (d.hunt.minMedial) rootStamps.push(`data-lcs-min-medial="${d.hunt.minMedial}"`);
      meta = { letter: L, hits: hits.map((h) => swapW.get(h.word) || h.word), foils: foils.map((f) => swapW.get(f.word) || f.word), scope };
      if (face) meta.face = face;
    }

    // zone 1 — letter card + trace lanes (the card may grow for a wide unit; the lanes take what is left)
    const cardText = face === 'unit' ? U : U + L;
    const card = letterCard({ text: cardText, w: d.card.w, h: d.card.h, glyphH: d.card.glyphH });
    const laneW = COLUMN - card.width - CARD_GAP;
    let reps = d.trace.reps;
    if (face === 'unit') {
      // a wide unit ("Sch") must not overlap its own dashed reps: shrink reps to what the lane holds
      const unitW = letterStrokes.textGlyphs(U).width * (d.trace.glyphH / 68);
      while (reps > 2 && laneW / reps < unitW + 12) reps--;
    }
    const laneUp = strokeLetterLane({ text: U, w: laneW, h: d.trace.laneH, glyphH: d.trace.glyphH, reps, emptyLast: true });
    const laneLo = d.trace.lanes === 'upper' ? null : strokeLetterLane({ text: L, w: laneW, h: d.trace.laneH, glyphH: d.trace.glyphH, reps, emptyLast: true, lowercase: true });
    const zone1 = `<div data-lcs-zone="trace" style="display:flex;align-items:center;gap:${CARD_GAP}px;width:${COLUMN}px">${card.html}` +
      `<div style="display:flex;flex-direction:column;gap:6px">${laneUp.svg}${laneLo ? laneLo.svg : ''}</div></div>`;

    // zone 3 — write rows: solid model at the left, the rest of the trio empty (absent when write:null)
    let zone3 = '';
    if (d.write) {
      const wUp = strokeWordLane({ text: U, w: COLUMN, h: d.write.laneH, glyphH: d.write.glyphH, reps: 1, stack: true, padLeft: 10 });
      const wLo = strokeWordLane({ text: L, w: COLUMN, h: d.write.laneH, glyphH: d.write.glyphH, reps: 1, stack: true, padLeft: 10 });
      zone3 = `<div data-lcs-zone="write" style="display:flex;flex-direction:column;gap:6px;width:${COLUMN}px">${wUp.svg}${wLo.svg}</div>`;
    }

    const huntStamps = d.hunt
      ? `data-lcs-hits="${d.hunt.hits}" data-lcs-cards="${d.hunt.n}" data-lcs-foil-policy="${d.hunt.foilPolicy || 'any'}" `
      : '';
    const bodyHtml = `<div data-ws-content data-lcs-target="${L}" data-lcs-target-upper="${U}" data-lcs-level="${level}" ` +
      `data-lcs-scope="${scope}" ${huntStamps}` +
      `data-lcs-pair="${block.pair || ''}" data-lcs-avoid="${(block.avoid || []).join(',')}" ` + (_own ? `data-lcs-own="${_own}" ` : '') + (d.hunt ? `data-lcs-icon-px="${d.hunt.iconPx}" ` : '') +
      (rootStamps.length ? rootStamps.join(' ') + ' ' : '') + (d.trace.lanes === 'upper' ? 'data-lcs-lanes="upper" ' : '') +
      `style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;min-height:0">` +
      zone1 + zone2 + zone3 + `</div>`;
    return { bodyHtml, meta };
  },

  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      const root = document.querySelector('[data-ws-content][data-lcs-target]');
      if (!root) return ['no letter-of-the-week root'];
      const lang = (document.documentElement.lang || 'en').slice(0, 2);
      const L = root.dataset.lcsTarget, U = root.dataset.lcsTargetUpper;
      const level = root.dataset.lcsLevel, scope = root.dataset.lcsScope, policy = root.dataset.lcsFoilPolicy;
      const face = root.dataset.lcsFace || null;
      const wantHits = +root.dataset.lcsHits, wantCards = +root.dataset.lcsCards;
      const pair = root.dataset.lcsPair, avoid = (root.dataset.lcsAvoid || '').split(',').filter(Boolean);
      if (!L || !U || U.toLocaleLowerCase(lang) !== L) fails.push(`target stamp ${U}/${L} inconsistent`);
      if (!['letter', 'sound'].includes(level)) fails.push('level stamp ' + level);
      if (!['initial', 'anywhere', 'final', 'medial'].includes(scope)) fails.push('scope stamp ' + scope);
      const own = root.dataset.lcsOwn || '';
      const nfd = (s) => (own ? [...s.normalize('NFC').toLocaleLowerCase(lang)].map((c) => (own.includes(c) ? c : c.normalize('NFD').replace(/[̀-ͯ]/g, ''))).join('') : s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLocaleLowerCase(lang));
      const words = [];
      const imgOk = (c, i, what) => {
        const img = c.querySelectorAll('img');
        if (img.length !== 1 || !img[0].complete || img[0].naturalWidth === 0) fails.push(`${what} ${i + 1}: picture missing/broken`);
      };
      const parseG = (c, i, what) => {
        let g; try { g = JSON.parse(c.dataset.lcsGraphemes); } catch (e) { g = null; }
        if (!Array.isArray(g) || !g.length) { fails.push(`${what} ${i + 1}: no graphemes`); return null; }
        if (g.join('') !== c.dataset.lcsWord.toLocaleLowerCase(lang)) fails.push(`${what} ${i + 1}: graphemes ≠ word`);
        return g;
      };
      const noDup = (() => { const w = new Set(), k = new Set(); return (c, i, what) => {
        if (w.has(c.dataset.lcsWord)) fails.push(`${what} ${i + 1}: duplicate word`); w.add(c.dataset.lcsWord);
        if (k.has(c.dataset.lcsVocab)) fails.push(`${what} ${i + 1}: duplicate vocab key`); k.add(c.dataset.lcsVocab);
      }; })();

      if (face === 'positions') {
        // face 3 — every card's position re-derived from its graphemes (or syllables); the letter once; split honoured
        const mode = root.dataset.lcsPosMode, showWord = root.dataset.lcsShowWord === '1';
        const split = root.dataset.lcsSplit.split(',').map(Number);
        const cards = [...root.querySelectorAll('[data-lcs-word][data-lcs-pos]')];
        if (cards.length !== +root.dataset.lcsCards || cards.length !== split.reduce((a, b) => a + b, 0)) fails.push(`${cards.length} position cards, want ${root.dataset.lcsCards}`);
        const got = [0, 0, 0];
        cards.forEach((c, i) => {
          const word = c.dataset.lcsWord; words.push(word); noDup(c, i, 'card'); imgOk(c, i, 'card');
          const g = parseG(c, i, 'card'); if (!g) return;
          let derived, n;
          if (mode === 'syllable') {
            let s; try { s = JSON.parse(c.dataset.lcsSplit); } catch (e) { s = null; }
            if (!Array.isArray(s) || s.length < 2 || s.join('') !== word.toLocaleLowerCase(lang)) { fails.push(`card ${i + 1}: syllable split missing/≠ word`); return; }
            const idx = s.map((syl, k) => (nfd(syl).includes(L) ? k : -1)).filter((k) => k >= 0);
            n = idx.length; derived = n ? (idx[0] === 0 ? 0 : idx[0] === s.length - 1 ? 2 : 1) : -1;
          } else {
            const idx = g.map((x, k) => (x === L ? k : -1)).filter((k) => k >= 0);
            n = idx.length; derived = n ? (idx[0] === 0 ? 0 : idx[0] === g.length - 1 ? 2 : 1) : -1;
            if ([...nfd(word)].filter((ch) => ch === L).length !== 1) fails.push(`card ${i + 1}: "${word}" carries ${L} more than once`);
          }
          if (n !== 1) fails.push(`card ${i + 1}: "${word}" carries ${L} ${n} times (want once)`);
          if (String(derived) !== c.dataset.lcsPos) fails.push(`card ${i + 1}: "${word}" stamped pos ${c.dataset.lcsPos} but derived ${derived}`);
          if (derived >= 0) got[derived]++;
          const boxes = [...c.querySelectorAll('[data-lcs-posbox]')];
          if (boxes.length !== 3 || boxes.map((b) => b.dataset.lcsPosbox).join('') !== '012') fails.push(`card ${i + 1}: position boxes ${boxes.length}`);
          boxes.forEach((b) => { if (b.textContent.trim() || b.dataset.lcsAnswer) fails.push(`card ${i + 1}: a position box is not empty`); });
          const lanes = c.querySelectorAll('[data-lcs-prim="trace-word"]');
          if (showWord !== (lanes.length === 1)) fails.push(`card ${i + 1}: word lane ${lanes.length}, showWord ${showWord}`);
          if (showWord && lanes[0].dataset.lcsText !== word) fails.push(`card ${i + 1}: word lane prints "${lanes[0].dataset.lcsText}"`);
          if (c.querySelector('text')) fails.push(`card ${i + 1}: <text> on a position card`);
        });
        if (got.join(',') !== split.join(',')) fails.push(`positions ${got.join('/')} ≠ split ${split.join('/')}`);
        if ((level === 'letter') !== showWord && mode === 'letter') fails.push(`showWord ${showWord} at level ${level}`);
      } else if (face === 'word-hunt') {
        // face 4 — recount the target in every printed word (case-insensitively); caps rows all-capital; total floor
        const rows = [...root.querySelectorAll('[data-lcs-row]')];
        if (rows.length !== +root.dataset.lcsRows) fails.push(`${rows.length} rows, want ${root.dataset.lcsRows}`);
        let total = 0, caps = 0;
        const [lo, hi] = root.dataset.lcsOcc.split(',').map(Number);
        rows.forEach((r, i) => {
          const word = r.dataset.lcsWord; words.push(word); noDup(r, i, 'row'); imgOk(r, i, 'row');
          const lane = r.querySelector('[data-lcs-prim="trace-word"]');
          if (!lane) { fails.push(`row ${i + 1}: no word lane`); return; }
          const text = lane.dataset.lcsText;
          if (text.toLocaleLowerCase(lang) !== word.toLocaleLowerCase(lang)) fails.push(`row ${i + 1}: lane prints "${text}" for "${word}"`);
          const n = [...nfd(text)].filter((ch) => ch === L).length;
          if (n < lo || n > hi) fails.push(`row ${i + 1}: "${word}" carries ${L} ${n} times, want ${lo}-${hi}`);
          if (String(n) !== r.dataset.lcsCount) fails.push(`row ${i + 1}: stamped count ${r.dataset.lcsCount} ≠ ${n}`);
          const box = r.querySelector('[data-lcs-answer]');
          if (!box || box.dataset.lcsAnswer !== String(n)) fails.push(`row ${i + 1}: answer box ${box ? box.dataset.lcsAnswer : 'missing'} ≠ ${n}`);
          if (box && box.textContent.trim()) fails.push(`row ${i + 1}: the answer box prints something`);
          const upper = r.dataset.lcsCasemode === 'upper';
          if (upper) { caps++; if (text !== text.toLocaleUpperCase(lang)) fails.push(`row ${i + 1}: caps row prints "${text}"`); }
          else if (text !== text.toLocaleLowerCase(lang) && lang !== 'de') fails.push(`row ${i + 1}: lower row prints "${text}"`);
          if (lane.dataset.lcsReps !== '1') fails.push(`row ${i + 1}: reps ${lane.dataset.lcsReps}`);
          if (lane.querySelectorAll('text').length || r.querySelector('text')) fails.push(`row ${i + 1}: <text> on a word row`);
          total += n;
        });
        if (caps !== +root.dataset.lcsCapsRows) fails.push(`${caps} caps rows, want ${root.dataset.lcsCapsRows}`);
        if (total !== +root.dataset.lcsTotal) fails.push(`total ${total} ≠ stamp ${root.dataset.lcsTotal}`);
        if (total < +root.dataset.lcsMinTotal) fails.push(`total ${total} < ${root.dataset.lcsMinTotal}`);
      } else if (face === 'pair') {
        // face 6 — the answer under every picture re-derived from its first grapheme; a/b split; chips fixed
        const a = root.dataset.lcsPairA, b = root.dataset.lcsPairB;
        const split = root.dataset.lcsSplit.split(',').map(Number);
        if (a !== L) fails.push(`pair a ${a} ≠ target ${L}`);
        if (!a || !b || a === b || [...a].length !== 1 || [...b].length !== 1) fails.push(`pair letters ${a}/${b}`);
        if (pair && b !== pair) fails.push(`pair b ${b} ≠ block pair ${pair}`);
        const cards = [...root.querySelectorAll('[data-lcs-word][data-lcs-answer]')];
        if (cards.length !== +root.dataset.lcsCards) fails.push(`${cards.length} pair cards, want ${root.dataset.lcsCards}`);
        const got = { [a]: 0, [b]: 0 };
        cards.forEach((c, i) => {
          const word = c.dataset.lcsWord; words.push(word); noDup(c, i, 'card'); imgOk(c, i, 'card');
          const g = parseG(c, i, 'card'); if (!g) return;
          const first = level === 'sound' ? g[0] : [...word.toLocaleLowerCase(lang)][0];
          if (first !== a && first !== b) fails.push(`card ${i + 1}: "${word}" begins with ${first}, neither ${a} nor ${b}`);
          if (c.dataset.lcsAnswer !== first) fails.push(`card ${i + 1}: "${word}" stamped ${c.dataset.lcsAnswer} but begins with ${first}`);
          if (first === b && nfd(word).includes(a)) fails.push(`card ${i + 1}: ${b}-word "${word}" contains ${a}`);
          got[first] = (got[first] || 0) + 1;
          const chips = [...c.querySelectorAll('[data-lcs-chip]')];
          if (chips.length !== 2 || chips[0].dataset.lcsChip !== a || chips[1].dataset.lcsChip !== b) fails.push(`card ${i + 1}: chips ${chips.map((x) => x.dataset.lcsChip).join('|')}, want ${a}|${b}`);
          chips.forEach((ch) => { if (ch.textContent.trim() !== ch.dataset.lcsChip) fails.push(`card ${i + 1}: chip prints "${ch.textContent.trim()}"`); });
          // nothing else printed on the card (the chips are the only characters)
          const other = [...c.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
          if (other.length) fails.push(`card ${i + 1}: stray text`);
        });
        if (got[a] !== split[0] || got[b] !== split[1]) fails.push(`split ${got[a]}/${got[b]} ≠ ${split.join('/')}`);
      } else {
        // zone 2 — every card's hit re-derived from its own stamps (base / face 2 / face 5)
        const unit = face === 'unit' ? root.dataset.lcsUnit : null;
        const unitFoilPolicy = root.dataset.lcsUnitFoils;
        const minMedial = +(root.dataset.lcsMinMedial || 0);
        if (unit && (unit !== L || [...unit].length < 2)) fails.push(`unit stamp ${unit} ≠ target ${L}`);
        const cards = [...root.querySelectorAll('[data-lcs-word][data-lcs-hit]')];
        if (cards.length !== wantCards) fails.push(`${cards.length} hunt cards, want ${wantCards}`);
        let hitN = 0, foilN = 0, carriers = 0, pairN = 0, medialN = 0;
        cards.forEach((c, i) => {
          const word = c.dataset.lcsWord;
          let g; try { g = JSON.parse(c.dataset.lcsGraphemes); } catch (e) { g = null; }
          if (!Array.isArray(g) || !g.length) { fails.push(`card ${i + 1}: no graphemes`); return; }
          if (level === 'letter' && g.join('') !== word.toLocaleLowerCase(lang)) fails.push(`card ${i + 1}: graphemes ≠ word`);
          words.push(word); noDup(c, i, 'card');
          const first = level === 'sound' ? g[0] : [...word.toLocaleLowerCase(lang)][0];
          const at = g.indexOf(L);
          const stamped = c.dataset.lcsHit === '1';
          if (unit) {
            // face 5: hit iff the unit is ONE grapheme; a foil carries no unit grapheme AND no unit substring
            const derived = root.dataset.lcsUnitPos === 'initial' ? g[0] === unit : g.includes(unit);
            if (derived !== stamped) fails.push(`card ${i + 1}: "${word}" stamped hit=${stamped ? 1 : 0} but unit ${unit} ${derived ? 'is' : 'is not'} a grapheme`);
            if (stamped) hitN++;
            else {
              foilN++;
              if (nfd(word).includes(unit)) fails.push(`card ${i + 1}: foil "${word}" contains the unit ${unit}`);
              if (unitFoilPolicy === 'components' && ![...unit].every((ch) => nfd(word).includes(ch))) fails.push(`card ${i + 1}: foil "${word}" does not carry every letter of ${unit}`);
            }
          } else {
            // (2026-12-16) fr: é, è, ê begin with the letter e (isHit)
            const derived = scope === 'initial' ? (first === L || (String(lang).slice(0, 2) === 'fr' && L === 'e' && level !== 'sound' && /^[éèê]$/.test(first)))
              : scope === 'final' ? (g.length > 1 && g[g.length - 1] === L && g.indexOf(L) === g.length - 1)
                : scope === 'medial' ? (g.length > 2 && g[0] !== L && g[g.length - 1] !== L && g.includes(L)) : at > 0;
            if (derived !== stamped) fails.push(`card ${i + 1}: "${word}" stamped hit=${stamped ? 1 : 0} but ${scope === 'initial' ? 'begins with ' + first : 'letter at ' + at}`);
            if (stamped) { hitN++; if (scope === 'anywhere' && at < g.length - 1) medialN++; }
            else {
              foilN++;
              if (scope === 'initial' && first === L) fails.push(`card ${i + 1}: foil "${word}" begins with ${L}`);
              const carries = nfd(word).includes(L);
              if (carries) carriers++;
              if (policy === 'initial') {
                // Level Set: the harder "inside" page — every foil BEGINS with the letter and carries it nowhere else
                if (!(g[0] === L && g.indexOf(L, 1) < 0 && [...nfd(word)].filter((c) => c === L).length === 1)) fails.push(`card ${i + 1}: foil "${word}" does not begin with ${L} (only)`);
              } else if (policy !== 'pair-noninitial' && carries) fails.push(`card ${i + 1}: foil "${word}" contains ${L}`);
              if (policy === 'avoid' && !avoid.includes(first)) fails.push(`card ${i + 1}: foil "${word}" does not begin with an avoid letter (${avoid.join('/')})`);
              if (first === pair) pairN++;
            }
          }
          const img = c.querySelectorAll('img');
          if (img.length !== 1 || !img[0].complete || img[0].naturalWidth === 0) fails.push(`card ${i + 1}: picture missing/broken`);
          if (c.querySelector('text') || c.textContent.trim()) fails.push(`card ${i + 1}: text on a hunt card`);
        });
        if (hitN !== wantHits) fails.push(`${hitN} hits, want ${wantHits}`);
        if (foilN !== wantCards - wantHits) fails.push(`${foilN} foils, want ${wantCards - wantHits}`);
        if (minMedial && medialN < minMedial) fails.push(`${medialN} medial hits < ${minMedial}`);
        if (policy === 'pair-noninitial') {
          if (carriers !== 1) fails.push(`pair-noninitial: ${carriers} foils carry ${L} non-initially, want exactly 1`);
          if (pairN < 2) fails.push(`pair-noninitial: ${pairN} foils begin with the pair letter ${pair}, want >= 2`);
        }
      }

      // zone 1 — the letter lanes (upper / lower, or upper only on a slim face), reps and empty slot, model solid
      const slim = root.dataset.lcsLanes === 'upper';
      const lanes = [...root.querySelectorAll('[data-lcs-prim="trace-letter"]')];
      const laneTexts = lanes.filter((l) => !l.closest('[data-lcs-letter-card]')).map((l) => l.dataset.lcsText);
      const wantLanes = slim ? [U] : [U, L];
      if (laneTexts.join('|') !== wantLanes.join('|')) fails.push(`trace lanes ${JSON.stringify(laneTexts)}, want ${JSON.stringify(wantLanes)}`);
      lanes.forEach((l) => {
        if (l.querySelectorAll('text').length && +l.dataset.lcsStrokes) {
          // stroke-order badges are legal text only on large lanes; none here (glyphH < 80)
          fails.push(`lane ${l.dataset.lcsText}: <text> in a trace lane`);
        }
        if (!l.closest('[data-lcs-letter-card]') && !l.dataset.lcsEmptySlot) fails.push(`lane ${l.dataset.lcsText}: no empty slot`);
      });
      const card = root.querySelector('[data-lcs-letter-card]');
      const wantCard = face === 'unit' ? U : U + L;
      if (!card || card.dataset.lcsLetterCard !== wantCard) fails.push('letter card missing or wrong text');

      // zone 3 — two stacked write rows, ONE solid model each (absent on the slim faces)
      const writes = [...root.querySelectorAll('[data-lcs-zone="write"] [data-lcs-prim="trace-word"]')];
      const wTexts = writes.map((w) => w.dataset.lcsText);
      const hasWrite = !!root.querySelector('[data-lcs-zone="write"]');
      if (hasWrite && (wTexts.length !== 2 || wTexts[0] !== U || wTexts[1] !== L)) fails.push(`write rows ${JSON.stringify(wTexts)}, want [${U},${L}]`);
      if (!hasWrite && !['positions', 'word-hunt', 'pair'].includes(face)) fails.push('write rows missing');
      writes.forEach((w) => {
        if (w.dataset.lcsReps !== '1') fails.push(`write row ${w.dataset.lcsText}: reps ${w.dataset.lcsReps}`);
        const paths = [...w.querySelectorAll('path')];
        if (paths.some((p) => p.getAttribute('stroke-dasharray'))) fails.push(`write row ${w.dataset.lcsText}: dashed model`);
        if (w.querySelectorAll('text').length) fails.push(`write row ${w.dataset.lcsText}: <text>`);
      });

      // the answer is never printed: no text node equals a stamped word
      const walker = document.createTreeWalker(document.querySelector('.ws-page'), NodeFilter.SHOW_TEXT);
      const wl = new Set(words.map((w) => w.toLocaleLowerCase(lang)));
      let n;
      while ((n = walker.nextNode())) {
        const t = n.textContent.trim().toLocaleLowerCase(lang);
        if (t && wl.has(t)) fails.push(`text node prints a hidden word: "${t}"`);
      }
      return fails;
    });
  },
};
// live fix round 4 (2026-11-30, BRIEF-4 item 16): letter / sound of the week: the child hears the first sound of every picture; a drawing the child names otherwise is never shown without its
// word (lib/ask-guard.js — a page that showed none keeps its draw)
// (live fix round 6, C24: the bank pins each word to one drawing; a drawing named otherwise is refused even with its word printed)
// (live fix round 7, REVIEW-8: one of each look-alike group per sheet on the letter pages too)
require('../../lib/ask-guard.js').guard(module.exports, ["K-317","K-325","K-326","K-327","K-328","G1-311"], { named: true, clash: true });
