#!/usr/bin/env node
/**
 * The Italian curriculum pages (Daily Teaching System, Part 6). The Indicazioni nazionali of 2012 state the "Obiettivi di
 * apprendimento al termine della classe terza" of each subject. The five campi di esperienza of the
 * scuola dell'infanzia (Indicazioni 2025) stand on one page (31 Dec 2026). DRAFT texts, native pass owed.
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
  // (it-units-lit-k1, 2026-12-31) the Indicazioni of 2025 for the scuola dell'infanzia: the five campi di esperienza and the passage to the primaria on ONE page, with the lessons of all the ages from 3 to 5
  {
    id: 'indicazioni-2025-infanzia', registry: 'it', framework: 'indicazioni-2025-infanzia', frameworks: ['indicazioni-2025-infanzia-arts', 'indicazioni-2025-infanzia-pe'], partsTitle: 'Campi di esperienza', subject: 'indicazioni-2025-infanzia', grades: ['P', 'K'], unitGrades: ['P', 'K'], gradeLabel: 'scuola dell’infanzia, attività per i 5 anni',   // «3-5 anni» again when units for the 3- and the 4-year-olds stand on the page; the same line in metaDescription and in ui.it.json (lead)
    slug: 'indicazioni-nazionali-2025-scuola-infanzia-campi-di-esperienza',
    title: 'Indicazioni nazionali 2025 per la scuola dell’infanzia: campi di esperienza e attività',
    metaTitle: 'Indicazioni nazionali 2025 infanzia: campi di esperienza',
    metaDescription: 'Le Indicazioni nazionali 2025 per la scuola dell’infanzia, campo per campo: per quanti obiettivi trovi qui una proposta, con attività e schede per i 5 anni.',
  },
];
module.exports = PAGES;
if (require.main === module) require('./_run-defs.js')('it', PAGES);
