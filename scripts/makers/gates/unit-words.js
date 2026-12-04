#!/usr/bin/env node
/**
 * Gate `unit-words` (2026-12-03): the per-page picker of a one-word template (shell.js: the "Word" / "Animal" /
 * "Handwriting" dropdown above each page) shows names a teacher reads in the page's language — never an internal key.
 *
 * Why it exists: the Animal Fact File picker listed "hedgehog, squirrel, deer … blank" on the German, French and Finnish
 * pages (build-bundles.js took the option text from tokens().UNIT, the animal table's English key), and the Cursive
 * picker read "us-trad", "de-va", "dk-uloopet" in every language. No gate looked at the option text.
 *
 * For every built maker (out/makers, each maker's current version), every template whose picker is shown (!hideUnits),
 * every locale:
 *   R1 an option text is a non-empty string with no unfilled slot ("{", "__")
 *   R2 an internal id is never shown: where the template's own tokens name a unit differently from its id (U ≠ id,
 *      case aside), the option text is not the id (a numeral range is its own name; a two-letter id may be a language code)
 *   R3 a non-English list is not the English list: options whose id English also offers, with the English text, may
 *      not be more than half of a list of 3 or more (ids that are letters, short letter groups or numerals are their
 *      own names in every language and are not counted)
 *   R4 the picker's label (templates.json unitLabel) is a maker UI key in all 11 languages
 *   R5 two options of one list — the list the screen shows at one level (shell.js unitsOf) — never read the same
 *      (a teacher cannot tell them apart). KNOWN_SAME freezes the pairs that existed when the gate was written (the
 *      rhyming pickers: Finnish families "-eri" / "-ari" / "-ori" all labelled by their bank rime "-ri"); the list
 *      may only shrink — a pair not in it fails, and a frozen pair that no longer occurs fails until it is deleted.
 *
 *   node scripts/makers/gates/unit-words.js [--makers=a,b]
 *
 * The poisons run first, every time: each rule must fire on a broken model (one of them is the real Animal Fact File
 * spec with its `word` hook removed — the shipped defect), and the real tree must pass.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const OUT = path.join(REPO, 'out', 'makers');
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const { unitWord } = require(path.join(REPO, 'scripts', 'worksheet-gen', 'lib', 'unit-axis.js'));

const args = Object.fromEntries(process.argv.slice(2).map((a) => { const m = a.match(/^--([^=]+)=(.*)$/); return m ? [m[1], m[2]] : [a.replace(/^--/, ''), true]; }));
const ONLY = args.makers ? new Set(String(args.makers).split(',')) : null;

// an id that is its own name in every language: a letter or a short letter group, a numeral or a number range
const SELF_NAMED = /^(\p{L}{1,3}|[\d\s\-–]+)$/u;
// R2 exempts numerals only ("2-5" is a range of times tables in every language) — a 1-3 letter id may be a language code
const NUMERAL = /^[\d\s\-–]+$/;
// R5 pairs that existed on 2026-12-03 (`<maker> <template> <locale> d<level>` → "idA~idB"), owned by the rhyme banks'
// workstream (docs/daily-teaching-system, Stage F) — reported to the operator, not changed here. Shrink-only.
const KNOWN_SAME = {
  "rhyming G1-343 fi d1": ["aani~oni","akko~ukko","ana~una","ikka~ukka"],
  "rhyming G1-343 fi d2": ["aani~oni","akko~ukko","ana~una","ikka~ukka"],
  "rhyming G1-343 fi d3": ["aani~oni","akko~ukko","ana~una","ikka~ukka"],
  "rhyming G1-345 fi d1": ["aani~oni","akko~ukko","ana~una","ari~eri","ikka~ukka"],
  "rhyming G1-345 fi d2": ["aani~oni","akko~ukko","ana~una","ari~eri","ikka~ukka"],
  "rhyming G1-345 fi d3": ["akka~ika","ana~una"],
  "rhyming G1-346 fi d1": ["aani~oni","akka~ikka","akko~ekko","akko~ukko","ana~una","ari~eri","eri~ori","iini~oni","ika~ikka","ikka~ukka"],
  "rhyming G1-346 fi d2": ["aani~oni","akka~ikka","akko~ekko","akko~ukko","ana~una","ari~eri","eri~ori","iini~oni","ika~ikka","ikka~ukka"],
  "rhyming G1-346 fi d3": ["aani~oni","akka~ikka","akko~ekko","akko~ukko","ana~una","ari~eri","eri~ori","iini~oni","ika~ikka","ikka~ukka"],
  "rhyming K-352 fi d1": ["aani~oni","akka~ikka","akko~ukko","ana~una","ari~eri","eri~ori","iini~oni","ikka~ukka"],
  "rhyming K-352 fi d2": ["aani~oni","akka~ikka","akko~ukko","ana~una","ari~eri","eri~ori","iini~oni","ikka~ukka"],
  "rhyming K-352 fi d3": ["aani~oni","akka~ikka","akko~ukko","ana~una","ari~eri","eri~ori","iini~oni","ikka~ukka"],
};
const lower = (s, l) => String(s).toLocaleLowerCase(l);

/** a template's picker words: [{ maker, id, spec, unitLabel, units: { loc: [{ id, word }] } }] → failure lines */
function check(model, UI, known = KNOWN_SAME) {
  const fails = [];
  const sameFound = new Set();
  for (const t of model) {
    const where = (loc) => `${t.maker} ${t.id} ${loc}`;
    if (t.unitLabel) for (const loc of LOCALES) {
      const v = UI[loc] && UI[loc][t.unitLabel];
      if (typeof v !== 'string' || !v.trim()) fails.push(`R4 ${t.maker} ${t.id}: picker label "${t.unitLabel}" is not a maker UI key in ${loc}`);
    }
    const en = t.units.en || [];
    const enWord = new Map(en.map((u) => [u.id, u.word]));
    for (const [loc, us] of Object.entries(t.units)) {
      for (const u of us) {
        if (typeof u.word !== 'string' || !u.word.trim() || /\{|__/.test(u.word)) { fails.push(`R1 ${where(loc)}: unit "${u.id}" has the option text ${JSON.stringify(u.word)}`); continue; }
        let named = false;
        if (t.spec && t.spec.unitAxis && typeof t.spec.unitAxis.tokens === 'function') {
          try { const tok = t.spec.unitAxis.tokens(u.id, loc); named = tok && typeof tok.U === 'string' && lower(tok.U, loc) !== lower(u.id, loc); } catch (e) { named = false; }
        }
        if (named && !NUMERAL.test(u.id) && lower(u.word, loc) === lower(u.id, loc)) fails.push(`R2 ${where(loc)}: the option shows the internal id "${u.id}"`);
      }
      // R5 per level, as the screen lists them
      for (const d of levelsOf(t, loc)) {
        const seen = new Map();
        for (const u of listAt(t, loc, d)) {
          if (typeof u.word !== 'string') continue;
          const k = lower(u.word.trim(), loc);
          if (!seen.has(k)) { seen.set(k, u.id); continue; }
          const key = `${t.maker} ${t.id} ${loc} d${d}`, pair = [seen.get(k), u.id].sort().join('~');
          sameFound.add(key + ' ' + pair);
          if (!((known[key] || []).includes(pair))) fails.push(`R5 ${key}: "${seen.get(k)}" and "${u.id}" both read "${u.word}"`);
        }
      }
      if (loc !== 'en' && us.length >= 3) {
        const same = us.filter((u) => !SELF_NAMED.test(u.id) && enWord.has(u.id) && enWord.get(u.id) === u.word);
        if (same.length * 2 > us.length) fails.push(`R3 ${where(loc)}: ${same.length} of ${us.length} options are the English text (${same.slice(0, 4).map((u) => u.word).join(', ')}…)`);
      }
    }
  }
  // the frozen pairs of the templates this run measured: one that no longer occurs is deleted from KNOWN_SAME
  const measured = new Set(model.map((t) => `${t.maker} ${t.id} `));
  for (const [key, pairs] of Object.entries(known)) {
    if (![...measured].some((m) => key.startsWith(m))) continue;
    for (const pair of pairs) if (!sameFound.has(key + ' ' + pair)) fails.push(`R5 ${key}: the frozen pair ${pair} no longer occurs — delete it from KNOWN_SAME (the list only shrinks)`);
  }
  return fails;
}

// the levels a template is offered at in a locale, and the list the screen shows at one (shell.js levelsOf / unitsOf)
function levelsOf(t, loc) { return (t.localeLevels && t.localeLevels[loc]) || t.levels || [null]; }
function listAt(t, loc, d) {
  let u = (t.units && t.units[loc]) || [];
  if (t.unitLevels) u = u.filter((x) => t.unitLevels[x.id] === d);
  const lu = t.localeUnitLevels && t.localeUnitLevels[loc];
  return lu && d != null ? u.filter((x) => (lu[x.id] || []).includes(d)) : u;
}

function loadUI() {
  const UI = {};
  for (const loc of LOCALES) UI[loc] = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'messages', 'makers', loc + '.json'), 'utf8'));
  return UI;
}

function loadTree() {
  const VERS = JSON.parse(fs.readFileSync(path.join(OUT, 'versions.json'), 'utf8'));
  const model = [];
  for (const maker of Object.keys(VERS)) {
    if (ONLY && !ONLY.has(maker)) continue;
    const ver = VERS[maker] && VERS[maker].current;
    const file = ver && path.join(OUT, maker, ver, 'templates.json');
    if (!file || !fs.existsSync(file)) continue;
    const tj = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const t of tj.templates) {
      if (!t.units || t.hideUnits) continue;
      let spec = null;
      try { spec = require(path.join(REPO, t.file)); } catch (e) { spec = null; }
      model.push({ maker, id: t.id, spec, unitLabel: t.unitLabel || null, units: t.units, levels: t.levels, localeLevels: t.localeLevels, unitLevels: t.unitLevels, localeUnitLevels: t.localeUnitLevels });
    }
  }
  return model;
}

function poisons(UI) {
  const results = [];
  const fires = (name, model, rule) => { const f = check(model, UI); results.push([name, f.some((x) => x.startsWith(rule + ' '))]); };
  const good = { maker: 'm', id: 'T', spec: null, unitLabel: 'animal', levels: [2], units: { en: [{ id: 'hedgehog', word: 'Hedgehog' }, { id: 'squirrel', word: 'Squirrel' }, { id: 'deer', word: 'Deer' }], de: [{ id: 'hedgehog', word: 'Igel' }, { id: 'squirrel', word: 'Eichhörnchen' }, { id: 'deer', word: 'Hirsch' }] } };
  const clone = () => JSON.parse(JSON.stringify(good));
  results.push(['a correct model passes', check([good], UI).length === 0]);
  { const m = clone(); m.units.de[1].word = ' '; fires('R1 an empty option text', [m], 'R1'); }
  { const m = clone(); m.spec = { unitAxis: { tokens: (u) => ({ U: u === 'en' ? 'Englisch' : u, UNIT: u }) } }; m.units.de[0] = { id: 'en', word: 'en' }; fires('R2 a language code where the spec has its name', [m], 'R2'); }
  { const m = clone(); m.units.de[1].word = 'Igel'; results.push(['R5 a frozen pair is let through', !check([m], UI, { 'm T de d2': ['hedgehog~squirrel'] }).some((x) => x.startsWith('R5 '))]); }
  results.push(['R5 a frozen pair that no longer occurs fails', check([good], UI, { 'm T de d2': ['hedgehog~squirrel'] }).some((x) => /no longer occurs/.test(x))]);
  { const m = clone(); m.units.de = m.units.en.map((u) => ({ ...u })); fires('R3 the English list on a German page', [m], 'R3'); }
  { const m = clone(); m.unitLabel = 'noSuchLabel'; fires('R4 an unknown picker label', [m], 'R4'); }
  { const m = clone(); m.units.de[2].word = 'Igel'; fires('R5 two options that read the same', [m], 'R5'); }
  // the shipped defect, on the real spec and the real banks: the Animal Fact File without its `word` hook
  const real = require(path.join(REPO, 'scripts', 'worksheet-gen', 'types', 'g2', 'G2-318-animal-fact-file.js'));
  const bare = { ...real, unitAxis: { ...real.unitAxis, word: undefined } };
  const units = {};
  for (const loc of ['en', 'de', 'fi']) units[loc] = real.unitAxis.units(loc).slice(0, 6).map((id) => ({ id, word: unitWord(bare, id, loc) }));
  fires('R2 the Animal Fact File without its word hook (2026-12-03)', [{ maker: 'stories-writing', id: 'G2-318', spec: bare, unitLabel: 'animal', levels: [2], units }], 'R2');
  const fixed = {};
  for (const loc of ['en', 'de', 'fi']) fixed[loc] = real.unitAxis.units(loc).slice(0, 6).map((id) => ({ id, word: unitWord(real, id, loc) }));
  results.push(['the Animal Fact File with its word hook passes', check([{ maker: 'stories-writing', id: 'G2-318', spec: real, unitLabel: 'animal', levels: [2], units: fixed }], UI).length === 0]);
  return results;
}

const UI = loadUI();
let bad = 0;
for (const [name, ok] of poisons(UI)) { console.log((ok ? 'ok   ' : 'FAIL ') + 'poison: ' + name); if (!ok) bad++; }
const model = loadTree();
if (!model.length) { console.log('FAIL no template with a picker in the tree (nothing measured)'); process.exit(1); }
const fails = check(model, UI);
fails.forEach((f) => console.log('FAIL ' + f));
const options = model.reduce((n, t) => n + Object.values(t.units).reduce((a, us) => a + us.length, 0), 0);
console.log(`unit-words: ${model.length} templates with a picker, ${options} options checked, ${fails.length} failing, ${bad} poison${bad === 1 ? '' : 's'} not caught`);
if (fails.length || bad) process.exit(1);
