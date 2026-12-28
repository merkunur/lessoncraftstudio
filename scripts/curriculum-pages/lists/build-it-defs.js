#!/usr/bin/env node
/**
 * The Italian curriculum pages (Daily Teaching System, Part 6). The Indicazioni nazionali of 2012 state the "Obiettivi di
 * apprendimento al termine della classe terza" of each subject. The campi di esperienza of the scuola dell'infanzia are not in
 * the registry yet (28 Dec 2026): when the curriculum team adds them, their page joins this list. DRAFT texts, native pass owed.
 *
 *   node scripts/curriculum-pages/lists/build-it-defs.js [--out=<file>] [--only=<page id>,...]
 *   then node scripts/curriculum-pages/assemble.js --loc=it
 *
 * Run it only when the units of a page exist (15 goals with lessons, or 8 when that is at least 80 %). Rules: lists/_run-defs.js.
 */
'use strict';
const P = { registry: 'it', grades: ['1-3'], unitGrades: ['1', '2', '3'], gradeLabel: 'classi 1ª-3ª primaria' };
const PAGES = [
  {
    id: 'indicazioni-italiano', ...P, framework: 'indicazioni-2012-italiano', partsTitle: 'Italiano', subject: 'ela',
    slug: 'indicazioni-nazionali-italiano-classe-terza',
    title: 'Indicazioni nazionali di italiano: obiettivi della classe terza e lezioni',
    metaTitle: 'Indicazioni nazionali italiano: obiettivi classe terza',
    metaDescription: 'Gli obiettivi di italiano delle Indicazioni nazionali al termine della classe terza: ascolto, lettura, scrittura, lessico e grammatica, con lezioni e schede.',
  },
  {
    id: 'indicazioni-matematica', ...P, framework: 'indicazioni-2012-matematica', partsTitle: 'Matematica', subject: 'math',
    slug: 'indicazioni-nazionali-matematica-classe-terza',
    title: 'Indicazioni nazionali di matematica: obiettivi della classe terza e lezioni',
    metaTitle: 'Indicazioni nazionali matematica: obiettivi classe terza',
    metaDescription: 'Gli obiettivi di matematica delle Indicazioni nazionali al termine della classe terza: numeri, spazio e figure, relazioni, misure e dati, con lezioni e schede.',
  },
  {
    id: 'indicazioni-scienze', ...P, framework: 'indicazioni-2012-scienze', partsTitle: 'Scienze', subject: 'science',
    slug: 'indicazioni-nazionali-scienze-classe-terza',
    title: 'Indicazioni nazionali di scienze: obiettivi della classe terza e lezioni',
    metaTitle: 'Indicazioni nazionali scienze: obiettivi classe terza',
    metaDescription: 'Gli obiettivi di scienze delle Indicazioni nazionali al termine della classe terza: oggetti e materiali, osservare sul campo, viventi e ambiente, con lezioni.',
  },
  {
    id: 'indicazioni-storia-geografia', ...P, framework: 'indicazioni-2012-storia', frameworks: ['indicazioni-2012-geografia'], partsTitle: 'Storia e geografia', subject: 'social',
    slug: 'indicazioni-nazionali-storia-geografia-classe-terza',
    title: 'Indicazioni nazionali di storia e geografia: obiettivi della classe terza',
    metaTitle: 'Indicazioni nazionali storia e geografia, classe terza',
    metaDescription: 'Gli obiettivi di storia e geografia delle Indicazioni nazionali al termine della classe terza: tempo, fonti, orientamento e paesaggio, con lezioni e schede.',
  },
];
module.exports = PAGES;
if (require.main === module) require('./_run-defs.js')('it', PAGES);
