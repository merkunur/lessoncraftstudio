#!/usr/bin/env node
'use strict';
/**
 * verify-counted-pictures.js: a page that counts pictures never counts a picture of several things (lib/counted-pictures.js, 2026-12-25).
 *
 *   node scripts/worksheet-gen/qa/verify-counted-pictures.js [--quick] [--locales=fi,en] [--types=K-002,G2-211] [--poison]
 *
 * Every type of data/counting-types.json is built over the themes that hold a listed picture, in print, key and screen:
 *   1 no view shows a listed picture (toys/crayons = three crayons, a pair of boots, cherries, a hay pile …)
 *   2 the key and the screen show the pictures of the printed page
 *   3 a page that never held one is byte for byte the page without the rule
 *   4 every name of the list is a drawing of the library, and every type of the list can be loaded
 * --poison turns the rule off: the run must then find listed pictures (exit 0 when it does, 1 when the test is blind).
 */
const path = require('path');
process.chdir(path.join(__dirname, '..'));
const arg = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=')[1].split(',') : null; };
const quick = process.argv.includes('--quick'), poison = process.argv.includes('--poison');
const C = require('../lib/counted-pictures.js'), { loadType } = require('../lib/load-types.js'), { makeRng, instanceSeed } = require('../lib/rng.js');
const M = require('../image-cache/resolve.js').manifest().themes;
const LOCALES = arg('locales') || (quick || poison ? ['fi'] : ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi']);
const TYPES = arg('types') || require('../data/counting-types.json').types;
const fails = [], seen = { pages: 0, held: 0 };
const have = new Set(Object.keys(M).flatMap((t) => Object.keys(M[t].nouns).map((n) => (t + '/' + n).toLowerCase())));
for (const k of C.NOT_ONE) if (!have.has(k)) fails.push('4 not a drawing of the library: ' + k);
const themes = Object.keys(M).filter((t) => [...C.NOT_ONE].some((k) => k.startsWith(t.toLowerCase() + '/')));
const html = (r) => (r.bodyHtml || '') + (r.extraPages || []).map((x) => (x && x.bodyHtml) || '').join('');
(async () => {
  for (const id of TYPES) {
    let spec;
    try { spec = loadType(id); } catch (e) { fails.push('4 ' + id + ': ' + e.message.slice(0, 120)); continue; }
    const own = spec.onlyLocales ? LOCALES.filter((l) => spec.onlyLocales.includes(l)) : LOCALES;
    for (const loc of own) for (const theme of spec.themeAxis && spec.themeAxis.applicable ? themes : [null]) for (const lv of [1, 2, 3]) for (const n of quick || poison ? [2] : [1, 2, 4]) {
      const seed = instanceSeed({ typeId: id, theme, difficulty: lv, seedEpoch: 1, variant: n, unit: null });
      const make = (off, extra) => { process.env.WSG_NO_COUNTED = off ? '1' : ''; try { return spec.build({ theme, difficulty: lv, locale: loc, unit: null }, { rng: makeRng(seed), variant: n, seedVariant: n, ...(extra || {}) }); } finally { process.env.WSG_NO_COUNTED = ''; } };
      let plain, page;
      try { plain = await make(true); } catch (e) { continue; }   // (this theme never made this page)
      const at = `${id} ${loc} ${theme || ''} level ${lv} copy ${n}: `, held = C.listed(plain).length > 0;
      seen.pages++; if (held) seen.held++;
      try { page = await make(poison); } catch (e) { fails.push('1 ' + at + 'refuses since the rule: ' + e.message.slice(0, 100)); continue; }
      const bad = C.listed(page).map((d) => d.key);
      if (bad.length) { fails.push('1 ' + at + 'counts ' + bad.join(', ')); continue; }
      if (!held) { if (html(plain) !== html(page)) fails.push('3 ' + at + 'changed without a listed picture'); continue; }
      const pics = C.drawn(page).map((d) => d.key);
      for (const [view, x] of [['the key', { answerKey: true }], ['the screen', { interactive: true }]]) {
        let r; try { r = await make(false, x); } catch (e) { let r0 = null; try { r0 = await make(true, x); } catch (e2) { continue; } if (r0) fails.push('2 ' + at + view + ' refuses: ' + e.message.slice(0, 100)); continue; }
        if (C.listed(r).length) fails.push('1 ' + at + view + ' shows ' + C.listed(r).map((d) => d.key).join(', '));
        const other = C.drawn(r).map((d) => d.key).filter((k) => !pics.includes(k));
        let was = []; try { was = C.drawn(await make(true, x)).map((d) => d.key).filter((k) => !C.drawn(plain).some((d) => d.key === k)); } catch (e) { /* none */ }
        if (other.some((k) => !was.includes(k))) fails.push('2 ' + at + view + ' shows ' + other.join(', ') + ', the page does not');
      }
    }
  }
  console.log(`counted pictures: ${TYPES.length} types, ${LOCALES.length} language(s), ${seen.pages} pages, ${seen.held} would have held a listed picture; ${fails.length} fault(s)`);
  for (const f of fails.slice(0, 40)) console.log('  ' + f);
  if (poison) { const ok = fails.some((f) => f.startsWith('1 ')); console.log(ok ? 'poison found: the test sees' : 'POISON NOT FOUND: the test is blind'); process.exit(ok ? 0 : 1); }
  process.exit(fails.length || !seen.held ? 1 : 0);
})();
