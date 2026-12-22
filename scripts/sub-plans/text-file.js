'use strict';
/**
 * The cached printed text of a page (out/sub-plans/thumbs/text/). The cache is named by the page's address, and a few
 * addresses are the same word in two languages (geometrie-k075 in German and in French, fractions-g3319 in English and
 * in French): there the later language would read, and give its lesson, the other language's title. For the languages
 * that came after English, German and Swedish such a page is kept as <slug>@<loc>.txt; every other page as before.
 */
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
let owners = null;
const FIRST = new Set(['en', 'de', 'sv']);
module.exports = function textName(loc, slug) {
  if (FIRST.has(loc)) return slug;
  if (!owners) { owners = new Map(); const f = path.join(REPO, 'out', 'teaching-graph', 'decks.tsv'); if (fs.existsSync(f)) for (const line of fs.readFileSync(f, 'utf8').split('\n')) { const [l, s] = line.split('\t'); if (s) owners.set(s, (owners.get(s) || new Set()).add(l)); } }
  const o = owners.get(slug);
  return o && [...o].some((l) => l !== loc) ? slug + '@' + loc : slug;
};
