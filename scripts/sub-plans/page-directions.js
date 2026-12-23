#!/usr/bin/env node
/**
 * The proof that the direction quoted to the guest teacher stands on the sheet (sub-directions, 2026-12-22). In French, Dutch and four
 * more languages plans quoted another maze, another letter or a "{UNIT}" that was never filled in. The page texts are not in git, so this
 * tool, which has them, writes for every page of the packs whose printed text contains its direction a short number (page + direction)
 * to scripts/sub-plans/page-directions.json; scripts/units/gates.js P4 refuses a block whose number is not there.
 * Compared without spaces, capitals and punctuation (a line break or a soft hyphen on the sheet is no difference).
 *
 *   node scripts/sub-plans/page-directions.js --loc=sv            after assemble.js; exit 1 and nothing written when a direction is on no sheet
 *
 * A new or changed pack: fetch-pages.js --text --packs --loc=<l>, page-instructions.js --loc=<l>, assemble.js --loc=<l>, then this.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const OUT = path.join(__dirname, 'page-directions.json');
const bare = (s) => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}{}<>=+−]/gu, '');
const proofOf = (loc, slug, direction) => crypto.createHash('sha1').update(loc + ' ' + slug + ' ' + bare(direction)).digest('hex').slice(0, 8);
module.exports = { proofOf };
if (require.main === module) {
  const REPO = path.join(__dirname, '..', '..');
  const loc = (process.argv.find((a) => a.startsWith('--loc=')) || '').split('=')[1];
  if (!loc) { console.log('--loc=<language>'); process.exit(1); }
  const textName = require('./text-file.js');
  const packs = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'content', 'sub-plans', 'packs.' + loc + '.json'), 'utf8')).packs;
  const proofs = new Set(), bad = [];
  for (const p of packs) for (const b of p.blocks) {
    if (!b.core) continue;
    const f = path.join(REPO, 'out', 'sub-plans', 'thumbs', 'text', textName(loc, b.core) + '.txt');
    if (!fs.existsSync(f)) { bad.push(p.id + ' ' + b.core + ': no text of the page (fetch-pages.js --text --packs --loc=' + loc + ')'); continue; }
    if (bare(fs.readFileSync(f, 'utf8')).includes(bare(b.instruction))) proofs.add(proofOf(loc, b.core, b.instruction));
    else bad.push(p.id + ' ' + b.type + ' ' + b.core + ': the sheet does not print "' + b.instruction + '"');
  }
  for (const x of bad) console.log(x);
  if (bad.length) { console.log(bad.length + ' direction(s) that are on no sheet; nothing written'); process.exit(1); }
  const all = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
  all.$comment = 'Which directions of the sub packs were found in the printed text of their page (page + direction, short hashes). Written by scripts/sub-plans/page-directions.js, read by scripts/units/gates.js P4.';
  all[loc] = [...proofs].sort().join(' ');
  fs.writeFileSync(OUT, JSON.stringify(all, null, 1) + '\n');
  console.log(loc + ': ' + proofs.size + ' pages print the direction of their plan → ' + path.relative(REPO, OUT));
}
