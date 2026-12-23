#!/usr/bin/env node
/**
 * verify-nl-defects.js — the Dutch rules of the review of 23 December 2026 (batch nl-defects), each with a poison; no browser.
 *   R1 a page that asks for the word never holds "taart" beside "taartje" (lib/b2-common.js nlNoWord), nor a sofa or a peeler
 *   R2 a spoon and a cereal box, whose material the drawing does not show, are off the Dutch pages G1-364 and G2-348
 *   R3 the picture bank of "ee" holds no word with "eer" (a colored vowel) and no "eend" (a t at the end)
 *   R4 the 24-hour clock says 's nachts from midnight to six, never 's ochtends
 *   R5 the heads template of no language says free / without an account (lib/locale-head.js, lib/sv-head.js)
 * Usage: node scripts/worksheet-gen/qa/verify-nl-defects.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const WG = path.join(__dirname, '..');
const CA = require(path.join(WG, 'lib', 'colour-art.js'));
const B2 = require(path.join(WG, 'lib', 'b2-common.js'));
const { convKit } = require(path.join(WG, 'types', '_shared', 'clock-tasks.js'));
const read = (f) => fs.readFileSync(path.join(WG, f), 'utf8');

const REAL = {
  held: (type, theme, noun) => CA.withPage(type, 'nl', () => !B2.picExcluded(theme, noun, 'nl')),
  items: JSON.parse(read('data/b4/recycling.json')).items,
  ee: JSON.parse(read('data/b5/digraphs-levelset.json')).nl.newTeams.ee.items.map((x) => x.word),
  conv: (h) => convKit().conv12('nl', h, 0),
  heads: read('lib/locale-head.js') + read('lib/sv-head.js'),
};
const TART = ['G1-244', 'G1-291', 'G1-326', 'G1-327', 'G1-331', 'K-284', 'K-324', 'G2-275'];
function rules(X) {
  const f = [];
  for (const t of TART) {
    if (X.held(t, 'bakery', 'cake') && X.held(t, 'bakery', 'tart')) f.push(`R1 ${t}: taart and taartje on one page`);
    for (const n of ['sofa', 'peeler']) if (X.held(t, n === 'sofa' ? 'furniture' : 'kitchen tools', n)) f.push(`R1 ${t}: ${n} is a word to write`);
  }
  for (const [id, pages] of [['spoon', ['G1-364:nl', 'G2-348:nl']], ['cereal', ['G1-364:nl', 'G2-348:nl']]]) {
    const it = X.items.find((i) => i.id === id);
    for (const p of pages) if (!it || !(it.retiredIn || []).includes(p)) f.push(`R2 ${id} is back on ${p}`);
  }
  for (const w of X.ee) if (/eer|^eend$/.test(w)) f.push(`R3 "${w}" in the bank of ee`);
  if (X.ee.length < 6) f.push(`R3 the bank of ee holds ${X.ee.length} words, needs 6`);
  for (let h = 0; h < 24; h++) { const s = X.conv(h); if (/nachts/.test(s) !== h < 6 || /ochtends/.test(s) !== (h >= 6 && h < 12)) f.push(`R4 ${h}:00 reads "${s}"`); }
  const m = /Gratis en zonder|zonder account|zonder inloggen|sans compte|sans inscription|uten konto|utan konto/i.exec(X.heads.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, ''));
  if (m) f.push(`R5 the heads template says "${m[0]}"`);
  return f;
}
const real = rules(REAL);
real.forEach((x) => console.log('  FAIL ' + x));
const POISON = [
  ['P1 the tart rule off', { ...REAL, held: () => true }, /^R1 .*taartje/],
  ['P2 the spoon back', { ...REAL, items: REAL.items.map((i) => (i.id === 'spoon' ? { ...i, retiredIn: [] } : i)) }, /^R2 spoon/],
  ['P3 beer in the bank of ee', { ...REAL, ee: [...REAL.ee, 'beer'] }, /^R3 "beer"/],
  ['P4 one word too few', { ...REAL, ee: REAL.ee.slice(1) }, /^R3 the bank/],
  ["P5 's ochtends at night", { ...REAL, conv: (h) => REAL.conv(h).replace('nachts', 'ochtends') }, /^R4 3:00/],
  ['P6 the old sentence back', { ...REAL, heads: REAL.heads + "\nconst x = 'Gratis en zonder account te gebruiken.';" }, /^R5/],
];
let caught = 0;
for (const [name, X, want] of POISON) { if (rules(X).some((x) => want.test(x))) caught++; else console.log('  POISON NOT CAUGHT ' + name); }
const ok = !real.length && caught === POISON.length;
console.log(`verify-nl-defects: ${ok ? 'PASS' : 'FAIL'} (${real.length} findings) · poisons caught ${caught}/${POISON.length}`);
process.exit(ok ? 0 : 1);
