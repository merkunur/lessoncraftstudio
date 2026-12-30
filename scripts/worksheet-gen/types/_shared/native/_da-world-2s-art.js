/**
 * _da-world-2s-art.js: the drawings of the Danish 2. klasse pages of batch da-world-2s (2026-12-30). OWN = single things (100 x 100), SC = scenes
 * (160 x 120), and the big drawings of the pages. A name this batch does not draw itself comes from the Danish class 1 batch (and through it from
 * the Finnish and Norwegian ones). daSvg() puts the words inside a borrowed drawing into Danish; a word it does not know is an error.
 */
'use strict';
const D1 = require('./_da-world-1-art.js');
const OWN = {}, SC = {};
/** words of borrowed drawings that class 1 did not need: foreign -> Danish */
const ORD = {};
const daSvg = (svg) => D1.daSvg(String(svg).replace(/<text([^>]*)>([^<]*)<\/text>/g, (m, a, t) => { const s = t.trim(); if (/data-da/.test(a) || !Object.prototype.hasOwnProperty.call(ORD, s)) return m; const u = ORD[s], k = Math.min(1, (s.length + 0.6) / u.length); return `<text data-da="1"${k < 1 ? a.replace(/font-size="([\d.]+)"/, (_, z) => `font-size="${(z * Math.max(k, 0.55)).toFixed(1)}"`) : a}>${u}</text>`; }));
const D = { ...D1, D1, OWN: new Proxy(OWN, { get: (t, k) => t[k] || D1.OWN[k] }), SC: new Proxy(SC, { get: (t, k) => t[k] || D1.SC[k] }), mine: { OWN, SC }, ORD, daSvg };
module.exports = D;
for (const f of ['./_da-world-2s-art2.js', './_da-world-2s-art3.js', './_da-world-2s-art4.js']) if (require('fs').existsSync(require('path').join(__dirname, f))) require(f);
