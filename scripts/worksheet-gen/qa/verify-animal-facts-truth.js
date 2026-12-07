#!/usr/bin/env node
/**
 * verify-animal-facts-truth.js — the TRUTH gate of the animal fact family (G2-318 and its faces G2-339..G2-343).
 *
 *   node scripts/worksheet-gen/qa/verify-animal-facts-truth.js [--seeds=N]
 *
 * Live fix 2026-12-07. The table data/b3/animal-facts.json gave eight animals the home «air» (owl, bat, butterfly, bee,
 * ladybug, eagle, parrot, flamingo: «Lebensraum: Luft») and printed the diet «meat» as «Fleisch»/«meat»/«viande» … for a
 * ladybird, a lizard, a frog, a penguin and (through «both» = «Pflanzen und Fleisch») for a hen, a mouse or an ant. And a
 * G2-343 riddle card (de, live) printed «Säugetier · Pflanzen · Fell · an Land · kann nicht fliegen» for the rabbit beside a
 * bear in the bank: «Ich fresse Pflanzen» is TRUE of a bear (it eats plants and animals), so the card had two answers.
 *
 * The rules, each checked against THIS file's own ground truth (never read off the table or the type):
 *   R1 ALLOW — every non-null value in the table is in ALLOW[animal][field] (written here per animal, from what a K-2
 *      teacher can confirm at once); an animal missing from ALLOW, or ALLOW naming an animal the table lacks, FAILS.
 *   R2 AIR — no animal's habitat is «air». «air» stays only as a CHIP a child rules out (options.habitat.air may exist).
 *   R3 MEAT — no diet literal of any locale (options.diet.*.cell / inFrame, mystery.diet) names meat as a food
 *      (MEAT[loc]): the «meat» key prints as «other animals», which is true of every animal that has it.
 *   R4 RIDDLE — every G2-343 page (11 locales × every animal theme × N seeds) leaves EXACTLY its answer in the bank: a clue
 *      rules an animal out only when the clue sentence is FALSE for it (TRUE_OF below: «I eat plants» is true of a
 *      plants-and-animals eater; an unknown fact rules nothing out).
 * POISONS, both directions (each must-fire must FAIL for its own rule, each must-pass must PASS):
 *   F1 owl.habitat 'air' → R2 · F2 bat.diet 'both' → R1 · F3 de options.diet.meat.cell 'Fleisch' → R3 ·
 *   F4 fi mystery.diet frame 'Syön lihaa.' → R3 · F5 the live de rabbit card (bank bear ant owl hedgehog wolf rabbit) → R4 ·
 *   F6 the builder's rule-out swapped back to plain inequality (the pre-fix builder) → R4 on the sweep ·
 *   F7 an animal added to the table without an ALLOW row → R1.
 *   P1 options.habitat.air present (a chip) → pass · P2 fox.diet 'meat' (an allowed alternative) → pass ·
 *   P3 a card whose clues DO single the rabbit out (bank rabbit wolf owl: mammal · plants · fur) → pass ·
 *   P4 «Tiere» / «animaux» / «eläimiä» / «plantes, animaux» / «carnívoros»-free strings → pass the meat ban.
 */
'use strict';
const path = require('path');
const { makeRng } = require('../lib/rng.js');
const { loadType } = require('../lib/load-types.js');
const { bank: loadBank } = require('../lib/b3-common.js');
const BANK = (loc) => loadBank('animal-fact-file', loc);
const TABLE = require('../data/b3/animal-facts.json');
const BASE = require('../types/g2/G2-318-animal-fact-file.js');

const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const SEEDS = +((process.argv.find((a) => a.startsWith('--seeds=')) || '--seeds=40').slice(8));
const B = (s) => new RegExp('(?<!\\p{L})(?:' + s + ')', 'iu');
// meat as FOOD, per locale (word-start match, so inflections are caught: lihaa, lihan, kjøttet, Fleischs …)
const MEAT = { en: B('meat'), de: B('fleisch'), fr: B('viande'), es: B('carne(?!\\p{L}*ívor)'), pt: B('carne(?!\\p{L}*ívor)'), it: B('carne'), nl: B('vlees'), sv: B('kött'), da: B('kød'), no: B('kjøtt'), fi: B('liha') };

/* R1 — the allow-table. Field order: class / covering / diet / habitat / legs / fly / swim. '|' separates allowed values;
   '-' = only null is allowed (the field never prints for this animal). null is always allowed (an unknown fact never prints). */
const ROWS = `
cat        mammal   fur       meat        land   4 false true
dog        mammal   fur       both        land   4 false true
horse      mammal   fur       plants      land   4 false true
rabbit     mammal   fur       plants      land   4 false true
cow        mammal   fur       plants      land   4 false true
pig        mammal   -         both        land   4 false true
sheep      mammal   fur       plants      land   4 false true
goat       mammal   fur       plants      land   4 false true
donkey     mammal   fur       plants      land   4 false true
duck       bird     feathers  both        water  2 true  true
hen        bird     feathers  both        land   2 true|false  -
rooster    bird     feathers  both        land   2 true|false  -
goose      bird     feathers  plants      water  2 true  true
fox        mammal   fur       both|meat   land   4 false true
hedgehog   mammal   spines    both|meat   land   4 false true
owl        bird     feathers  meat        land   2 true  -
squirrel   mammal   fur       plants      land   4 false true
deer       mammal   fur       plants      land   4 false true
bear       mammal   fur       both        land   4 false true
wolf       mammal   fur       meat        land   4 false true
bat        mammal   fur       meat        land   2 true  -
beaver     mammal   fur       plants      water|land  4 false true
moose      mammal   fur       plants      land   4 false true
raccoon    mammal   fur       both        land   4 false true
butterfly  insect   -         plants      land   6 true  false
bee        insect   -         plants      land   6 true  false
ladybug    insect   shell     meat        land   6 true  false
ant        insect   shell     both        land   6 true|false  false
lion       mammal   fur       meat        land   4 false true
tiger      mammal   fur       meat        land   4 false true
elephant   mammal   -         plants      land   4 false true
giraffe    mammal   fur       plants      land   4 false true
zebra      mammal   fur       plants      land   4 false true
monkey     mammal   fur       both        land   4 false true
kangaroo   mammal   fur       plants      land   2|4 false true
camel      mammal   fur       plants      land   4 false true
hippopotamus mammal skin      plants      water|land  4 false true
panda      mammal   fur       plants      land   4 false true
koala      mammal   fur       plants      land   4 false true
penguin    bird     feathers  meat        water|land  2 false true
eagle      bird     feathers  meat        land   2 true  -
parrot     bird     feathers  plants      land   2 true  -
flamingo   bird     feathers  both        water  2 true  -
ostrich    bird     feathers  both        land   2 false true
swan       bird     feathers  plants      water  2 true  true
tortoise   reptile  shell     plants      land   4 false -
lizard     reptile  scales    meat        land   4 false -
turtle     reptile  shell     both        water  4 false true
fish       fish     scales    both        water  0 false true
goldfish   fish     scales    both        water  0 false true
shark      fish     -         meat        water  0 false true
hamster    mammal   fur       both        land   4 false -
mouse      mammal   fur       both        land   4 false -
frog       amphibian skin     meat        water|land  4 false true
`;
const FIELDS = ['class', 'covering', 'diet', 'habitat', 'legs', 'fly', 'swim'];
const ALLOW = {};
for (const line of ROWS.trim().split('\n')) {
  const [k, ...vals] = line.trim().split(/\s+/);
  if (vals.length !== FIELDS.length) throw new Error('ALLOW row ' + k + ' has ' + vals.length + ' values');
  ALLOW[k] = {};
  FIELDS.forEach((f, i) => {
    ALLOW[k][f] = vals[i] === '-' ? [] : vals[i].split('|').map((v) => (f === 'legs' ? +v : f === 'fly' || f === 'swim' ? v === 'true' : v));
  });
}

/* R4's own relation: is the clue (field = value, the answer's fact) TRUE of an animal whose fact is `other`? */
function trueOf(field, value, other) {
  if (other === null || other === undefined) return true;            // an unknown fact rules nothing out
  if (field === 'diet') {
    if (value === 'plants') return other === 'plants' || other === 'both';   // «I eat plants»
    if (value === 'meat') return other === 'meat' || other === 'both';       // «I eat other animals»
    return other === 'both';                                                 // «I eat plants and animals»
  }
  return other === value;
}
function survivors(table, bank, clues) { return bank.filter((k) => clues.every(([f, v]) => trueOf(f, v, table.animals[k][f]))); }

function checkTable(table) {
  const f = [];
  for (const [k, a] of Object.entries(table.animals)) {
    if (!ALLOW[k]) { f.push(`R1 ${k}: no ALLOW row (every animal needs one)`); continue; }
    for (const fld of FIELDS) {
      const v = a[fld];
      if (v === null || v === undefined) continue;
      if (!ALLOW[k][fld].some((x) => x === v)) f.push(`R1 ${k}.${fld} = ${JSON.stringify(v)} not in ALLOW [${ALLOW[k][fld].join('|') || 'null only'}]`);
    }
    if (a.habitat === 'air') f.push(`R2 ${k}: habitat "air" (no animal lives in the air)`);
  }
  for (const k of Object.keys(ALLOW)) if (!table.animals[k]) f.push(`R1 ALLOW names ${k}, the table has no such animal`);
  return f;
}
function checkBank(bank, loc) {
  const f = [];
  const re = MEAT[loc];
  const lits = [];
  for (const [key, o] of Object.entries((bank.options || {}).diet || {})) lits.push([`options.diet.${key}.cell`, o.cell], [`options.diet.${key}.inFrame`, o.inFrame]);
  lits.push(['mystery.diet', (bank.mystery || {}).diet]);
  for (const [where, s] of lits) if (typeof s === 'string' && re.test(s)) f.push(`R3 ${loc} ${where} "${s}" names meat as a food`);
  for (const key of ['plants', 'meat', 'both']) if (!bank.options || !bank.options.diet || !bank.options.diet[key]) f.push(`R3 ${loc}: options.diet.${key} missing`);
  return f;
}
function riddleSweep(table, seeds) {
  const f = [];
  let pages = 0, cards = 0, refused = 0;
  const my = loadType('G2-343');
  for (const loc of LOCALES) for (const theme of Object.keys(table.exemplars)) for (let s = 0; s < seeds; s++) {
    let out;
    try { out = my._buildWith(BANK(loc), table, my.difficulty[2], { theme, locale: loc, unit: null }, { rng: makeRng('truth-' + loc + '-' + theme + '-' + s) }); } catch (e) {
      if (/refuses this theme|names <=|not cached|has no exemplar/.test(e.message)) break;   // the theme is refused (no page at all)
      // the composer's own refusal of one seed (a «fish» class clue naming the answer «Fish») ships no page: counted, not a riddle
      if (/names the answer/.test(e.message)) { refused++; continue; }
      f.push(`R4 ${loc} ${theme} #${s}: build threw ${e.message}`); break;
    }
    pages++;
    out.meta.answers.forEach((ans, i) => {
      cards++;
      const clues = out.meta.clueFields[i].map((fl) => [fl, table.animals[ans][fl]]);
      const sv = survivors(table, out.meta.bank, clues);
      if (sv.length !== 1 || sv[0] !== ans) f.push(`R4 ${loc} ${theme} #${s} card ${i + 1}: clues ${clues.map((c) => c.join('=')).join(' ')} fit [${sv.join(',')}] in bank [${out.meta.bank.join(',')}] (answer ${ans})`);
      for (const [fl, v] of clues) if (fl === 'habitat' && v === 'air') f.push(`R2 ${loc} ${theme} #${s}: a clue says "I live in the air"`);
    });
  }
  return { f, pages, cards, refused };
}

const clone = (x) => JSON.parse(JSON.stringify(x));
let failed = 0;
function report(name, list) { console.log(`${name}: ${list.length ? 'FAIL ' + list.length : 'PASS'}`); list.slice(0, 8).forEach((x) => console.log('   ' + x)); if (list.length) failed++; }

// ---- the real data
const realTable = checkTable(TABLE);
report('R1+R2 table', realTable);
const realBank = LOCALES.flatMap((l) => checkBank(BANK(l), l));
report('R3 diet literals ×11', realBank);
const sweep = riddleSweep(TABLE, SEEDS);
console.log(`R4 riddle sweep: ${sweep.pages} pages, ${sweep.cards} cards, ${sweep.refused} seeds refused by the composer (${SEEDS} seeds × ${LOCALES.length} locales × ${Object.keys(TABLE.exemplars).length} themes)`);
report('R4 riddles', sweep.f);
if (sweep.cards < 300) { console.log('R4: fewer than 300 cards checked — the sweep measured nothing'); failed++; }

// ---- poisons
let pk = 0, pt = 0;
function mustFire(name, list, re) { pt++; const hit = list.some((x) => re.test(x)); console.log(`  poison ${name}: ${hit ? 'KILLED' : list.length ? 'WRONG REASON ' + JSON.stringify(list.slice(0, 2)) : 'SILENT'}`); if (hit) pk++; }
function mustPass(name, list) { pt++; console.log(`  control ${name}: ${list.length ? 'FAILED ' + JSON.stringify(list.slice(0, 2)) : 'PASS'}`); if (!list.length) pk++; }
{ const t = clone(TABLE); t.animals.owl.habitat = 'air'; mustFire('F1 owl.habitat air', checkTable(t), /^R2 owl/); }
{ const t = clone(TABLE); t.animals.bat.diet = 'both'; mustFire('F2 bat.diet both', checkTable(t), /^R1 bat\.diet/); }
{ const b = clone(BANK('de')); b.options.diet.meat.cell = 'Fleisch'; mustFire('F3 de meat cell Fleisch', checkBank(b, 'de'), /^R3 de options\.diet\.meat\.cell/); }
{ const b = clone(BANK('fi')); b.mystery.diet = 'Syön lihaa.'; mustFire('F4 fi frame lihaa', checkBank(b, 'fi'), /^R3 fi mystery\.diet/); }
{ const bank = ['bear', 'ant', 'owl', 'hedgehog', 'wolf', 'rabbit'];
  const clues = [['class', 'mammal'], ['diet', 'plants'], ['covering', 'fur'], ['habitat', 'land'], ['fly', false]];
  const sv = survivors(TABLE, bank, clues);
  mustFire('F5 the live de rabbit card', sv.length !== 1 ? [`R4 card fits [${sv.join(',')}]`] : [], /^R4 card fits \[.*bear.*rabbit|^R4 card fits \[.*rabbit.*bear/); }
{ const saved = BASE._rules.rulesOut;
  BASE._rules.rulesOut = (field, value, other) => other !== null && other !== undefined && other !== value;   // the pre-fix builder
  let r;
  try { r = riddleSweep(TABLE, Math.min(SEEDS, 12)); } finally { BASE._rules.rulesOut = saved; }
  mustFire('F6 builder rule-out = plain inequality', r.f, /^R4 /); }
{ const t = clone(TABLE); t.animals.unicorn = clone(t.animals.horse); mustFire('F7 animal without ALLOW row', checkTable(t), /^R1 unicorn: no ALLOW row/); }
{ const all = LOCALES.flatMap((l) => { const b = clone(BANK(l)); b.options.habitat.air = b.options.habitat.air || { cell: 'air', inFrame: 'in the air' }; return checkBank(b, l); }); mustPass('P1 air as a chip', all.concat(checkTable(TABLE))); }
{ const t = clone(TABLE); t.animals.fox.diet = 'meat'; mustPass('P2 fox.diet meat (allowed)', checkTable(t)); }
{ const sv = survivors(TABLE, ['rabbit', 'wolf', 'owl'], [['class', 'mammal'], ['diet', 'plants'], ['covering', 'fur']]); mustPass('P3 a card that singles the rabbit out', sv.length === 1 && sv[0] === 'rabbit' ? [] : [`fits [${sv.join(',')}]`]); }
{ const ok = [['de', 'Tiere'], ['de', 'Pflanzen und Tiere'], ['fr', 'plantes, animaux'], ['fi', 'kasveja ja eläimiä'], ['es', 'plantas y animales'], ['it', 'piante e animali'], ['en', 'other animals'], ['sv', 'andra djur'], ['no', 'andre dyr'], ['nl', 'andere dieren'], ['pt', 'outros animais'], ['es', 'come carnívoros']];
  mustPass('P4 true diet words pass the meat ban', ok.filter(([l, s]) => MEAT[l].test(s)).map(([l, s]) => l + ' ' + s)); }
{ const fire = [['en', 'meat'], ['de', 'Fleisch'], ['fr', 'de la viande'], ['es', 'carne'], ['pt', 'plantas e carne'], ['it', 'carne'], ['nl', 'vlees'], ['sv', 'kött'], ['da', 'planter og kød'], ['no', 'kjøtt'], ['fi', 'lihaa']];
  const missed = fire.filter(([l, s]) => !MEAT[l].test(s)).map(([l, s]) => l + ' ' + s);
  mustFire('F8 every old meat literal hits its ban', missed.length ? [] : ['R3 all 11 fire'], /^R3 all 11 fire/); }

console.log(`animal facts truth gate: ${failed ? 'FAIL' : 'PASS'} · poisons ${pk}/${pt}`);
process.exit(failed || pk !== pt ? 1 : 0);
