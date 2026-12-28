/**
 * What the Italian substitute lessons (lezioni per la supplenza) are called (2026-12-28; DRAFT, a native teacher reads the words).
 * Read by _lesson-defs.js and _lesson-weeks.js through _lanes.js (its head: which file a team writes). Terms: platform/TERMS.it.md.
 * The last year of the scuola dell'infanzia has campi di esperienza, no subjects and no lessons: "attività".
 */
'use strict';
const SUBJECTS = {
  math: { id: 'itmat', word: 'matematica', slug: 'matematica' },
  literacy: { id: 'itita', word: 'italiano', slug: 'italiano' },
  science: { id: 'itsci', word: 'scienze', slug: 'scienze' },
  social: { id: 'itsto', word: 'storia e geografia', slug: 'storia-e-geografia' },
};
const AREA = { itita: { word: 'discorsi e parole', slug: 'discorsi-e-parole' }, itsci: { word: 'conoscenza del mondo', slug: 'conoscenza-del-mondo' }, itsto: { word: 'il sé e l’altro', slug: 'il-se-e-l-altro' } };
const GRADES = {
  K: { id: 'k', word: 'scuola dell’infanzia, 5 anni', short: 'infanzia 5 anni', slug: 'infanzia-5-anni' },
  1: { id: '1', word: 'classe prima', short: 'classe prima', slug: 'classe-prima' },
  2: { id: '2', word: 'classe seconda', short: 'classe seconda', slug: 'classe-seconda' },
  3: { id: '3', word: 'classe terza', short: 'classe terza', slug: 'classe-terza' },
};
const POSITIONS = { early: { word: 'autunno', slug: 'autunno' }, middle: { word: 'inverno', slug: 'inverno' }, late: { word: 'primavera', slug: 'primavera' } };
const area = (S, G) => (G.id === 'k' && AREA[S.id]) || S;
const what = (S, G) => (G.id === 'k' ? 'Attività di supplenza, ' : 'Supplenza di ') + area(S, G).word;
const known = (G, w) => (G.id === '1' && w <= 3 ? 'solo cose note dall’infanzia' : 'solo ripasso');
module.exports = require('./_lanes.js').language({
  locale: 'it', SUBJECTS, GRADES, POSITIONS, weekSlug: 'settimana',
  slug: (S, G) => 'supplenza-' + area(S, G).slug + '-' + G.slug,
  when: (G, w) => 'settimana ' + w,
  title: (S, G, when) => what(S, G) + ', ' + G.word + ': ' + when,
  metaTitles: (S, G, when) => [what(S, G) + ', ' + G.short + ', ' + when, 'Supplenza, ' + area(S, G).word + ', ' + G.short + ', ' + when, 'Supplenza infanzia: ' + area(S, G).word + ', ' + when],
  metaDescriptions: (S, G, when, n, w) => {
    const a = what(S, G) + ', ' + G.short + ', ' + when + ': 45 minuti, 2 schede e ' + (n - 2) + ' schede in più, ' + known(G, w) + '. ';
    return [a + 'La guida dice al supplente cosa fare passo per passo.', a + 'Con la guida passo per passo.', a + 'Con la guida per il supplente.', a + 'Guida per il supplente.', a + 'Con la guida.'];
  },
});
