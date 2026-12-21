'use strict';
/**
 * Several writers write books of one language at the same time (2x usage period, 2026-12-21): every batch has its own
 * two files in scripts/readers/parts/, and books.<loc>.js / words.<loc>.js add them to their own content.
 *
 *   parts/books.<loc>.<batch>.js   module.exports = [ …books, in the shape of books.<loc>.js… ]
 *   parts/words.<loc>.<batch>.js   module.exports = { WORDS: [], NAMES: [], PARSES: {}, STRESS: {}, RARE: [], CARE: [] }  (any of them)
 *
 * Batches are read in the order of their names (1a, 1b, 2a …). RDR_SKIP_PARTS=1b,2a leaves out the BOOKS of a batch another
 * writer has open; words are never left out, so the lexicon the gate writes is the same for everybody.
 */
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, 'parts');
const files = (kind, loc) => (fs.existsSync(DIR) ? fs.readdirSync(DIR) : []).filter((f) => f.startsWith(kind + '.' + loc + '.') && f.endsWith('.js')).sort();
const batchOf = (f) => f.split('.')[2];

function withBooks(loc, own) {
  const skip = new Set(String(process.env.RDR_SKIP_PARTS || '').split(',').map((x) => x.trim()).filter(Boolean));
  const out = [...own];
  const seen = new Map(own.map((b) => [b.id, 'books.' + loc + '.js']));
  for (const f of files('books', loc)) {
    if (skip.has(batchOf(f))) continue;
    for (const b of require(path.join(DIR, f))) {
      if (seen.has(b.id)) throw new Error('parts/' + f + ': the book ' + b.id + ' already stands in ' + seen.get(b.id));
      seen.set(b.id, 'parts/' + f); out.push(b);
    }
  }
  return out;
}

/** Lists are joined (a word two batches need counts once); a word two batches read differently is an error. */
function withWords(loc, own) {
  const out = {};
  for (const [k, v] of Object.entries(own)) out[k] = Array.isArray(v) ? [...v] : { ...v };
  for (const f of files('words', loc)) {
    for (const [k, v] of Object.entries(require(path.join(DIR, f)))) {
      if (!(k in out)) throw new Error('parts/' + f + ': ' + k + ' is not a list of words.' + loc + '.js');
      if (Array.isArray(out[k])) { for (const w of v) if (!out[k].includes(w)) out[k].push(w); continue; }
      for (const [w, x] of Object.entries(v)) {
        if (w in out[k] && JSON.stringify(out[k][w]) !== JSON.stringify(x)) throw new Error('parts/' + f + ': ' + k + ' of «' + w + '» differs from an earlier list');
        out[k][w] = x;
      }
    }
  }
  return out;
}
module.exports = { withBooks, withWords };
