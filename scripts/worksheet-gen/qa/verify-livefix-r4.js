#!/usr/bin/env node
/**
 * Live fix round 4 (2026-11-30, the native re-check of round 3, BRIEF-4): one gate for the source fixes, every check
 * poisoned (each poison must FAIL on its own check; the real source must PASS).
 *
 *   C1 a word with two accepted genders (lib/picture-rules-r4.js DUAL_GENDER) is on no article page (K-288 / K-306 /
 *      K-307 / G1-292, the K-324 article cards), and the sv clothing replacement copy holds no keyboard
 *   C2 the picture word cards never put two look-alikes on one sheet (cattle; the jet and the airplane; de/sv/da/no the
 *      kite and a dragon or dinosaur)
 *   C3 a page that asks for the name without printing it never shows a round orange look-alike fruit or a picture with two
 *      regional names (K-288 picture-only, K-221 / K-226 / K-228 sound pages, the K-352 rhyme judge)
 *   C4 an abstract or mass noun is never counted (countable false), never on a one-or-many or article page
 *   C5 the drawings named otherwise are refused where they print or ask a word (the stork-pelicans, the dartboard, the bat,
 *      the rosette in sv/no/es/pt, nl «straaljager», pt «clementina», the abstract-word drawings) and kept where their word
 *      is right; the pinned lists (category bank, spelling rules, word-problem stories) hold none
 *   C6 a read-and-do strip never holds two pictures one word names, nor a kite beside a dragon / dinosaur in de/sv/da/no
 *   C7 future literacy waves: no copy on the 4th of July outside en (build-waves + the two configs)
 *   C8 åk 1 letter pages: the picture names (the answers to a reader) are on the teacher's page, never the child's; the
 *      förskoleklass pages keep them
 *   C9 the Swedish text: the pointer line, the heart notes (pages + tool), the Rätta line, «Jag är sju år.», the G1-749 last
 *      step, the words that fit Sam, the rhyme words, the saga cards as drawn, «ram» said by the teacher, «en mobiltelefon»
 *   C10 every åk 1 dictation word is written as said (letters introduced by the stage, no unsaid letter, no ck/ng/sj/tj/kj,
 *       no soft k or g, no double consonant before the length page)
 *   C11 the second pass (the reverse scans of every live page): every other family that asks for a picture's name (letter
 *       and sound of the week, sound boxes, letter teams, syllable reading, rhyming, the German Fibel O/S — the cloze
 *       sentences name their answer and are not guarded; its one riddle two fruits fitted is rewritten) never
 *       shows a refused-name drawing without its word (lib/ask-guard.js), nor do the spelling faces that show a picture
 *       without its word (bins, anchor); a one-or-many page (K-287 family) never counts an abstract picture; an article
 *       card theme that cannot keep two articles without a two-gender word REFUSES (the no sport / da toys copies); the
 *       pool toggle is off outside a redraw. Checked with its own reading of the page (pictures, words printed), not with
 *       the guard's.
 *
 *   node scripts/worksheet-gen/qa/verify-livefix-r4.js            (real + every poison, each in its own process)
 *   node scripts/worksheet-gen/qa/verify-livefix-r4.js --poison=P3 (one poisoned run: exits 1 when the poison is caught)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const { execFileSync } = require('child_process');
const WG = path.resolve(__dirname, '..');
const F = (p) => path.join(WG, p);
const MT = path.resolve(WG, '..', '..', 'mini tools');
const POISONS = {
  P1: [F('types/k/K-288-articles.js'), (s) => s.replace('new Set((R4.DUAL_GENDER[loc] || []).concat(', 'new Set(([]).concat('), /^C1 /],
  P2: [F('types/k/K-324-picture-word-cards.js'), (s) => s.replace('  if (loc && R4.sheetClash(ks, loc)) return true;\n', '').replace('  if (loc && R4.sheetClash(ks, loc)) return true;\r\n', ''), /^C2 /],
  P3: [F('types/_shared/lit-sound-match.js'), (s) => s.replace("const r4 = require('../../lib/picture-rules-r4.js').askPics(String(locale || 'en').slice(0, 2));", 'const r4 = {};'), /^C3 /],
  P4: [F('lib/b2-common.js'), (s) => s.replace(' && !(e.vocabKey && R4.ABSTRACT.has(String(e.vocabKey).toLowerCase()))', ''), /^C4 /],
  P5: [F('lib/b2-common.js'), (s) => s.replace('  return R4.namedPic(theme, noun, loc, keyOfPic(theme, noun));', '  return false;'), /^C5 /],
  P6: [F('types/g1/G1-308-read-and-do.js'), (s) => s.replace('picked.some((b, j) => j > i && sameWord(a, b))) || (loc && R4.sheetClash(', 'false) || (false && R4.sheetClash('), /^C6 /],
  P7: [F('tools/level-set/articles.config.js'), (s) => s.replace("...(loc === 'en' ? [] : ['4th of July'])", ''), /^C7 /],
  P8: [F('types/_shared/bokstavsblad-sv.js'), (s) => s.replace("...(F ? {} : { off: true }) }].concat(bottom.teach);", '}].concat(bottom.teach);'), /^C8 /],
  P9: [F('types/_shared/sv-a-kit.js'), (s) => s.replace("{ b: 'Nästa sida, Till läraren,', t: 'är bara för dig. Dela inte ut den till barnen.' }", "{ b: 'Lärarsidan:', t: 'nästa sida är bara för dig. Skriv inte ut den till barnen.' }"), /^C9 /],
  P10: [F('types/_shared/bocker-sv.js'), (s) => s.replace("const fit = words.filter((x) => x.ok && x.w !== 'snäll')", "const fit = words.filter((x) => x.w !== 'snäll')"), /^C9 /],
  P11: [F('types/_shared/bokstavsblad-sv.js'), (s) => s.replace("const SAID_ONLY = new Set(['ram']);", 'const SAID_ONLY = new Set([]);'), /^C9 /],
  P12: [F('data/literacy/sv-a.js'), (s) => s.replace("d: ['dal', 'dra', 'du', 'bad']", "d: ['dal', 'dra', 'du', 'dag']"), /^C10 /],
  P14: [F('types/g1/G1-213-word-problems.js'), (s) => s.replace('    if (pickNouns.some(off)) {', '    if (false) {'), /^C5 /],
  P13: [F('lib/word-problems-levelset.js'), (s) => s.replace('    if (B2.excluded(n.vocabKey, loc) || B2.picExcluded(theme, n.noun, loc)) continue;', ''), /^C5 /],
  P15: [F('types/g1/G1-309-rhyming-words.js'), (s) => s.replace("require('../../lib/ask-guard.js').guard(module.exports,", 'void (module.exports,'), /^C11 /],
  P16: [F('types/k/K-317-letter-of-the-week.js'), (s) => s.replace("require('../../lib/ask-guard.js').guard(module.exports,", 'void (module.exports,'), /^C11 /],
  P17: [F('types/g2/G2-315-spelling-rules.js'), (s) => s.replace('  if (!ASK_FACES.has(face) || !picks.some(asks)) return picks;', '  return picks;'), /^C11 /],
  P18: [F('types/k/K-287-singular-plural.js'), (s) => s.replace('    if (drawn.some(r4Off)) {', '    if (false) {'), /^C11 /],
  P19: [F('types/k/K-324-picture-word-cards.js'), (s) => s.replace("    if (drawn.some((e) => (R4.DUAL_GENDER[loc] || []).includes(keyLc(e))) || R4.sheetClash(new Set(drawn.map(keyLc)), loc)) throw", '    if (false) throw'), /^C11 /],
  P20: [F('lib/b2-common.js'), (s) => s.replace('  _askOff = on ? loc : null;', '  _askOff = on ? loc : _askOff;'), /^C11 /],
  P21: [F('types/g1/G1-309-rhyming-words.js'), (s) => s.replace('  if (!B2.askOffOn(loc)) return bank;', '  return bank;'), /^C11 /],
};
const poisonArg = (process.argv.find((a) => a.startsWith('--poison=')) || '').slice(9) || null;
function installPatched(file, fn) {
  const src = fs.readFileSync(file, 'utf8');
  const out = fn(src);
  if (out === src) throw new Error('poison needle gone: ' + path.basename(file));
  const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file));
  m._compile(out, file); m.loaded = true; require.cache[file] = m;
}
if (poisonArg && POISONS[poisonArg]) installPatched(POISONS[poisonArg][0], POISONS[poisonArg][1]);

const { loadType } = require(F('lib/load-types.js'));
const { makeRng, instanceSeed } = require(F('lib/rng.js'));
const { enumerate } = require(F('enumerate.js'));
const R4 = require(F('lib/picture-rules-r4.js'));
const B2 = require(F('lib/b2-common.js'));
const M = require(F('image-cache/resolve.js')).manifest();
const picsOf = (html) => [...new Set([...String(html).matchAll(/themes-512\/([^"@]+)@/g)].map((m) => decodeURIComponent(m[1])))];
// (live fix round 7: a model pill of the spelling rule box prints its whole word beside its picture — the picture is named there;
// only the card pictures, whose word the child spells into gaps, stand without their word. vehicles/ship, refused in every language
// since REVIEW-8, is an es rule model)
const cardPicsOf = (html) => { const $ = require('cheerio').load(String(html), null, false); $('[data-lcs-model]').remove(); return picsOf($.html()); };
const keyOf = (p) => { const [t, n] = p.split('/'); const e = M.themes[t] && M.themes[t].nouns[n]; return e && e.vocabKey ? String(e.vocabKey).toLowerCase() : null; };
const text = (h) => String(h).replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const themesWith = (keys, bw) => Object.keys(M.themes).filter((t) => (bw === undefined || !!M.themes[t].bw === bw) && Object.values(M.themes[t].nouns).some((e) => e.vocabKey && keys.includes(String(e.vocabKey).toLowerCase())));
async function tryBuild(id, o, c) { try { return await loadType(id).build(o, c); } catch (e) { return null; } }
/** a live deck by its deck id alone: the wave whose short id the deck id carries (as the publish path finds it) */
const shortOf = (id) => String(id).replace(/[^a-z0-9]/gi, '').replace(/^wave0*/i, 'w');
function liveBuild(deckId) {
  const ws = deckId.split('-')[1];
  for (const f of fs.readdirSync(F('waves')).filter((x) => x.endsWith('.json') && !x.startsWith('_'))) {
    let w; try { w = JSON.parse(fs.readFileSync(F('waves/' + f), 'utf8')); } catch (e) { continue; }
    if (shortOf(w.id) !== ws) continue;
    let b = null; try { b = deckBuild(f, deckId); } catch (e) { return { err: e.message }; }
    if (b) return b;
  }
  return { err: 'no wave' };
}
/** a live deck's instance from its wave (deck id → the instance enumerate gives) */
function deckBuild(waveFile, deckId) {
  const w = JSON.parse(fs.readFileSync(F('waves/' + waveFile), 'utf8'));
  const it = enumerate(w).instances.find((x) => x.deckId === deckId);
  if (!it) return null;
  const seed = instanceSeed({ typeId: it.typeId, theme: it.cacheTheme, difficulty: it.difficulty, seedEpoch: w.seedEpoch || 1, variant: it.seedVariant || it.variant, unit: it.unit || null });
  return loadType(it.typeId).build({ theme: it.cacheTheme, difficulty: it.difficulty, locale: it.locale, unit: it.unit || null }, { rng: makeRng(seed), variant: it.variant || 1 });
}

async function checks() {
  const f = [];
  // C1
  {
    let pages = 0;
    for (const [L, keys] of Object.entries(R4.DUAL_GENDER)) {
      for (const th of themesWith(keys, false).slice(0, 6)) for (const [id, lv] of [['K-288', 1], ['K-288', 2], ['K-306', 2], ['K-307', 2], ['G1-292', 1], ['K-348', 1], ['K-348', 2]]) for (let v = 1; v <= 4; v++) {
        const b = await tryBuild(id, { theme: th, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c1|${id}|${L}|${th}|${lv}|${v}`), variant: v });
        if (!b) continue;
        pages++;
        const ks = picsOf(b.bodyHtml).map(keyOf);
        for (const k of keys) if (ks.includes(k)) f.push(`C1 ${id} ${L} ${th} L${lv} v${v}: «${k}» has two genders in ${L} and is on an article page`);
      }
    }
    const b = deckBuild('wave-art-sv.json', 'wsg-wartsv-g1292-clothing-d1-sv-v3');
    if (!b) f.push('C1 the sv clothing replacement copy does not build');
    else if (picsOf(b.bodyHtml).some((p) => keyOf(p) === 'keyboard')) f.push('C1 the sv clothing replacement copy holds the keyboard');
    if (pages < 150) f.push(`C1 only ${pages} article pages built (vacuous)`);
  }
  // C2
  {
    let pages = 0;
    for (const id of ['K-324', 'K-347', 'K-350']) for (const L of ['no', 'sv', 'de', 'pt', 'en', 'da']) for (const th of ['farm animals', 'farm animals bw', 'vehicles', 'Things That Fly', 'toys', 'zoo animals'])
      for (const lv of [1, 2, 3]) for (let v = 1; v <= 3; v++) {
        const b = await tryBuild(id, { theme: th, difficulty: lv, locale: L, unit: id === 'K-350' ? 'en' : null }, { rng: makeRng(`c2|${id}|${L}|${th}|${lv}|${v}`), variant: v });
        if (!b) continue;
        pages++;
        const g = R4.sheetClash(picsOf(b.bodyHtml).map(keyOf).filter(Boolean), L);
        if (g) f.push(`C2 ${id} ${L} ${th} L${lv} v${v}: two ${g} look-alikes on one sheet`);
      }
    if (pages < 300) f.push(`C2 only ${pages} card sheets built (vacuous)`);
    // the reviewer's page: no okse beside jak
    { const b = await liveBuild('wsg-wpwcno-k347-farm_animals_bw-d3-no-v4'); if (b.err) f.push('C2 the no farm animals card sheet (K-347) does not build: ' + b.err); else if (R4.sheetClash(picsOf(b.bodyHtml).map(keyOf).filter(Boolean), 'no')) f.push('C2 the no farm animals card sheet (K-347) holds two cattle look-alikes'); }
  }
  // C3
  {
    let pages = 0;
    for (const L of ['it', 'pt', 'de', 'en', 'sv', 'fr', 'es']) {
      for (const [id, lv] of [['K-288', 2], ['K-306', 2], ['K-307', 2]]) for (const th of ['fruits', 'breakfast', 'At the Supermarket']) for (let v = 1; v <= 5; v++) {
        const b = await tryBuild(id, { theme: th, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c3|${id}|${L}|${th}|${v}`), variant: v });
        if (!b) continue;
        pages++;
        for (const p of picsOf(b.bodyHtml)) if ((R4.ASK_KEYS[L] || new Set()).has(keyOf(p))) f.push(`C3 ${id} ${L} ${th} v${v}: ${p} stands unnamed`);
      }
      for (const id of ['K-221', 'K-226', 'K-228', 'K-352']) for (const lv of [1, 2, 3]) for (let v = 1; v <= (id === 'K-221' ? 40 : 8); v++) {
        const b = await tryBuild(id, { theme: null, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c3|${id}|${L}|${lv}|${v}`), variant: v });
        if (!b) continue;
        pages++;
        const ask = R4.askPics(L);
        for (const p of picsOf(b.bodyHtml)) if (ask[p]) f.push(`C3 ${id} ${L} L${lv} v${v}: ${p} is asked for by name`);
      }
    }
    if (pages < 300) f.push(`C3 only ${pages} naming pages built (vacuous)`);
    // the live fr beginning-sound pages that showed the orange
    for (const id of ['wsg-wlitall-k221-nothm-d2-fr', 'wsg-wlitall-k221-nothm-d2-fr-v4']) { const b = await liveBuild(id); if (b.err) f.push('C3 ' + id + ' does not build: ' + b.err); else for (const p of picsOf(b.bodyHtml)) if (R4.askPics('fr')[p]) f.push('C3 ' + id + ': ' + p + ' is asked for by name'); }
  }
  // C4
  {
    const V = B2.vocab();
    for (const k of R4.ABSTRACT) for (const L of ['en', 'fi', 'de', 'sv']) {
      const e = V[k] && V[k][L];
      if (e && B2.countable({ singular: e[0], plural: e[1], vocabKey: k })) f.push(`C4 «${k}» (${L}) counts as countable`);
    }
    if (!B2.countable({ singular: 'Statue', plural: 'Statues', vocabKey: 'statue' })) f.push('C4 a statue no longer counts (over-refusal)');
    let pages = 0;
    for (const L of ['fi', 'en', 'de']) for (const th of ['4th of July', 'thanksgivinng', 'weather', 'post office', 'activities']) for (const [id, lv] of [['K-307', 2], ['K-288', 2], ['G3-377', 2], ['G1-292', 1]]) for (let v = 1; v <= 3; v++) {
      const b = await tryBuild(id, { theme: th, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c4|${id}|${L}|${th}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      for (const p of picsOf(b.bodyHtml)) if (R4.ABSTRACT.has(keyOf(p))) f.push(`C4 ${id} ${L} ${th} v${v}: the abstract «${keyOf(p)}» is counted`);
    }
    if (pages < 20) f.push(`C4 only ${pages} counting pages built (vacuous)`);
  }
  // C5
  {
    const has = (th, noun, L) => B2.safeNouns(th, L).some((n) => n.noun === noun);
    // (round 6, REVIEW-6: the rosette is refused in en too — an American child says ribbon; the Statue of Liberty printed
    // «liberty» is refused everywhere — lib/picture-rules-r4.js round-6 block)
    const expect = [
      ['birds', 'pelican', R4.ALL, []], ['Things That Fly', 'pelican', R4.ALL, []], ['birds bw', 'pelican', [], ['en', 'sv', 'fi']],
      ['sports bw', 'dart', R4.ALL, []], ['sports bw', 'baseball', R4.ALL, []], ['activities', 'baseball', [], ['en', 'sv']],
      ['sports bw', 'rosette', ['sv', 'no', 'es', 'pt', 'en'], ['fr', 'fi']], ['vehicles', 'jet', ['nl'], ['sv', 'en']],
      ['fruits', 'clementine', ['pt'], ['es', 'it']], ['4th of July', 'liberty', ['sv', 'en'], []], ['activities', 'picnic', ['en', 'de'], []],
    ];
    for (const [th, noun, out, inn] of expect) {
      for (const L of out) if (has(th, noun, L)) f.push(`C5 ${L} ${th}/${noun}: still served (named otherwise)`);
      for (const L of inn) if (!has(th, noun, L)) f.push(`C5 ${L} ${th}/${noun}: refused where its word is right (over-refusal)`);
    }
    const IDX = require(F('lib/b3-picture-index.js'));
    for (const L of ['en', 'sv', 'nl']) if (IDX.candidates('pelican', L).some((c) => !/bw/i.test(c.theme))) f.push(`C5 ${L}: the cross-theme index still offers a stork-pelican`);
    const bank = JSON.parse(fs.readFileSync(F('data/literacy/word-meanings-g1.en.json'), 'utf8'));
    if (bank.things.pelican) f.push('C5 the category bank still has the pelican');
    { const b = await liveBuild('wsg-wartfi-k307-things_that_fly-d2-fi-v4'); if (b.err) f.push('C5 the fi flying-things page (K-307) does not build: ' + b.err); else if (picsOf(b.bodyHtml).some((p) => /\/pelican$/.test(p) && !/ bw/.test(p))) f.push('C5 the fi flying-things page (K-307) still shows the stork-pelican'); }
    if (/noun: 'pelican'/.test(fs.readFileSync(F('data/b3/spelling-rules.js'), 'utf8'))) f.push('C5 the spelling rules still pin the pelican');
    const WP = require(F('lib/word-problems-levelset.js'));
    if (WP.nounsFor && WP.nounsFor('fruits', 'pt').some((n) => n.vocabKey === 'clementine')) f.push('C5 pt story problems still count «clementinas»');
    if (WP.nounsFor && WP.nounsFor('fruits', 'en').some((n) => n.vocabKey === 'plum')) f.push('C5 en story problems still count the apple drawn for «plums»');
    // the published word-problem page (G1-238 fruits) drew its nouns past the exclusions: it printed «plums» under an apple
    for (const L of ['en', 'da', 'pt']) { const b = await liveBuild('wsg-wvarwpen-g1238-fruits-d2-en'.replace('wpen', 'wp' + L).replace(/-en$/, '-' + L)); if (b.err) f.push('C5 G1-238 ' + L + ' fruits does not build: ' + b.err); else if (picsOf(b.bodyHtml).some((p) => /\/plum$/.test(p))) f.push('C5 G1-238 ' + L + ' fruits still counts the apple drawn for «plums»'); }
  }
  // C6
  {
    let pages = 0;
    for (const id of ['G1-308', 'G1-338']) for (const L of ['sv', 'de', 'da', 'no', 'fr', 'es']) for (const th of ['toys', 'Things That Fly', 'household', 'At the Supermarket', 'sports']) for (let v = 1; v <= 6; v++) {
      const b = await tryBuild(id, { theme: th, difficulty: 2, locale: L, unit: null }, { rng: makeRng(`c6|${id}|${L}|${th}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      const ks = picsOf(b.bodyHtml).map(keyOf).filter(Boolean);
      const g = R4.sheetClash(ks, L);
      if (g) f.push(`C6 ${id} ${L} ${th} v${v}: ${g} look-alikes on one strip`);
      const V = B2.vocab();
      const ws = (k) => (V[k] && V[k][L] ? [V[k][L][0], V[k][L][1]].filter(Boolean).map((w) => w.toLowerCase()) : []);
      const u = [...new Set(ks)];
      for (let i = 0; i < u.length; i++) for (let j = i + 1; j < u.length; j++) if (ws(u[i]).some((w) => ws(u[j]).includes(w))) f.push(`C6 ${id} ${L} ${th} v${v}: «${u[i]}» and «${u[j]}» share a word`);
    }
    if (pages < 80) f.push(`C6 only ${pages} strips built (vacuous)`);
    { const b = await liveBuild('wsg-wradsv-g1308-toys-d2-sv-v3'); if (b.err) f.push('C6 the sv toys strip (G1-308) does not build: ' + b.err); else if (R4.sheetClash(picsOf(b.bodyHtml).map(keyOf).filter(Boolean), 'sv')) f.push('C6 the sv toys strip (G1-308) holds a kite beside a dinosaur'); }
  }
  // C7
  {
    const bw = fs.readFileSync(F('tools/level-set/build-waves.js'), 'utf8');
    if (!/LIT_HOLIDAY_DENY = \(loc\) => \[.*'4th of July'/.test(bw) || !/isLiteracy\(spec\) && LIT_HOLIDAY_DENY\(loc\)\.includes\(t\)/.test(bw)) f.push('C7 build-waves has no literacy holiday deny');
    for (const c of ['articles', 'picture-word-cards']) {
      const cfg = require(F('tools/level-set/' + c + '.config.js'));
      if (!cfg.themeDenyByLoc || !cfg.themeDenyByLoc('sv', 'K-288').includes('4th of July')) f.push(`C7 ${c}: sv may still get a 4th of July copy`);
      if (cfg.themeDenyByLoc && cfg.themeDenyByLoc('en', 'K-288').includes('4th of July')) f.push(`C7 ${c}: en lost the 4th of July (over-refusal)`);
    }
  }
  // C8 + C9 (Swedish pages)
  {
    const lead = (h) => [...((h.match(/<div class="sv-teach"[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '').matchAll(/<b>([^<]*)<\/b>/g)].map((m) => m[1]);
    let pages = 0;
    const ak1 = ['G1-710', 'G1-711', 'G1-714', 'G1-716', 'G1-719', 'G1-720', 'G1-724', 'G1-725'];
    for (const id of ak1.concat(['G1-715', 'G1-726', 'G1-729', 'G1-727', 'K-730', 'K-731', 'K-733'])) for (const lv of [1, 2, 3]) for (let s = 1; s <= 3; s++) {
      const b = await loadType(id).build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng(`c8|${id}|${lv}|${s}`), variant: s });
      pages++;
      const strip = lead(b.bodyHtml), tp = (b.extraPages || []).map((x) => x.bodyHtml).join('');
      const NAMES = /Bilderna( \([^)]*\))?:/i;   // (round 6: «Bilderna (gå igenom namnen tillsammans …):»)
      const onTeacher = NAMES.test(text(tp));
      const fk = id.startsWith('K-');
      const childNames = NAMES.test(strip);
      const mustMove = !fk && (ak1.includes(id) || (id === 'G1-727' && lv === 1) || (['G1-715', 'G1-726'].includes(id) && lv < 3) || id === 'G1-729');
      if (mustMove && childNames) f.push(`C8 ${id} L${lv} #${s}: the picture names are on the child's page`);
      if (mustMove && !onTeacher) f.push(`C8 ${id} L${lv} #${s}: the picture names are on no teacher's page`);
      if (fk && !childNames) f.push(`C8 ${id} L${lv} #${s}: a förskoleklass page lost its picture names (pre-readers keep them)`);
      if (tp && !strip.includes('Nästa sida, Till läraren,')) f.push(`C9 ${id} L${lv} #${s}: no pointer «Nästa sida, Till läraren, …»`);
      if (/Lärarsidan:|Skriv inte ut den/.test(b.bodyHtml)) f.push(`C9 ${id} L${lv} #${s}: the old pointer line`);
    }
    if (pages < 120) f.push(`C8 only ${pages} letter pages built (vacuous)`);
    const SVA = require(F('data/literacy/sv-a.js'));
    const H = SVA.HEART_WORDS;
    const notes = { och: 'hela ordet – vi säger å (ibland ock)', 'är': 'hela ordet – vi säger ä, r hörs sällan, och ä är inte infört än', 'på': 'hela ordet – p är inte infört än', 'någon': 'vi säger oftast nån – o låter som å, och i nån hörs inte g' };
    for (const [w, n] of Object.entries(notes)) if (!H[w] || H[w].why !== n) f.push(`C9 the ${w} note is not «${n}»`);
    const tool = JSON.parse(fs.readFileSync(path.join(MT, 'heart-words-sv.json'), 'utf8'));
    const och = tool.words.find((x) => JSON.stringify(x.boxes) === '["o","c","h"]');
    if (!och || och.note !== 'hela ordet är ett hjärta: vi säger å (ibland ock)') f.push('C9 the Hjärteord tool «och» note');
    const B = require(F('data/literacy/sv-b.js'));
    if (B.KEY_SENTENCES.some((x) => /sex år|sju år/.test(x)) || !B.KEY_SENTENCES.includes('Jag är stor.')) f.push('C9 G1-743: «Jag är sex år.» is false for åk 1 and «sju» is not readable at stage 9 — «Jag är stor.»');
    for (const s of [1, 2, 3]) {
      const d23 = await loadType('G1-723').build({ theme: null, difficulty: 2, locale: 'sv', unit: null }, { rng: makeRng('c9-723-' + s), variant: s });
      if (!text(d23.bodyHtml + (d23.extraPages || []).map((x) => x.bodyHtml).join('')).includes('Rätta: visa orden på tavlan, till exempel med verktyget Diktamensbänken. Barnen jämför ljud för ljud och rättar med grön penna.')) f.push('C9 G1-723: the Rätta line');
    }
    let last = 0;
    for (let s = 1; s <= 30 && last < 2; s++) {
      const b = await loadType('G1-749').build({ theme: null, difficulty: 3, locale: 'sv', unit: null }, { rng: makeRng('c9-749-' + s), variant: s });
      const t = text((b.extraPages || []).map((x) => x.bodyHtml).join(''));
      if (/saknas steg 4/.test(t)) { last++; if (!t.includes('På nivå 3 saknas steg 4: alla rimliga sista steg är rätt (till exempel ”Spola av borsten.” eller ”Skölj munnen.”).')) f.push('C9 G1-749 L3: the last missing step text'); }
    }
    if (!last) f.push('C9 G1-749 L3: no page with the last step missing (vacuous)');
    for (const lv of [1, 2, 3]) for (let s = 1; s <= 4; s++) {
      const b = await loadType('G1-734').build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng(`c9-734-${lv}-${s}`), variant: s });
      const chips = [...b.bodyHtml.matchAll(/data-svb-bankword="([^"]+)" data-svb-fits="(\d)"/g)].map((m) => ({ w: m[1], ok: m[2] === '1' }));
      const fit = chips.filter((c) => c.ok && c.w !== 'snäll').map((c) => c.w), sn = chips.some((c) => c.ok && c.w === 'snäll');
      const want = 'Orden som passar Sam: ' + (fit.length ? fit.join(', ') + (sn ? ' (snäll går att försvara)' : '') : 'snäll (det går att försvara)') + '.';
      const t = text((b.extraPages || []).map((x) => x.bodyHtml).join(''));
      if (!t.includes(want)) f.push(`C9 G1-734 L${lv} #${s}: the teacher's page does not say «${want}»`);
    }
    for (let s = 1; s <= 6; s++) {
      const b = await loadType('G1-736').build({ theme: null, difficulty: 2, locale: 'sv', unit: null }, { rng: makeRng('c9-736-' + s), variant: s });
      const t = text((b.extraPages || []).map((x) => x.bodyHtml).join(''));
      if (!/Rimorden:/.test(t)) f.push(`C9 G1-736 #${s}: no rhyme words`);
      if (/nu ror Ola och mor/.test(t) && !t.includes('stor – ror – mor')) f.push(`C9 G1-736 #${s}: the rhyme words miss «ror»`);
    }
    for (const lv of [1, 2, 3]) for (let s = 1; s <= 3; s++) {
      const b = await loadType('G1-735').build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng(`c9-735-${lv}-${s}`), variant: s });
      const t = text((b.extraPages || []).map((x) => x.bodyHtml).join(''));
      if (!/Korten: början – (en sjö mellan bergen|en drake)/.test(t)) f.push(`C9 G1-735 L${lv} #${s}: the cards are not named as drawn`);
      if (lv === 2 && !/(En bil|En båt) hör inte till berättelsen/.test(t)) f.push(`C9 G1-735 L2 #${s}: the card that does not belong is not named`);
    }
    let ramRows = 0;
    for (let s = 1; s <= 40; s++) {
      const b = await loadType('K-734').build({ theme: null, difficulty: 3, locale: 'sv', unit: null }, { rng: makeRng('c9-734k-' + s), variant: s });
      if (/data-sv-change="[a-zåäö]+&gt;ram"|data-sv-change="[a-zåäö]+>ram"/.test(b.bodyHtml)) { ramRows++; if (picsOf(b.bodyHtml).some((p) => /\/frame$|picture_frame|\/ram$/.test(p)) || /data-sv-change="rim>ram"[^>]*>\s*<div class="(dk|sv)-cell/.test(b.bodyHtml)) f.push(`C9 K-734 L3 #${s}: «ram» is a picture, not said`); if (!/rim blir ram/.test(text(b.bodyHtml + (b.extraPages || []).map((x) => x.bodyHtml).join('')))) f.push(`C9 K-734 L3 #${s}: «rim blir ram» is not said by the teacher`); }
    }
    if (!ramRows) f.push('C9 K-734 L3: no page with the rim → ram row (vacuous)');
    const k739 = await loadType('K-739').build({ theme: null, difficulty: 2, locale: 'sv', unit: null }, { rng: makeRng('c9-739'), variant: 1 });
    if (/en telefon\b/.test(text(k739.bodyHtml + (k739.extraPages || []).map((x) => x.bodyHtml).join(''))) || !B.MEANS.some((m) => m.id === 'telefon' && m.name === 'en mobiltelefon')) f.push('C9 K-739: «en mobiltelefon»');
  }
  // C10
  {
    const LETTERS = { 1: 'sola', 2: 'rim', 3: 'net', 4: 'ufå', 5: 'käv', 6: 'hjd', 7: 'gyp', 8: 'bö', 9: 'cxzwq' };
    const known = (s) => { let x = ''; for (let k = 1; k <= s; k++) x += LETTERS[k] || ''; return new Set(x); };
    const bad = (w, st) => {
      const lw = w.toLowerCase(), r = [];
      const K = known(st); if ([...lw].some((c) => /[a-zåäö]/.test(c) && !K.has(c))) r.push('a letter not yet introduced');
      if (/ck|ng|sj|tj|kj/.test(lw)) r.push('ck/ng/sj/tj/kj');
      if (/(^|[^s])k[eiyäö]/.test(lw)) r.push('soft k');
      if (/(^|[^n])g[eiyäö]/.test(lw)) r.push('soft g');
      if (/[aouåäöeiy]g$/.test(lw) && !/^(tåg)$/.test(lw)) r.push('an unsaid final g');
      if (/([bdfgklmnprst])\1/.test(lw) && st < 10) r.push('a double consonant before the length page');
      return r;
    };
    let words = 0;
    for (let n = 710; n <= 730; n++) {
      const id = 'G1-' + n;
      let t; try { t = loadType(id); } catch (e) { continue; }
      if (/heart/.test(String(t.svMode || '')) || [712, 717, 721, 728].includes(n)) continue;   // heart words: learned whole
      const st = t.svStage || 0;
      for (const lv of [1, 2, 3]) for (let s = 1; s <= 12; s++) {
        let b; try { b = await t.build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng(`c10|${id}|${lv}|${s}`), variant: s }); } catch (e) { continue; }
        const ws = [...b.bodyHtml.matchAll(/data-sv-(?:dict|dictword|build)="([^"]+)"/g)].map((m) => m[1]).filter((w) => !/s/.test(w));   // the dictated and the pictured-and-built words (never a sentence copied)
        for (const w of ws) { words++; const r = bad(w, st); if (r.length) f.push(`C10 ${id} L${lv}: «${w}» (stage ${st}): ${r.join(', ')}`); }
      }
    }
    if (words < 300) f.push(`C10 only ${words} dictated words read (vacuous)`);
  }
  // C11 — the gate's own reading: a refused-name drawing (askPics) on the page, and none of its word's forms printed
  {
    const V = B2.vocab();
    const safeLive = async (id) => { try { return await liveBuild(id); } catch (e) { return { err: e.message }; } };
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const unnamed = (b, L) => {
      const html = b.bodyHtml + (b.extraPages || []).map((x) => x.bodyHtml).join('');
      // a traced word is printed; so is a word the Fibel draws as letter paths (data-fd-read / -write / -sentence — live fix
      // round 7: the G1-684 level-2 read-and-match prints «Lamm» and «li-la» beside their pictures; a hunt's data-fd-word is not)
      const t = (text(html) + ' ' + [...html.matchAll(/data-lcs-text="([^"]*)"/g)].map((x) => x[1]).join(' ') + ' ' + [...html.matchAll(/data-fd-(?:read|write|sentence)="([^"]*)"/g)].map((x) => x[1]).join(' ')).toLowerCase();
      return picsOf(html).filter((p) => R4.askPics(L)[p]).filter((p) => {
        const e = V[keyOf(p)] && V[keyOf(p)][L];
        const ws = e ? [e[0], e[1]].filter(Boolean).map((w) => String(w).toLowerCase()) : [];
        return !ws.some((w) => new RegExp('(?<!\\p{L})' + [...w].map(esc).join('[\\s·‧•|\\-_]*') + '(?!\\p{L})', 'u').test(t));
      });
    };
    // the live pages the reverse scan found (their decks rebuilt from their waves)
    // (round 8: a page held-8 holds because the fixed source cannot build it is expected to REFUSE — it is never published with its fault)
    const HELD_R8 = new Set(['wsg-wlotwda-k317-nothm-d1-da-v17-ua']);
    for (const id of ['wsg-wrhyfr-g1309-nothm-d2-fr-v5-ueau', 'wsg-wlotwda-k317-nothm-d1-da-v17-ua', 'wsg-wyfade-g1684-nothm-d2-de', 'wsg-wdigfi-k378-nothm-d2-fi-v6']) {
      const L = id.split('-')[5];
      const b = await safeLive(id);
      if (HELD_R8.has(id)) { if (!b.err) f.push(`C11 ${id}: builds, but held-8 holds it (it cannot be built without its fault)`); continue; }
      if (b.err) f.push(`C11 ${id} does not build: ${b.err.slice(0, 100)}`);
      else for (const p of unnamed(b, L)) f.push(`C11 ${id}: ${p} without its word`);
    }
    for (const id of ['wsg-wsrlen-g2326-nothm-d2-en-v6-uckck', 'wsg-wsrlen-g2327-nothm-d3-en-v13-uckck']) {
      const b = await safeLive(id);
      if (b.err) f.push(`C11 ${id} does not build: ${b.err.slice(0, 100)}`);
      else if (cardPicsOf(b.bodyHtml).some((p) => R4.askKey('en', keyOf(p)))) f.push(`C11 ${id}: a refused-name picture without its word (spelling)`);
    }
    { const b = await safeLive('wsg-wsplit-k303-travel_and_holiday_bw-d3-it-v4'); if (b.err) f.push('C11 the it travel one-or-many page (K-303) does not build: ' + b.err.slice(0, 100)); else if (picsOf(b.bodyHtml).some((p) => R4.ABSTRACT.has(keyOf(p)))) f.push('C11 the it travel one-or-many page (K-303) still counts an abstract picture'); }
    // the two article-card copies (now replaced in their waves): built on their old theme and seed, they must refuse
    for (const [L, th, v] of [['no', 'sports bw', 2], ['da', 'toys bw 2', 4]]) {
      const b = await tryBuild('K-348', { theme: th, difficulty: 2, locale: L, unit: null }, { rng: makeRng(instanceSeed({ typeId: 'K-348', theme: th, difficulty: 2, seedEpoch: 1, variant: v, unit: null })), variant: v });
      if (b) f.push(`C11 K-348 ${L} ${th} copy ${v}: the article cards built (a two-gender word kept for want of another) — the theme must refuse`);
    }
    // the pinned lists under the redraw toggle (G1-309 rhyme classes, K-317 letter blocks): no refused-name drawing at all
    let tpages = 0;
    for (const L of ['fr', 'da', 'no', 'it', 'pt', 'en']) {
      B2.askOff(L, true);
      try {
        for (const id of ['G1-309', 'G1-343', 'K-317', 'K-325', 'K-328']) for (const lv of [1, 2, 3]) for (let v = 1; v <= 6; v++) {
          // built past the guard (an id it does not list), so a pinned list that ignores the toggle shows, not refused
          const T = loadType(id);
          let b = null;
          try { b = await T.build.call({ ...T, id: 'C11-unguarded' }, { theme: null, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c11t|${id}|${L}|${lv}|${v}`), variant: v }); } catch (e) { b = null; }
          if (!b) continue;
          tpages++;
          for (const p of picsOf(b.bodyHtml + (b.extraPages || []).map((x) => x.bodyHtml).join(''))) if (require(F('lib/should-fallback.js')).readAs(b, () => !!R4.askPics(L)[p])) f.push(`C11 ${id} ${L} L${lv} v${v}: ${p} drawn while the redraw toggle is on (a pinned list ignores it)`);
        }
      } finally { B2.askOff(L, false); }
    }
    if (tpages < 200) f.push(`C11 only ${tpages} pages built under the redraw toggle (vacuous)`);
    // sweeps over the guarded ids, the spelling faces and the one-or-many family
    let pages = 0;
    const guarded = ['K-317', 'K-325', 'K-326', 'K-327', 'K-328', 'G1-311', 'K-318', 'K-329', 'G1-312', 'G1-313', 'G1-314', 'G1-380', 'K-378', 'G1-394', 'G1-306', 'G1-309', 'G1-343', 'G1-345'];
    for (const id of guarded) for (const L of ['da', 'fr', 'sv', 'it', 'no', 'pt', 'es', 'fi']) for (const lv of [1, 2, 3]) for (let v = 1; v <= 3; v++) {
      const b = await tryBuild(id, { theme: null, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c11|${id}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      for (const p of require(F('lib/should-fallback.js')).readAs(b, () => unnamed(b, L))) f.push(`C11 ${id} ${L} L${lv} v${v}: ${p} without its word`);
    }
    for (const id of ['G2-326', 'G2-327']) for (const L of ['en', 'fr', 'it', 'pt', 'es']) for (const lv of [1, 2, 3]) for (let v = 1; v <= 8; v++) {
      const b = await tryBuild(id, { theme: null, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c11|${id}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      for (const p of cardPicsOf(b.bodyHtml)) if (R4.askKey(L, keyOf(p))) f.push(`C11 ${id} ${L} L${lv} v${v}: ${p} without its word (spelling)`);
    }
    for (const id of ['K-287', 'K-302', 'K-303', 'K-313']) for (const L of ['it', 'en', 'fi', 'de']) for (const th of ['travel and holiday bw', 'camping', 'weather', 'activities', 'summer']) for (let v = 1; v <= 3; v++) {
      const b = await tryBuild(id, { theme: th, difficulty: 3, locale: L, unit: null }, { rng: makeRng(`c11|${id}|${L}|${th}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      for (const p of picsOf(b.bodyHtml)) if (R4.ABSTRACT.has(keyOf(p)) || (L === 'fi' && R4.FI_MASS.has(keyOf(p)))) f.push(`C11 ${id} ${L} ${th} v${v}: the abstract «${keyOf(p)}» is counted`);
    }
    if (pages < 600) f.push(`C11 only ${pages} pages built (vacuous)`);
    // the pinned words swapped in place (the Level Set letter blocks, the de pf team) and the sv riddle two fruits fitted
    const LS = JSON.parse(fs.readFileSync(F('data/b3/letter-of-the-week-levelset.json'), 'utf8'));
    if (JSON.stringify(LS.da).includes('appelsin')) f.push('C11 the da letter blocks still hold «appelsin»');
    if (/"word":"pipa"/.test(JSON.stringify(LS.pt))) f.push('C11 the pt letter blocks still hold «pipa»');
    const DG = JSON.parse(fs.readFileSync(F('data/b5/digraphs-levelset.json'), 'utf8'));
    if (DG.de.newTeams.pf.items.some((x) => x.word === 'Pfannkuchen')) f.push('C11 the de pf team still holds «Pfannkuchen»');
    const CL = JSON.parse(fs.readFileSync(F('data/b4/cloze-levelset.json'), 'utf8'));
    const ok = (CL.sv.frames || []).find((x) => x.id === 'orange-klyftor');
    if (!ok || !/större än en mandarin/.test(ok.text)) f.push('C11 the sv riddle «… är orange och delas i klyftor» still fits apelsin and mandarin');
    if (/ask-guard/.test(fs.readFileSync(F('types/g1/G1-350-cloze.js'), 'utf8'))) f.push('C11 the cloze is guarded (its sentences name the answer: the guard would redraw named pages)');
    // the pool toggle is never left on
    // (a redraw happened in this run: the live fr rhyme page and the sweeps hold the orange)
    for (const L of R4.ALL) if (B2.picExcluded('fruits', 'orange', L)) f.push(`C11 the ask-off toggle is left on (${L}): the orange is refused on every page`);
  }
  return [...new Set(f)];
}

(async () => {
  const f = await checks();
  if (poisonArg) {
    const want = POISONS[poisonArg][2];
    const hit = f.find((x) => want.test(x));
    console.log(hit ? `${poisonArg}: killed (${hit.slice(0, 110)})` : `${poisonArg}: SURVIVED (${f.length} faults, none ${want})`);
    process.exit(hit ? 1 : 0);
  }
  console.log(`livefix r4: ${f.length} faults`);
  for (const x of f.slice(0, 40)) console.log('  FAIL ' + x);
  let survived = 0;
  for (const id of Object.keys(POISONS)) {
    let code = 0, out = '';
    try { out = execFileSync(process.execPath, [__filename, '--poison=' + id], { encoding: 'utf8', env: process.env, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { code = e.status; out = String(e.stdout || '') + String(e.stderr || ''); }
    const line = out.split('\n').find((l) => l.startsWith(id + ':')) || out.trim().split('\n').slice(-1)[0];
    if (code !== 1 || !/killed/.test(line)) { survived++; console.log('  POISON ' + (line || id + ' crashed')); } else console.log('  ' + line);
  }
  console.log(`poisons ${Object.keys(POISONS).length - survived}/${Object.keys(POISONS).length} killed`);
  console.log(f.length || survived ? 'FAIL' : 'PASS');
  process.exit(f.length || survived ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
