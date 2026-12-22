/**
 * _nl-lit-k-modes.js: all page modes of batch nl-lit-k with their titles: mode(level, rng, ctx) of the parts a to d gives
 * [html, meta, texts]; here the title of the level is added and the finished document with its teacher page comes out.
 */
'use strict';
const K = require('./_nl-lit-k-kit.js');
const { NATIVE, NEW } = require('./_nl-lit-k-pages.js');
let all = null;
function modes() {
  if (all) return all;
  const raw = { ...require('./_nl-lit-k-modes-a.js'), ...require('./_nl-lit-k-modes-b.js'), ...require('./_nl-lit-k-modes-c.js'), ...require('./_nl-lit-k-modes-d.js') };
  all = {};
  for (const p of Object.values({ ...NATIVE, ...NEW })) {
    const fn = raw[p.mode];
    if (!fn) throw new Error('nl-lit-k: no mode ' + p.mode);
    all[p.mode] = (lv, rng, ctx) => { const x = p.lv[lv - 1], [html, meta, o] = fn(lv, rng, ctx); return K.doc(Array.isArray(x) ? x[0] : p.title, html, meta, o); };
  }
  return all;
}
module.exports = { modes };
