/**
 * What the lessons of the language year of groep 4 hand out (batch nl-units-2, 2026-12-22): lesson id -> tool, activity, pages.
 *  - `prefer` names pages in the order: for everyone, easier, harder, check-up, screen. P(type, core, easy, hard) names them by the number of the copy.
 *  - Pages of the older types were read one by one: no page about a feast that is not kept here, no page that answers 404, the season fits the week.
 *  - No activity whose screen teaches another grade's step (past tense, reflexive pronouns, irregular plurals).
 */
'use strict';
const path = require('path');
const { pagesOf } = require(path.join(__dirname, '..', 'catalog.js'));
const pages = pagesOf('nl');
const num = (slug) => Number((slug.match(/-(?:k|g[123])\d{3}-(\d+)(?=-|$)/) || [0, 1])[1]);
const P = (t, core, easy, hard) => [['core', core], ['easy', easy], ['hard', hard]].flatMap(([r, ns]) => (ns || []).map((n) => { const x = pages.get(t)[r].find((y) => num(y.slug) === n); if (!x) throw new Error(t + ' ' + r + ' ' + n); return x.slug; }));
const BOOK = (id, ...more) => ['leesboekjes-k629-' + id, 'leesboekjes-k631-' + id, ...more.map((x) => 'leesboekjes-k629-' + x)];
module.exports = {
  // 1 praten
  'welke-talen-spreken-wij': { core: { 'G1-680': 3 }, noHard: ['G1-680'], prefer: P('G1-680', [4], [], [12, 13]) },
  // 2 spelling-start
  'klanken-tellen-in-zinnen-oe-aa-en-ee': { noHard: ['G2-372'], prefer: P('G2-372', [1, 2, 3], [10], []) },
  // 3 verhalen
  'een-verhaal-lezen-en-vragen-beantwoorden': { activity: 'picture-story.read.rl-k-1', prefer: P('G2-254', [1, 2], [7], [12]).concat(P('G2-269', [1], [7], [12])) },
  'een-boekje-lezen-een-doos-voor-twee': { titles: { 'K-629': 'Leesboekje: Een doos voor twee', 'K-631': 'Praatblad bij Een doos voor twee' }, prefer: BOOK('eendoosvoortwee', 'opnummerzes', 'lawaaiindetent') },
  'welk-woord-past-in-het-verhaal': { activity: 'mending-basket.mend-page.rf-1-4-a', prefer: P('G2-350', [1, 3], [5], [8]) },
  'wie-is-hij-wie-is-zij-verwijswoorden': { activity: 'pronoun.case.l-1-1-d', prefer: P('G2-353', [1, 2], [7], [12]).concat(P('G2-355', [1], [7], [12])) },
  // 4 zinnen
  'hoofdletter-en-punt-waar-stopt-de-zin': { activity: 'wally-capital-crane.special-names.l-2-2-a', prefer: P('G2-274', [1, 5], [1], [3]).concat(P('G2-307', [1], [1], [])), noHard: ['G2-307'] },
  'punt-of-vraagteken': { activity: null, noEasy: ['G2-281'], prefer: P('G2-281', [4, 1, 6], [], [1]) },
  'namen-met-een-hoofdletter-punt-of-vraagteken': { activity: 'sentence-clinic.fix-it.l-2-1', prefer: P('G2-282', [1, 3], [3], [3]).concat(P('G2-311', [3], [3], [5])) },
  'husselzinnen-begin-eens-met-een-ander-woord': { activity: 'sentence-builder.build-a-sentence.l-1-1-j', prefer: P('G1-302', [5, 1], [1], [3]).concat(P('G1-283', [1], [3], [3])) },
  'vraagzinnen-maken-waarom-en-hoe': { activity: 'wren-question-window.question-words.l-k-1-d', prefer: P('G2-356', [1, 2], [7], [12]).concat(P('G2-357', [1], [7], [12])) },
  // 5 verbonden schrift
  'letters-aan-elkaar-i-u-t-en': { activity: null, prefer: P('G2-377', [1, 2], [10], [19]).concat(P('G2-385', [1], [7], [9])) },
  'alle-kleine-schrijfletters': { activity: null, prefer: P('G2-640', [2, 3, 4], [7], [12]) },
  'woorden-en-namen-met-een-schrijfhoofdletter': { activity: null, noHard: ['G2-386'], prefer: P('G2-386', [2, 1], [9], []).concat(P('G2-384', [1], [9], [16])) },
  'verbonden-schrift-lezen': { noHard: ['G2-387'], prefer: P('G2-387', [1, 2, 3], [6], []) },
  'zinnen-overschrijven-in-verbonden-schrift': { prefer: P('G3-401', [2, 3, 1], [8], [12]) },
  // 6 klankgroepen
  'lettergrepen-tellen-twee-of-drie': { activity: null, tool: 'syllable-splitter', prefer: P('G1-328', [2, 5, 3], [1], [1]) },
  'klankgroepen-wat-hoor-je-aan-het-eind': { tool: 'syllable-splitter' },
  'zinnen-met-meer-dan-een': { activity: 'daisy-plate-stack.plurals.l-k-1-c', prefer: P('G2-349', [2, 1, 3], [5], [9]) },
  'zinnendictee-denk-aan-de-klankgroep': { tool: 'dictation-desk' },
  // 7 dieren
  'een-dierenpaspoort-maken': { titles: { 'G2-339': 'Dierenpaspoort egel: kies de juiste weetjes', 'G2-340': 'Dierenpaspoort egel met woordenlijst' }, prefer: P('G2-339', [1]).concat(P('G2-340', [1])), noEasy: ['G2-339', 'G2-340'], noHard: ['G2-339', 'G2-340'], activity: 'atlas-fact-files.key-detail.ri-k-1' },
  'schrijf-drie-zinnen-over-een-dier': { titles: { 'G2-341': 'Dierenpaspoort egel: schrijf drie zinnen', 'G2-318': 'Dierenpaspoort egel om zelf in te vullen' }, prefer: P('G2-341', [1]).concat(P('G2-318', [1])), noEasy: ['G2-341', 'G2-318'], noHard: ['G2-341', 'G2-318'], activity: null },
  'wie-ben-ik-raad-het-dier': { prefer: P('G2-343', [1]), noEasy: ['G2-343'], noHard: ['G2-343'] },
  'twee-dieren-vergelijken-hetzelfde-en-anders': { prefer: P('G2-342', [1]), noEasy: ['G2-342'], noHard: ['G2-342'], activity: null },
  // 8 woordsoorten
  'zelfstandig-naamwoord-of-werkwoord': { activity: null, prefer: P('G1-293', [1, 3, 2], [3], [3]) },
  'hoe-is-het-het-bijvoeglijk-naamwoord': { activity: null, prefer: P('G1-300', [1, 4, 2], [3], [4]) },
  'woordsoorten-sorteren': { activity: null, prefer: P('G2-275', [3, 1, 5], [1], [4]).concat(P('G2-285', [1], [3], [2])) },
  'woordsoorten-door-elkaar-zonder-plaatjes': { activity: null, prefer: P('G2-286', [2, 3, 4], [3], [3]).concat(P('G2-287', [4], [2], [1])) },
  'ik-loop-jij-loopt-wij-lopen': { activity: 'vera-verb-match.be-agreement.l-1-1-c', prefer: P('G2-317', [2, 3], [7], [12]).concat(P('G2-334', [1], [6], [12])) },
  'de-goede-vorm-in-de-zin': { activity: null, prefer: P('G2-335', [1, 2, 3], [7], [12]) },
  'hij-zij-of-het': { activity: null, prefer: P('G1-352', [1, 3, 4], [7], [12]).concat(P('G1-371', [1], [7], [12])) },
  // 10 weetwoorden en verlengen
  'spellingregel-van-de-week-d-of-t': { activity: 'word-clinic.spell-by-ear.l-1-2-e', prefer: P('G2-315', [1], [7], [12]).concat(P('G2-326', [4, 1], [7], [11])) },
  'de-spellingdetective-welke-is-het': { titles: { 'G2-324': 'Welke is het: d of t, ei of ij?', 'G2-325': 'Zoek de letters van de regel' }, activity: null, prefer: P('G2-324', [2, 5, 3], [6], [14]).concat(P('G2-325', [5], [10], [11])) },
  // 11 boeken
  'een-boekje-lezen-krak-op-zolder': { titles: { 'K-629': 'Leesboekje: Krak op zolder', 'K-631': 'Praatblad bij Krak op zolder' }, prefer: BOOK('krakopzolder', 'halfwakker', 'wietoetertdaar') },
  // 12 woorddelen
  'samenstellingen-twee-woorden-een-woord': { activity: 'compound-meaning.predict.l-2-4-d', prefer: P('G2-330', [1, 2], [4], [8]).concat(P('G2-331', [1], [2], [])), noHard: ['G2-331'] },
  'speurtocht-naar-samenstellingen': { activity: null, noEasy: ['G2-332'], noHard: ['G2-333'], prefer: P('G2-332', [1], [], [7, 3, 4]).concat(P('G2-333', [1], [2], [])) },
  'onaardig-herhalen-meedoen-het-voorvoegsel-verandert-het': { activity: 'affix.apply.l-2-4-b', prefer: P('G2-320', [1, 2], [4], [6]).concat(P('G2-376', [1], [6], [10])) },
  'woordfamilies-zoek-het-stamwoord': { activity: 'sage-root-garden.roots.l-2-4-c', prefer: P('G2-375', [1, 2], [7], [10]).concat(P('G2-359', [1], [7], [])) },
  // 13 dieper lezen
  'het-antwoord-in-de-tekst-vinden': { activity: null, prefer: P('G2-270', [3, 1, 2], [9], [14]).concat(P('G2-271', [2], [8], [13])) },
  'waarom-deed-ze-dat-redenen-en-gevoelens': { activity: 'marlo-magnifier.trait-evidence.rl-1-3', prefer: P('G2-272', [1, 3], [7], [12]).concat(P('G2-273', [3], [9], [14])) },
  'een-boekje-lezen-oma-wil-zitten': { titles: { 'K-629': 'Leesboekje: Oma wil zitten', 'K-631': 'Praatblad bij Oma wil zitten' }, prefer: BOOK('omawilzitten', 'wachtenopdeklap', 'dejufisstil') },
  // 14 woordenschat
  'op-alfabet-kijk-naar-de-tweede-letter': { activity: null, prefer: P('G1-263', [3, 1, 5], [3], [1]).concat(P('G1-264', [3], [1], [3])) },
  'tegenstellingen-in-een-zin': { activity: 'opposites.antonyms.k-l-5-b', prefer: P('G1-335', [2, 1], [8], [12]).concat(P('G1-336', [2], [7], [14])) },
  'woorden-die-hetzelfde-betekenen': { activity: null, prefer: P('G2-358', [2, 1, 3], [7], [9]).concat(P('G2-373', [1], [8], [12])) },
  'van-een-beetje-tot-heel-erg': { activity: 'shades.pick.l-1-5-d', prefer: P('G1-396', [1, 3, 2], [9], [12]) },
  'fluisteren-roepen-vragen-andere-woorden-voor-zeggen': { prefer: P('G2-374', [1, 3, 2], [8], [13]) },
  'verzamelwoorden-gereedschap-meubels-voertuigen': { activity: 'olive-kind-of.category-attribute.l-1-5-b' },
  // 15 teksten
  'schrijven-bij-een-plaatje': { activity: null, prefer: P('G2-299', [1, 3], [3], [3]).concat(P('G2-300', [1], [1], [1])), avoid: ['schrijven-bij-een-plaatje-moeilijk-fruit-g2299', 'schrijven-bij-een-plaatje-moeilijk-strand-zw-g2299-4'] },
  'vertel-het-verhaal-na-met-startwoorden': { tool: 'story-line', activity: 'wake-up-pip.retell-story.rl-k-2', prefer: P('G2-378', [1, 2, 3], [7], [12]) },
};
