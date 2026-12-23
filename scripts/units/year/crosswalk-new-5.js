#!/usr/bin/env node
/**
 * Daily Teaching System, 2026-12-22, batch crosswalk-new-5: corrections of this batch's own curriculum rows (the 136
 * teaching points of fr-world-1/2/3, nl-lit-k, fr-world-k and no-lit-k) after the second reading.
 *
 *   node scripts/daily/shared-put.js --batch=crosswalk-new-5 --exec -- node scripts/units/year/crosswalk-new-5.js [--check]
 *
 * Each correction names a file, a point, the ids to take out and the rows to put in. Idempotent. An entry is touched only
 * when it is this batch's own: it carries the batch's `review` mark or, in the files without that field, its exact `why`.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, '..', '..', '..', 'frontend', 'content', 'curricula');
const REVIEW = 'crosswalk-new-5, 2026-12-22';
const OUT = 'BG.1.1 BG.1.2 BG.1.3 BG.1.4 BG.1.6'.split(' '); // whole parts of the Bildungsgrundsätze: only objectives may stand there
const PRE = 'de-nw/crosswalk-preschool-authored.json';
const MAIN = 'de-nw/crosswalk-authored.json';
const p = (id) => ({ id, rel: 'prepares' });
const FIX = [
  [PRE, 'K:already-done-when', OUT, []], [PRE, 'K:make-the-sounds', OUT, []], [PRE, 'K:use-new-words-in-talk', OUT, []],
  [PRE, 'K:make-a-list', OUT, []], [PRE, 'K:my-own-message', OUT, []], [PRE, 'K:real-or-made-up', OUT, []], [PRE, 'K:finish-the-rhyme', OUT, []],
  [MAIN, 'K:make-the-sounds', [], [p('D.1.1.g2')]], [MAIN, 'K:use-new-words-in-talk', [], [p('D.1.1.g2')]],
  [MAIN, 'K:make-a-list', [], [p('D.2.2.g3')]], [MAIN, 'K:my-own-message', [], [p('D.2.2.g9')]],
  ['no/crosswalk-authored.json', '1:rights-and-duties-at-school', [], [p('KM14724')]], ['sv/crosswalk-authored.json', '1:rights-and-duties-at-school', [], [p('SO.1-3.3.8')]],
  ['en/crosswalk-overrides.json', '2:parts-of-an-object', [], [p('2-PS1-2'), p('K-2-ETS1-2')]],
];
/** the reasons as this batch wrote them, one per point */
const WHY = {
  'K:already-done-when': 'The child sees the end of a story, finds what was already done before',
  'K:make-the-sounds': 'The child copies a mouth in front of a mirror',
  'K:use-new-words-in-talk': 'The child talks about a big picture of the autumn wood',
  'K:make-a-list': 'The child makes a list with drawings, marks and first letters',
  'K:my-own-message': 'The child makes a message with drawings, signs, arrows and letters',
  'K:real-or-made-up': 'The child tells what can really happen from what is made up',
  'K:finish-the-rhyme': 'The child ends a two-line rhyme with a word that rhymes',
};
function main() {
  const files = new Map(); const problems = []; let changed = 0;
  for (const [name, id, out, rows] of FIX) {
    if (!files.has(name)) { const raw = fs.readFileSync(path.join(DIR, name), 'utf8'); files.set(name, { raw, j: JSON.parse(raw), n: 0 }); }
    const f = files.get(name); const e = f.j.points[id];
    if (!e) { if (rows.length) problems.push(name + ': no ' + id); continue; }
    if (e.review !== REVIEW && !(!e.review && WHY[id] && (e.why || '').startsWith(WHY[id]))) { problems.push(name + ': ' + id + ' is not ours'); continue; }
    const before = JSON.stringify(e);
    const have = (e.rows || []).filter((r) => !out.includes(r.id) && !rows.some((x) => x.id === r.id));
    const next = [...have, ...rows];
    if (!next.length) { delete f.j.points[id]; f.n++; changed++; continue; }
    if (e.none) { delete e.none; delete e.review; e.rows = next; e.why = WHY[id] ? main.why(id) : ''; e.review = REVIEW; } else e.rows = next;
    if (JSON.stringify(e) !== before) { f.n++; changed++; }
  }
  if (problems.length) { console.error(problems.join('\n') + '\nnothing written'); process.exit(1); }
  if (!process.argv.includes('--check')) {
    for (const [name, f] of files) if (f.n) {
      let t = JSON.stringify(f.j, null, 1) + '\n';
      if (f.raw.replace(/\r\n/g, '\n') !== JSON.stringify(JSON.parse(f.raw), null, 1) + '\n') { console.error(name + ': unknown shape, nothing written there'); process.exit(1); }
      if (f.raw.includes('\r\n')) t = t.replace(/\n/g, '\r\n');
      fs.writeFileSync(path.join(DIR, name), t);
    }
  }
  console.log(changed + ' entries corrected' + (process.argv.includes('--check') ? ' (check only)' : ''));
}
main.why = (id) => ({
  'K:make-the-sounds': 'The child copies a mouth in front of a mirror, says the sound clearly and finds it in a word; at the last level it tells two near sounds apart. The goal stands in the plan for class 1 to 4 and is prepared here.',
  'K:use-new-words-in-talk': 'The child talks about a big picture of the autumn wood and uses new words such as acorn and rustle in own sentences. The goal stands in the plan for class 1 to 4 and is prepared here.',
  'K:make-a-list': 'The child makes a list with drawings, marks and first letters to remember things and reads it out to someone. The goal stands in the plan for class 1 to 4 and is prepared here.',
  'K:my-own-message': 'The child makes a message with drawings, signs, arrows and letters and tells what each sign means. The goal stands in the plan for class 1 to 4 and is prepared here.',
}[id]);
if (require.main === module) main();
