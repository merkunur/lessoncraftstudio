/**
 * What the Brazilian substitute lessons (aulas para professor substituto) are called (2026-12-28; DRAFT, a native teacher reads the
 * words). Read by _lesson-defs.js and _lesson-weeks.js through _lanes.js (its head: which file a team writes). Terms: platform/TERMS.pt.md.
 * The year runs February to December, so the three parts are named by the part of the year and never by a season.
 */
'use strict';
const SUBJECTS = {
  math: { id: 'ptmat', word: 'matemática', slug: 'matematica' },
  literacy: { id: 'ptlin', word: 'língua portuguesa', slug: 'lingua-portuguesa' },
  science: { id: 'ptcie', word: 'ciências', slug: 'ciencias' },
  social: { id: 'pthis', word: 'história e geografia', slug: 'historia-e-geografia' },
};
const AREA = { ptlin: { word: 'linguagem', slug: 'linguagem' }, ptcie: { word: 'natureza', slug: 'natureza' }, pthis: { word: 'convivência', slug: 'convivencia' } };
const GRADES = {
  K: { id: 'k', word: 'educação infantil, 5 anos', short: 'infantil 5 anos', slug: 'educacao-infantil-5-anos' },
  1: { id: '1', word: '1º ano', short: '1º ano', slug: '1-ano' },
  2: { id: '2', word: '2º ano', short: '2º ano', slug: '2-ano' },
  3: { id: '3', word: '3º ano', short: '3º ano', slug: '3-ano' },
};
const POSITIONS = { early: { word: 'início do ano', slug: 'inicio-do-ano' }, middle: { word: 'meio do ano', slug: 'meio-do-ano' }, late: { word: 'fim do ano', slug: 'fim-do-ano' } };
const area = (S, G) => (G.id === 'k' && AREA[S.id]) || S;
const what = (S, G) => (G.id === 'k' ? 'Atividades para substituição, ' : 'Aula de substituição de ') + area(S, G).word;
const brief = (S, G) => 'Substituição, ' + area(S, G).word;
const known = (G, w) => (G.id === '1' && w <= 3 ? 'só o que já viram na educação infantil' : 'só revisão');
module.exports = require('./_lanes.js').language({
  locale: 'pt', SUBJECTS, GRADES, POSITIONS, weekSlug: 'semana',
  slug: (S, G) => 'aula-substituicao-' + area(S, G).slug + '-' + G.slug,
  when: (G, w) => 'semana ' + w,
  title: (S, G, when) => what(S, G) + ', ' + G.word + ': ' + when,
  metaTitles: (S, G, when) => [what(S, G) + ', ' + G.short + ', ' + when, brief(S, G) + ', ' + G.short + ', ' + when],
  metaDescriptions: (S, G, when, n, w) => ['com roteiro passo a passo para o professor substituto.', 'com roteiro para o professor substituto.', 'com roteiro para o substituto.', 'com roteiro.'].flatMap((end) => [what(S, G), brief(S, G)].map((x) => x + ', ' + G.short + ', ' + when + ': 45 minutos, 2 fichas e ' + (n - 2) + ' fichas extras, ' + known(G, w) + ', ' + end)),
});
