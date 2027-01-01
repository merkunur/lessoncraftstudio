/** Figures of the checks of italiano, classe prima, units 5 to 23 (it-units-lit-1, 2027-01-01): a picture of the library by its Italian word (data/literacy/it-lit-k.js, it-lit-1-figure.js, it-lit-12-figure.js), and a letter or a word
 *  in corsivo. Every drawing is a function: nothing is read when the file loads. */
'use strict';
const F = require('./_it-units-lit-k-checks-figs.js');
const at = (w) => { const K = require('../../../data/literacy/it-lit-k.js').PICS, u = w.replace(/_/g, ' '); if (K[w]) return w; for (const f of ['it-lit-1-figure.js', 'it-lit-12-figure.js', 'it-lit-23-figure.js']) { const X = require('../../../data/literacy/' + f), p = X[u] && X[u].p; if (p) return f === 'it-lit-1-figure.js' ? p.replace(/^d:(\w+)$/, 'd:uno-$1') : p; } throw new Error('it.units-lit-1b-checks: no picture for «' + w + '»'); };
const pic = (w, px) => F.pic(at(w), px), lead = (w, px) => F.lead(at(w), px);
/** a letter or a word in the joined Italian school hand, on the two lines of the body */
const cor = (s, fs = 34) => { const CW = require('../../../templates/components-b6/cursive-writing.js'), U = require('./_it-lit-1-parti.js').UNIT, w = Math.round(40 + s.length * fs * 0.56);
  return `<div style="display:inline-block;line-height:0;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8">${CW.cwFontFace(U)}<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="62" viewBox="0 0 ${w} 62" role="img" aria-label="corsivo ${s}"><path d="M8 42 H${w - 8}" stroke="#C8BFAE" stroke-width="1.2"/><text x="${w / 2}" y="42" text-anchor="middle" font-family="'LCS Cursive ${U}'" font-size="${fs}" fill="#2B2622">${s}</text></svg></div>`; };
module.exports = { ...F, pic, lead, cor };
