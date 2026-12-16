#!/usr/bin/env node
/**
 * validate-lotw-content.js — Level Set 2026-09-28 (Letter of the Week, whole alphabet): rebuilds a locale's
 * NEW letter blocks from the candidates + the native panel's review (lotw-common.assemble) and runs the family
 * gate's own validateBank (qa/verify-b3-letter-of-the-week.js) over the published block + the new letters.
 *
 *   node tools/level-set/validate-lotw-content.js <panel.json> <loc> [--cand=<lotw-cand-loc.json>] [--exclude=<file>]
 *
 * Findings on a NEW letter are errors, except the floor findings (a letter that cannot fill a face): those are
 * reported as "face dropped" (the builder refuses that page for that letter; honest, never filled). The panel
 * file must also carry pairTitle ({U} + {PU}, ≤ 70 filled) and the two level instructions.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { validateBank } = require('../../qa/verify-b3-letter-of-the-week.js');
const { bank } = require('../../lib/b3-common.js');
const { assemble, soundFindings, CAPACITY } = require('./lotw-common.js');

/*
 * --sounds (2026-12-16): the SOUND rules over the data every page reads today (the published block + the level-set
 * letters, data/b3/letter-of-the-week-levelset.json) and over the pages themselves.
 *
 *   node tools/level-set/validate-lotw-content.js --sounds [--locales=en,de,es,fr,it] [--seeds=4] [--inject=en:k:car]
 *
 * Data (lotw-common soundFindings): no foil begins with its letter's sound; no pair / avoid letter shares it (K or C?).
 * Pages: every letter × K-317 L1-3, K-325 L1-3, K-326 L1-3 (not fr: it prints the word), K-328 L1-2 × seeds is BUILT and
 * read: a K-317 hit begins with the letter's sound and no foil does; a K-325 foil never carries the sound where the page
 * looks; a K-326 beginning card begins with the sound; a K-328 card begins with the sound of its answer and the two letters
 * differ. --inject=<loc>:<L>:<word> puts a word of the bank among L's foils (the poison: en:k:car must FAIL).
 */
if (process.argv.includes('--sounds')) {
  const FS = require('../../lib/first-sound.js');
  const { loadType } = require('../../lib/load-types.js');
  const { makeRng } = require('../../lib/rng.js');
  const argS = (k, d) => { const h = process.argv.find((a) => a.startsWith('--' + k + '=')); return h ? h.slice(k.length + 3) : d; };
  const locs = argS('locales', FS.RULE_LOCALES.join(',')).split(',');
  const seeds = +argS('seeds', '4');
  const inj = argS('inject', '');
  const K317 = require('../../types/k/K-317-letter-of-the-week.js');
  const B3 = require('../../lib/b3-common.js');
  // the poison: the word (picture + graphemes from wherever the bank holds it) among the letter's foils, in memory only
  const injected = {};
  if (inj) {
    const [il, iL, iw] = inj.split(':');
    const m = K317.mergedBank(il);
    const src = m.letters.flatMap((l) => [...l.items, ...l.foils]).find((x) => x.word === iw);
    if (!src) throw new Error('--inject: no word ' + iw + ' in the ' + il + ' bank');
    injected[il] = { L: iL, x: { theme: src.theme, noun: src.noun, key: src.key, word: src.word, ...(src.graphemes ? { graphemes: src.graphemes } : {}) } };
    // in memory, in the very objects the type reads (the level-set file's cache, the published bank module)
    const blockOf = [...((K317.levelSetData() || {})[il] || { letters: [] }).letters, ...B3.bank('letter-of-the-week', il).letters].filter((l) => l.L === iL);
    if (!blockOf.length) throw new Error('--inject: no letter ' + iL + ' in ' + il);
    for (const l of blockOf) l.foils.unshift(injected[il].x);
    console.log(`poison: «${iw}» among ${il} ${iL}'s foils`);
  }
  const HP = { 'K-325': { 1: 'final', 2: 'noninitial', 3: 'medial' } };
  const pageDefects = (type, lv, loc, m) => {
    const out = [], L = m.letter;
    if (type === 'K-317') {
      for (const h of m.hits || []) if (FS.wrongStart(h, L, loc) === true) out.push(`hit «${h}» does not begin with the ${L} sound`);
      for (const f of m.foils || []) if (FS.soundsLike(f, L, loc)) out.push(`foil «${f}» begins with the ${L} sound`);
    } else if (type === 'K-325') {
      for (const f of m.foils || []) if (FS.carriesSound(f, L, loc)) out.push(`foil «${f}» carries the ${L} sound (${HP['K-325'][lv]})`);
    } else if (type === 'K-326') {
      (m.words || []).forEach((w, i) => { if (m.positions[i] === 0 && FS.wrongStart(w, L, loc) === true) out.push(`«${w}» keyed at the beginning without the ${L} sound`); });
    } else if (type === 'K-328') {
      if (FS.sameSound(L, m.pair, loc)) out.push(`${L} or ${m.pair}: one sound`);
      (m.words || []).forEach((w, i) => { if (FS.wrongStart(w, m.answers[i], loc) === true) out.push(`«${w}» answer ${m.answers[i]} without its sound`); });
    }
    return out;
  };
  let fails = 0, built = 0, refused = 0;
  for (const lc of locs) {
    const pub = B3.bank('letter-of-the-week', lc), merged = K317.mergedBank(lc);
    const blocks = [...merged.letters, ...pub.letters.filter((l) => !merged.letters.includes(l))];
    const seen = new Set();
    for (const f of soundFindings(lc, blocks, merged.level)) {
      const k = f.level + f.msg;
      if (seen.has(k)) continue;
      seen.add(k);
      if (f.level === 'error') { fails++; console.log(`FAIL ${lc} data ${f.msg}`); } else if (process.argv.includes('--verbose')) console.log(`note ${lc} ${f.msg}`);
    }
    for (const [type, levels] of [['K-317', [1, 2, 3]], ['K-325', [1, 2, 3]], ['K-326', lc === 'fr' ? [] : [1, 2, 3]], ['K-328', [1, 2]]]) {
      const T = loadType(type);
      for (const l of merged.letters) for (const lv of levels) for (let s = 1; s <= seeds; s++) {
        let r;
        // variant ≥ 2: a level-set copy (variant 1 at level 2 is the published page, which reads the published bank)
        try { r = T.build({ theme: null, difficulty: lv, locale: lc, unit: l.L }, { rng: makeRng(`lotw-sounds|${type}|${lv}|${lc}|${l.L}|${s}`), variant: 1 + s }); } catch (e) { refused++; continue; }
        built++;
        for (const d of pageDefects(type, lv, lc, r.meta)) { fails++; console.log(`FAIL ${lc} ${type} L${lv} ${l.L} seed ${s}: ${d}`); }
      }
    }
  }
  console.log(`sounds: ${built} pages built and read (${refused} refused by their floors), ${fails} problem(s)`);
  process.exit(fails ? 1 : 0);
}

const [file, loc] = process.argv.slice(2);
if (!file || !loc) throw new Error('usage: validate-lotw-content.js <panel.json> <loc> [--cand=…] [--exclude=…]');
const arg = (k) => (process.argv.find((a) => a.startsWith('--' + k + '=')) || '').slice(k.length + 3);
const candFile = arg('cand') || path.join(path.dirname(file), `lotw-cand-${loc}.json`);
const exclude = new Set(arg('exclude') && fs.existsSync(arg('exclude')) ? JSON.parse(fs.readFileSync(arg('exclude'), 'utf8')) : []);
const P = JSON.parse(fs.readFileSync(file, 'utf8'));
const cand = JSON.parse(fs.readFileSync(candFile, 'utf8'));
const pub = bank('letter-of-the-week', loc);
const { blocks, refused, notes } = assemble(loc, cand, P, exclude);
// (2026-12-16) the sound rules on the NEW letters (lotw-common soundFindings): an error refuses the import
const soundErrors = soundFindings(loc, blocks, pub.level).filter((f) => f.level === 'error').map((f) => f.msg);
const merged = { ...pub, letters: [...pub.letters, ...blocks] };
const res = validateBank(merged, loc);
const newL = new Set(blocks.map((b) => b.L));
const errors = [], dropped = [];
for (const m of res.findings) {
  const L = (/letter (\S+?):/.exec(m) || [])[1];
  if (!L || !newL.has(L)) continue;   // the published letters are the family gate's own business
  (CAPACITY.test(m) ? dropped : errors).push(m);
}
const fill = (t, L, P2) => t.replace(/\{U\}/g, L.toUpperCase()).replace(/\{PU\}/g, (P2 || 'N').toUpperCase());
if (!P.pairTitle || !/\{U\}/.test(P.pairTitle) || !/\{PU\}/.test(P.pairTitle)) errors.push('pairTitle must carry {U} and {PU}');
else if (fill(P.pairTitle, 'M', 'N').length > 70) errors.push('pairTitle longer than 70 when filled');
if (!P.pairInstruction || !/\{L\}/.test(P.pairInstruction) || !/\{P\}/.test(P.pairInstruction)) errors.push('pairInstruction must carry {L} and {P}');
for (const k of ['K-317_L1', 'K-325_L1']) if (!(P.instructions || {})[k]) errors.push(`instructions.${k} missing`);
for (const l of cand.letters) if (!l.published && !(P.letters || {})[l.L]) errors.push(`letter ${l.L}: no review`);
errors.push(...soundErrors);
for (const n of notes) console.log('note ' + n);
for (const d of dropped) console.log('face dropped ' + d);
for (const e of errors) console.log('FAIL ' + e);
console.log(`${loc}: ${blocks.length} new letters (${blocks.map((b) => b.L + ':' + b.items.length).join(' ')}), refused ${refused.map((r) => r.L).join(' ') || '—'}`);
console.log(errors.length ? `${errors.length} problem(s)` : 'every letter block passes');
process.exit(errors.length ? 1 : 0);
