// Batch fi-world-1: which closed items of a sheet are new at level 3. An ordering counts with its heading (the order
// asked for), a count or a sum with its number.
'use strict';
const { lukket } = require('./_fi-world-2s-tells.js');
const own = (p) => lukket({ ...p, items: p.items.map((it) => (it.kind === 'order' || it.kind === 'steps' ? { ...it, t: `${it.h}|${it.t || ''}|${it.pic || ''}` } : it.kind === 'art' || it.kind === 'tally' ? { ...it, t: `${it.h}|${it.t || ''}|${it.key}` } : it)) });
const uutta = (three, seen) => { const c = own(three); return [c.filter((x) => !seen.has(x)).length, c.length]; };
module.exports = { own, uutta };
