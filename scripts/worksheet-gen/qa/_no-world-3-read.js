/**
 * _no-world-3-read.js: reads a finished page of batch no-world-3 back from its markup. The markup is that of the 2. trinn kit, so the
 * reader is the one of _no-world-2-read.js; here come what the 3. trinn kit adds: every drawing in the order of the page (a page can hold
 * the same kind twice: vipper, stav) and the thermometers of the picture cards (kort), the tally marks of a count (votes).
 */
'use strict';
const R = require('./_no-world-2-read.js');
const plain = (x) => String(x).replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
function read(html, extra) {
  const p = R.read(html, extra), at = [...html.matchAll(/data-w1-big="([^"]+)"/g)];
  p.alle = at.map((m, i) => [m[1], plain(html.slice(m.index, html.indexOf('</svg>', m.index)))]).filter((x) => x[1]);
  const of = (re) => p.alle.filter(([n]) => re.test(n)).map((x) => x[1]); p.vipper = of(/^vippe/); p.stav = of(/^staaf/);
  p.kort = [...html.matchAll(/<rect x="46" y="[\d.]+" width="8" height="[\d.]+"[^>]*>/g)].map((m) => m[0]);
  p.votes = html.split('<svg').slice(1).map((x) => (x.split('</svg>')[0].match(/<path d="M[\d.]+,(?:30 V70|66 L[\d.]+,34)"/g) || []).length).filter(Boolean);
  return p;
}
module.exports = { ...R, ...require('./_no-world-3-tells.js'), read };
