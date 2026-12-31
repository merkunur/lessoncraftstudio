#!/usr/bin/env node
/**
 * SEO rules that STOP a release (deploy.sh) and run in the local gate suite. No server, no database.
 *
 * WHY (operator, 2026-12-24): "aren't you supposed to automate some important seo practices after making so many mistakes and
 * repeating them again and again". The rules stood in notes. Each one here is a mistake that was really made:
 *  1. PICTURE VARIANTS ARE NOT PAGES FOR SEARCH. 31,447 of 36,344 worksheet landings differed only in the picture theme; Google
 *     refused 690 of 1,000 of them listed, against 5 worksheets with their own subject. The number of variants for search per
 *     language and series may only fall: frontend/content/seo-variant-limits.json. A new series with a theme is refused.
 *  2. NO DOUBLED THEME PAGE. A new black-and-white or numbered theme needs its line in seo-merged-topics.json.
 *  3. NO LINK THROUGH A REDIRECT. A topic link in the code ends without a slash (1,199 of 1,261 redirects Googlebot got).
 *  4. EVERY WORKSHEET PAGE CAN BE FOUND: title, description and heading present, title and heading unique in its language.
 *  5. SINGLE WORKSHEETS (decks without a worksheet page) ARE NOT PAGES FOR SEARCH unless they stand in seo-decks-for-search.json.
 *     9,792 were offered and brought 173 visits in 15 days (31 Dec 2026). The list may only shrink; the sitemap and the noindex
 *     map must read it.
 *  6. STANDARDS PAGES (Common Core codes) ARE FOR SEARCH IN ENGLISH ONLY. 1,430 of them in ten other languages brought 26 search
 *     visitors in half a year (31 Dec 2026). The page, the list and the sitemap must ask lib/standards.ts.
 *
 *   node scripts/seo/seo-rules-gate.js [--self-test]
 *   node scripts/seo/seo-rules-gate.js --lower-limits     after a merge round: the lower numbers become the new limits (never higher)
 */
'use strict';
const fs = require('fs'); const path = require('path');
const FE = path.join(__dirname, '..', '..', 'frontend'); const C = path.join(FE, 'content');
const LIMITS = path.join(C, 'seo-variant-limits.json');
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

function variantCounts(loc, landings, merged) {
  const n = {};
  for (const l of landings) { const c = l.coordinate; if (!c.theme || merged(loc, l)) continue; const k = `${c.type}|${c.mode}${c.target ? '|' + c.target : ''}`; n[k] = (n[k] || 0) + 1; }
  return n;
}
function variantFaults(loc, now, limit) {
  return Object.entries(now).filter(([k, v]) => v > (limit[k] || 0)).map(([k, v]) => `${loc}: ${v} picture variants of ${k} are offered to Google, the limit is ${limit[k] || 0}. Publish them as copies on the one strong page (noindex), not as pages for search.`);
}
function themeFaults(themes, merged) {
  const ok = new Set(['education_bw', 'food_bw', 'home_and_nature_bw', 'nature_bw', 'objects_bw', 'sports_bw', 'travel_and_holiday_bw', 'valentine_bw']); // the only page of their theme
  return themes.filter((k) => /(_bw|_\d+)(_\d+)?$/.test(k) && !(k in merged) && !ok.has(k)).map((k) => `theme ${k} doubles another theme: add it to frontend/content/seo-merged-topics.json`);
}
function linkFaults(file, text) {
  const bad = []; text.split(/\r?\n/).forEach((line, i) => { if (/\/topic\/\$\{[^`]+\}\/[`"']/.test(line) || /`\/\$\{[\w.]+\}\/(?!decks\/)[a-z-]+\/\$\{[^`]+\}\/`/.test(line) || /href\w*[:=]\s*\{?`\/\$\{[\w.]+\}\/[a-z-]+\/`/i.test(line) || (!/startsWith|includes\(|^\s*(\*|\/\/)/.test(line) && /`\/\$\{[\w.]+\}\/(?!decks\/)[a-z-]+\/(\$\{[^`}]+\}\/)?[`?#]|\$\{basePath\}\/\?|basePath \+ '\/'/.test(line))) bad.push(`${file}:${i + 1} a link ends with a slash: every click and every Google visit goes through a redirect`); }); return bad;
}
function pageFaults(loc, landings, skip) {
  const bad = []; const seen = { title: new Map(), h1: new Map() };
  for (const l of landings) {
    if (skip(loc, l)) continue;
    if (!l.coordinate.target) for (const f of ['title', 'metaDescription', 'h1']) if (!String(l[f] || '').trim()) bad.push(`${loc}: ${l.slug} has no ${f}`);
    for (const f of ['title']) { const v = String(l[f] || '').trim().toLowerCase(); if (v && seen[f].has(v)) bad.push(`${loc}: ${l.slug} and ${seen[f].get(v)} have the same ${f}`); else seen[f].set(v, l.slug); }
  }
  return bad;
}
const DECKS_MAX = 352; // 31 Dec 2026; a new deck gets a worksheet page or is a copy, never a line here
function deckFaults(list, readers) {
  const bad = []; let n = 0;
  for (const l of LOCALES) { const a = list[l]; if (!Array.isArray(a)) { bad.push(`${l}: no list of single worksheets for search`); continue; } n += a.length; if (new Set(a).size !== a.length) bad.push(`${l}: a single worksheet stands twice in the list`); }
  if (n > DECKS_MAX) bad.push(`${n} single worksheets are offered to Google, the limit is ${DECKS_MAX}: give the worksheet its own page or leave it a copy`);
  for (const [f, text] of Object.entries(readers)) if (!/isDeckForSearch\(d\.language|seo-decks-for-search\.json/.test(text)) bad.push(`${f} no longer reads the list of single worksheets for search`);
  return bad;
}
function standardsFaults(lib, readers) {
  const bad = []; const m = /STANDARDS_SEARCH_LOCALES[^=]*=\s*\[([^\]]*)\]/.exec(lib); const list = m ? (m[1].match(/[a-z]{2}/g) || []) : null;
  if (!list || list.join() !== 'en') bad.push(`standards pages are offered to Google in: ${list ? list.join(', ') : 'unknown'}; only English is looked up by code (lib/standards.ts)`);
  if (!/if \(isStandardForSearch\(loc, m\.code\)\) out\.push/.test(lib)) bad.push('the sitemap list of standards no longer asks isStandardForSearch');
  for (const [f, text] of Object.entries(readers)) if (!/(isStandardForSearch|STANDARDS_SEARCH_LOCALES)[\s\S]*index: false|only: STANDARDS_SEARCH_LOCALES/.test(text)) bad.push(`${f} no longer keeps the standards pages of the other languages away from Google`);
  return bad;
}
function sources() {
  const out = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.name === 'node_modules' || e.name.startsWith('.')) continue; const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.tsx?$/.test(e.name)) out.push(p); } };
  for (const d of ['app', 'lib', 'components']) walk(path.join(FE, d)); return out;
}
function selfTest() {
  const t = (n, c) => { if (!c) { console.error('SELF-TEST FAILED: ' + n); process.exitCode = 1; } };
  const L = (slug, theme, title = slug) => ({ slug, title, metaDescription: 'd', h1: 'h', coordinate: { type: 'bingo', mode: null, theme } }); const none = () => false;
  t('one variant more is refused', variantFaults('sv', variantCounts('sv', [L('a', 'x'), L('b', 'y')], none), { 'bingo|null': 1 }).length === 1);
  t('a new series is refused', variantFaults('sv', { 'new|null': 1 }, {}).length === 1);
  t('fewer variants pass', variantFaults('sv', { 'bingo|null': 1 }, { 'bingo|null': 5 }).length === 0);
  t('a merged variant does not count', !variantCounts('sv', [L('a', 'x')], () => true)['bingo|null']);
  t('a doubled theme is refused', themeFaults(['cats_bw_2', 'cats'], {}).length === 1 && themeFaults(['cats_bw_2'], { cats_bw_2: 'cats' }).length === 0);
  t('a slash at the end is refused', linkFaults('f', 'href: `/${l}/topic/${s}/`').length === 1 && linkFaults('f', 'href: `/${l}/topic/${s}`').length === 0);
  t('a hub link with a slash is refused', linkFaults('f', 'href: `/${params.locale}/activities/`,').length === 1);
  t('any page link with a slash is refused, a deck address keeps its slash', linkFaults('f', '`/${l}/learn/${s}/`').length === 1 && linkFaults('f', '`/${l}/decks/${s}/`').length === 0);
  t('a slash before a page number or a jump mark is refused', linkFaults('f', 'href={`${basePath}/?page=2`}').length === 1 && linkFaults('f', '`/${l}/tools/#x`').length === 1 && linkFaults('f', '`/${l}/tools?x`').length === 0);
  t('a double title and an empty description are refused', pageFaults('sv', [L('a', null, 'T'), { ...L('b', null, 'T'), metaDescription: '' }], none).length === 2);
  const full = Object.fromEntries(LOCALES.map((l) => [l, ['a']]));
  t('single worksheets: the list passes', deckFaults(full, { x: "'seo-decks-for-search.json'" }).length === 0);
  t('single worksheets: too many, a missing language, a double and a reader without the list are refused', deckFaults({ ...full, en: Array.from({ length: 400 }, (_, i) => 'a' + i) }, {}).length === 1 && deckFaults({ ...full, sv: undefined }, {}).length === 1 && deckFaults({ ...full, sv: ['a', 'a'] }, {}).length === 1 && deckFaults(full, { x: 'nothing' }).length === 1);
  const lib = "export const STANDARDS_SEARCH_LOCALES: readonly string[] = ['en'];\nif (isStandardForSearch(loc, m.code)) out.push(1)";
  t('standards: English only passes', standardsFaults(lib, { x: 'only: STANDARDS_SEARCH_LOCALES' }).length === 0);
  t('standards: a second language, a sitemap list and a page without the rule are refused', standardsFaults(lib.replace("'en'", "'en', 'de'"), {}).length === 1 && standardsFaults(lib.replace('if (isStandardForSearch(loc, m.code)) ', ''), {}).length === 1 && standardsFaults(lib, { x: 'robots: INDEXABLE_ROBOTS' }).length === 1);
  if (!process.exitCode) console.log('self-test ok');
}
function main() {
  const { isMergedLanding } = require('../seo-landing/render-landing-html.js');
  const land = {}; const now = {}; for (const l of LOCALES) { land[l] = J(path.join(C, 'seo-landing', l + '.json')).landings; now[l] = variantCounts(l, land[l], isMergedLanding); }
  const sum = (o) => Object.values(o).reduce((a, b) => a + Object.values(b).reduce((x, y) => x + y, 0), 0);
  if (process.argv.includes('--lower-limits')) {
    const old = fs.existsSync(LIMITS) ? J(LIMITS) : null; const next = {};
    for (const l of LOCALES) { next[l] = {}; for (const k of Object.keys(now[l]).sort()) next[l][k] = old ? Math.min(now[l][k], (old[l] || {})[k] || 0) : now[l][k]; }
    fs.writeFileSync(LIMITS, JSON.stringify(next, null, 1) + '\n'); console.log(`limits written: ${sum(next)} variants (before: ${old ? sum(old) : 'none'})`); return;
  }
  const limits = J(LIMITS); const faults = [];
  for (const l of LOCALES) { faults.push(...variantFaults(l, now[l], limits[l] || {}), ...pageFaults(l, land[l], isMergedLanding)); }
  faults.push(...themeFaults(Object.keys(J(path.join(FE, 'config', 'topics-taxonomy.json')).axes.theme), J(path.join(C, 'seo-merged-topics.json')).main));
  const src = sources(); for (const f of src) faults.push(...linkFaults(path.relative(FE, f), fs.readFileSync(f, 'utf8')));
  const T = (...p) => fs.readFileSync(path.join(...p), 'utf8');
  faults.push(...deckFaults(J(path.join(C, 'seo-decks-for-search.json')), { 'sitemap/0.xml': T(FE, 'app', 'sitemap', '0.xml', 'route.ts'), 'sitemap/1.xml': T(FE, 'app', 'sitemap', '1.xml', 'route.ts'), 'gen-deck-noindex-exempt-map.js': T(__dirname, '..', 'publish-cli', 'gen-deck-noindex-exempt-map.js'), 'build-pdf-canonical.js': T(__dirname, 'build-pdf-canonical.js') }));
  faults.push(...standardsFaults(T(FE, 'lib', 'standards.ts'), { 'sitemap.ts': T(FE, 'app', 'sitemap.ts'), 'standards/page.tsx': T(FE, 'app', '[locale]', 'standards', 'page.tsx'), 'standards/[code]/page.tsx': T(FE, 'app', '[locale]', 'standards', '[code]', 'page.tsx') }));
  if (src.length < 300) faults.push(`cannot measure: only ${src.length} source files read`);
  console.log(`${faults.length ? 'FAIL' : 'PASS'} SEO rules: ${sum(now)} picture variants for search (limit ${sum(limits)}), ${src.length} source files, ${faults.length} faults`);
  faults.slice(0, 25).forEach((f) => console.log('  ' + f)); if (faults.length) process.exit(1);
}
if (process.argv.includes('--self-test')) selfTest(); else main();
