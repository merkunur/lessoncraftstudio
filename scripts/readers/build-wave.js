#!/usr/bin/env node
'use strict';
/**
 * Brings the list of books in the readers' wave of a language in step with its books: the books already listed keep their
 * place, new ones are added at the end, a book that no longer exists is an error.
 *
 *   node scripts/readers/build-wave.js --loc=sv                    writes waves/wave-rdr-sv.json
 *   node scripts/readers/build-wave.js --loc=sv --check            writes nothing; exit 1 when the list is behind
 *   node scripts/readers/build-wave.js --loc=sv --only=1a --out=C:/…/wave.json    a writer's own wave: only the books of
 *                                                                  batch 1a, under the same wave id (same deck names)
 */
const fs = require('fs');
const path = require('path');
const { loadType } = require('../worksheet-gen/lib/load-types.js');
const arg = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : null; };
const loc = arg('loc');
if (!/^[a-z]{2}$/.test(loc || '')) throw new Error('--loc=<language>');
const file = path.join(__dirname, '..', 'worksheet-gen', 'waves', 'wave-rdr-' + loc + '.json');
const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const wave = JSON.parse(raw);
const only = arg('only');
if (only && !arg('out')) throw new Error('--only needs --out');
const part = only && new Set(require(path.join(__dirname, 'parts', 'books.' + loc + '.' + only + '.js')).map((b) => b.id));
const added = [];
for (const t of wave.types) {
  const units = loadType(t).unitAxis.units(loc);
  const have = ((wave.levels[t] || {})['2'] || []);
  const gone = have.filter((x) => !units.includes(x.unit)).map((x) => x.unit);
  if (gone.length && !process.env.RDR_SKIP_PARTS) throw new Error(t + ': listed, but no such book: ' + gone.join(', '));
  const list = [...have, ...units.filter((u) => !have.some((x) => x.unit === u)).map((unit) => { added.push(t + ' ' + unit); return { copy: 1, unit, seedVariant: 1 }; })];
  wave.levels[t] = { ...(wave.levels[t] || {}), 2: only ? list.filter((x) => part.has(x.unit)) : list };
}
if (only) for (const t of [...wave.types]) if (!wave.levels[t]['2'].length) { delete wave.levels[t]; wave.types = wave.types.filter((x) => x !== t); }
const text = JSON.stringify(wave, null, 1) + (raw.endsWith('\n') ? '\n' : '');
const count = wave.types.map((t) => t + ' ' + wave.levels[t]['2'].length).join(', ');
if (process.argv.includes('--check')) { console.log(added.length ? 'BEHIND: ' + added.length + ' missing' : 'in step: ' + count); process.exitCode = added.length ? 1 : 0; } else {
  fs.writeFileSync(arg('out') || file, text);
  console.log((arg('out') || path.basename(file)) + ': ' + count + (only ? '' : ' (' + added.length + ' added)'));
}
