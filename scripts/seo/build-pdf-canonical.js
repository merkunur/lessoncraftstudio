#!/usr/bin/env node
/**
 * The printable PDF of a worksheet names its worksheet page as the original: nginx sends Link: <page>; rel="canonical"
 * (https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls, "rel=canonical HTTP header").
 *
 * WHY (2026-12-24). Of the visitors Google sent to PDFs, every one landed on a bare file without a menu or another page:
 * "It doesn't help the website at all" (operator). The page and its PDF also competed for the same search.
 * NOT a blanket noindex on the PDFs of pages for search: that was a main cause of the May 2026 crash.
 *
 * WHAT. This writes the body of an nginx map, "<PDF address>" -> the Link header, one line per published deck for search:
 *   - its worksheet page (/worksheets/<slug>) when it has one;
 *   - its own deck page when it has none and stands in seo-decks-for-search.json (31 Dec 2026: the others are noindex);
 *   - no line when its worksheet page was merged into a series (seo-merged-series.json: that page is noindex).
 * A printable without a line gets X-Robots-Tag: noindex (hidden copies, merged pages): see patch-nginx-pdf-canonical.py.
 * So a short file would hide PDFs: nothing is written below MIN_LINES.
 *
 *   node scripts/seo/build-pdf-canonical.js --self-test
 *   node scripts/seo/build-pdf-canonical.js [--decks=<file "loc|slug|t or f">] --out=<file>      (hourly: refresh-deck-noindex-exempt.sh)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { isMergedLanding } = require('../seo-landing/render-landing-html.js');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const HOST = 'https://www.lessoncraftstudio.com';
const LANDINGS = path.join(__dirname, '..', '..', 'frontend', 'content', 'seo-landing');
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const MIN_LINES = 15000; // 32,000 lines after the merge rounds of 24 Dec 2026

/** "<loc>|<deck slug>" -> path of the worksheet page, or null when that page is merged. Same deck rule as landing-content.ts deckMap(). */
function pagesOf(loc, landings, merged = isMergedLanding) {
  const m = new Map();
  for (const l of landings) for (const d of (l.collapseSiblings && l.collapseSiblings.length ? l.collapseSiblings : [l.canonicalDeckSlug])) if (d) m.set(`${loc}|${d}`, merged(loc, l) ? null : `/${loc}/worksheets/${l.slug}`);
  return m;
}
function build(decks, pages, forSearch) {
  const lines = []; const n = { worksheet: 0, own: 0, merged: 0, hidden: 0 };
  for (const d of decks) {
    if (!d.open) { n.hidden++; continue; }
    const k = `${d.loc}|${d.slug}`; const to = pages.has(k) ? pages.get(k) : (forSearch[d.loc] || []).includes(d.slug) ? `/${d.loc}/decks/${d.slug}/` : null;
    if (!to) { n.merged++; continue; }
    if (!/^[a-z0-9-]+$/i.test(d.slug) || !/^[\w/-]+$/.test(to)) throw new Error('an address nginx could misread: ' + k + ' ' + to);
    n[pages.has(k) ? 'worksheet' : 'own']++;
    lines.push(`"/${d.loc}/decks/${d.slug}/${d.slug}-printable.pdf" '<${HOST}${to}>; rel="canonical"';`);
  }
  return { lines: lines.sort(), n };
}
function selfTest() {
  const D = (loc, slug, open) => ({ loc, slug, open });
  const pages = pagesOf('sv', [{ slug: 'klockan', canonicalDeckSlug: 'klockan-1', collapseSiblings: ['klockan-1', 'klockan-2'] }, { slug: 'x', canonicalDeckSlug: 'x-1' }], (loc, l) => l.slug === 'x');
  const { lines, n } = build([D('sv', 'klockan-1', true), D('sv', 'klockan-2', true), D('sv', 'x-1', true), D('sv', 'ensam', true), D('sv', 'en-av-hundra', true), D('sv', 'kopia-g1-2', false)], pages, { sv: ['ensam'] }); const all = lines.join('\n');
  const t = (name, c) => { if (!c) { console.error('SELF-TEST FAILED: ' + name); process.exitCode = 1; } };
  t('two decks of one page name that page', lines.filter((x) => x.includes(`<${HOST}/sv/worksheets/klockan>; rel="canonical"`)).length === 2);
  t('a deck without a worksheet page names its own page', all.includes(`"/sv/decks/ensam/ensam-printable.pdf" '<${HOST}/sv/decks/ensam/>`));
  t('merged pages and hidden copies get no line', n.merged === 2 && n.hidden === 1 && lines.length === 3 && !all.includes('en-av-hundra'));
  let threw = false; try { build([D('sv', 'a"b', true)], new Map(), { sv: ['a"b'] }); } catch (e) { threw = true; } t('a quote in an address is refused', threw);
  if (!process.exitCode) console.log('self-test ok');
}
async function main() {
  let decks;
  if (arg('decks')) decks = fs.readFileSync(arg('decks'), 'utf8').trim().split(/\r?\n/).map((l) => { const [loc, slug, i] = l.split('|'); return { loc, slug, open: i === 't' }; });
  else {
    if (!process.env.DATABASE_URL) {
      const m = fs.readFileSync(path.join(__dirname, '..', '..', 'frontend', '.env.production'), 'utf8').match(/^DATABASE_URL=(.*)$/m);
      if (m) process.env.DATABASE_URL = m[1].trim().replace(/^["']|["']$/g, '');
    }
    const db = require('../publish-cli/db');
    decks = await db.client().$queryRawUnsafe("SELECT language AS loc, slug, indexable AS open FROM decks WHERE status = 'published'"); await db.disconnect();
  }
  const pages = new Map(); for (const l of LOCALES) for (const [k, v] of pagesOf(l, JSON.parse(fs.readFileSync(path.join(LANDINGS, l + '.json'), 'utf8')).landings)) pages.set(k, v);
  const { lines, n } = build(decks, pages, JSON.parse(fs.readFileSync(path.join(LANDINGS, '..', 'seo-decks-for-search.json'), 'utf8')));
  console.log(`${lines.length} PDFs name a page: ${n.worksheet} their worksheet page, ${n.own} their own deck page; without a line: ${n.merged} of merged pages and single worksheets that are not for search, ${n.hidden} hidden copies`);
  if (lines.length < MIN_LINES || !n.worksheet) { console.error('NOT WRITTEN: too few lines'); process.exit(1); }
  const out = arg('out'); if (out) { fs.writeFileSync(out + '.tmp', lines.join('\n') + '\n'); fs.renameSync(out + '.tmp', out); console.log('written ' + out); }
}
if (process.argv.includes('--self-test')) selfTest(); else main().catch((e) => { console.error(e.message); process.exit(3); });
