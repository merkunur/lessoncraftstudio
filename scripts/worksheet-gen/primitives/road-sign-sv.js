/**
 * road-sign-sv.js: the Swedish road signs exactly as Transportstyrelsen draws them (vägmärkesförordningen 2007:90), traced into
 * road-signs-sv.json. A public road sign may be copied. Never redraw one by hand: a child must know the real sign again
 * (C1 has a YELLOW bar, B3 a white triangle with a black walker, C10 and C15 a red slash).
 *   svSign('B3')            -> the drawing as SVG parts in a 1000-wide box, { name, w: 1000, h, inner }
 *   svSign100('B3', x, y, s) -> the same parts inside a 100 x 100 drawing, centred on x, y, s wide (default 50, 50, 92)
 */
'use strict';
const DATA = require('./road-signs-sv.json');
const cache = {};
function svSign(code) {
  const s = DATA.signs[code];
  if (!s) throw new Error(`road-sign-sv: no sign "${code}" (${Object.keys(DATA.signs).join(' ')})`);
  if (cache[code]) return cache[code];
  // the first layer is the whole outline: a thin ink line keeps a white edge visible on a white page
  const inner = s.layers.map(([k, d], i) => `<path fill-rule="evenodd" fill="${DATA.color[k]}" stroke="${i ? DATA.color[k] : '#141414'}" stroke-width="${i ? 2 : 9}" stroke-linejoin="round" d="${d}"/>`).join('');
  return (cache[code] = { name: s.name, w: 1000, h: s.h, inner });
}
const svSign100 = (code, x = 50, y = 50, w = 92) => { const g = svSign(code), k = w / 1000; return `<g transform="translate(${(x - w / 2).toFixed(2)} ${(y - g.h * k / 2).toFixed(2)}) scale(${k})">${g.inner}</g>`; };
module.exports = { svSign, svSign100, codes: Object.keys(DATA.signs) };
