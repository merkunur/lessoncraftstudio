/** The theme year of ages 3 to 5 in Italian: the lists, the year plan and the months of its description (place-ready-themes.js). */
'use strict';
module.exports = {
  lists: ['it-infanzia-temi', 'it-math-p'],
  PLAN: {
    id: 'plan-p-theme', slug: 'programmazione-annuale-temi-scuola-infanzia-3-4-anni', grade: 'P', subject: 'theme',
    title: 'Un anno di temi alla scuola dell’infanzia', metaTitle: 'Programmazione annuale infanzia: {units} temi per 3 e 4 anni',
    metaDescription: '{units} temi settimanali per la scuola dell’infanzia, 3 e 4 anni, da {from} a {to}: parole, primi numeri, natura e movimento, con le schede di ogni settimana.',
  },
  // January to December is not the order: the year starts in August, as MONTHS in the program
  FROM: ['agosto', 'settembre', 'ottobre', 'novembre', 'dicembre', 'gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio'],
  TO: ['agosto', 'settembre', 'ottobre', 'novembre', 'dicembre', 'gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio'],
};
