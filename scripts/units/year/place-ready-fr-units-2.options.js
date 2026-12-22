'use strict';
const { pagesOf } = require('../catalog.js');
const pages = pagesOf('fr');
const num = (slug) => Number((slug.match(/-g\d{4}-(\d+)(?=-|$)/) || [0, 1])[1]);
/** the copies of a type by their number: core, easy, hard */
const M = (t, core, easy, hard) => [['core', core], ['easy', easy], ['hard', hard]].flatMap(([r, ns]) => ns.map((n) => { const x = pages.get(t)[r].find((y) => num(y.slug) === n); if (!x) throw new Error(t + ' ' + r + ' ' + n); return x.slug; }));
module.exports = {
  META: {},
  'm-devant-m-b-p': { titles: { 'G2-315': 'm devant m, b, p : complète le mot', 'G2-327': 'm devant m, b, p : écris le mot entier' }, prefer: M('G2-315', [1, 2, 3], [7, 8], [11, 12]).concat(M('G2-327', [1, 2, 3], [6, 7], [9])) },
  's-ou-ss': { titles: { 'G2-326': 's ou ss : trie les mots', 'G2-325': 's ou ss : entoure la règle' }, prefer: M('G2-326', [3, 4], [8], [10, 11]).concat(M('G2-325', [5, 6], [10], [14, 15])) },
  'le-bon-signe-a-la-fin': { activity: 'sentence-clinic.fix-it.l-2-1' },
  'ecrire-une-question': { activity: 'wren-question-window.question-words.l-k-1-d' },
  'reconstruire-une-phrase': { activity: 'sentence-builder.build-a-sentence.l-1-1-j', prefer: M('G1-283', [3], [2], [1]).concat(M('G1-302', [3], [2], [1])) },
  'lecture-et-questions': { activity: 'marlo-magnifier.trait-evidence.rl-1-3' },
  'les-determinants': { tool: 'picture-word-wall' },
  'etre-et-avoir-au-present': { activity: 'vera-verb-match.be-agreement.l-1-1-c' },
  'pluriel-en-x': { titles: { 'G2-328': 'Le pluriel en -x : bateau, bateaux' } },
  'le-pluriel-dans-la-phrase': { activity: 'daisy-plate-stack.plurals.l-k-1-c' },
  'le-radical-commun': { activity: 'sage-root-garden.roots.l-2-4-c' },
  're-pre-sur': { activity: 'affix.apply.l-2-4-b' },
  'les-mots-d-un-meme-theme': { prefer: M('G3-397', [2], [8], []) },
  'd-abord-ensuite-enfin': { tool: 'story-line' },
  'raconter-hier-et-demain': { tool: 'story-line' },
  'groupes-de-souffle': { tool: 'reading-easel' },
};
