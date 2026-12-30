#!/usr/bin/env node
/*
 * gen-old-slug-redirects.js — recover the old→new deck-slug map from the live
 * symlink layout under /var/www/lcs-media/decks/ and emit an nginx map file.
 *
 * After the native-slug migration each version dir `<new>-vN` has TWO symlinks:
 * the NEW native slug (self: name === new) and the OLD English-token slug
 * (re-pointed: name !== new). This walks every locale dir and, for each symlink
 * whose name !== its target's `-vN`-stripped slug AND whose new slug resolves,
 * emits a 301 mapping old→new (both trailing-slash and no-slash key forms).
 *
 * ALSO emits PDF asset redirects (printable + answer-key) for each old→new pair,
 * so legacy English-slug PDF URLs still in Google's index / backlinks / embeds
 * 301 to the canonical native-slug PDF instead of looping / 404ing. Two filename
 * forms are covered per PDF: `<alias>-printable.pdf` (current slug-prefixed) and
 * bare `printable.pdf` (pre-2026-06-20). answer-key is emitted only when the file
 * exists on disk (many decks have none) — verify-before-point. The nginx PDF
 * location blocks must honor `$deck_redirect` (see patch-nginx-pdf-deck-redirect.py).
 *
 * Read-only against the catalog; writes only the two artifact files below.
 *   /opt/lessoncraftstudio/old-slug-redirects.map   (nginx `map $uri` body)
 *   /opt/lessoncraftstudio/old-slug-pairs.txt        (loc|old|new, for sampling)
 *
 * Usage (on Hetzner):  node scripts/publish-cli/gen-old-slug-redirects.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = '/var/www/lcs-media/decks';
const HOST = 'https://www.lessoncraftstudio.com';
const MAP_OUT = '/opt/lessoncraftstudio/old-slug-redirects.map';
const PAIRS_OUT = '/opt/lessoncraftstudio/old-slug-pairs.txt';

function isDir(p) { try { return fs.statSync(p).isDirectory(); } catch (e) { return false; } }

const locales = fs.readdirSync(ROOT).filter(function (l) { return l[0] !== '.' && isDir(path.join(ROOT, l)); });
const mapLines = [];
const pairs = [];
const perLocale = {};
let dangling = 0;
let pageLineCount = 0;
let assetLineCount = 0;

locales.forEach(function (loc) {
  const dir = path.join(ROOT, loc);
  let entries;
  try { entries = fs.readdirSync(dir); } catch (e) { return; }
  let n = 0;
  entries.forEach(function (name) {
    if (name[0] === '.') return;
    const p = path.join(dir, name);
    let st;
    try { st = fs.lstatSync(p); } catch (e) { return; }
    if (!st.isSymbolicLink()) return;
    let target;
    try { target = fs.readlinkSync(p); } catch (e) { return; }
    const newSlug = target.replace(/\/+$/, '').replace(/-v\d+$/, '');
    if (name === newSlug) return;                 // self (new native slug)
    if (!fs.existsSync(path.join(dir, newSlug))) { dangling++; return; } // target gone → skip
    const newUrl = HOST + '/' + loc + '/decks/' + newSlug + '/';
    mapLines.push('"/' + loc + '/decks/' + name + '/" "' + newUrl + '";');
    mapLines.push('"/' + loc + '/decks/' + name + '" "' + newUrl + '";');
    pageLineCount += 2;

    // PDF asset redirects: legacy alias PDF URLs -> canonical native PDF URLs.
    // Both filename forms indexed over time: `<alias>-<kind>.pdf` (slug-prefixed)
    // and bare `<kind>.pdf` (pre-2026-06-20). printable always exists; answer-key
    // only when present on disk (verify-before-point).
    const nativeDir = path.join(dir, newSlug);
    ['printable', 'answer-key'].forEach(function (kind) {
      const canonName = newSlug + '-' + kind + '.pdf';
      if (kind === 'answer-key' && !fs.existsSync(path.join(nativeDir, canonName))) return;
      const canonUrl = HOST + '/' + loc + '/decks/' + newSlug + '/' + canonName;
      mapLines.push('"/' + loc + '/decks/' + name + '/' + name + '-' + kind + '.pdf" "' + canonUrl + '";');
      mapLines.push('"/' + loc + '/decks/' + name + '/' + kind + '.pdf" "' + canonUrl + '";');
      assetLineCount += 2;
    });

    pairs.push(loc + '|' + name + '|' + newSlug);
    n++;
  });
  perLocale[loc] = n;
});

// Withdrawn worksheets (31 Dec 2026, operator: "only a few cryptogram pages in each language is enough"): the address of a
// withdrawn cryptogram leads to the topic page of the cryptograms in its language. An address that is still served, and one
// that already has a line above, gets none, so the order of withdrawing and refreshing does not matter.
let retiredCount = 0;
const CONTENT = path.join(__dirname, '..', '..', 'frontend');
const retired = JSON.parse(fs.readFileSync(path.join(CONTENT, 'content', 'deck-details', 'retired-cryptograms.json'), 'utf8'));
const topicSlugs = JSON.parse(fs.readFileSync(path.join(CONTENT, 'config', 'topics-taxonomy.json'), 'utf8')).axes['exercise-type'].cryptogram.slug;
Object.keys(retired).forEach(function (loc) {
  const to = HOST + '/' + loc + '/topic/' + topicSlugs[loc];
  if (!topicSlugs[loc]) throw new Error('no cryptogram topic page in ' + loc);
  const taken = new Set(pairs.filter(function (p) { return p.indexOf(loc + '|') === 0; }).map(function (p) { return p.split('|')[1]; }));
  retired[loc].forEach(function (slug) {
    if (taken.has(slug) || fs.existsSync(path.join(ROOT, loc, slug))) return;
    ['/', '', '/' + slug + '-printable.pdf', '/' + slug + '-answer-key.pdf'].forEach(function (end) {
      mapLines.push('"/' + loc + '/decks/' + slug + end + '" "' + to + '";');
    });
    retiredCount++;
  });
});

fs.writeFileSync(MAP_OUT, mapLines.join('\n') + '\n');
fs.writeFileSync(PAIRS_OUT, pairs.join('\n') + '\n');
console.log('per-locale old-slug count: ' + JSON.stringify(perLocale));
console.log('total old slugs: ' + pairs.length + ' | map lines: ' + mapLines.length +
  ' (withdrawn: ' + retiredCount + ', page: ' + pageLineCount + ', asset: ' + assetLineCount + ') | skipped dangling: ' + dangling);
console.log('wrote: ' + MAP_OUT + ' , ' + PAIRS_OUT);
