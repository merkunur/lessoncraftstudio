/**
 * What the lessons of the language year of groep 5 hand out (batch nl-units-3, 2026-12-22): lesson id -> tool, activity, pages.
 *  - `prefer` names pages in the order: for everyone, easier, harder, check-up, screen. P(type, core, easy, hard) names them by the number of the copy.
 *  - The older types stand on live pages that were read one by one. Exercises on the screen of another step (the verb "zijn", hij or hem) are left out.
 */
'use strict';
const path = require('path');
const { pagesOf } = require(path.join(__dirname, '..', 'catalog.js'));
const pages = pagesOf('nl');
const num = (slug) => Number((slug.match(/-(?:k|g[123])\d{3}-(\d+)(?=-|$)/) || [0, 1])[1]);
const P = (t, core, easy, hard) => [['core', core], ['easy', easy], ['hard', hard]].flatMap(([r, ns]) => (ns || []).map((n) => { const x = pages.get(t)[r].find((y) => num(y.slug) === n); if (!x) throw new Error(t + ' ' + r + ' ' + n); return x.slug; }));
module.exports = {
  // 1 samen overleggen
  'ruzie-zeg-het-met-een-ik-boodschap': { tool: 'feelings-check-in' },
  // zinsontleding
  'zinsdelen-wat-hoort-bij-elkaar': { tool: 'reading-easel' },
  // spelling
  'klankgroepen-in-lange-woorden-tomaten-en-kapotte': { tool: 'syllable-splitter' },
  'zinnendictee-luister-schrijf-en-kijk-na': { tool: 'dictation-desk' },
  // werkwoorden
  'het-hele-werkwoord-en-de-vorm-in': { activity: null, prefer: P('G2-338', [1, 2, 3], [6], [11]).concat(P('G2-337', [1], [7], [12])) },
  // verhalen
  'de-spanningsboog': { tool: 'story-line' },
  // gedichten en toneel
  'een-tekst-voorbereiden-om-voor-te-lezen': { tool: 'reading-easel' },
  // woordsoorten
  'van-wie-is-het-zijn-haar-of': { activity: null, prefer: P('G2-354', [1, 2, 3], [7], [12]) },
  // woordenschat
  'woorden-voor-gaan-en-kijken': { activity: 'roary-roar-meter.shades.l-2-5-b', prefer: P('G3-397', [1, 2, 3], [7], [12]) },
  'wie-doet-het-bakker-verkoopster-lerares': { activity: null, noEasy: ['G3-398'], prefer: P('G3-398', [2, 1], [], [3, 4]) },
  'woordfamilies-in-zinnen': { activity: 'sage-root-garden.roots.l-2-4-c', prefer: P('G3-399', [1, 2, 3], [7], [12]) },
  'samenstellingen-het-laatste-deel-beslist': { activity: 'compound-meaning.predict.l-2-4-d' },
  'uitdrukkingen-wat-betekent-dat-echt': { activity: 'gabby-sayings.idioms.l-3-5-a' },
  // terugkijken
  'wat-lezen-wij-graag-een-enquete': { tool: 'class-graph' },
};
