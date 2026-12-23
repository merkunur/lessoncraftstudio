/**
 * What the lessons of the language year of the last year in barnehage hand out (batch no-units-k, 2026-12-22): lesson id -> tool, activity, pages.
 *  - `prefer` names pages in the order: for everyone, easier, harder, check-up, screen. P(type, core, easy, hard) names them by the number of the copy.
 *  - The older pages were read one by one (READY.md of batch no-lit-k says which a førskolegruppe may use): no page a child has to read, no picture with
 *    two usual names where the answer hangs on it. `core: 1` starts at the first level of the type. Letter pages and word pages are for the child who wants to.
 */
'use strict';
const path = require('path');
const { pagesOf } = require(path.join(__dirname, '..', 'catalog.js'));
const pages = pagesOf('no');
const num = (slug) => Number((slug.match(/-(?:k|g[123])\d{3}-(\d+)(?=-|$)/) || [0, 1])[1]);
const P = (t, core, easy, hard) => [['core', core], ['easy', easy], ['hard', hard]].flatMap(([r, ns]) => (ns || []).map((n) => { const x = pages.get(t)[r].find((y) => num(y.slug) === n); if (!x) throw new Error(t + ' ' + r + ' ' + n); return x.slug; }));
module.exports = {
  'bilder-som-rimer': { prefer: P('K-232', [1, 5, 3]) },
  'rim-memory': { core: { 'K-537': 1 }, noHard: ['K-537'], prefer: P('K-537', [], [6, 8, 9]) },
  'hvilket-ord-rimer-ikke': { core: { 'K-538': 1 }, noHard: ['K-538'], prefer: P('K-538', [], [6, 7, 8]) },
  'fra-prikken-og-langs-pila': { prefer: P('K-426', [1, 7, 8], [2], [12]).concat(P('K-387', [4, 3], [2], [4])) },
  'rette-streker-ned-bort-og-pa': { prefer: P('K-385', [1, 3], [4], [4]).concat(P('K-422', [1, 7, 8], [2], [12])) },
  'sikksakk-over-fjellet': { prefer: P('K-244', [1, 4], [2], [2]).concat(P('K-423', [1, 10, 9], [6], [13])) },
  'bolger-pa-vannet': { prefer: P('K-245', [1, 2], [1], [2]).concat(P('K-431', [8, 1, 9], [3], [15])) },
  'rundt-og-rundt-sirkler-og-andre': { prefer: P('K-421', [1, 7, 8], [2], [12]).concat(P('K-386', [5, 4], [3], [2])) },
  'lokker-og-spiraler': { prefer: P('K-246', [1, 4], [1], [5]).concat(P('K-424', [1, 7, 8], [2], [16])) },
  'gjor-bildene-ferdige': { prefer: P('K-428', [1, 8, 9], [2], [12]).concat(P('K-247', [1, 3], [3], [1])) },
  'klapp-stavelsene': { prefer: P('K-233', [1, 3, 5]).concat(P('K-234', [1, 5, 4])) },
  'forst-sa-og-til-slutt': { prefer: P('K-379', [1, 2, 3], [7], [12]).concat(P('K-381', [1, 2, 3], [7], [12])) },
  'hva-horer-sammen': { prefer: ['sortere-i-grupper-kjoretoy-k042', 'sortere-i-grupper-leker-k042'].concat(P('K-235', [5, 1])) },
  'hvilken-horer-ikke-hjemme': { prefer: ['finn-forskjeller-leker-k043', 'finn-forskjeller-former-k043'] },
  motsetninger: { prefer: P('K-351', [1], [3, 4, 2], [5]) },
  'tospraklige-bildekort': { titles: { 'K-350': 'Tospråklige bildekort: norsk og engelsk' }, prefer: P('K-350', [1, 3], [5, 2], [5]) },
  'samme-forste-lyd': { core: { 'K-535': 1 }, prefer: P('K-535', [1], [6, 7, 8, 9]) },
  'sorter-bildene-etter-forste-lyd': { prefer: P('K-228', [1, 5, 4]) },
  'hvor-mange-lyder': { core: { 'K-329': 1 }, noHard: ['K-329'], prefer: P('K-329', [], [2, 3]) },
  'forst-i-midten-eller-sist': { titles: { 'K-326': 'Hvor hører du m: først, i midten eller sist?' }, prefer: P('K-326', [2, 7], [17], [28]) },
  bokstavjakt: { titles: { 'K-327': 'Finn m i ordene' }, core: { 'K-327': 1 }, noHard: ['K-327'], prefer: P('K-327', [], [15, 14, 16]).concat(P('K-229', [2, 3])) },
  'store-og-sma-bokstaver': { prefer: P('K-222', [2, 5]) },
  'spor-bokstavene-for-den-som-vil': { noHard: ['K-258', 'K-238'], prefer: P('K-258', [1]).concat(P('K-238', [1, 14], [49])) },
  'bildekort-med-ord': { core: { 'K-347': 1 }, noHard: ['K-347'], prefer: P('K-324', [109, 118], [11], []).concat(P('K-347', [], [1, 2, 5])) },
  'mine-forste-ord': { noHard: ['K-289', 'K-310'], prefer: P('K-310', [160], [88, 16]).concat(P('K-289', [1], [19])) },
  'alt-om-meg': { prefer: P('K-323', [1, 3]).concat(P('K-342', [1, 2])) },
  'jeg-kan': { noHard: ['K-345'], prefer: P('K-345', [1, 3, 6]) },
};
