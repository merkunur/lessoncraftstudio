/**
 * What the lessons of the language year of groep 2 hand out (batch nl-units-k, 2026-12-22): lesson id -> tool, activity, pages.
 *  - `prefer` names pages in the order: for everyone, easier, harder, check-up, screen. P(type, core, easy, hard) names them by the number of the copy.
 *  - The older pages were read one by one (READY.md of batch nl-lit-k says which a groep 2 may use): no page that must be read or written by the
 *    child alone, no page about a feast that is not kept here, no page that answers 404. `core: 1` starts at the first level of the type.
 */
'use strict';
const path = require('path');
const { pagesOf } = require(path.join(__dirname, '..', 'catalog.js'));
const pages = pagesOf('nl');
const num = (slug) => Number((slug.match(/-(?:k|g[123])\d{3}-(\d+)(?=-|$)/) || [0, 1])[1]);
const P = (t, core, easy, hard) => [['core', core], ['easy', easy], ['hard', hard]].flatMap(([r, ns]) => (ns || []).map((n) => { const x = pages.get(t)[r].find((y) => num(y.slug) === n); if (!x) throw new Error(t + ' ' + r + ' ' + n); return x.slug; }));
module.exports = {
  'dit-ben-ik': { prefer: P('K-323', [1, 3]).concat(P('K-342', [1, 2])) },
  'waar-begin-ik-van-de-stip-de': { prefer: P('K-426', [1, 7, 8], [2], [12]).concat(P('K-387', [2, 3], [2], [5])) },
  'omlaag-opzij-en-schuin-rechte-lijnen': { prefer: P('K-422', [1, 7, 8], [2], [12]).concat(P('K-385', [3, 5], [1], [4])) },
  'zigzag-bergen-en-onweer': { prefer: P('K-423', [1, 10, 9], [2], [12]).concat(P('K-244', [1, 2], [2], [5])) },
  'golven-en-bogen': { prefer: P('K-245', [1, 3, 4], [3], [1]).concat(P('K-431', [1, 8], [4], [13])) },
  'rijmt-het-of-niet': { prefer: P('K-352', [1, 4, 2], [7], [12]) },
  'rijmparen-zoeken': { prefer: P('K-232', [1, 5, 2]) },
  rijmmemorie: { core: { 'K-537': 1 }, noHard: ['K-537'], prefer: P('K-537', [], [6, 8, 9]) },
  'het-verhaal-op-volgorde-leggen': { prefer: P('K-379', [1, 2, 3], [7], [12]) },
  'eerst-dan-tot-slot': { prefer: P('K-381', [1, 2, 3], [7], [12]) },
  'wat-hoort-bij-elkaar-dieren-fruit-en': { prefer: P('K-235', [1, 4, 5]).concat(['sorteren-speelgoed-k042', 'sorteren-voertuigen-k042']) },
  'knippen-sorteren-en-plakken': { prefer: ['knipoefeningen-dieren-k240', 'knipoefeningen-voertuigen-k240', 'knipoefeningen-fruit-k240', 'knipoefeningen-dieren-k264', 'knipoefeningen-voertuigen-k264'] },
  'welke-hoort-er-niet-bij': { prefer: ['visuele-waarneming-speelgoed-k043', 'visuele-waarneming-vormen-k043'] },
  'tegenstellingen-groot-en-klein-warm-en-koud': { prefer: P('K-351', [1], [2, 3, 4], [5]) },
  'rond-en-rond-cirkels-en-spiralen': { prefer: P('K-421', [1, 7, 8], [2], [12]).concat(P('K-424', [7, 8], [2], [14])) },
  'lussen-en-achtjes': { prefer: P('K-246', [1, 2, 3], [3], [1]).concat(['schrijfpatronen-dieren-k236', 'schrijfpatronen-makkelijk-dieren-k236-10', 'schrijfpatronen-moeilijk-dieren-k236-207']) },
  'rondje-vierkant-en-driehoek-natrekken': { prefer: P('K-430', [1, 9, 11], [2], [14]).concat(P('K-386', [1, 5], [1], [2])) },
  'groot-middel-klein-precies-natrekken': { prefer: P('K-432', [1, 7, 8], [2], [12]) },
  'klankgroepen-klappen-en-tellen': { prefer: P('K-233', [1, 3, 5]) },
  'sorteren-een-twee-of-drie-klappen': { prefer: P('K-234', [1, 5, 4]) },
  'begint-het-met-dezelfde-klank': { core: { 'K-535': 1 }, prefer: P('K-535', [4], [10, 7, 9, 6]) },
  'sorteren-op-beginklank': { prefer: P('K-228', [1, 4, 5]) },
  'vooraan-in-het-midden-of-achteraan': { titles: { 'K-326': 'Waar hoor je de m: vooraan, in het midden of achteraan?' }, prefer: P('K-326', [2, 6, 10], [12], [22]) },
  'waar-hoor-je-de-klank-in-het': { titles: { 'K-325': 'Woorden met de m: waar hoor je hem?' }, core: { 'K-325': 1 }, prefer: P('K-325', [3], [25, 26, 31, 33]) },
  'hoor-je-oe-of-ui': { prefer: P('K-378', [1, 2, 6], [10], [19]) },
  'hakken-hoeveel-klanken-hoor-je': { avoid: ['hakken-en-plakken-beroepen-k329-3'], prefer: P('K-329', [1, 6, 4], [5], [4]) },
  'de-letter-van-de-week': { titles: { 'K-317': 'Letter van de week: de m' }, prefer: P('K-317', [2, 3, 20], [22], [43]) },
  'zoek-de-letter': { titles: { 'K-327': 'Zoek de m in de woorden' }, core: { 'K-327': 1 }, noHard: ['K-327'], prefer: P('K-229', [2, 4]).concat(P('K-327', [], [9, 10, 28])) },
  'welke-letter-hoort-bij-de-eerste-klank': { titles: { 'K-328': 'Begint het met de m of de n?' }, prefer: P('K-328', [2, 3, 18], [20]) },
  'mijn-eerste-kleine-letters-natrekken': { prefer: P('K-283', [1]).concat(P('K-278', [1])) },
  'eerste-woorden-natrekken': { noHard: ['G1-430'], prefer: P('G1-430', [1, 7, 8], [2]) },
  'welk-woord-hoort-bij-het-plaatje': { core: { 'K-347': 1 }, noHard: ['K-347'], prefer: P('K-347', [], [1, 3, 2]) },
  'een-en-meer': { noHard: ['K-349'], prefer: P('K-349', [1, 5, 3], [1]) },
  'de-of-het': { noHard: ['K-348'], prefer: P('K-348', [1, 3], [2]).concat(P('K-288', [1, 3], [5])) },
  'moeilijke-schrijfpatronen-voor-kleuters-die-klaar-zijn': { prefer: P('K-248', [3, 1, 5], [2], [3]).concat(P('K-247', [3, 2], [5], [1])) },
  'dit-kan-ik-al': { noEasy: ['K-345'], noHard: ['K-345'], prefer: P('K-345', [1, 3, 6]) },
};
