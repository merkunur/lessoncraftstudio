/**
 * The command line of build-<loc>-defs.js for da, it, es and pt (28 Dec 2026): --only= names the pages that are ready, and only
 * those are written; the lengths of every page of the list are checked each time, so a wrong text does not wait for its page.
 */
'use strict';
module.exports = function run(loc, PAGES) {
  const bad = PAGES.flatMap((p) => [
    ...(p.metaTitle.length > 60 ? [p.id + ': metaTitle has ' + p.metaTitle.length + ' characters'] : []),
    ...(p.metaDescription.length < 120 || p.metaDescription.length > 160 ? [p.id + ': the meta description has ' + p.metaDescription.length + ' characters'] : []),
  ]);
  const known = require('../../../frontend/content/curricula/' + loc + '/framework.json').frameworks.map((f) => f.key);
  for (const p of PAGES) for (const f of [p.framework, ...(p.frameworks || [])]) if (!known.includes(f)) bad.push(p.id + ': no framework ' + f);
  if (bad.length) { for (const b of bad) console.error('FAIL  ' + b); process.exit(1); }
  const only = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
  const unknown = only.filter((id) => !PAGES.some((p) => p.id === id));
  if (!only.length || unknown.length) { console.error('name the pages that are ready: --only=<id>,...' + (unknown.length ? ' (unknown: ' + unknown.join(', ') + ')' : '') + '\n  ' + PAGES.map((p) => p.id).join('\n  ')); process.exit(2); }
  require('./_write-defs.js')(loc, PAGES.filter((p) => only.includes(p.id)));
};
