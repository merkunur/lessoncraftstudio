'use strict';
const { pagesOf } = require('../catalog.js');
const pages = pagesOf('fr');
const num = (slug) => Number((slug.match(/-g\d{4}-(\d+)(?=-|$)/) || [0, 1])[1]);
/** the copies of a type by their number: core, easy, hard */
const M = (t, core, easy, hard) => [['core', core], ['easy', easy], ['hard', hard]].flatMap(([r, ns]) => ns.map((n) => { const x = pages.get(t)[r].find((y) => num(y.slug) === n); if (!x) throw new Error(t + ' ' + r + ' ' + n); return x.slug; }));
module.exports = {
  META: {},
  'preparer-une-lecture-expressive': { tool: 'reading-easel' },
  'expressions-imagees': { activity: 'gabby-sayings.idioms.l-3-5-a' },
};
