#!/usr/bin/env node
/**
 * The BLUEPRINT of the placement checks (Daily Teaching System, Part 7.8, Stage C-3): one check per skill path, running
 * ACROSS grades, a ladder of short steps in teaching order; each step is one part cut from the lesson that teaches it, at
 * the level that lesson hands out. The teacher gives the steps in order and stops after the first step in which the
 * child misses two tasks (or the only task of a one-task step); that step names the unit and lesson to start at.
 *
 *   node scripts/assessments/placement/draft.js --loc=en [--check]
 *     → scripts/assessments/placement/<loc>.json      (read by build-checks.js --placement)
 *
 * The ladders are named below by unit and lesson NUMBER (STEPS; the spec of Stage C-3, C3-SPEC.md, with the picks it left
 * open: a Grade 2 vowel-team and a Grade 3 long-word lesson for blending, the Grade 2 and Grade 3 spelling and sentence
 * lessons). A step is written to the blueprint by its lesson's key (l.id || l.point) and must be a lesson that has a part in
 * its unit check (else --check fails: the ladder names a lesson that cannot be cut). The steps stand in teaching order:
 * grade, then the unit's place in its plan, then the lesson. Each step lists ALTERNATES: the other lessons of its unit
 * that teach the same skill (the same point before "#"), tried in its place when its own lesson gives no part.
 * The sentence-writing path ends with a writing part scored with a rubric (scripts/assessments/rubrics/<loc>.json, entry
 * "placement-sentence-writing"). HAND RULINGS stand in `rulings` (per check id: drop a step by unit and lesson, with a
 * reason) and survive a new draft.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const loc = arg('loc', 'en');
const OUT = path.join(__dirname, loc + '.json');
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const unitsFile = readJson(path.join(REPO, 'frontend', 'content', 'units', 'units.' + loc + '.json'));
const checks = readJson(path.join(REPO, 'frontend', 'content', 'assessments', 'checks.' + loc + '.json')).checks;
const before = fs.existsSync(OUT) ? readJson(OUT) : null;
const units = new Map(unitsFile.units.map((u) => [u.id, u]));
const keyOf = (l) => l.id || l.point;
const GRADES = ['K', '1', '2', '3'];

// path id → [unit, lesson number] in the order of the spec (sorted into teaching order below)
const STEPS_EN = {
  // (2026-12-16) the English ladders name each lesson by its KEY (l.id || l.point), not its number: the Texas batches added
  // lessons and split units, and a number then named another lesson. The lessons are the same as the reviewed blueprint's.
  // (fix round 2026-11-23) counting ends with skip counting by tens, fives and twos (no lesson that asks skip counting by
  // hundreds has a part in its unit check); comparing three-digit numbers is a step of place value
  'counting-number-sense': [['k-counting-to-10', 'K:count-how-many'], ['k-counting-in-order-to-20', 'K:count-how-many#count-and-write-up-to-20'], ['k-counting-in-order-to-20', 'K:count-forward-missing'], ['k-counting-to-10', 'K:compare-groups#which-number-is-greater'], ['g1-hundreds-chart-skip-counting', '1:hundreds-chart'], ['g1-tens-and-ones', '1:compare-order-two-digit'], ['g1-hundreds-chart-skip-counting', '1:skip-counting']],
  'addition-subtraction-facts': [['k-adding-and-taking-away-within-10', 'K:combine-groups'], ['k-adding-and-taking-away-within-10', 'K:take-away'], ['g1-add-subtract-within-10', '1:make-10'], ['g1-add-subtract-within-10', '1:fluency-within-20'], ['g1-doubles-three-addends-number-walls', '1:near-doubles'], ['g1-doubles-three-addends-number-walls', '1:fluency-within-20#make-ten-to-add'], ['g2-fact-strategies-within-20', '1:fact-families#think-addition-and-daily-facts']],
  'place-value': [['k-teen-numbers-and-counting-to-100', 'K:teen-numbers#ten-and-how-many-more'], ['g1-tens-and-ones', '1:tens-and-ones'], ['g1-hundreds-chart-skip-counting', '1:one-ten-more-less'], ['g2-place-value-to-1000', '2:read-build-3-digit'], ['g2-place-value-to-1000', '2:expanded-form-digit-value'], ['g2-place-value-to-1000', '2:compare-order-3-digit'], ['g2-place-value-to-1000', '2:hundred-more-less'], ['g3-rounding-adding-subtracting', '3:rounding']],
  'multiplication-facts': [['g2-equal-groups-equal-shares', '2:equal-groups-times'], ['g3-starting-multiplication', '3:mult-equal-groups'], ['g3-starting-multiplication', '3:commutative'], ['g3-starting-multiplication', '3:times-tables'], ['g3-division', '3:times-tables#multiply-by-tens'], ['g3-division', '3:mult-div-relationship']],
  'letters-sounds': [['k-letters-and-handwriting', 'K:letter-identification'], ['k-letters-and-handwriting', 'K:letter-case'], ['k-first-sounds-and-sound-boxes', 'K:beginning-sounds'], ['k-first-sounds-and-sound-boxes', 'K:sound-position'], ['k-short-vowels-and-cvc-words', 'K:short-a-i'], ['k-short-vowels-and-cvc-words', 'K:short-o-u-e']],
  'blending-decoding': [['k-first-sounds-and-sound-boxes', 'K:cvc-build'], ['k-short-vowels-and-cvc-words', 'K:words-one-letter-apart'], ['k-short-vowels-and-cvc-words', 'K:digraphs-k'], ['g1-digraphs-and-blends', '1:digraphs'], ['g1-digraphs-and-blends', '1:blends-start'], ['g1-long-vowels-silent-e-and-vowel-teams', '1:silent-e'], ['g1-long-vowels-silent-e-and-vowel-teams', '1:long-a-ai-ay'], ['g1-two-syllable-words', '1:syllables-split'], ['g2-long-vowels-and-vowel-teams', '2:vowel-teams-long-a-e-o'], ['g3-reading-long-words', '3:closed-open-syllables']],
  'sight-words': [['k-first-words-to-read', 'K:sight-words-reading'], ['g1-two-syllable-words', '1:tricky-words-said-was-of-could'], ['g1-reading-sentences-and-stories', '1:cloze'], ['g2-bossy-r-and-longer-words', '2:tricky-words-could-would-should'], ['g3-reading-long-words', '3:tricky-words-enough-though-ocean', { startAt: ['g2-bossy-r-and-longer-words', '2:tricky-words-could-would-should'], reason: 'The Grade 2 lesson of tricky words (could, would, should) cannot be a step: its three words stand in the unit check and in the checks of the year, and a placement box repeats none. A child who passed the Grade 1 steps and stops at the Grade 3 step starts at that Grade 2 lesson, the first tricky words no step has checked.' }]],
  'spelling-patterns': [['g1-sounds-spelling-syllables', '1:spell-picture-words#mit-kaestchen-beschriften'], ['g1-digraphs-and-blends', '1:ck-ng-wh'], ['g1-long-vowels-silent-e-and-vowel-teams', '1:long-e-ee-ea'], ['g2-bossy-r-and-longer-words', '2:er-ir-ur'], ['g2-spelling-and-word-building', '2:spelling-rules'], ['g3-reading-long-words', '3:suffixes-able-ment-ness-ful-less']],
  'sentence-writing': [['k-words-and-sentences', 'K:capital-letter'], ['k-words-and-sentences', 'K:period-or-question-mark'], ['g1-reading-sentences-and-stories', '1:unscramble-sentence'], ['g2-sentences-and-grammar', '2:sentence-boundaries'], ['g3-sentences-and-conventions', '3:simple-compound-complex']],
};
const SUBJECT = { 'counting-number-sense': 'math', 'addition-subtraction-facts': 'math', 'place-value': 'math', 'multiplication-facts': 'math' };
const SLUG_EN = {
  'counting-number-sense': 'math-placement-test-counting-and-number-sense',
  'addition-subtraction-facts': 'math-placement-test-addition-and-subtraction-facts',
  'place-value': 'math-placement-test-place-value',
  'multiplication-facts': 'math-placement-test-multiplication-facts',
  'letters-sounds': 'phonics-placement-test-letters-and-sounds',
  'blending-decoding': 'phonics-placement-test-blending-and-decoding',
  'sight-words': 'sight-words-placement-test',
  'spelling-patterns': 'spelling-placement-test-spelling-patterns',
  'sentence-writing': 'writing-placement-test-sentence-writing',
};
// (Stage F-5b, 2026-12-08) GERMAN: the same nine paths, their ladders made of the German units (Klasse 1-3). The paths in
// German school words: Zahlen und Zählen, Plus und Minus, Stellenwert, Einmaleins, Buchstaben und Laute, Lesen (Silben,
// Laute, Wörter), Merkwörter, Rechtschreibung, Sätze schreiben. Each step is a lesson whose part the unit check cuts.
//   - Merkwörter: the German units teach them in Klasse 1 only with a part a check can cut (ist, und, der, die, das; the
//     Fragewörter wer, was, wo; reading those words in a sentence). The Klasse 2 lesson "Merkwörter mit Dehnungs-h" and the
//     Klasse 3 Fremdwörter have no part (their pages stand beside a word bank), so the ladder ends in Klasse 1.
//   - Sätze schreiben has no writing part scored with a rubric: no German type of Klasse 1-2 holds a sentence-writing task
//     for a check (a checkWrite) without turning its unit into a writing unit whose live check would need one too. Its steps
//     are the sentence lessons: Schüttelsätze, Satzanfang und Satzzeichen, die Umstellprobe, das Komma, die wörtliche Rede.
const STEPS_DE = {
  'counting-number-sense': [['de1-zahlen-bis-10', 'K:count-how-many'], ['de1-zahlen-bis-10', '1:compare-order-two-digit#mehr-weniger-gleich'], ['de1-zahlen-bis-10', 'K:before-after-back'], ['de1-zahlen-bis-20', '1:number-line-placement'], ['de2-zahlen-bis-100', '1:compare-order-two-digit'], ['de2-zahlen-bis-100', '2:number-line-not-from-zero'], ['de2-zahlen-bis-100', '2:hundreds-chart-moves']],
  'addition-subtraction-facts': [['g1-add-subtract-within-10', '1:add-within-10-models'], ['g1-add-subtract-within-10', '1:subtract-cross-out'], ['g1-add-subtract-within-10', '1:make-10'], ['de1-aufgabenfamilien-rechengeschichten', '1:missing-number-equations'], ['g1-doubles-three-addends-number-walls', '1:doubles-halves'], ['de1-zehneruebergang', '1:fluency-within-20#plus-ueber-die-10'], ['de1-zehneruebergang', '1:fluency-within-20#minus-ueber-die-10']],
  'place-value': [['de1-zahlen-bis-20', 'K:teen-numbers'], ['de1-zahlen-bis-20', '2:bundle-ten-ones#zehnerzahlen-bis-100'], ['de2-zahlen-bis-100', '1:tens-and-ones'], ['de2-zahlen-bis-100', '1:one-ten-more-less'], ['de3-zahlen-bis-1000', '2:read-build-3-digit'], ['de3-zahlen-bis-1000', '2:expanded-form-digit-value'], ['de3-zahlen-bis-1000', '2:compare-order-3-digit'], ['de3-runden-schriftlich', '2:round-to-ten']],
  // (G1 review 2026-12-14) no "equal groups" step: its task prints the Malaufgabe, so counting every object passes it; a child
  // who misses the 2er/5er facts starts at the unit's first lesson. Each row step asks the HARDER row its lesson teaches
  // (8er, 6er, 7er: opt.type), which a child who knows only the easier row does not pass.
  'multiplication-facts': [['de2-malnehmen', '3:times-tables', { startAt: ['de2-malnehmen', '2:equal-groups-times'], reason: '(G1 review 2026-12-14) A child who does not know the 2er and 5er facts has not yet learned what Malnehmen is: start with equal groups, the first lesson of the unit.' }], ['de2-einmaleins-reihen', '3:times-tables#vierer-und-achter', { type: 'G3-404' }], ['de2-einmaleins-reihen', '3:times-tables#dreier-und-sechser', { type: 'G3-402' }], ['de2-einmaleins-reihen', '3:times-tables#neuner-und-siebener', { type: 'G3-403' }], ['de2-teilen', '3:mult-div-relationship#umkehraufgaben'], ['de3-mal-geteilt-gleichungen', '3:mult-div-relationship']],
  // (G1 review 2026-12-14) every block of the Fibel order has its step, so no child is placed past letters it does not know
  'letters-sounds': [['de1-ankommen', 'K:beginning-sounds'], ['de1-erste-buchstaben', '1:letter-sound-intro#m-und-a'], ['de1-erste-buchstaben', '1:letter-sound-intro#l-und-i'], ['de1-erste-buchstaben', '1:letter-sound-intro#e-und-r'], ['de1-buchstaben-bis-weihnachten', '1:letter-sound-intro#u-und-n'], ['de1-buchstaben-bis-weihnachten', '1:letter-sound-intro#t-und-ei'], ['de1-buchstaben-bis-weihnachten', '1:letter-sound-intro#f-und-h'], ['de1-neue-laute-nach-weihnachten', '1:letter-sound-intro#au-und-p'], ['de1-neue-laute-nach-weihnachten', '1:letter-sound-intro#k-und-b'], ['de1-neue-laute-nach-weihnachten', '1:letter-sound-intro#sch-und-g'], ['de1-neue-laute-nach-weihnachten', '1:letter-sound-intro#ch-und-z'], ['de1-umlaute-und-seltene-buchstaben', '1:letter-sound-intro#umlaute'], ['de1-umlaute-und-seltene-buchstaben', '1:letter-sound-intro#eu-aeu-und-j'], ['de1-umlaute-und-seltene-buchstaben', '1:letter-sound-intro#ss-ng-und-nk']],
  'blending-decoding': [['de1-ankommen', 'K:count-syllables'], ['de1-buchstaben-bis-weihnachten', 'K:cvc-build'], ['g1-sounds-spelling-syllables', '1:word-families-syllable-reading'], ['g1-sounds-spelling-syllables', '1:phoneme-boxes'], ['g2-stories-facts-and-writing', '2:read-and-answer']],
  'sight-words': [['de1-erste-buchstaben', 'K:sight-words-reading'], ['g1-reading-sentences-and-stories', '1:cloze'], ['g1-reading-sentences-and-stories', '1:question-words']],
  'spelling-patterns': [['g1-sounds-spelling-syllables', '1:spell-picture-words#mit-kaestchen-beschriften'], ['de2-rechtschreibstrategien', '2:lengthen-to-spell'], ['de2-rechtschreibstrategien', '2:derive-to-spell'], ['de2-rechtschreibstrategien', '2:spelling-rules#langes-ie'], ['de2-rechtschreibstrategien', '2:spelling-rules#eszett'], ['de3-woerterbuch-und-rechtschreibung', '3:prefixes-ver-vor']],
  'sentence-writing': [['g1-reading-sentences-and-stories', '1:unscramble-sentence'], ['g2-sentences-and-grammar', '2:sentence-boundaries'], ['de3-saetze-untersuchen', '3:sentence-parts'], ['de3-saetze-untersuchen', '3:commas-in-lists'], ['de3-saetze-untersuchen', '3:dialogue-and-description']],
};
const SLUG_DE = {
  'counting-number-sense': 'einstufungstest-mathe-zahlen-und-zaehlen',
  'addition-subtraction-facts': 'einstufungstest-mathe-plus-und-minus',
  'place-value': 'einstufungstest-mathe-stellenwert',
  'multiplication-facts': 'einstufungstest-einmaleins',
  'letters-sounds': 'einstufungstest-buchstaben-und-laute',
  'blending-decoding': 'einstufungstest-lesen-silben-und-woerter',
  'sight-words': 'einstufungstest-merkwoerter',
  'spelling-patterns': 'einstufungstest-rechtschreibung',
  'sentence-writing': 'einstufungstest-saetze-schreiben',
};
// (Stage F, sv) the Swedish ladders: förskoleklass to åk 3 of the Swedish units (Lgr22)
const STEPS_SV = {
  'counting-number-sense': [['sv-f-ma-antal-0-10', 2], ['sv-f-ma-antal-0-10', 3], ['sv-f-ma-talraden-20', 1], ['sv-f-ma-talraden-20', 2], ['sv-1-ma-tal-0-20', 1], ['sv-2-ma-tal-0-100', 4], ['sv-2-ma-tal-0-100', 6]],
  // (Stage F, sv: a lesson whose boxes the unit checks and the 21 checks of the year have all taken is no step; the next
  // step starts a child who misses it at that lesson, the first one no step has checked — as STEPS_EN sight-words)
  'addition-subtraction-facts': [['sv-f-ma-sortera-dela-upp', 4], ['sv-1-ma-add-sub-0-10', 1], ['sv-1-ma-add-sub-0-10', 2], ['sv-1-ma-talkamrater', 2, { startAt: ['sv-1-ma-talkamrater', 1], reason: 'Tiokamrater cannot be a step: the pairs that make 10 stand in the unit check and in the checks of the year, and form B finds no box once form A is known. A child who stops at Talfamiljer till 10 starts at Tiokamrater, the first lesson of that unit.' }], ['sv-1-ma-add-sub-0-20', 3], ['sv-1-ma-add-sub-0-20', 4], ['sv-2-ma-add-sub-0-100', 2]],
  'place-value': [['sv-2-ma-tal-0-100', 2], ['sv-2-ma-tal-0-100', 7], ['sv-3-ma-tal-0-1000', 1], ['sv-3-ma-tal-0-1000', 3], ['sv-3-ma-tal-0-1000', 4], ['sv-3-ma-avrundning-uppstallning', 1]],
  'multiplication-facts': [['sv-2-ma-multiplikation', 4], ['sv-2-ma-multiplikation', 5], ['sv-2-ma-multiplikation', 9, { startAt: ['sv-2-ma-multiplikation', 8], reason: '2:ans och 5:ans tabell cannot be a step: its facts stand in the unit checks and in the checks of the year. A child who stops at 10:ans tabell starts at 2:ans och 5:ans tabell, the first table no step has checked.' }], ['sv-3-ma-mult-division', 4, { startAt: ['sv-3-ma-multiplikationstabellerna', 3], reason: 'The tables of 3, 4, 6, 7, 8 and 9 cannot be steps: their facts stand in the unit checks and in the checks of the year. A child who stops at Faktorn som saknas starts at 3:ans och 4:ans tabell, the first table no step has checked.' }]],
  'letters-sounds': [['sv-f-sv-spraklekar', 3], ['sv-f-sv-bokstaver', 2], ['sv-f-sv-forsta-bokstavsljuden', 1], ['sv-f-sv-forsta-bokstavsljuden', 4], ['sv-1-sv-bokstaver-ljud-2', 3, { startAt: ['sv-1-sv-bokstaver-ljud-1', 2], reason: 'R, I och M of åk 1 cannot be a step: its letter boxes stand in the unit check and in the checks of the year. A child who stops at U, F och Å starts at R, I och M, the first letters of åk 1 no step has checked.' }], ['sv-1-sv-bokstaver-ljud-3', 1], ['sv-1-sv-bokstaver-ljud-4', 2]],
  'blending-decoding': [['sv-1-sv-ljuda-stava', 3, { startAt: ['sv-f-sv-forsta-bokstavsljuden', 5], reason: 'Bygga ord med bokstavskort (förskoleklass) and Bygga ord med tre ljud (åk 1) cannot be steps: their words stand in the unit checks and in the checks of the year. A child who stops at Ljuda ihop ord starts at Bygga ord med bokstavskort, the first word building no step has checked.' }], ['sv-1-sv-bokstaver-ljud-2', 5], ['sv-1-sv-bokstaver-ljud-3', 4], ['sv-1-sv-ord-meningar', 1]],
  'sight-words': [['sv-1-sv-bokstaver-ljud-2', 4, { startAt: ['sv-1-sv-bokstaver-ljud-1', 3], reason: 'Hjärtorden och, jag, är och det cannot be a step: the four words stand in the unit check and in the checks of the year. A child who stops at de, som, på och till starts at och, jag, är och det, the first heart words.' }], ['sv-1-sv-bokstaver-ljud-3', 3], ['sv-1-sv-bokstaver-ljud-4', 5], ['sv-1-sv-ord-meningar', 2]],
  'spelling-patterns': [['sv-1-sv-bokstaver-ljud-3', 5, { startAt: ['sv-1-sv-ljuda-stava', 4], reason: 'Stava ordet till bilden cannot be a step: its picture words stand in the unit check and in the checks of the year. A child who stops at Diktamen starts at Stava ordet till bilden, the first spelling no step has checked.' }], ['sv-2-sv-langa-korta-vokaler', 2], ['sv-2-sv-langa-korta-vokaler', 5], ['sv-2-sv-langa-korta-vokaler', 6], ['sv-3-sv-stavning-ordbildning', 1, { startAt: ['sv-2-sv-ng-sj-tj-j-ljud', 3], reason: 'Sj-ljudet (åk 2) cannot be a step: form B finds no word of the same spelling once form A is known. A child who passed the åk 2 steps and stops at the åk 3 step starts at Sj-ljudet, the first spelling of åk 2 no step has checked.' }], ['sv-3-sv-skiljetecken-stavning', 4]],
  // (Stage F-5, 2026-12-10) åk 3: the end marks of a sentence (punkt, frågetecken, utropstecken) and the commas of a list,
  // the sentence conventions of svenska åk 3 after Stor bokstav och punkt of åk 2; and the spelling path ends at Stava vanliga ord, the
  // spelling of åk 3 after the rules of Stavning och ordbildning
  'sentence-writing': [['sv-1-sv-skriva-egna-texter', 1], ['sv-1-sv-ord-meningar', 5], ['sv-1-sv-skriva-egna-texter', 5], ['sv-2-sv-lasa-skriva-texter', 1], ['sv-3-sv-skiljetecken-stavning', 1], ['sv-3-sv-skiljetecken-stavning', 2]],
};
const SLUG_SV = {
  'counting-number-sense': 'nivakoll-matematik-tal-och-antal',
  'addition-subtraction-facts': 'nivakoll-matematik-addition-och-subtraktion',
  'place-value': 'nivakoll-matematik-positionssystemet',
  'multiplication-facts': 'nivakoll-multiplikationstabellerna',
  'letters-sounds': 'nivakoll-bokstaver-och-ljud',
  'blending-decoding': 'nivakoll-ljuda-ihop-och-lasa-ord',
  'sight-words': 'nivakoll-hjartord',
  'spelling-patterns': 'nivakoll-stavning',
  'sentence-writing': 'nivakoll-skriva-meningar',
};
// (2026-12-21) a language of its own content team writes its ladders in placement/steps.<loc>.json, { "<path>": [[unit,
// lesson key, {startAt, reason}?], …] } as STEPS_EN above; its addresses stand in lib/lang.js (placementSlug). A path it
// leaves out has no placement check; without the file the program stops (never the English ladders in its place).
const STEPS_FILE = path.join(__dirname, 'steps.' + loc + '.json');
const STEPS_OF = { en: STEPS_EN, de: STEPS_DE, sv: STEPS_SV }, SLUG_OF = { en: SLUG_EN, de: SLUG_DE, sv: SLUG_SV };
const STEPS = STEPS_OF[loc] || (fs.existsSync(STEPS_FILE) ? Object.fromEntries(Object.entries(readJson(STEPS_FILE)).filter(([k, v]) => !k.startsWith('$') && v.length)) : (console.error('no ladders for ' + loc + ' (scripts/assessments/placement/steps.' + loc + '.json)'), process.exit(1)));
const SLUG = SLUG_OF[loc] || require('../lib/lang').langOf(loc).placementSlug;
// the sentence-writing path ends with a writing part where the language has its rubric (rubrics/<loc>.json)
const RUBRICS = (() => { const f = path.join(__dirname, '..', 'rubrics', loc + '.json'); return fs.existsSync(f) ? readJson(f) : {}; })();
const WRITING = RUBRICS['placement-sentence-writing'] ? 'placement-sentence-writing' : null;
// where a unit stands in the teaching order of its grade: its plan's place (math before literacy is no order: each path
// is one subject) and its row in that plan
const planAt = new Map();
for (const p of unitsFile.plans || []) p.units.forEach((r, i) => planAt.set(r.id, i));

const problems = [];
// (2026-12-16) a step (or its start-at) may name its lesson by KEY instead of its number: resolved here to the number
for (const list of Object.values(STEPS)) for (const s of list) for (const ref of [s, s[2] && s[2].startAt].filter(Boolean)) {
  if (typeof ref[1] !== 'string') continue;
  const u = units.get(ref[0]), l = u && u.lessons.find((x) => keyOf(x) === ref[1]);
  if (!l) { problems.push('the ladder names ' + ref[0] + ' ' + ref[1] + ', which is not a lesson of that unit'); ref[1] = -1; } else ref[1] = l.n;
}
const out = [];
for (const [pathId, list] of Object.entries(STEPS)) {
  const steps = [];
  for (const [unitId, n, opt] of list) {
    const u = units.get(unitId), l = u && u.lessons.find((x) => x.n === n), c = checks.find((x) => x.unit === unitId);
    const part = c && c.parts.find((x) => x.lesson === n);
    if (!l || !part) { problems.push(pathId + ': ' + unitId + ' lesson ' + n + ' has no part in its unit check'); continue; }
    // (G1 2026-12-14) opt.type: the step takes another worksheet its lesson hands out (the harder Einmaleins row)
    if (opt && opt.type && !(l.paper || []).some((x) => x.type === opt.type)) { problems.push(pathId + ': ' + unitId + ' lesson ' + n + ' hands out no ' + opt.type); continue; }
    const skill = String(l.point).split('#')[0];
    const alts = c.parts.filter((x) => x.lesson !== n && !list.some(([uu, nn]) => uu === unitId && nn === x.lesson)).map((x) => ({ x, l2: u.lessons.find((y) => y.n === x.lesson) }))
      .filter(({ l2 }) => String(l2.point).split('#')[0] === skill).map(({ x, l2 }) => ({ lesson: keyOf(l2), n: l2.n, title: l2.title, type: x.type }));
    // (fix round 2026-11-23) a step whose "start at" is another lesson (opt.startAt: [unit, lesson number], with its reason)
    let startAt = null;
    if (opt && opt.startAt) { const su = units.get(opt.startAt[0]), sl = su && su.lessons.find((x) => x.n === opt.startAt[1]);
      if (!sl || !opt.reason) problems.push(pathId + ': the start-at of ' + unitId + ' lesson ' + n + ' is not a lesson (or has no reason)');
      else startAt = { unit: su.id, unitSlug: su.slug, unitTitle: su.title, lesson: keyOf(sl), n: sl.n, title: sl.title, grade: String(su.grade), reason: opt.reason }; }
    steps.push(Object.assign({ unit: unitId, lesson: keyOf(l), n: l.n, title: l.title, type: (opt && opt.type) || part.type, grade: String(u.grade) }, alts.length ? { alts } : {}, startAt ? { startAt } : {}));
  }
  // (no, 2026-12-22) steps.<loc>.json may name paths whose order it rules itself ("$keepOrder": [path, …]): a ladder within one grade, the easy tables before the mixed ones
  if (!(fs.existsSync(STEPS_FILE) && !STEPS_OF[loc] && (readJson(STEPS_FILE).$keepOrder || []).includes(pathId))) steps.sort((a, b) => (GRADES.indexOf(a.grade) - GRADES.indexOf(b.grade)) || ((planAt.get(a.unit) ?? 99) - (planAt.get(b.unit) ?? 99)) || (a.n - b.n));
  const grades = [...new Set(steps.map((s) => s.grade))];
  out.push({ id: 'placement-' + pathId, path: pathId, subject: SUBJECT[pathId] || 'literacy', slug: SLUG[pathId], grades, grade: steps[0] && steps[0].grade, parts: steps, ...(pathId === 'sentence-writing' && WRITING ? { writing: WRITING } : {}) });
}
// ---- the hand rulings ----
const rulings = (before && before.rulings) || {};
for (const [id, r] of Object.entries(rulings)) {
  if (id.startsWith('$')) continue;
  const c = out.find((x) => x.id === id);
  if (!c) { problems.push('a ruling names the check ' + id + ', which is not drafted'); continue; }
  // (Stage F, G1 2026-12-14) looseOfYear: where no box is left clear of the checks of the year, a step may take one of
  // their boxes (never a unit check's; the forms of one check never share) — a check of facts learned by heart (an
  // Einmaleins row has ten), given once at the start of the year, months from the checks of the year. Its reason is kept.
  // looseOfUnits: the same, and the loose pass may also take a fact a unit check asks (a fact check whose rows have too
  // few facts for the unit checks, the checks of the year and two placement forms to ask each one once).
  if (r.looseOfUnits) { if (typeof r.looseOfUnits !== 'string' || r.looseOfUnits.length < 40) problems.push(id + ': looseOfUnits needs its reason'); else c.looseOfUnits = r.looseOfUnits; }
  if (r.looseOfYear) { if (typeof r.looseOfYear !== 'string' || r.looseOfYear.length < 40) problems.push(id + ': looseOfYear needs its reason'); else c.looseOfYear = r.looseOfYear; }
  for (const d of r.drop || []) {
    if (!d.reason) problems.push(id + ': a drop without a reason');
    const i = c.parts.findIndex((p) => p.unit === d.unit && p.lesson === d.lesson);
    if (i < 0) { problems.push(id + ': the ruling drops ' + d.unit + ' ' + d.lesson + ', which is not a step'); continue; }
    c.parts.splice(i, 1);
    (c.ruledOut = c.ruledOut || []).push({ unit: d.unit, lesson: d.lesson, reason: d.reason });
  }
}
// (the grades a check spans, and the grade of its first step, after the rulings)
for (const c of out) { c.grades = [...new Set(c.parts.map((p) => p.grade))]; c.grade = c.parts[0] && c.parts[0].grade; }
const text = JSON.stringify({
  $comment: 'The blueprint of the placement checks (' + loc + '). DRAFTED by scripts/assessments/placement/draft.js from its STEPS, the units (units.' + loc + '.json) and the live unit checks (checks.' + loc + '.json); read by build-checks.js --placement. Do not edit `checks` by hand: a hand ruling goes in `rulings` (per check id: drop, with a reason).',
  locale: loc,
  rules: { order: 'steps in teaching order: grade, the unit\'s place in its plan, the lesson', alternates: 'the other lessons of the step\'s unit that teach the same skill (the same point before "#")', stop: 'stop after the first step in which the child misses two tasks, or the only task of a one-task step' },
  checks: out,
  rulings,
}, null, 1) + '\n';
if (problems.length) { for (const p of problems) console.log('FAIL  ' + p); process.exit(1); }
if (process.argv.includes('--check')) {
  const have = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
  if (have !== text) { console.log('FAIL  ' + path.relative(REPO, OUT) + ' is not the draft of today (run draft.js)'); process.exit(1); }
  console.log(loc + ': the blueprint of the placement checks is current');
} else {
  fs.writeFileSync(OUT, text);
  for (const c of out) console.log(c.id.padEnd(40) + c.parts.length + ' steps (' + c.grades.join(',') + '): ' + c.parts.map((p) => p.grade + ':' + p.title).join(' · ') + (c.writing ? ' · WRITING' : ''));
}
