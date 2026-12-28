/**
 * What the Mexican substitute lessons (clases para suplencia) are called (2026-12-28; DRAFT, a native teacher reads the words).
 * Read by _lesson-defs.js and _lesson-weeks.js through _lanes.js (its head: which file a team writes). Terms: platform/TERMS.es.md.
 */
'use strict';
const SUBJECTS = {
  math: { id: 'esmat', word: 'matemáticas', slug: 'matematicas' },
  literacy: { id: 'eslen', word: 'lenguajes', slug: 'lenguajes' },
  science: { id: 'escie', word: 'ciencias naturales', slug: 'ciencias-naturales' },
  social: { id: 'essoc', word: 'ética y sociedades', slug: 'etica-y-sociedades' },
};
const AREA = { escie: { word: 'naturaleza', slug: 'naturaleza' }, essoc: { word: 'convivencia', slug: 'convivencia' } };
const GRADES = {
  K: { id: 'k', word: 'tercero de preescolar', short: 'preescolar 3', slug: 'preescolar-3' },
  1: { id: '1', word: 'primer grado', short: 'primer grado', slug: 'primer-grado' },
  2: { id: '2', word: 'segundo grado', short: 'segundo grado', slug: 'segundo-grado' },
  3: { id: '3', word: 'tercer grado', short: 'tercer grado', slug: 'tercer-grado' },
};
// the year of Mexico is told in trimesters, not in seasons
const POSITIONS = { early: { word: 'primer trimestre', slug: 'primer-trimestre' }, middle: { word: 'segundo trimestre', slug: 'segundo-trimestre' }, late: { word: 'tercer trimestre', slug: 'tercer-trimestre' } };
const area = (S, G) => (G.id === 'k' && AREA[S.id]) || S;
const what = (S, G) => 'Suplencia de ' + area(S, G).word;
const brief = (when) => when.replace(/^(primer|segundo|tercer) trimestre$/, (m, x) => 'trimestre ' + ({ primer: 1, segundo: 2, tercer: 3 })[x]);
const known = (G, w) => (G.id === '1' && w <= 3 ? 'solo lo que ya vieron en preescolar' : 'solo repaso de lo visto');
module.exports = require('./_lanes.js').language({
  locale: 'es', SUBJECTS, GRADES, POSITIONS, weekSlug: 'semana',
  slug: (S, G) => 'suplencia-' + area(S, G).slug + '-' + G.slug,
  when: (G, w) => 'semana ' + w,
  title: (S, G, when) => what(S, G) + ', ' + G.word + ': ' + when,
  metaTitles: (S, G, when) => [what(S, G) + ', ' + G.word + ', ' + when, what(S, G) + ', ' + G.short + ', ' + when, what(S, G) + ', ' + G.short + ', ' + brief(when)],
  metaDescriptions: (S, G, when, n, w) => {
    const a = what(S, G) + ', ' + G.short + ', ' + when + ': 45 minutos, 2 fichas y ' + (n - 2) + ' fichas extra, ' + known(G, w) + '. ';
    return [a + 'Con guía paso a paso para el suplente. Imprime y reparte.', a + 'Con guía paso a paso para el suplente.', a + 'Con guía para el suplente.', a + 'Con guía.'];
  },
});
