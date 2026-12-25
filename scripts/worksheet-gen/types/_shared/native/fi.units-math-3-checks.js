/** Kartoitusten kortit: matematiikka ja ajattelutaidot, 3. luokka (2026-12-25). Moottori: _fi-check-kit.js, tehtävät: _fi-units-math-3-checks-data.js. */
'use strict';
const KIT = require('../de-check-kit.js'), DATA = require('./_fi-units-math-3-checks-data.js');
const jono = Object.entries(DATA).filter(([, d]) => d.jono);
module.exports = require('./_fi-check-kit.js').batch(Object.fromEntries(Object.entries(DATA).filter(([, d]) => !d.jono)));
/* lukujono: seitsemän ruutua, joista kolme on tyhjiä (moottorin kortissa on vain yksi tyhjä) */
const ruutu = (x) => `<div style="box-sizing:border-box;min-width:62px;height:46px;padding:0 6px;display:flex;align-items:center;justify-content:center;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;font-family:'Nunito',sans-serif;font-weight:800;font-size:22px;color:${KIT.INK}">${x}</div>`;
const kortti = (it) => KIT.card(`<div style="display:flex;gap:10px;align-items:center">${it.luvut.map((x, i) => (it.tyhjat.includes(i) ? KIT.gap(String(x), 62) : ruutu(x))).join('')}</div>`, `style="padding:4px 4px;align-items:stretch;gap:8px" data-lcs-item="j${it.luvut[0]}x${it.luvut[1]}" data-lcs-nckind="${it.kind}"`);
for (const [id, def] of jono) module.exports[id] = { chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
  return { checkPage(args, ctx) {
    const a = args || {}, x = ctx || {};
    if (String(a.locale || 'en').slice(0, 2) === 'fi' && (!this || !this.id || this.id === id)) return KIT.page(x.rng.shuffle(def.items.slice()).map(kortti), { cols: def.cols || 1, css: '[data-dec] .dec-card{padding:4px 4px}' });
    return own ? own.call(this, a, x) : this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  } };
} };
