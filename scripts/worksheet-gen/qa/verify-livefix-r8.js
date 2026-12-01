#!/usr/bin/env node
/**
 * Live fix round 8 (2026-12-01, the native re-check of round 7, REVIEW-9, and the lead's three findings): one gate for the source
 * fixes, every check poisoned (each poison must FAIL on its own check; the real source must PASS), each check with a control that
 * must pass (the gate is not satisfied by refusing everything).
 *
 *   C35 REVIEW-9 classes, every language: the cabin drawn as a house, the trail scene, the cherry drawn as an apple, the envelope,
 *       the four-leaf clover, the fly agaric, the rope, the bracelet (a ring), a hospital band (a watch), hair and face drawn as a
 *       whole head, the round three-legged table, the arm that is a hand, the kitchen scene — never unnamed where the name is
 *       asked; the abstract words under a picture (autumn, Halloween, Christmas, Easter, harvest, camp, cold, hot, liberty,
 *       science, delivery), the bow printed «barrette», the earmuffs drawn as headphones, the black-and-white apricot, and
 *       the cherry / cabin / rope drawings named otherwise wherever printed or asked; sv heater, sv post van. Controls: the log
 *       cabin, the pair of cherries, the other tables, en heater are left alone. The vocabulary: sv «Kälke», da «Kælk», fi
 *       «Korvalaput» (both forms), sv / da sleigh «Släde» / «Slæde» kept.
 *   C36 names in a lower-case label keep their capital (lib/proper-nouns.js through b2-common displayWord): «US», «Halloween»
 *       (en), «Rudolf» (no), «pallina di Natale» (it), «Jorden» (sv); controls «halloween» (sv), «hund», «ver de terre». The
 *       letter-week word hunt (K-327) never prints a name on a lower-case row (en earth, fi maa, it terra, nl aarde, no neptun).
 *   C37 look-alike groups: chinchilla with the mice, dresser / nightstand, wardrobe / cabinet (must); vulture / eagle, jeep / car,
 *       waffle / pie, robin / bird, bud / tulip, trombone / trumpet, nl mitten / mittens (SHOULD: flagged should); a category word
 *       beside its members (bird, flower, fish): the word-to-picture page G1-314 never offers a bird beside the word «bird».
 *   C38 one-or-many cards (K-349): the colours theme refused (the drops are no countable nouns); fruits builds.
 *   C39 the Swedish texts: K-328 names both letters of the pair, the dolphin rhyme ends the line, the subtraction frame has no
 *       «försvinner».
 *   C40 no it level-3 article page (il / lo / la / l') is listed in place at a smaller grid (too weak a mix).
 *   C42 the SHOULD fallback (lib/should-fallback.js): a page that refuses to build only because of the should refusals builds
 *       once more with them lifted (sv K-306 education bw, the umbrella) and still shows no MUST refusal; the switch is restored;
 *       the cached refusal map never carries the lifted state; a page that builds the first time is the same bytes without it.
 *   C43 REVIEW-10 ruling 1: a card page prints the everyday NOUN (no activity word, weather adjective, abstract word under a
 *       picture), in the card context only — the verb-form and weather-symbol pages keep those drawings
 *   C44 REVIEW-10 ruling 2: the vocabulary corrections; the post-office van under the key mail-truck
 *   C45 REVIEW-10 ruling 3: drawings named otherwise wherever printed or asked; asked-role refusals scoped to the languages
 *       whose other name differs (controls: es «remo», en «purse», en / es «goggles»)
 *   C46 the wrapper chain goes on a spec once (lib/load-types.js): loading the types again changes no build, and a page builds the
 *       same whatever was built before it in the process
 *   C47 REVIEW-11 / R11-1: a non-rhyming choice never rhymes or near-rhymes BY SOUND (lib/rhyme-sound.js) with the rhyming words it
 *       stands beside — the reviewer's pairs fire (fr /o/, sv -eːt, nl -aːn, pt assonance and -ino/-ina, fi -ukka/-ukko, -io, -kko,
 *       -allo/-alo, sv klocka/stock) and correct pairs pass (en cat/cap, fr /o/ - /ɔ̃/, fi juna/kana, de Krone/Sonne); every rhyme
 *       face (G1-309 rows, judge, sort, couplet, string; K-232, K-537, K-538, K-539) in 11 languages measured on its page: no choice
 *       meets its row, no «no» card rhymes, no two classes of one page meet; the reviewer's foils are never drawn on the pages it
 *       names, nor sv «Strand» anywhere (data/literacy/rhyme-page-foils-r8.json)
 *   C48 REVIEW-11 R11-2 / R11-4: the letter-page musts are refused on the asking pages whatever the page prints (lib/ask-guard.js
 *       TEACHER_WORD_NO_HELP): da «krus» (the mug: «kop»), es «sofá» («sillón»), pt «seringa» («injeção»), sv «romb» / «kub», and the
 *       finger drawn as a whole hand in every language — never on a letter-of-the-week page (K-317, K-325, K-326, K-328)
 *   C49 the silent-page audit (pages a source rebuilt unchanged although a rule refuses their drawing in that role): the German Fibel
 *       types are ask-guarded (no refused drawing asked without its word); the question-word pages never deal a refused place (the
 *       cottage drawn as a house above «cabin»); the rhyme pages never show a drawing named otherwise; the spelling pages never ask a
 *       letter-page must (the finger drawn as a hand)
 *   C50 REVIEW-12 / R12-2: the escapes of the R11-1 sound test are closed — the u of «qu» / «gu» is no vowel (pt «panqueca»), a rime with a
 *       vowel before it is a near rhyme in es / it / pt (it «zaino» / -ino); on the G1-309 rows face no choice rhymes with any row's class
 *       on the page, nor (es / it / pt / fi) with any target word, nor by the other name a child gives it (fr «voilier»: «bateau»)
 *   C51 (round 9, R12-1) the German Fibel hunts: a foil whose drawing is a MUST where the name is asked, under the Fibel's own word
 *       (the ship a child calls «Boot», the fly agaric, the soccer ball, the lamb), gives way to the next foil of the same shuffle —
 *       built unguarded, so the Fibel's own rule is what is measured; and every hunt still builds (the give-way takes no page away)
 *   C41 article pages: en mass nouns in a container (lemonade …), fr / es the footed bowl, the bookshelf with doors where the
 *       cupboard takes another article (sv de pt it da no; not nl fr), the sv school umbrella and the fi celery (SHOULD).
 *
 *   node scripts/worksheet-gen/qa/verify-livefix-r8.js             (real + every poison, each in its own process)
 *   node scripts/worksheet-gen/qa/verify-livefix-r8.js --poison=P1  (one poisoned run: exits 1 when the poison is caught)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const { execFileSync } = require('child_process');
const WG = path.resolve(__dirname, '..');
const F = (p) => path.join(WG, p);
const ALL = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
// poisons on a module: [file, transform, the check it must trip]; poisons on a data text the gate reads: [file, transform, check, 'text']
const POISONS = {
  P1: [F('lib/picture-rules-r7-data.js'), (s) => s.replace(/"post office\/envelope":\[\d+,"[^"]*"(,"[^"]*")?\],?/, ''), /^C35 /],
  P2: [F('lib/picture-rules-r4.js'), (s) => s.replace("  'miscellaneous/autumn': SEVEN(ALL,", "  'miscellaneous/autumn-off': SEVEN(ALL,"), /^C35 /],
  P3: [F('lib/b2-common.js'), (s) => s.replace("return m === 'keep' ? word : lowerLabel(word, loc);", "return m === 'keep' ? word : word.toLocaleLowerCase(loc);"), /^C36 /],
  P4: [F('types/k/K-317-letter-of-the-week.js'), (s) => s.replace('    if (capIdx.has(k) || !isName(rows[k].word, cfg.locale)) continue;', '    continue;'), /^C36 /],
  P5: [F('lib/picture-rules-r4.js'), (s) => s.replace("for (const keys of [['gerbil','hamster','mouse','chinchilla'],", "for (const keys of [['gerbil','hamster','mouse'],"), /^C37 /],
  P6: [F('lib/picture-rules-r4.js'), (s) => s.replace("SHEET_GROUPS.push({ id: 'r9s-jeep', keys: ['car','jeep'], locales: null, should: true });", "SHEET_GROUPS.push({ id: 'r9s-jeep', keys: ['car','jeep'], locales: null });"), /^C37 /],
  P7: [F('lib/picture-rules-r4.js'), (s) => s.replace(/SHEET_GROUPS\.push\(\{ id: 'r9h-bird',[^\n]*\n/, ''), /^C37 /],
  P8: [F('types/k/K-349-picture-word-cards-one-and-many.js'), (s) => s.replace("    if (/^colou?rs$/i.test(", "    if (false && /^colou?rs$/i.test("), /^C38 /],
  P9: [F('i18n/strings.sv.json'), (s) => s.replace('Börjar ordet på {U} eller {PU}? Välj rätt bokstav', 'Börjar ordet på {U}? Välj rätt bokstav'), /^C39 /, 'text'],
  P10: [F('lib/picture-rules-r7-data.js'), (s) => s.replace(/"household bw\/bookshelf":"U\|\d+",?/, ''), /^C41 /],
  P11: [F('lib/b2-common.js'), (s) => s.replace('const loadVocab = () => platform.vocab();', "const loadVocab = () => { const v = platform.vocab(); v.sled.sv = ['Släde', 'Slädar', 'n']; return v; };"), /^C35 /],
  P12: [F('data/literacy/in-place-grid.json'), (s) => s.replace(/^\{\n/, '{\n "K-288|it|fruits|3||3|": { "grid": { "cards": 6 }, "why": "poison", "slug": "poison", "loc": "it" },\n'), /^C40 /, 'text'],
  P13: [F('data/word-problems/frames.js'), (s) => s.replace('"Det ligger {n1} {noun} på bordet. {n2} {noun} ramlar ner. Hur många {noun} ligger kvar på bordet?"', '"{name} har {n1} {noun}. Sedan försvinner {n2} {noun}. Hur många {noun} är kvar?"'), /^C39 /, 'text'],
  P14: [F('lib/proper-nouns.js'), (s) => s.replace("  rudolph: { en: ['Rudolph', 'Rudolphs'],", "  rudolph: { en: ['rudolph', 'Rudolphs'],").replace("da: ['Rudolf', 'Rudolfer'], no: ['Rudolf', 'Rudolfer']", "da: ['Rudolf', 'Rudolfer'], no: ['rudolf', 'Rudolfer']"), /^C36 /],
  P15: [F('lib/should-fallback.js'), (s) => s.replace("      if (!REFUSAL.test(String((err && err.message) || ''))) throw err;", '      throw err;'), /^C42 /],
  P16: [F('lib/should-fallback.js'), (s) => s.replace("catch (e2) { throw err; } finally { R4.setShouldFallback(false); }", 'catch (e2) { R4.setShouldFallback(false); throw err; }'), /^C42 /],
  P17: [F('lib/picture-rules-r4.js'), (s) => s.replace("const _ck = loc + (shouldOff() ? '~should-lifted' : '');", 'const _ck = loc;'), /^C42 /],
  P18: [F('lib/picture-rules-r4.js'), (s) => s.replace("if (a7 && !(a7[0] === 'S' && shouldOff()) && ", "if (a7 && !(shouldOff()) && "), /^C42 /],
  P19: [F('lib/picture-rules-r4.js'), (s) => s.replace('  if (e && e.locales.includes(loc) && !(e.should && shouldOff())) return true;', '  if (e && e.locales.includes(loc) && !shouldOff()) return true;'), /^C42 /],
  P20: [F('lib/load-types.js'), (s) => s.replace('const wrapInPlace = (spec) => wrapShould(wrapCard(wrapInPlace0(spec)));', 'const wrapInPlace = (spec) => wrapShould(wrapInPlace0(spec));'), /^C43 /],
  P21: [F('lib/picture-rules-r4.js'), (s) => s.replace("'K-324', 'K-347'", "'K-324-off', 'K-347'"), /^C43 /],
  P22: [F('lib/card-context.js'), (s) => s.replace('    try { return build0.call(this, params, ctx); } finally { R4.setCardContext(false); }', '    return build0.call(this, params, ctx);'), /^C43 /],
  P23: [F('image-cache/resolve.js'), (s) => s.replace(", 'post office': { truck: 'mail-truck' }", ''), /^C44 /],
  P24: [F('lib/b2-common.js'), (s) => s.replace('const loadVocab = () => platform.vocab();', "const loadVocab = () => { const v = platform.vocab(); v.evergreen.de = ['Immergrün', 'Immergrüne', 'm']; return v; };"), /^C44 /],
  P25: [F('lib/picture-rules-r4.js'), (s) => s.replace("  'bakery/eclair': SEVEN(ALL,", "  'bakery/eclair-off': SEVEN(ALL,"), /^C45 /],
  P26: [F('lib/picture-rules-r7-data.js'), (s) => s.replace(/"camping\/lake":\[\d+,"[^"]*"(,"[^"]*")?\],?/, ''), /^C45 /],
  P27: [F('lib/picture-rules-r4.js'), (s) => s.replace("a7[2] && a7[2].split(' ').includes(loc)", '/^SHOULD/.test(String(w7))'), /^C42 /],
  P28: [F('lib/load-types.js'), (s) => s.replace('  if (!spec || spec[CHAINED]) return spec;', '  if (!spec) return spec;'), /^C46 /],
  P29: [F('types/g1/G1-309-rhyming-words.js'), (s) => s.replace('          if (RS.clash(byId.get(x.cls).sound, r.cls.sound, loc) || pageFoilOff(x.m) || meetsPage(', '          if (pageFoilOff(x.m) || meetsPage('), /^C47 /],
  P41: [F('lib/rhyme-sound.js'), (s) => s.replace('  const V = (i) => isV(w[i]) && !glideU(i);', '  const V = (i) => isV(w[i]);'), /^C50 /],
  P42: [F('lib/rhyme-sound.js'), (s) => s.replace("    if (sub(A, B) || sub(B, A)) return 'near';\n", ''), /^C50 /],
  P43: [F('types/g1/G1-309-rhyming-words.js'), (s) => s.replace(' || pageFoilOff(x.m) || meetsPage(soundsOfMember(x.m, byId.get(x.cls).sound, loc), pageSnd, loc)) continue;', ' || pageFoilOff(x.m)) continue;'), /^C50 /],
  P44: [F('types/g1/G1-309-rhyming-words.js'), (s) => s.replace(' && !meetsPage(soundsOfMember(x, owner.get(x.vocabKey) || SPELLED.has(String(loc).slice(0, 2)) ? nmSound(x) : null, loc), pageSnd, loc));', ');'), /^C50 /],
  P45: [F('types/_shared/fibel-de.js'), (s) => s.replace('const gives = (w) => heardFirst(w, H.targets) || mustAskedFoil(w);', 'const gives = (w) => heardFirst(w, H.targets);'), /^C51 de G1-/],
  // (the other direction: a give-way that takes every foil away leaves the hunt without foils — C51 sees the pages it costs)
  P46: [F('types/_shared/fibel-de.js'), (s) => s.replace('const gives = (w) => heardFirst(w, H.targets) || mustAskedFoil(w);', 'const gives = (w) => heardFirst(w, H.targets) || mustAskedFoil(w) || /^[A-Z]/.test(w);'), /^C51 de G1-\d+ L\d v\d: does not build/],
  P30: [F('types/g1/G1-309-rhyming-words.js'), (s) => s.replace("  return list.length ? new Set(list.map((p) => String(p).toLowerCase())) : null;", '  return null;'), /^C47 /],
  P31: [F('lib/rhyme-sound.js'), (s) => s.replace("    if ((gem(raw(ra)) && gem(raw(rb))) || (vv(A) && vv(B))) return 'near';", ''), /^C47 /],
  P32: [F('types/_shared/science-pair-match.js'), (s) => s.replace(" || (typeof cfg.badPage === 'function' && !!cfg.badPage(ps, loc2))", ''), /^C47 /],
  P34: [F('lib/ask-guard.js'), (s) => s.replace("  da: ['kitchen tools/mug'], ", '  '), /^C48 /],
  P35: [F('types/_shared/fibel-de.js'), (s) => s.replace("&& spec.id !== 'G1-684') { const AG = require", "&& false) { const AG = require"), /^C49 /],
  P36: [F('types/g1/G1-353-question-words.js'), (s) => s.split('const p = shuffledPlaces.find((x) => !placeRefused(x, loc) && ').join('const p = shuffledPlaces.find((x) => '), /^C49 /],
  P37: [F('types/g1/G1-309-rhyming-words.js'), (s) => s.replace('{ named: true, extra: ', '{ extra: ').replace(' || R4n.namedPic(m.pic.theme, m.pic.noun, loc, m.vocabKey)', ''), /^C49 /],
  P39: [F('lib/ask-guard.js'), (s) => s.replace('  const hide = (key, own, stack) => {\n', '  const hide = (key, own, stack) => { return true;\n'), /^C49 Fibel: /],
  P40: [F('lib/ask-guard.js'), (s) => s.replace('  const hide = (key, own, stack) => {\n', '  const hide = (key, own, stack) => { return false;\n'), /^C49 Fibel role: /],
  P38: [F('types/g2/G2-315-spelling-rules.js'), (s) => s.replace('    .filter((it) => !noHelpAsked(it.theme, it.noun, l))\n', ''), /^C49 /],
  P33: [F('types/g1/G1-309-rhyming-words.js'), (s) => s.replace(' && !RS.clash(x.c.sound, A.c.sound, loc) && !meetsPage(soundsOfMember(x.m, x.c.sound, loc), soundsOfMember(A.m, A.c.sound, loc), loc, true) && !pageFoilOff(x.m) &&', ' && !pageFoilOff(x.m) &&'), /^C47 /],
};
const poisonArg = (process.argv.find((a) => a.startsWith('--poison=')) || '').slice(9) || null;
const TEXT_POISON = {};
function installPatched(file, fn) {
  const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const out = fn(src);
  if (out === src) throw new Error('poison needle gone: ' + path.basename(file));
  const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file));
  m._compile(out, file); m.loaded = true; require.cache[file] = m;
}
if (poisonArg && POISONS[poisonArg]) {
  const [file, fn, , kind] = POISONS[poisonArg];
  if (kind === 'text') { const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n'); const out = fn(src); if (out === src) throw new Error('poison needle gone: ' + path.basename(file)); TEXT_POISON[path.resolve(file).toLowerCase()] = out; }
  else installPatched(file, fn);
}
const readText = (file) => TEXT_POISON[path.resolve(file).toLowerCase()] || fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

const { loadType } = require(F('lib/load-types.js'));
const { makeRng } = require(F('lib/rng.js'));
const R4 = require(F('lib/picture-rules-r4.js'));
const B2 = require(F('lib/b2-common.js'));
const PN = require(F('lib/proper-nouns.js'));
const M = require(F('image-cache/resolve.js')).manifest();
const V = B2.vocab();
const keyOf = (p) => { const i = p.lastIndexOf('/'); const t = M.themes[p.slice(0, i)]; const e = t && t.nouns[p.slice(i + 1)]; return e ? String(e.vocabKey).toLowerCase() : null; };
const picsOf = (html) => [...new Set([...String(html).matchAll(/themes-512\/([^"@]+)@/g)].map((m) => decodeURIComponent(m[1])))];
const allHtml = (b) => b.bodyHtml + (b.extraPages || []).map((x) => x.bodyHtml).join('');

const SFr = require(F('lib/should-fallback.js'));
async function checks() {
  const f = [];
  // (--check=C<n>: one check — a quick run while a fix is made)
  const want = poisonArg ? String(POISONS[poisonArg][2]).match(/C\d+/)[0] : ((process.argv.find((x) => x.startsWith('--check=')) || '').slice(8) || null);
  const on = (c) => !want || want === c;
  if (on('C35')) {
    const ASKED = ['camping/cabin', 'winter/cabin', 'camping/trail', 'fruits/cherry', 'At the Supermarket/cherry', 'post office/envelope', 'Christmas bw/envelope', 'flowers/clover',
      'At the Supermarket/mushroom', 'vegetables/mushroom', 'camping/rope', 'accessories/bracelet', 'hospital/bracelet', 'body parts/hair', 'body parts/face', 'furniture/table', 'body parts/arm', 'around the house/kitchen'];
    for (const L of ALL) for (const p of ASKED) if (!R4.askPics(L)[p] && !R4.namedPic(...p.split('/'), L, keyOf(p))) f.push(`C35 ${L}: ${p} is not refused where its name is asked`);
    const NAMED = ['miscellaneous/autumn', 'thanksgivinng/autumn', 'travel and holiday bw/camp', 'activities/camping', 'Christmas bw/christmas', 'weather/cold', 'post office/delivery', 'Easter bw/easter',
      'miscellaneous/halloween', 'thanksgivinng/harvest', 'weather/hot', '4th of July/liberty', 'activities/science', 'accessories/barrette', 'accessories/earmuffs', 'winter/earmuffs', 'fruits bw/apricot',
      'tree/cherry', 'fruits/cherry', 'At the Supermarket/cherry', 'camping/cabin', 'winter/cabin', 'camping/rope'];
    for (const L of ALL) for (const p of NAMED) { const i = p.lastIndexOf('/'); if (!R4.namedPic(p.slice(0, i), p.slice(i + 1), L, keyOf(p))) f.push(`C35 ${L}: ${p} is not named otherwise`); }
    if (!R4.namedPic('around the house', 'heater', 'sv', 'heater')) f.push('C35 sv: the oil radiator «värmare» is not refused');
    // controls: the log cabin, the pair of cherries, the other tables and the en heater stay
    for (const [p, L] of [['travel and holiday bw/cabin', 'sv'], ['fruits bw/cherry', 'en'], ['classroom/table', 'sv'], ['around the house/heater', 'en']]) { const i = p.lastIndexOf('/'); if (R4.namedPic(p.slice(0, i), p.slice(i + 1), L, keyOf(p))) f.push(`C35 control: ${L} ${p} is refused (it shows what its word says)`); }
    const sv = (V.sled || {}).sv || [], da = (V.sled || {}).da || [], fi = (V.earmuffs || {}).fi || [];
    if (sv[0] !== 'Kälke' || sv[1] !== 'Kälkar') f.push(`C35 sv sled is «${sv.join(' / ')}», not «Kälke / Kälkar»`);
    if (da[0] !== 'Kælk' || da[1] !== 'Kælke') f.push(`C35 da sled is «${da.join(' / ')}», not «Kælk / Kælke»`);
    if (fi[0] !== 'Korvalaput' || fi[1] !== 'Korvalaput') f.push(`C35 fi earmuffs is «${fi.join(' / ')}», not the plural-only «Korvalaput»`);
    if (((V.sleigh || {}).sv || [])[0] !== 'Släde' || ((V.sleigh || {}).da || [])[0] !== 'Slæde') f.push('C35 control: sv / da sleigh lost «Släde» / «Slæde»');
  }
  if (on('C36')) {
    const CASES = [['US', 'en', 'US'], ['Halloween', 'en', 'Halloween'], ['Rudolf', 'no', 'Rudolf'], ['Rudolph', 'en', 'Rudolph'], ['Pallina di Natale', 'it', 'pallina di Natale'], ['Jorden', 'sv', 'Jorden'],
      ['Christmas Tree', 'en', 'Christmas tree'], ['Père Noël', 'fr', 'père Noël'],
      ['Halloween', 'sv', 'halloween'], ['Hund', 'sv', 'hund'], ['Ver de terre', 'fr', 'ver de terre'], ['Farbror', 'sv', 'farbror'], ['Jul', 'sv', 'jul']];
    for (const [w, L, exp] of CASES) { const got = B2.displayWord(w, L, 'lower'); if (got !== exp) f.push(`C36 ${L} «${w}» prints «${got}», not «${exp}»`); }
    // the word hunt: a name never on a lower-case row
    const t = loadType('K-327');
    let rows = 0;
    for (const [L, u] of [['en', 'e'], ['fi', 'm'], ['it', 't'], ['nl', 'd'], ['no', 'n'], ['pt', 't']]) for (let s = 1; s <= 30; s++) {
      let b; try { b = await t.build({ theme: null, difficulty: 2, locale: L, unit: u }, { rng: makeRng('c36|' + L + u + s), variant: 2 }); } catch (e) { continue; }
      const meta = b.meta || {};
      for (const w of meta.words || []) { rows++; const p = PN.properCase(w, L); if (p !== null && w === w.toLocaleLowerCase(L) && p !== w) f.push(`C36 ${L} K-327 ${u}: the name «${w}» on a lower-case row (written «${p}»)`); }
    }
    if (rows < 200) f.push('C36 the word hunt built only ' + rows + ' rows (vacuous)');
  }
  if (on('C37')) {
    for (const [a, b] of [['mouse', 'chinchilla'], ['dresser', 'nightstand'], ['wardrobe', 'cabinet']]) { const g = R4.SHEET_GROUPS.find((x) => !x.pairWith && !x.should && x.keys.includes(a) && x.keys.includes(b)); if (!g) f.push(`C37 ${a} / ${b} are no must look-alike group`); }
    for (const id of ['r9s-vulture', 'r9s-jeep', 'r9s-waffle', 'r9s-robin', 'r9s-bud', 'r9s-trombone', 'r9s-mitten']) { const g = R4.SHEET_GROUPS.find((x) => x.id === id); if (!g || !g.should) f.push(`C37 ${id} is not a SHOULD group`); }
    if (R4.sheetClash(['mitten', 'mittens'], 'sv')) f.push('C37 control: the nl mitten group fires in sv');
    if (R4.sheetClash(['eagle', 'flamingo'], 'en')) f.push('C37 control: two birds without the word «bird» clash');
    // the word-to-picture page (G1-314, the card faces): never a category word with one of its members among the choices. The member
    // lists are the gate's OWN (frozen here from REVIEW-9 #34), never read off the rules it checks.
    const MEMBERS = {
      bird: ['chicken', 'cardinal', 'canary', 'dove', 'crow', 'duck', 'eagle', 'falcon', 'finch', 'flamingo', 'goose', 'hen', 'hawk', 'heron', 'hummingbird', 'macaw', 'kingfisher', 'magpie', 'ostrich', 'owl',
        'parrot', 'peacock', 'pelican', 'penguin', 'puffin', 'pigeon', 'quail', 'robin', 'rooster', 'seagull', 'sparrow', 'stork', 'swallow', 'swan', 'toucan', 'turkey', 'vulture', 'woodpecker', 'hornbill', 'duckling', 'chick'],
      flower: ['aster', 'begonia', 'azalea', 'bluebell', 'buttercup', 'carnation', 'columbine', 'cornflower', 'crocus', 'daffodil', 'dahlia', 'dandelion', 'forget-me-not', 'forsythia', 'hibiscus', 'hydrangea', 'jasmine',
        'lavender', 'lilac', 'lily', 'lotus', 'marigold', 'orchid', 'peony', 'petunia', 'phlox', 'snowdrop', 'rose', 'sunflower', 'trillium', 'tulip', 'violet', 'wisteria', 'zinnia', 'daisy', 'bud'],
      fish: ['angelfish', 'clownfish', 'goldfish', 'pufferfish', 'tuna', 'shark', 'salmon', 'trout'],
    };
    const t = loadType('G1-314');
    const kOf = (x) => String((x && (x.key || x.noun)) || '').toLowerCase();
    let cards = 0, catCards = 0;
    for (const th of ['spring', 'animals bw 5', 'Easter bw', 'Things That Fly', 'toys']) for (const L of ALL) for (const d of [2, 3]) for (let v = 2; v <= 5; v++) {
      let b; try { b = await t.build({ theme: th, difficulty: d, locale: L, unit: null }, { rng: makeRng('c37|' + th + L + d + v), variant: v }); } catch (e) { continue; }
      // every picture on the page: a category word beside a member is two right answers wherever the word is asked
      const keys = new Set(picsOf(allHtml(b)).map(keyOf).filter(Boolean));
      for (const c of (b.meta || {}).cards || []) {
        cards++;
        const tgt = kOf(c);
        if (!MEMBERS[tgt]) continue;
        catCards++;
        const m = (c.choices || []).map(kOf).filter((k) => k !== tgt && MEMBERS[tgt].includes(k));
        if (m.length) f.push(`C37 ${L} G1-314 ${th} d${d} v${v}: «${c.word}» offers ${m.join(', ')} among its choices`);
      }
      for (const [cat, mem] of Object.entries(MEMBERS)) if (keys.has(cat) && mem.some((k) => keys.has(k)) && !((b.meta || {}).cards || []).length) f.push(`C37 ${L} G1-314 ${th} d${d} v${v}: «${cat}» beside ${mem.filter((k) => keys.has(k)).join(', ')}`);
    }
    if (cards < 300) f.push('C37 G1-314 built only ' + cards + ' cards (vacuous)');
    // (catCards counts cards whose word IS a category word: with the rule in force a redraw drops the word, so it may be 0; the poison
    // that removes the bird group must bring them back and be caught)
    if (process.env.C37_DEBUG) console.log('C37 cards', cards, 'category cards', catCards);
  }
  if (on('C38')) {
    const t = loadType('K-349');
    let refused = false; try { await t.build({ theme: 'colors', difficulty: 2, locale: 'pt', unit: null }, { rng: makeRng('c38'), variant: 1 }); } catch (e) { refused = /colour drops/.test(e.message); }
    if (!refused) f.push('C38 pt K-349 builds the colours theme (drops are no one-or-many nouns)');
    try { await t.build({ theme: 'fruits', difficulty: 2, locale: 'pt', unit: null }, { rng: makeRng('c38'), variant: 1 }); } catch (e) { f.push('C38 control: pt K-349 fruits no longer builds: ' + e.message.slice(0, 80)); }
  }
  if (on('C39')) {
    const S = JSON.parse(readText(F('i18n/strings.sv.json')));
    if (!/\{PU\}/.test((S['K-328'] || {}).title || '')) f.push('C39 sv K-328 title names one letter only: «' + (S['K-328'] || {}).title + '»');
    const RW = JSON.parse(readText(F('data/b3/locales/rhyming-words.sv.json')));
    const find = (o) => { if (!o || typeof o !== 'object') return null; if (o.id === 'kanin-delfin') return o; for (const v of Object.values(o)) { const r = find(v); if (r) return r; } return null; };
    const kd = find(RW);
    if (!kd || !/___\.$/.test(kd.lines[1])) f.push('C39 sv kanin-delfin: the rhyme word does not end the line: «' + (kd ? kd.lines[1] : '?') + '»');
    if (/Sedan försvinner/.test(readText(F('data/word-problems/frames.js')))) f.push('C39 sv word problems: «Sedan försvinner» is still a frame');
  }
  if (on('C40')) {
    const IP = JSON.parse(readText(F('data/literacy/in-place-grid.json')));
    const bad = Object.keys(IP).filter((k) => { const [id, L, , d] = k.split('|'); return L === 'it' && /^(K-288|K-306|K-307)$/.test(id) && d === '3'; });
    if (bad.length) f.push('C40 it level-3 article pages in place at a smaller grid: ' + bad.join(', '));
    if (!Object.keys(IP).length) f.push('C40 the in-place list is empty (vacuous)');
  }
  if (on('C41')) {
    const A = (p, L, named) => { const i = p.lastIndexOf('/'); return R4.articlePic(p.slice(0, i), p.slice(i + 1), L, named, 2); };
    if (!A('beach bw/lemonade', 'en', true)) f.push('C41 en: «a lemonade» on an article page');
    for (const L of ['fr', 'es']) if (!A('furniture bw/bowl', L, false)) f.push(`C41 ${L}: the footed bowl on an article page`);
    for (const L of ['sv', 'de', 'pt', 'it', 'da', 'no']) if (!A('household bw/bookshelf', L, false)) f.push(`C41 ${L}: the bookshelf with doors on an article page`);
    for (const L of ['nl', 'fr']) if (A('household bw/bookshelf', L, false)) f.push(`C41 control: ${L} refuses the bookshelf (the cupboard takes the same article)`);
    if (!A('education bw/umbrella', 'sv', false)) f.push('C41 sv: the school-page umbrella is drawn again');
    if (!A('vegetables/celery', 'fi', false)) f.push('C41 fi: the celery is drawn again on a one-or-many page');
    if (A('beach bw/anchor', 'en', false)) f.push('C41 control: en «an anchor» refused');
  }
  if (on('C42')) {
    // the SHOULD fallback (lib/should-fallback.js): a page that refuses to build only because of the should refusals builds once more
    // with them lifted — every must still in force —, the switch is restored after every build, the cached refusal map never carries
    // the lifted state into a strict build, and a page that builds the first time is byte for byte what it was
    // (the control page: sv K-288 classroom bw, level 2 — strict it refuses, with the shoulds lifted it builds; REVIEW-10/11 left the
    // round-8 control, sv K-306 education bw, without a build at all)
    const t = loadType('K-288');
    let b = null;
    try { b = await t.build({ theme: 'classroom bw', difficulty: 2, locale: 'sv', unit: null }, { rng: makeRng('c42|sv'), variant: 6 }); } catch (e) { f.push('C42 sv K-288 classroom bw level 2 does not build (a should refusal alone holds it): ' + e.message.slice(0, 100)); }
    if (R4.shouldOff()) f.push('C42 the should switch is left on after a build');
    if (b) {
      if (!b.__shouldLifted) f.push('C42 sv K-288 classroom bw built without the fallback (the control is gone: a should is no longer the only way)');
      // (the gate's own reading: a MUST article refusal = refused strictly, its round-7 code not S — read off the data, never through the switch)
      const D7 = require(F('lib/picture-rules-r7-data.js'));
      for (const p of picsOf(allHtml(b))) { const i = p.lastIndexOf('/'); const a7 = (D7.article.sv || {})[p.toLowerCase()]; if (R4.articlePic(p.slice(0, i), p.slice(i + 1), 'sv', false, 2) && !(a7 && String(a7)[0] === 'S')) f.push(`C42 sv K-288 (fallback): shows ${p}, a MUST refusal`); }
    }
    // the switch lifts SHOULD entries only: a MUST stays refused (sv bookshelf code U, «autumn» named otherwise), a SHOULD does not
    R4.setShouldFallback(true);
    const liftMust = [R4.articlePic('household bw', 'bookshelf', 'sv', false, 2), R4.namedPic('miscellaneous', 'autumn', 'sv', 'autumn'), !!R4.askPics('sv')['camping/cabin'], !!R4.askPics('pt')['easter/daffodil']];
    const liftShould = [R4.articlePic('education bw', 'umbrella', 'sv', false, 2), R4.namedPic('vehicles', 'scooter', 'es', 'scooter'), !!R4.askPics('sv')['occupations/barber'], !!R4.askPics('en')['easter/daffodil']];
    R4.setShouldFallback(false);
    ['the sv bookshelf (U)', 'miscellaneous/autumn (named)', 'camping/cabin (asked)', 'pt easter/daffodil (asked, a must in pt — a should in en: the should languages are per drawing, never read off its one reason text)'].forEach((w, i) => { if (!liftMust[i]) f.push('C42 the lifted switch drops a MUST: ' + w); });
    ['the sv school umbrella (S)', 'the es Vespa (named, should)', 'sv occupations/barber (asked, should — R11-4)', 'en easter/daffodil (asked, should)'].forEach((w, i) => { if (liftShould[i]) f.push('C42 the lifted switch keeps a SHOULD: ' + w); });
    if (!R4.articlePic('education bw', 'umbrella', 'sv', false, 2) || !R4.namedPic('vehicles', 'scooter', 'es', 'scooter')) f.push('C42 a SHOULD is not refused in strict mode (the umbrella / the Vespa)');
    // the cache: a lifted map read first never answers a strict call
    R4.setShouldFallback(true); const lifted = R4.askPics('sv'); R4.setShouldFallback(false);
    const strict = R4.askPics('sv');
    if (lifted['occupations/barber']) f.push('C42 the lifted map still refuses a should drawing (occupations/barber)');
    if (!strict['occupations/barber']) f.push('C42 the strict map lost a should refusal after a lifted read (occupations/barber): the cache carries the switch');
    // a page that builds the first time: no fallback, the same bytes with the fallback turned off
    const t2 = loadType('K-306');
    const b1 = await t2.build({ theme: 'fruits', difficulty: 2, locale: 'sv', unit: null }, { rng: makeRng('c42|ctl'), variant: 1 });
    process.env.WSG_NO_SHOULD_FALLBACK = '1';
    const b2 = await t2.build({ theme: 'fruits', difficulty: 2, locale: 'sv', unit: null }, { rng: makeRng('c42|ctl'), variant: 1 });
    delete process.env.WSG_NO_SHOULD_FALLBACK;
    if (b1.__shouldLifted) f.push('C42 control: sv K-306 fruits took the fallback');
    if (allHtml(b1) !== allHtml(b2)) f.push('C42 control: sv K-306 fruits differs with the fallback turned off');
  }
  if (on('C43')) {
    // REVIEW-10 ruling 1: a card page prints the everyday NOUN — no activity word, weather adjective or abstract word under a picture,
    // in every language; the same drawings stay on the verb-form and weather-symbol pages (the card context only)
    const CARD_CLASS = /^(activities\/(baking|baseball|biking|dancing|fishing|gymnastics|hiking|jumping|knitting|painting|photography|pottery|reading|running|sewing|singing|skating|skiing|swimming|tennis|theater|writing)|winter\/(hockey|skating|sledding|skiing|snowboarding)|summer\/swimming|weather\/(cloudy|partly_cloudy|rainy|stormy|sunny))$/i;
    let cards = 0;
    for (const [L, d] of [['sv', 1], ['en', 2], ['de', 1], ['fr', 2], ['fi', 1]]) for (const th of ['activities', 'winter', 'weather']) for (let v = 1; v <= 3; v++) {
      let b; try { b = await loadType('K-324').build({ theme: th, difficulty: d, locale: L, unit: null }, { rng: makeRng('c43|' + L + th + v), variant: v }); } catch (e) { continue; }
      cards++;
      for (const p of picsOf(allHtml(b))) if (CARD_CLASS.test(p) || (p === 'winter/evergreen' && L !== 'de')) f.push(`C43 ${L} K-324 ${th} v${v}: prints a card for ${p}`);
    }
    if (cards < 20) f.push('C43 only ' + cards + ' card pages built (vacuous)');
    // control: the verb-form page keeps its activity pictures (the context never leaks out of a card build)
    let verbPics = 0;
    for (const L of ['en', 'sv', 'de']) { try { const b = await loadType('G2-317').build({ theme: null, difficulty: 1, locale: L, unit: null }, { rng: makeRng('c43v|' + L), variant: 1 }); verbPics += picsOf(allHtml(b)).filter((p) => CARD_CLASS.test(p)).length; } catch (e) { f.push('C43 control: G2-317 ' + L + ' does not build: ' + e.message.slice(0, 80)); } }
    if (!verbPics) f.push('C43 control: the verb-form pages lost their activity pictures (the card context leaked)');
    if (R4.cardContext()) f.push('C43 the card context is left on after a build');
    R4.setCardContext(true);
    const inCard = [R4.namedPic('activities', 'singing', 'sv', 'singing'), R4.namedPic('weather', 'sunny', 'en', 'sunny'), R4.namedPic('winter', 'evergreen', 'sv', 'evergreen')];
    const deFir = R4.namedPic('winter', 'evergreen', 'de', 'evergreen');
    R4.setCardContext(false);
    if (inCard.some((x) => !x)) f.push('C43 a card-class drawing is not refused in the card context: ' + JSON.stringify(inCard));
    if (deFir) f.push('C43 control: de «Tanne» under the fir is refused on a card');
    if (R4.namedPic('activities', 'singing', 'sv', 'singing') || R4.namedPic('weather', 'sunny', 'en', 'sunny')) f.push('C43 control: a card-class drawing is refused outside the card context');
  }
  if (on('C44')) {
    // REVIEW-10 ruling 2: the vocabulary corrections, and the post-office van under the key mail-truck
    const W = { evergreen: ['de', 'Tanne'], rock: ['fi', 'Kivi'], oatmeal: ['it', 'Porridge'], biscuit: ['en', 'Cookie'], sledding: ['sv', 'Åka pulka'], us: ['es', 'EE. UU.'] };
    for (const [k, [L, w]] of Object.entries(W)) if (((V[k] || {})[L] || [])[0] !== w) f.push(`C44 ${L} ${k} is «${((V[k] || {})[L] || [])[0]}», not «${w}»`);
    if (V.purse.da[0] !== 'Håndtaske' || V.purse.no[0] !== 'Veske') f.push(`C44 da / no purse: «${V.purse.da[0]}» / «${V.purse.no[0]}»`);
    if (V.rock.fi[1] !== 'Kivet') f.push('C44 fi rock plural is not «Kivet»');
    if (M.themes['post office'].nouns.truck.vocabKey !== 'mail-truck') f.push('C44 post office/truck is not the key mail-truck (' + M.themes['post office'].nouns.truck.vocabKey + ')');
    if (M.themes.vehicles.nouns.truck.vocabKey !== 'truck' || M.themes.toys.nouns.truck.vocabKey !== 'truck') f.push('C44 control: the vehicles / toys trucks lost the key truck');
    if (B2.displayWord('EE. UU.', 'es', 'lower') !== 'EE. UU.') f.push('C44 es «EE. UU.» prints «' + B2.displayWord('EE. UU.', 'es', 'lower') + '»');
  }
  if (on('C45')) {
    // REVIEW-10 ruling 3: drawings named otherwise wherever printed or asked (all 11); asked-role refusals in the languages where the
    // other name differs; the controls keep the languages where the word is right
    for (const p of ['bakery/eclair', 'accessories/ribbon', 'weather/puddle', 'zoo animals/otter', 'At the Supermarket/butter', 'food bw 2/sausage']) { const i = p.lastIndexOf('/'); for (const L of ALL) if (!R4.namedPic(p.slice(0, i), p.slice(i + 1), L, keyOf(p))) f.push(`C45 ${L}: ${p} is not named otherwise`); }
    for (const p of ['camping/lake', 'christmas/sack', 'body parts/neck', 'farm animals/duck']) for (const L of ALL) if (!R4.askPics(L)[p]) f.push(`C45 ${L}: ${p} is not refused where its name is asked`);
    if (!R4.askPics('de')['space/telescope'] || R4.askPics('en')['space/telescope']) f.push('C45 the telescope: refused in de only (de «Fernrohr»)');
    if (!R4.namedPic('accessories', 'purse', 'de', 'purse') || R4.namedPic('accessories', 'purse', 'en', 'purse') || R4.namedPic('accessories', 'purse', 'da', 'purse')) f.push('C45 the purse: refused under a coin-purse word (de …), kept in en (US purse) and da (now «Håndtaske»)');
    // (es «goggles» is refused since round 6 — an English word, «lentes»: the control is that REVIEW-10's scoped line did not reach en / es)
    const g10 = (L) => { const a = R4.askPics(L)['accessories/goggles']; return !!a && /REVIEW-10/.test(String(a.why || '')); };
    if (!g10('de') || g10('en') || g10('es')) f.push('C45 the ski goggles: refused under a safety-glasses word (de …) by REVIEW-10, which leaves en / es «goggles» alone');
    if (R4.askPics('es')['camping/oar']) f.push('C45 control: es «remo» names the paddle too — the oar is not refused there');
    if (!R4.articlePic('fruits bw', 'watermelon', 'de', false, 2)) f.push('C45 de: the B&W watermelon (der Kürbis / die Wassermelone) on an unnamed article page');
  }
  if (on('C46')) {
    // the wrappers go on a spec ONCE (lib/load-types.js): loading every type again (loadAllTypes) leaves each build function as it
    // was, and a page builds the same whatever was loaded or built before it in the process (measured 2026-12-01: 104 stacked chains,
    // the nested fallbacks retrying a page a hundred times — es K-318 camping built in a long run and refused alone)
    const LT = require(F('lib/load-types.js'));
    const t = LT.loadType('K-318');
    const b0 = t.build;
    const page = async () => { try { const b = await t.build({ theme: 'camping', difficulty: 2, locale: 'es', unit: null }, { rng: makeRng('c46'), variant: 6 }); return 'BUILT ' + picsOf(allHtml(b)).join(','); } catch (e) { return 'ERR ' + String(e.message).slice(0, 80); } };
    const first = await page();
    let calls = 0;
    const R = require(F('lib/picture-rules-r4.js'));
    const s0 = R.setShouldFallback;
    for (let i = 0; i < 6; i++) LT.loadAllTypes();
    if (t.build !== b0) f.push('C46 loading every type again re-wrapped K-318 (a second chain on one spec)');
    R.setShouldFallback = (on) => { if (on) calls++; return s0(on); };
    const again = await page();
    R.setShouldFallback = s0;
    if (again !== first) f.push(`C46 es K-318 camping builds differently after the types were loaded again: «${first.slice(0, 60)}» → «${again.slice(0, 60)}»`);
    if (calls > 1) f.push('C46 one page build lifted the should refusals ' + calls + ' times (nested fallbacks)');
  }
  if (on('C49')) {
    const { instanceSeed } = require(F('lib/rng.js'));
    const AG = require(F('lib/ask-guard.js'));
    const sweep = async (ids, locs, levels, n, judge, label) => {
      let built = 0; const bad = [];
      for (const id of ids) for (const L of locs) for (const d of levels) for (let v = 1; v <= n; v++) {
        let b; try { b = await loadType(id).build({ theme: null, difficulty: d, locale: L, unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: d, seedEpoch: 1, variant: v })), variant: v }); } catch (e) { continue; }
        built++;
        for (const x of judge(b, L)) bad.push(`${id} ${L} L${d} v${v}: ${x}`);
      }
      for (const x of bad.slice(0, 6)) f.push(`C49 ${label}: ${x}`);
      if (built < 20) f.push(`C49 ${label}: only ${built} pages built (vacuous)`);
    };
    // the German Fibel: nothing refused where asked stands without its word (the guard's own reading)
    const FIB = Array.from({ length: 31 }, (_, i) => 'G1-' + (679 + i)).filter((id) => { try { loadType(id); return true; } catch (e) { return false; } });
    // (round 8, R11-2 «in its role»: the gate's own reading of the Fibel's words — a refused drawing counts only where the page names
    // it with its vocabulary word; an Anlautbild and a picture with no word are not asked by name; a noHelp drawing always counts)
    const cheerioF = require('cheerio');
    const asked = (b, L) => {
      const $ = cheerioF.load(allHtml(b), null, false), keep = new Set();
      $('img, image').each((i, e) => {
        const m = /themes-512\/([^/"'()]+)\/([^/"'()@]+)@/.exec(decodeURIComponent($(e).attr('src') || $(e).attr('href') || ''));
        if (!m) return;
        const key = m[1] + '/' + m[2];
        if (AG.noHelp(L, key)) { keep.add(key); return; }
        if ($(e).attr('data-fd-anlaut') !== undefined) return;
        const w = $(e).closest('[data-fd-pic],[data-fd-word]');
        const word = w.length ? (w.attr('data-fd-pic') || w.attr('data-fd-word') || '') : '';
        if (!word) return;
        const th = M.themes[m[1]], ne = th && th.nouns[m[2]], vk = ne && ne.vocabKey, ve = vk && V[vk] && V[vk][L];
        if (ve && [ve[0], ve[1]].filter(Boolean).map((x) => String(x).toLowerCase()).includes(word.replace(/~.*$/, '').toLowerCase())) keep.add(key);
      });
      return AG.unnamedAsk(b, L).filter((k) => keep.has(k));
    };
    await sweep(FIB, ['de'], [1, 2, 3], 4, (b, L) => SFr.readAs(b, () => asked(b, L)), 'Fibel');
    // the round-8 over-refusals build, and show the drawing the role rule spares
    for (const [id, d, v, pic] of [['G1-702', 1, 1, 'classroom/student'], ['G1-700', 1, 1, 'tree/apple'], ['G1-708', 1, 1, 'activities/'], ['G1-696', 2, 1, 'weather/raindrop'], ['G1-705', 2, 1, 'hospital/bandage']]) {
      let b = null, err = '';
      try { b = await loadType(id).build({ theme: null, difficulty: d, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: d, seedEpoch: 1, variant: v })), variant: v, seedVariant: v }); } catch (e) { err = e.message; }
      if (!b) f.push(`C49 Fibel role: ${id} L${d} v${v} refuses (${err.slice(0, 90)}) — a picture the Fibel names with its own word, or does not ask by name, refused`);
      else if (!picsOf(allHtml(b)).some((p) => p.startsWith(pic))) f.push(`C49 Fibel role: ${id} L${d} v${v} does not show ${pic} (the case is not exercised)`);
    }   // (a page built through the SHOULD fallback is read with the shoulds lifted)
    // the question words: no place drawing named otherwise or refused where asked
    const R4q = require(F('lib/picture-rules-r4.js'));
    await sweep(['G1-353', 'G1-373', 'G1-374', 'G1-375'], ALL, [1, 2, 3], 6, (b, L) => picsOf(allHtml(b)).filter((p) => /^camping\/cabin$/i.test(p) || (R4q.NAMED_PIC[p.toLowerCase()] && R4q.NAMED_PIC[p.toLowerCase()].locales.includes(L) && !R4q.NAMED_PIC[p.toLowerCase()].should)), 'question words');
    // the rhyme pages: no drawing named otherwise
    await sweep(['G1-309', 'G1-343', 'G1-344', 'G1-345', 'G1-346'], ALL, [1, 2, 3], 6, (b, L) => SFr.readAs(b, () => AG.namedShown(b, L)), 'rhyme');
    // the spelling pages: no letter-page must
    await sweep(['G2-315', 'G2-324', 'G2-325', 'G2-326', 'G2-327', 'G2-328'], ['da', 'no', 'de', 'sv', 'en'], [1, 2, 3], 6, (b, L) => picsOf(allHtml(b)).filter((p) => AG.noHelp && AG.noHelp(L, p)), 'spelling');
    // (the rule pages that hold «finger»: the da / no ng rule — the unit sweep, since a unit-less page may never reach the rule)
    {
      const RS2 = require(F('types/g2/G2-315-spelling-rules.js'));
      let seenFinger = 0, built = 0;
      for (const [id, L] of [['G2-324', 'da'], ['G2-325', 'da'], ['G2-324', 'no'], ['G2-325', 'no']]) {
        const units = (() => { try { return Object.keys(require(F('lib/b3-common.js')).bank('spelling-rules', L).rules || {}).filter((u) => /ng/i.test(u)); } catch (e) { return []; } })();
        for (const u of units) for (const d of [1, 2, 3]) for (let v = 1; v <= 8; v++) {
          let b; try { b = await loadType(id).build({ theme: null, difficulty: d, locale: L, unit: u }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: d, seedEpoch: 1, variant: v, unit: u })), variant: v }); } catch (e) { continue; }
          built++;
          for (const p of picsOf(allHtml(b))) if (AG.noHelp && AG.noHelp(L, p)) { seenFinger++; if (seenFinger <= 4) f.push(`C49 spelling: ${id} ${L} ${u} L${d} v${v}: ${p}`); }
        }
      }
      if (built < 20) f.push(`C49 spelling ng: only ${built} pages built (vacuous)`);
      void RS2;
    }
    // the poisons' own pages (each source's known case): the de Fibel student, the cottage, the fi blueberry, the da finger
    const known = [];
    for (const v of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) { try { const b = await loadType('G1-346').build({ theme: null, difficulty: 2, locale: 'fi', unit: 'ikka' }, { rng: makeRng(instanceSeed({ typeId: 'G1-346', theme: null, difficulty: 2, seedEpoch: 1, variant: v, unit: 'ikka' })), variant: v }); if (picsOf(allHtml(b)).some((p) => /blueberry/.test(p))) known.push('fi G1-346 ikka v' + v + ' shows the blueberry'); } catch (e) { /* refused */ } }
    for (const x of known) f.push('C49 rhyme: ' + x);
  }
  if (on('C48')) {
    const { instanceSeed } = require(F('lib/rng.js'));
    const AG = require(F('lib/ask-guard.js'));
    const UNITS = { en: ['f'], de: ['f'], fr: ['d'], es: ['d', 'e', 'f'], pt: ['d', 's'], it: ['d'], nl: ['v'], sv: ['f', 'b'], da: ['f', 's'], no: ['f'], fi: ['s'] };
    let built = 0;
    const seen = [];
    for (const [L, us] of Object.entries(UNITS)) for (const u of us) for (const id of ['K-317', 'K-325', 'K-326', 'K-328']) for (const d of [1, 2, 3]) for (let v = 1; v <= 12; v++) {
      let b; try { b = await loadType(id).build({ theme: null, difficulty: d, locale: L, unit: u }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: d, seedEpoch: 1, variant: v, unit: u })), variant: v }); } catch (e) { continue; }
      built++;
      for (const p of picsOf(allHtml(b))) if (AG.noHelp && AG.noHelp(L, p)) seen.push(`${id} ${L} ${u} L${d} v${v}: ${p}`);
    }
    for (const x of seen.slice(0, 10)) f.push('C48 a letter-page must on the page: ' + x);
    if (built < 400) f.push(`C48 only ${built} letter pages built (vacuous)`);
    // control: a drawing not on the list stays allowed on a page that prints its word (the da cross «kors» on the s page)
    if (AG.noHelp && AG.noHelp('da', 'easter/cross')) f.push('C48 control: the da cross is on the list');
    // the list itself: its five entries (the poison drops one)
    const want = [['da', 'kitchen tools/mug'], ['es', 'around the house/couch'], ['pt', 'hospital/syringe'], ['sv', 'shapes/cube'], ['fi', 'body parts/finger']];
    for (const [L, p] of want) if (!AG.noHelp || !AG.noHelp(L, p)) f.push(`C48 ${L} ${p} is not refused whatever is printed`);
  }
  if (on('C50')) {
    const RS = require(F('lib/rhyme-sound.js'));
    // (a) the rule on words
    for (const [w, L, r] of [['panqueca', 'pt', 'eca'], ['boneca', 'pt', 'eca'], ['queso', 'es', 'eso'], ['guitarra', 'es', 'arra'], ['zaino', 'it', 'aino'], ['majava', 'fi', 'ava']]) {
      const got = RS.rimeOfWord(w, L);
      if (got !== r) f.push(`C50 ${L} «${w}» is read as «${got}», not «${r}»`);
    }
    for (const [a, b, L, k] of [['aino', 'ino', 'it', 'near'], ['ueca', 'eca', 'pt', 'near'], ['eca', 'eca', 'pt', 'rhyme'], ['ava', 'ava', 'fi', 'rhyme'], ['ucca', 'ucca', 'it', 'rhyme']])
      if (RS.clash(a, b, L) !== k) f.push(`C50 ${L} «${a}» / «${b}»: ${RS.clash(a, b, L) || 'no rhyme'}, the reviewer's pair is ${k}`);
    for (const [a, b, L] of [['aino', 'ano', 'it'], ['eca', 'ica', 'pt'], ['ino', 'ono', 'it'], ['ava', 'ova', 'fi'], ['æt', 'æp', 'en']])
      if (RS.clash(a, b, L)) f.push(`C50 control: ${L} «${a}» / «${b}» are called a rhyme (${RS.clash(a, b, L)})`);
    // (b) the rows face, read by the gate itself
    const { instanceSeed } = require(F('lib/rng.js'));
    const { bank } = require(F('lib/b3-common.js'));
    const LSJ = JSON.parse(readText(F('data/b3/rhyming-words-levelset.json')));
    const SPELLED = new Set(['es', 'it', 'pt', 'fi']);
    const ALT = { fr: { 'vehicles/sailboat': ['o'] } };
    const banks = {};
    const BK = (L) => {
      if (banks[L]) return banks[L];
      const b = bank('rhyming-words', L), x = LSJ[L] || {};
      const cls = [...b.classes, ...(x.classes || [])];
      const o = { snd: new Map(cls.map((c) => [c.id, c.sound])), owner: new Map(), word: new Map(), pic: new Map() };
      const add = (m, cid) => { if (cid) o.owner.set(m.vocabKey, cid); if (!o.word.has(m.vocabKey)) o.word.set(m.vocabKey, m.word); if (m.pic && !o.pic.has(m.vocabKey)) o.pic.set(m.vocabKey, m.pic.theme + '/' + m.pic.noun); };
      for (const c of cls) for (const m of c.members) add(m, c.id);
      for (const [cid, ms] of Object.entries(x.addMembers || {})) for (const m of ms) add(m, cid);
      for (const c of cls) for (const m of [...(c.nearMiss || []), ...(((x.nearMissFor || {})[c.id]) || [])]) add(m, null);
      return (banks[L] = o);
    };
    const t = loadType('G1-309');
    let pages = 0, choices = 0;
    const fails = [];
    for (const L of ALL) for (const d of [1, 2, 3]) for (let v = 1; v <= 8; v++) {
      let b; try { b = await t.build({ theme: null, difficulty: d, locale: L, unit: null }, { rng: makeRng(instanceSeed({ typeId: 'G1-309', theme: null, difficulty: d, seedEpoch: 1, variant: v })), variant: v }); } catch (e) { continue; }
      const m = b.meta || {};
      if (!m.rows) continue;
      pages++;
      const B = BK(L);
      const page = m.rows.flatMap((r) => [B.snd.get(r.cls), ...(SPELLED.has(L) ? [RS.rimeOfWord(B.word.get(r.anchor) || '', L), RS.rimeOfWord(B.word.get(r.partner) || '', L)] : [])]).filter(Boolean);
      for (const r of m.rows) for (const x of r.distractors || []) {
        choices++;
        const owned = x.cls || B.owner.get(x.key);
        const own = [owned ? B.snd.get(owned) : (SPELLED.has(L) ? RS.rimeOfWord(B.word.get(x.key) || '', L) : null), SPELLED.has(L) ? RS.rimeOfWord(B.word.get(x.key) || '', L) : null, ...(((ALT[L] || {})[B.pic.get(x.key)]) || [])].filter(Boolean);
        const hit = own.flatMap((s0) => page.map((p) => [p, RS.clash(p, s0, L)])).find(([, k]) => k === 'rhyme');
        if (hit) fails.push(`G1-309 ${L} L${d} v${v}: «${B.word.get(x.key) || x.key}» (${x.foil ? 'near-miss foil' : 'choice'}) rhymes with «${hit[0]}» on the page`);
      }
    }
    for (const x of fails.slice(0, 20)) f.push('C50 ' + x);
    if (fails.length > 20) f.push(`C50 … and ${fails.length - 20} more`);
    if (pages < 80 || choices < 600) f.push(`C50 the rows sweep read too little (${pages} pages, ${choices} choices): it measures nothing`);
  }
  // C51 — the German Fibel hunts never draw a MUST-asked foil under its own word (the round-9 give-way, measured unguarded)
  if (on('C51')) {
    const FB = require(F('data/literacy/fibel-de.js'));
    // the gate's own reading of «a MUST where the name is asked, under the Fibel's own word» (never the type's function)
    const mustFoil = (word) => {
      const p = FB.PICS[word] && FB.PICS[word].pic; if (!p) return false;
      const a = R4.askPics('de')[p]; if (!a || /^SHOULD/.test(String(a.why || ''))) return false;
      const i = p.indexOf('/'); const vk = M.themes[p.slice(0, i)] && M.themes[p.slice(0, i)].nouns[p.slice(i + 1)] && M.themes[p.slice(0, i)].nouns[p.slice(i + 1)].vocabKey; const e = vk && V[vk];
      return !!(e && e.de && [e.de[0], e.de[1]].filter(Boolean).map((x) => String(x).toLowerCase()).includes(String(word).toLowerCase()));
    };
    // (the give-way's subject exists: the Fibel's foil list holds MUST-asked words — else the check measures nothing)
    const subj = FB.FOILS.filter(mustFoil);
    if (subj.length < 2) f.push(`C51 the Fibel foil list holds ${subj.length} MUST-asked words: the check measures nothing`);
    let pages = 0, hunts = 0, foils = 0; const bad = [];
    for (let n = 681; n <= 707; n++) for (let v = 1; v <= 4; v++) for (const d of [1, 2, 3]) {
      const id = 'G1-' + n; let b = null;
      try { const T = loadType(id); b = await T.build.call({ ...T, id: 'C51-unguarded' }, { theme: null, difficulty: d, locale: 'de', unit: null }, { rng: makeRng(`gw9|${id}|${v}|${d}`), variant: v }); } catch (e) { bad.push(`${id} L${d} v${v}: does not build (${String(e.message).slice(0, 80)})`); continue; }
      pages++;
      const h = allHtml(b);
      if (/data-fd-hunt=/.test(h)) hunts++;
      for (const m of h.matchAll(/data-fd-word="([^"]+)" data-fd-hit="0"/g)) { foils++; if (mustFoil(m[1])) bad.push(`${id} L${d} v${v}: «${m[1]}» stands as a foil (a MUST where the name is asked)`); }
    }
    for (const x of bad.slice(0, 20)) f.push('C51 de ' + x);
    if (bad.length > 20) f.push(`C51 … and ${bad.length - 20} more`);
    // (measured 2026-12-01 on the round-9 source: 324 pages, 228 hunts, 600 foil cards; the floors are two-thirds of that)
    if (hunts < 150 || foils < 400) f.push(`C51 the Fibel sweep read too little (${hunts} hunts, ${foils} foils): it measures nothing`);
  }
  // (round 9, R12-2) a named page the page test leaves unbuildable at its own grid is never rebuilt, so no refused foil is drawn on it.
  // The two pt pages that were (G1-309|pt||3|ao|16|5, |14|3: too few classes rhyme with no row of the page) now build IN PLACE at the
  // level-1 / level-2 grid (data/literacy/in-place-grid.json, round 9 group B) and are checked like every other named page — so the
  // list is empty: a named page that stops building is a finding again.
  const C47_CANNOT_BUILD = {};
  if (on('C47')) {
    // the gate's own reading of a page (the rule is lib/rhyme-sound.js; the faces are read from the page's meta and markup)
    const RS = require(F('lib/rhyme-sound.js'));
    // (a) the rule: the reviewer's pairs fire, correct pairs pass
    const MUST = [['o', 'o', 'fr'], ['ɔ̃', 'ɔ̃', 'fr'], ['eːt', 'eːt', 'sv'], ['aːn', 'aːn', 'nl'], ['atʃi', 'atʃi', 'pt'], ['etɐ', 'etɐ', 'pt'], ['inu', 'inɐ', 'pt'],
      ['ukka', 'ukko', 'fi'], ['uːtio', 'olmio', 'fi'], ['akko', 'ukko', 'fi'], ['allo', 'alo', 'fi'], ['ɑllo', 'alo', 'fi'], ['ikka', 'akka', 'fi'], ['una', 'una', 'fi'], ['ɔka', 'ɔk', 'sv'], ['aʁ', 'waʁ', 'fr']];
    const PASS = [['æt', 'æp', 'en'], ['o', 'ɔ̃', 'fr'], ['e', 'ɛ', 'fr'], ['una', 'ana', 'fi'], ['oːnə', 'onne', 'de'], ['ɑːl', 'al', 'sv'], ['eːt', 'ɔk', 'sv'], ['aːn', 'ɪŋ', 'nl'], ['ela', 'oka', 'es'], ['æt', 'ɪt', 'en']];
    for (const [a, b, L] of MUST) if (!RS.clash(a, b, L)) f.push(`C47 ${L} «${a}» / «${b}» do not meet by sound (the reviewer's pair must)`);
    for (const [a, b, L] of PASS) if (RS.clash(a, b, L)) f.push(`C47 control: ${L} «${a}» / «${b}» are called a rhyme (${RS.clash(a, b, L)})`);
    // (b) every rhyme face, 11 languages, 3 levels, 8 copies: no non-rhyming choice meets the rhyming words beside it
    const { instanceSeed } = require(F('lib/rng.js'));
    const { bank } = require(F('lib/b3-common.js'));
    const LSJ = JSON.parse(readText(F('data/b3/rhyming-words-levelset.json')));
    const PFJ = JSON.parse(readText(F('data/literacy/rhyme-page-foils-r8.json')));
    const NATIVE = JSON.parse(readText(F('data/literacy/rhyming-pairs-native.json'))).locales;
    const banks = {};
    const BK = (L) => {
      if (banks[L]) return banks[L];
      const b = bank('rhyming-words', L), x = LSJ[L] || {};
      const cls = [...b.classes, ...(x.classes || [])];
      const o = { snd: new Map(cls.map((c) => [c.id, c.sound])), owner: new Map(), byWord: new Map(), pic: new Map(), word: new Map(), couplets: new Map([...(b.couplets || []), ...(x.couplets || [])].map((c) => [c.id, c])) };
      for (const [cid, ms] of Object.entries(x.addMembers || {})) for (const m of ms) { o.owner.set(m.vocabKey, cid); o.byWord.set(String(m.word).toLowerCase(), cid); o.word.set(m.vocabKey, m.word); if (m.pic) o.pic.set(m.vocabKey, (m.pic.theme + '/' + m.pic.noun).toLowerCase()); }
      for (const c of cls) { for (const m of c.members) { o.owner.set(m.vocabKey, c.id); o.byWord.set(String(m.word).toLowerCase(), c.id); o.word.set(m.vocabKey, m.word); if (m.pic) o.pic.set(m.vocabKey, (m.pic.theme + '/' + m.pic.noun).toLowerCase()); } for (const w of c.extra || []) o.byWord.set(String(w).toLowerCase(), c.id); }
      for (const c of cls) for (const m of [...(c.nearMiss || []), ...(((x.nearMissFor || {})[c.id]) || [])]) { if (!o.word.has(m.vocabKey)) o.word.set(m.vocabKey, m.word); if (m.pic && !o.pic.has(m.vocabKey)) o.pic.set(m.vocabKey, (m.pic.theme + '/' + m.pic.noun).toLowerCase()); }
      return (banks[L] = o);
    };
    const sndW = (B, w, L) => B.snd.get(B.byWord.get(String(w).toLowerCase())) || RS.rimeOfWord(w, L);
    const meetAll = (sounds, L) => { for (let i = 0; i < sounds.length; i++) for (let j = i + 1; j < sounds.length; j++) if (sounds[i] && sounds[j] && RS.clash(sounds[i], sounds[j], L)) return [i, j]; return null; };
    let choices = 0, pages = 0;
    const read = (id, L, b, key) => {
      const m = b.meta || {}; const B = BK(L); const out = [];
      const refused = new Set([...((PFJ.pages || {})[key] || []), ...((PFJ.byLoc || {})[L] || [])].map((p) => p.toLowerCase()));
      if (id === 'K-232') { if (L === 'en') return out; const ps = (m.pairs || []).map((x) => { const [a, c] = x.split('→'); return NATIVE[L].pairs.find((p) => p.left.vocabKey === a && p.right.vocabKey === c); }).filter(Boolean); choices += ps.length; const mt = meetAll(ps.map((p) => p.sound), L); if (mt) out.push(`two pairs meet: ${ps[mt[0]].left.word} / ${ps[mt[1]].left.word}`); return out; }
      if (id === 'K-537') { const ss = (m.pairs || []).map((p) => sndW(B, p.split('/')[0], L)); choices += ss.length; const mt = meetAll(ss, L); if (mt) out.push(`two pairs meet: ${m.pairs[mt[0]]} / ${m.pairs[mt[1]]}`); return out; }
      if (id === 'K-539') { const ws = (m.ring || []).flatMap((t) => t.split('|')); const cs = [...new Set(ws.map((w) => B.byWord.get(String(w).toLowerCase())))]; choices += cs.length; const mt = meetAll(cs.map((c) => B.snd.get(c)), L); if (mt) out.push(`two classes of the ring meet: ${cs[mt[0]]} / ${cs[mt[1]]}`); return out; }
      if (id === 'K-538') { for (const r of m.rows || []) { const [pair, odd] = r.split(' + '); choices++; const k = RS.clash(sndW(B, pair.split('/')[0], L), sndW(B, odd, L), L); if (k) out.push(`the odd one «${odd}» ${k === 'near' ? 'near-rhymes' : 'rhymes'} with «${pair}»`); } return out; }
      if (m.rows) for (const r of m.rows) for (const x of r.distractors || []) { choices++; const sx = x.cls ? B.snd.get(x.cls) : (B.owner.get(x.key) ? B.snd.get(B.owner.get(x.key)) : RS.rimeOfWord(B.word.get(x.key) || x.key, L)); const k = RS.clash(B.snd.get(r.cls), sx, L); if (k) out.push(`«${B.word.get(x.key) || x.key}» ${k === 'near' ? 'near-rhymes' : 'rhymes'} with the row ${r.cls}`); if (refused.has(B.pic.get(x.key))) out.push(`the refused foil ${B.pic.get(x.key)} drawn (row ${r.cls})`); }
      if (m.mode === 'judge') for (const c of m.cards || []) if (!c.rhyme) { choices++; const k = RS.clash(B.snd.get(c.clsA), B.snd.get(c.clsB), L); if (k) out.push(`a «no» card ${k}s: ${c.a} / ${c.b}`); for (const x of [c.a, c.b]) if (refused.has(B.pic.get(x))) out.push('the refused foil ' + B.pic.get(x) + ' on a «no» card'); }
      if (m.mode === 'sort') { const bs = (m.bins || []).map((x) => B.snd.get(x.cls)); const mt = meetAll(bs, L); if (mt) out.push('two bins meet'); for (const e of m.extras || []) { choices++; for (const s0 of bs) { const k = RS.clash(s0, B.snd.get(B.owner.get(e)), L); if (k) out.push(`the extra «${e}» ${k === 'near' ? 'near-rhymes' : 'rhymes'} with a bin`); } if (refused.has(B.pic.get(e))) out.push('the refused foil ' + B.pic.get(e) + ' as an extra'); } }
      if (m.mode === 'string') { const as = (m.anchors || []).map((x) => B.snd.get(x.cls)); const mt = meetAll(as, L); if (mt) out.push('two strings meet'); for (const x of m.foils || []) { choices++; for (const s0 of as) { const k = RS.clash(s0, B.snd.get(B.owner.get(x)), L); if (k) out.push(`the foil «${x}» ${k === 'near' ? 'near-rhymes' : 'rhymes'} with a string`); } if (refused.has(B.pic.get(x))) out.push('the refused foil ' + B.pic.get(x)); } }
      if (m.mode === 'couplet') { const vs = (m.couplets || []).map((c) => B.couplets.get(c)).filter(Boolean).map((c) => B.snd.get(B.owner.get(c.answer && c.answer.vocabKey))); const ans = new Set((m.answers || []).map((w) => String(w).toLowerCase())); const ws = [...(m.box || []), ...[...allHtml(b).matchAll(/data-lcs-choice-word="([^"]*)"/g)].map((x) => x[1])].map((w) => String(w).toLowerCase()).filter((w) => !ans.has(w)); for (const w of new Set(ws)) { choices++; for (const s0 of vs) { const k = RS.clash(s0, sndW(B, w, L), L); if (k) out.push(`the choice «${w}» ${k === 'near' ? 'near-rhymes' : 'rhymes'} with a verse`); } } if (m.box && meetAll(vs, L)) out.push('two verses meet on a word-box page'); }
      return out;
    };
    const keyOfB = require(F('lib/in-place-grid.js')).keyOf;
    const sweepFails = [];
    for (const id of ['G1-309', 'G1-343', 'G1-344', 'G1-345', 'K-352', 'K-232', 'K-537', 'K-538', 'K-539']) {
      const t = loadType(id);
      for (const L of ALL) for (const d of [1, 2, 3]) for (let v = 1; v <= 8; v++) {
        let b; try { b = await t.build({ theme: null, difficulty: d, locale: L, unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: d, seedEpoch: 1, variant: v })), variant: v }); } catch (e) { continue; }
        pages++;
        for (const x of read(id, L, b, keyOfB(id, { locale: L, theme: null, difficulty: d, unit: null }, { variant: v }))) sweepFails.push(`${id} ${L} L${d} v${v}: ${x}`);
      }
    }
    // (c) the pages the reviewer names, rebuilt from their build keys: the refused foils never drawn
    for (const key of Object.keys(PFJ.pages || {})) {
      const [id, L, th, d, unit, variant, sv] = key.split('|');
      let b; try { b = await loadType(id).build({ theme: th || null, difficulty: Number(d), locale: L, unit: unit || null }, { rng: makeRng(instanceSeed({ typeId: id, theme: th || null, difficulty: Number(d), seedEpoch: 1, variant: Number(sv || variant), unit: unit || null })), variant: Number(variant), ...(sv ? { seedVariant: Number(sv) } : {}) }); } catch (e) { if (C47_CANNOT_BUILD[key] && /cannot fill/.test(e.message)) { continue; } sweepFails.push(`${key}: the named page does not build (${e.message.slice(0, 80)})`); continue; }
      pages++;
      for (const x of read(id, L, b, key)) sweepFails.push(`${key}: ${x}`);
    }
    for (const x of sweepFails.slice(0, 20)) f.push('C47 ' + x);
    if (sweepFails.length > 20) f.push(`C47 … and ${sweepFails.length - 20} more`);
    // (non-vacuity: the sweep read pages and choices)
    if (pages < 600 || choices < 3000) f.push(`C47 the sweep read too little (${pages} pages, ${choices} choices): it measures nothing`);
  }
  return f;
}

(async () => {
  if (poisonArg) {
    const fails = await checks();
    const want = POISONS[poisonArg][2];
    const hit = fails.filter((x) => want.test(x));
    console.log(`poison ${poisonArg}: ${hit.length ? 'CAUGHT' : 'NOT CAUGHT'} (${hit.length} / ${fails.length})${hit.length ? ' — ' + hit[0].slice(0, 140) : ''}`);
    process.exit(hit.length ? 1 : 0);
  }
  const fails = await checks();
  for (const x of fails) console.log('FAIL', x);
  if (process.argv.includes('--no-poisons')) { console.log(`verify-livefix-r8 (no poisons): ${fails.length ? 'FAIL' : 'PASS'} (${fails.length} findings)`); process.exit(fails.length ? 1 : 0); }
  let pOk = 0;
  for (const p of Object.keys(POISONS)) {
    let code = 0, out = '';
    try { out = execFileSync(process.execPath, [__filename, '--poison=' + p], { stdio: ['ignore', 'pipe', 'pipe'] }).toString(); } catch (e) { code = e.status; out = String(e.stdout || ''); }
    if (code === 1) pOk++; else console.log('POISON NOT CAUGHT', p, out.trim().slice(0, 160));
  }
  console.log(`verify-livefix-r8: ${fails.length ? 'FAIL' : 'PASS'} (${fails.length} findings) · poisons caught ${pOk}/${Object.keys(POISONS).length}`);
  process.exit(fails.length || pOk !== Object.keys(POISONS).length ? 1 : 0);
})();
