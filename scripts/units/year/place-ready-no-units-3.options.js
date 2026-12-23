/**
 * What the lessons of the Norwegian year of 3. trinn hand out (batch no-units-3, 2026-12-23): lesson id -> tool, activity, pages.
 *  - `prefer` names pages in the order: for everyone, easier, harder, check-up; P(type, core, easy, hard) names them by the number of the copy.
 *  - The older types were read page by page. Pages with a sentence that takes two tenses ("i dag"), with a word that is a noun and a verb
 *    (fly, leke, kort) or with a rare name are left out.
 *  - A lesson without a line here has one of the new types: copies 1, 6, 11, 2, 3.
 */
'use strict';
const path = require('path');
const { pagesOf } = require(path.join(__dirname, '..', 'catalog.js'));
const pages = pagesOf('no');
const num = (slug) => Number((slug.match(/-(?:k|g[123])\d{3}-(\d+)(?=-|$)/) || [0, 1])[1]);
const P = (t, core, easy, hard) => [['core', core], ['easy', easy], ['hard', hard]].flatMap(([r, ns]) => (ns || []).map((n) => { const x = pages.get(t)[r].find((y) => (typeof n === 'string' ? y.slug === n : num(y.slug) === n)); if (!x) throw new Error(t + ' ' + r + ' ' + n); return x.slug; }));
module.exports = {
  // lese
  '3:prepare-reading-aloud': { tool: 'reading-easel' },
  // håndskrift
  'bokstaver-som-henger-sammen': { exitType: 'G2-377', prefer: P('G2-377', [1, 6], [11], [21]).concat(P('G2-385', [1], [7], [10])) },
  'store-bokstaver-og-hele-ord': { exitType: 'G2-384', noHard: ['G2-386'], prefer: P('G2-384', [1, 4], [12], [21]).concat(P('G2-386', [1], [8], [])) },
  '2:read-cursive': { noHard: ['G2-387'], prefer: P('G2-387', [1, 2], [6], []) },
  '3:cursive-sentences': { prefer: P('G3-401', [1, 2], [7], [12]) },
  // bøye substantiv og adjektiv
  'substantiv-verb-og-adjektiv-3-trinn': { exitType: 'G2-286', prefer: P('G2-286', ['ordklasser-strand-g2286-6', 'ordklasser-frukter-g2286'], ['ordklasser-lett-mobler-g2286-2'], ['ordklasser-vanskelig-kroppsdeler-g2286-4']).concat(P('G2-287', ['ordklasser-mobler-g2287-2'], ['ordklasser-lett-ting-som-flyr-g2287-5'], ['ordklasser-vanskelig-kjokkenredskaper-g2287-5'])) },
  'fedre-gutter-og-puter': { exitType: 'G3-533', prefer: P('G3-533', [1, 2], [6], [11]).concat(P('G3-532', [1], [6], [11])) },
  // verb
  'gikk-var-og-hadde': { exitType: 'G2-336', prefer: P('G2-336', [2, 5], [7], [12]).concat(P('G2-335', [3], [11], [16])) },
  // rettskriving
  'dobbel-konsonant-3-trinn': { titles: { 'G2-327': 'Skriv ordet: dobbel konsonant' }, prefer: P('G2-327', [1, 2], [7], [12]) },
  // muntlig
  '3:opinion-and-reason-in-talk': { activity: 'pearl-opinion-page.back-it-up.ri-2-8' },
  // ordkunnskap
  '2:root-words': { exitType: 'G2-359', prefer: P('G2-375', [2], [4], [5]).concat(P('G2-359', [1, 2], [8], [14])) },
  '2:prefixes': { exitType: 'G2-376', prefer: P('G2-320', [1], [3], [5]).concat(P('G2-376', [1, 2], [4], [5])) },
  '3:root-words-in-context': { prefer: P('G3-399', [1, 2], [7], [12]) },
  '3:word-fields': { prefer: P('G3-397', [1, 2], [8], [12]) },
  // uttrykk
  '3:comics-and-picture-books': { exitType: 'G3-758', prefer: P('G3-758', [1, 2], [6], [11]).concat(P('G3-266', [1], [6], [11])) },
};
